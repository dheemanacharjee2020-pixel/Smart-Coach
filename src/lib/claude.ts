import { Feedback } from '../types';

// Mock AI evaluation - works without API key!
const generateMockFeedback = (answer: string): Feedback => {
    // Simple scoring based on answer length and keywords
    const wordCount = answer.trim().split(/\s+/).length;

    // Detect STAR components
    const starCompliance = {
        situation: /situation|context|background|when|where|setting|scenario/i.test(answer),
        task: /task|responsibility|goal|objective|challenge|needed to|had to/i.test(answer),
        action: /action|did|implemented|created|developed|organized|led|managed|decided/i.test(answer),
        result: /result|outcome|impact|achieved|improved|increased|decreased|success|\d+%/i.test(answer)
    };

    const starCount = Object.values(starCompliance).filter(Boolean).length;
    const hasMetrics = /\d+%|\d+ (people|users|customers|hours|days|months)/i.test(answer);

    let score = 4; // Base score

    if (wordCount > 100) score += 1;
    if (wordCount > 150) score += 1;
    if (starCount >= 3) score += 2;
    if (starCount === 4) score += 1;
    if (hasMetrics) score += 1;
    if (wordCount < 50) score -= 2;

    score = Math.max(1, Math.min(10, score)); // Keep between 1-10

    const tips = [];

    // STAR-specific tips
    if (!starCompliance.situation) {
        tips.push('Add more context about the SITUATION - describe when and where this happened');
    }
    if (!starCompliance.task) {
        tips.push('Clarify your TASK - what was your specific responsibility or goal?');
    }
    if (!starCompliance.action) {
        tips.push('Detail your ACTIONS - what specific steps did YOU take?');
    }
    if (!starCompliance.result) {
        tips.push('Include the RESULT - what was the outcome? Use metrics if possible');
    }

    // General tips
    if (!hasMetrics) {
        tips.push('Include specific metrics and numbers to quantify your impact');
    }
    if (wordCount < 100) {
        tips.push('Provide more detail - aim for 100-200 words for a complete answer');
    }
    if (tips.length < 3) {
        tips.push('Focus on your individual contribution and what you personally did');
    }

    return {
        score,
        tips: tips.slice(0, 3),
        starCompliance
    };
};

export const evaluateAnswer = async (
    question: string,
    answer: string
): Promise<Feedback> => {
    // Simulate API delay for realistic feel
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Check if API key exists
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

    if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
        // Use mock feedback
        console.log('Using mock AI feedback (no API key configured)');
        return generateMockFeedback(answer);
    }

    // If API key exists, try to use real AI
    try {
        const Anthropic = (await import('@anthropic-ai/sdk')).default;
        const anthropic = new Anthropic({
            apiKey: apiKey,
        });

        const message = await anthropic.messages.create({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 1024,
            messages: [
                {
                    role: 'user',
                    content: `You are an expert interview coach. Evaluate this behavioral interview answer using the STAR method framework.

Question: ${question}

Answer: ${answer}

Please respond in the following JSON format only (no other text):
{
  "score": <number from 1-10>,
  "tips": ["tip 1", "tip 2", "tip 3"],
  "starCompliance": {
    "situation": <true/false>,
    "task": <true/false>,
    "action": <true/false>,
    "result": <true/false>
  }
}

Score criteria:
- 1-3: Poor answer, lacks structure or relevance
- 4-6: Average answer, has some good points but needs improvement
- 7-8: Good answer, well-structured with clear examples
- 9-10: Excellent answer, follows STAR method perfectly with strong impact

STAR Compliance:
- situation: Does the answer describe the context/background?
- task: Does it explain the responsibility or goal?
- action: Does it detail the specific actions taken?
- result: Does it share the outcome with metrics?

Provide exactly 3 specific, actionable improvement tips, focusing on missing STAR components.`,
                },
            ],
        });

        const content = message.content[0];
        if (content.type === 'text') {
            const jsonMatch = content.text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const feedback = JSON.parse(jsonMatch[0]);
                return {
                    score: feedback.score,
                    tips: feedback.tips,
                    starCompliance: feedback.starCompliance
                };
            }
        }

        // Fallback to mock if parsing fails
        return generateMockFeedback(answer);
    } catch (error) {
        console.error('Error with AI API, using mock feedback:', error);
        return generateMockFeedback(answer);
    }
};
