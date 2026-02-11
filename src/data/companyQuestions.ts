import { Question, CompanyType } from '../types';

interface CompanyQuestionSet {
    company: CompanyType;
    questions: Question[];
}

export const companyQuestions: CompanyQuestionSet[] = [
    {
        company: 'Google',
        questions: [
            { id: 101, text: "Tell me about a time when you had to innovate to solve a complex technical problem.", category: "Problem-Solving" },
            { id: 102, text: "Describe a situation where you had to scale a system or process to handle significant growth.", category: "Problem-Solving" },
            { id: 103, text: "Give an example of how you've contributed to making a product more user-friendly.", category: "Leadership" },
            { id: 104, text: "Tell me about a time when you had to make a data-driven decision.", category: "Problem-Solving" },
            { id: 105, text: "Describe a situation where you had to collaborate across multiple teams to achieve a goal.", category: "Teamwork" },
            { id: 106, text: "Tell me about a time when you questioned the status quo and proposed a better solution.", category: "Leadership" },
            { id: 107, text: "Give an example of how you've handled ambiguity in a project.", category: "Problem-Solving" },
            { id: 108, text: "Describe a time when you had to balance innovation with practical constraints.", category: "Leadership" },
            { id: 109, text: "Tell me about a project where you had to think at scale.", category: "Problem-Solving" },
            { id: 110, text: "Give an example of how you've fostered a culture of learning and experimentation.", category: "Leadership" }
        ]
    },
    {
        company: 'Amazon',
        questions: [
            { id: 201, text: "Tell me about a time when you went above and beyond for a customer.", category: "Leadership" },
            { id: 202, text: "Describe a situation where you had to make a decision with incomplete information (Bias for Action).", category: "Leadership" },
            { id: 203, text: "Give an example of when you delivered results despite obstacles.", category: "Problem-Solving" },
            { id: 204, text: "Tell me about a time when you had to be frugal and do more with less.", category: "Problem-Solving" },
            { id: 205, text: "Describe a situation where you took ownership of a problem that wasn't originally yours.", category: "Leadership" },
            { id: 206, text: "Tell me about a time when you had to dive deep into data or details to solve a problem.", category: "Problem-Solving" },
            { id: 207, text: "Give an example of when you disagreed with a decision and committed to it anyway (Disagree and Commit).", category: "Conflict" },
            { id: 208, text: "Describe a time when you had to earn trust with a skeptical stakeholder.", category: "Teamwork" },
            { id: 209, text: "Tell me about a time when you simplified a complex process.", category: "Problem-Solving" },
            { id: 210, text: "Give an example of how you've raised the bar for your team or organization.", category: "Leadership" }
        ]
    },
    {
        company: 'Microsoft',
        questions: [
            { id: 301, text: "Tell me about a time when you demonstrated a growth mindset by learning from failure.", category: "Problem-Solving" },
            { id: 302, text: "Describe a situation where you collaborated with others to achieve more than you could alone.", category: "Teamwork" },
            { id: 303, text: "Give an example of how you've made a positive impact on your team's culture.", category: "Leadership" },
            { id: 304, text: "Tell me about a time when you had to adapt your communication style for different audiences.", category: "Teamwork" },
            { id: 305, text: "Describe a situation where you championed diversity and inclusion.", category: "Leadership" },
            { id: 306, text: "Tell me about a time when you had to balance multiple stakeholder needs.", category: "Conflict" },
            { id: 307, text: "Give an example of when you took initiative to improve something without being asked.", category: "Leadership" },
            { id: 308, text: "Describe a time when you had to build consensus among team members with different viewpoints.", category: "Teamwork" },
            { id: 309, text: "Tell me about a project where you demonstrated customer empathy.", category: "Leadership" },
            { id: 310, text: "Give an example of how you've mentored or coached someone on your team.", category: "Teamwork" }
        ]
    },
    {
        company: 'Startup',
        questions: [
            { id: 401, text: "Tell me about a time when you had to wear multiple hats and juggle different responsibilities.", category: "Problem-Solving" },
            { id: 402, text: "Describe a situation where you had to move fast and iterate based on feedback.", category: "Problem-Solving" },
            { id: 403, text: "Give an example of how you've worked with limited resources to achieve a goal.", category: "Problem-Solving" },
            { id: 404, text: "Tell me about a time when you had to pivot quickly when something wasn't working.", category: "Leadership" },
            { id: 405, text: "Describe a situation where you took calculated risks to drive innovation.", category: "Leadership" },
            { id: 406, text: "Tell me about a time when you had to build something from scratch with minimal guidance.", category: "Problem-Solving" },
            { id: 407, text: "Give an example of when you had to be scrappy and resourceful.", category: "Problem-Solving" },
            { id: 408, text: "Describe a time when you had to convince others to take a chance on an unproven idea.", category: "Conflict" },
            { id: 409, text: "Tell me about a situation where you thrived in ambiguity and uncertainty.", category: "Problem-Solving" },
            { id: 410, text: "Give an example of how you've contributed to building company culture in a small team.", category: "Teamwork" }
        ]
    },
    {
        company: 'Consulting',
        questions: [
            { id: 501, text: "Tell me about a time when you had to quickly understand a client's business and industry.", category: "Problem-Solving" },
            { id: 502, text: "Describe a situation where you had to manage difficult client expectations.", category: "Conflict" },
            { id: 503, text: "Give an example of how you've structured and solved an ambiguous problem.", category: "Problem-Solving" },
            { id: 504, text: "Tell me about a time when you had to present complex findings to senior stakeholders.", category: "Leadership" },
            { id: 505, text: "Describe a situation where you had to work under tight deadlines with high-quality standards.", category: "Problem-Solving" },
            { id: 506, text: "Tell me about a time when you identified insights from data that changed a client's strategy.", category: "Problem-Solving" },
            { id: 507, text: "Give an example of when you had to influence without authority.", category: "Leadership" },
            { id: 508, text: "Describe a time when you had to manage multiple client projects simultaneously.", category: "Problem-Solving" },
            { id: 509, text: "Tell me about a situation where you had to navigate organizational politics.", category: "Conflict" },
            { id: 510, text: "Give an example of how you've built trust with a new client quickly.", category: "Teamwork" }
        ]
    }
];

export const getCompanyQuestions = (company: CompanyType): Question[] => {
    const companySet = companyQuestions.find(cq => cq.company === company);
    return companySet ? companySet.questions : [];
};
