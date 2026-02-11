import { Feedback } from '../types';

// Mock AI evaluation - works without API key!
const generateMockFeedback = (answer: string): Feedback => {
    // Simple scoring based on answer length and keywords
    const wordCount = answer.trim().split(/\s+/).length;
    const hasSTAR = /situation|task|action|result/i.test(answer);
    const hasMetrics = /\d+%|\d+ (people|users|customers|hours|days|months)/i.test(answer);

    let score = 5; // Base score

    if (wordCount > 100) score += 1;
    if (wordCount > 150) score += 1;
    if (hasSTAR) score += 1;
    if (hasMetrics) score += 1;
    if (wordCount < 50) score -= 2;

    score = Math.max(1, Math.min(10, score)); // Keep between 1-10

    const tips = [
        'Use the STAR method (Situation, Task, Action, Result) to structure your answer',
        'Include specific metrics and numbers to quantify your impact',
        'Focus on your individual contribution and what you personally did',
    ];

    // Randomize tips order for variety
    const shuffledTips = [...tips].sort(() => Math.random() - 0.5);

    return {
        score,
        tips: shuffledTips,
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
                    content: `You are an expert interview coach. Evaluate this behavioral interview answer and provide feedback.

Question: ${question}

Answer: ${answer}

Please respond in the following JSON format only (no other text):
{
  "score": <number from 1-10>,
  "tips": ["tip 1", "tip 2", "tip 3"]
}

Score criteria:
- 1-3: Poor answer, lacks structure or relevance
- 4-6: Average answer, has some good points but needs improvement
- 7-8: Good answer, well-structured with clear examples
- 9-10: Excellent answer, follows STAR method perfectly with strong impact

Provide exactly 3 specific, actionable improvement tips.`,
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
