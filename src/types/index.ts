export interface Question {
    id: number;
    text: string;
}

export interface Feedback {
    score: number;
    tips: string[];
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
    created_at?: string;
}

export interface User {
    id: string;
    email: string;
}
