import { Question } from '../types';

export interface ResumeData {
    fileName: string;
    uploadDate: string;
    skills: string[];
    experiences: string[];
    personalizedQuestions: Question[];
}

// Extract text from PDF using browser APIs
export const extractTextFromPDF = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = async (e) => {
            try {
                const arrayBuffer = e.target?.result as ArrayBuffer;
                // For now, we'll use a simple text extraction
                // In production, you'd use pdf.js or similar library
                const text = new TextDecoder().decode(arrayBuffer);
                resolve(text);
            } catch (error) {
                reject(error);
            }
        };

        reader.onerror = () => reject(new Error('Failed to read PDF file'));
        reader.readAsArrayBuffer(file);
    });
};

// Simple keyword-based extraction (fallback when Claude API is unavailable)
const extractKeywordsFromText = (text: string): { skills: string[], experiences: string[] } => {
    const lowerText = text.toLowerCase();

    // Common skills keywords
    const skillKeywords = [
        'javascript', 'python', 'java', 'react', 'node', 'typescript', 'sql',
        'aws', 'docker', 'kubernetes', 'git', 'agile', 'scrum', 'leadership',
        'project management', 'data analysis', 'machine learning', 'ai'
    ];

    const foundSkills = skillKeywords.filter(skill => lowerText.includes(skill));

    // Extract sentences mentioning achievements or experiences
    const sentences = text.split(/[.!?]+/);
    const experiences = sentences
        .filter(s => /\b(led|managed|developed|created|implemented|increased|reduced|improved)\b/i.test(s))
        .slice(0, 5)
        .map(s => s.trim());

    return {
        skills: foundSkills.slice(0, 10),
        experiences: experiences
    };
};

// Use Claude API to analyze resume and extract structured data
export const analyzeResumeWithAI = async (resumeText: string): Promise<{ skills: string[], experiences: string[] }> => {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

    if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
        console.log('Using keyword-based resume parsing (no API key configured)');
        return extractKeywordsFromText(resumeText);
    }

    try {
        const Anthropic = (await import('@anthropic-ai/sdk')).default;
        const anthropic = new Anthropic({ apiKey });

        const message = await anthropic.messages.create({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 1024,
            messages: [{
                role: 'user',
                content: `Analyze this resume and extract key information. Return ONLY valid JSON in this exact format:
{
  "skills": ["skill1", "skill2", ...],
  "experiences": ["experience1", "experience2", ...]
}

Resume text:
${resumeText.substring(0, 3000)}

Extract:
- skills: Technical and soft skills (max 10)
- experiences: Key achievements and responsibilities (max 5, one sentence each)`
            }]
        });

        const content = message.content[0];
        if (content.type === 'text') {
            const jsonMatch = content.text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const data = JSON.parse(jsonMatch[0]);
                return {
                    skills: data.skills || [],
                    experiences: data.experiences || []
                };
            }
        }

        return extractKeywordsFromText(resumeText);
    } catch (error) {
        console.error('Error analyzing resume with AI:', error);
        return extractKeywordsFromText(resumeText);
    }
};

// Generate personalized interview questions based on resume
export const generatePersonalizedQuestions = async (skills: string[], experiences: string[]): Promise<Question[]> => {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

    if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
        // Fallback: Generate generic questions based on skills
        return generateGenericQuestions(skills, experiences);
    }

    try {
        const Anthropic = (await import('@anthropic-ai/sdk')).default;
        const anthropic = new Anthropic({ apiKey });

        const message = await anthropic.messages.create({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 1024,
            messages: [{
                role: 'user',
                content: `Based on these resume details, generate 5 personalized behavioral interview questions. Return ONLY valid JSON array:
[
  {"id": 1, "text": "question text", "category": "category"},
  ...
]

Skills: ${skills.join(', ')}
Experiences: ${experiences.join('; ')}

Categories must be one of: Teamwork, Leadership, Problem-Solving, Conflict

Make questions specific to their background and use STAR method format.`
            }]
        });

        const content = message.content[0];
        if (content.type === 'text') {
            const jsonMatch = content.text.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                const questions = JSON.parse(jsonMatch[0]);
                return questions.map((q: any, idx: number) => ({
                    id: 600 + idx,
                    text: q.text,
                    category: q.category || 'Problem-Solving'
                }));
            }
        }

        return generateGenericQuestions(skills, experiences);
    } catch (error) {
        console.error('Error generating personalized questions:', error);
        return generateGenericQuestions(skills, experiences);
    }
};

// Fallback: Generate generic questions based on skills/experiences
const generateGenericQuestions = (skills: string[], experiences: string[]): Question[] => {
    const questions: Question[] = [];

    if (skills.length > 0) {
        questions.push({
            id: 601,
            text: `Tell me about a time when you used ${skills[0]} to solve a challenging problem.`,
            category: 'Problem-Solving'
        });
    }

    if (experiences.length > 0) {
        questions.push({
            id: 602,
            text: `Describe a situation where you demonstrated the skills mentioned in: "${experiences[0]}"`,
            category: 'Leadership'
        });
    }

    questions.push(
        {
            id: 603,
            text: 'Tell me about a time when you had to learn a new technology or skill quickly for a project.',
            category: 'Problem-Solving'
        },
        {
            id: 604,
            text: 'Describe a situation where you had to collaborate with team members with different skill sets.',
            category: 'Teamwork'
        },
        {
            id: 605,
            text: 'Give an example of how you\'ve handled conflicting priorities in your work.',
            category: 'Conflict'
        }
    );

    return questions.slice(0, 5);
};
