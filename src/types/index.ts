export type QuestionCategory = 'Teamwork' | 'Leadership' | 'Problem-Solving' | 'Conflict';
export type CompanyType = 'Google' | 'Amazon' | 'Microsoft' | 'Startup' | 'Consulting';

export interface Question {
    id: number;
    text: string;
    category: QuestionCategory;
}

export interface Feedback {
    score: number;
    tips: string[];
    starCompliance?: {
        situation: boolean;
        task: boolean;
        action: boolean;
        result: boolean;
    };
}

export interface Answer {
    questionId: number;
    questionText: string;
    answer: string;
    feedback: Feedback;
}

export interface InterviewSession {
    id?: string;
    user_id?: string;
    date: string;
    final_score: number;
    questions_answered: number;
    category?: QuestionCategory;
    company?: CompanyType;
    questionMode?: 'general' | 'resume-based';
    answers?: Answer[];
    created_at?: string;
}

export interface User {
    id: string;
    email: string;
}
