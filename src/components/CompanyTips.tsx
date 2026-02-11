import { CompanyType } from '../types';

interface CompanyTipsProps {
    company: CompanyType;
    onContinue: () => void;
}

const companyInfo = {
    Google: {
        icon: '🔍',
        color: 'from-blue-500 to-green-500',
        values: ['Innovation', 'User Focus', 'Data-Driven', 'Scale'],
        tips: [
            'Emphasize how you think about scale and impact',
            'Show data-driven decision making',
            'Demonstrate user-centric thinking',
            'Highlight innovation and creative problem-solving'
        ],
        interviewStyle: 'Googlers look for candidates who can think big, use data to make decisions, and focus on user impact.'
    },
    Amazon: {
        icon: '📦',
        color: 'from-orange-500 to-yellow-500',
        values: ['Customer Obsession', 'Ownership', 'Bias for Action', 'Deliver Results'],
        tips: [
            'Start with the customer and work backwards',
            'Show ownership even when it\'s not your responsibility',
            'Demonstrate bias for action and calculated risk-taking',
            'Provide specific metrics and results'
        ],
        interviewStyle: 'Amazon uses the Leadership Principles framework. Structure answers using STAR and tie them to specific principles.'
    },
    Microsoft: {
        icon: '💼',
        color: 'from-blue-600 to-cyan-500',
        values: ['Growth Mindset', 'Collaboration', 'Diversity & Inclusion', 'Customer Success'],
        tips: [
            'Show how you learn from failures and setbacks',
            'Emphasize collaboration over individual achievement',
            'Demonstrate inclusive behaviors and diverse perspectives',
            'Focus on enabling customer success'
        ],
        interviewStyle: 'Microsoft values growth mindset and collaboration. Show how you work with others and continuously learn.'
    },
    Startup: {
        icon: '🚀',
        color: 'from-purple-500 to-pink-500',
        values: ['Agility', 'Resourcefulness', 'Adaptability', 'Ownership'],
        tips: [
            'Show how you thrive in ambiguity and fast-paced environments',
            'Demonstrate resourcefulness with limited resources',
            'Highlight times you wore multiple hats',
            'Emphasize quick iteration and learning from failures'
        ],
        interviewStyle: 'Startups value scrappiness and adaptability. Show you can do more with less and pivot quickly.'
    },
    Consulting: {
        icon: '💡',
        color: 'from-indigo-500 to-purple-500',
        values: ['Problem-Solving', 'Client Focus', 'Communication', 'Analytical Thinking'],
        tips: [
            'Structure your answers clearly (situation, analysis, solution, impact)',
            'Show how you manage client relationships and expectations',
            'Demonstrate analytical and structured thinking',
            'Highlight your ability to communicate complex ideas simply'
        ],
        interviewStyle: 'Consulting firms look for structured problem-solvers who can work with clients and deliver insights.'
    }
};

export default function CompanyTips({ company, onContinue }: CompanyTipsProps) {
    const info = companyInfo[company];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900 flex items-center justify-center p-4">
            <div className="max-w-3xl w-full">
                <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-8 shadow-2xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className={`bg-gradient-to-r ${info.color} w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-4 mx-auto`}>
                            {info.icon}
                        </div>
                        <h1 className="text-3xl font-bold text-white mb-2">{company} Interview Tips</h1>
                        <p className="text-gray-400">{info.interviewStyle}</p>
                    </div>

                    {/* Core Values */}
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-white mb-3">Core Values</h3>
                        <div className="flex flex-wrap gap-2">
                            {info.values.map((value, idx) => (
                                <span
                                    key={idx}
                                    className={`bg-gradient-to-r ${info.color} px-4 py-2 rounded-full text-white text-sm font-medium`}
                                >
                                    {value}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Tips */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-white mb-3">💡 Key Tips for Success</h3>
                        <ul className="space-y-3">
                            {info.tips.map((tip, idx) => (
                                <li key={idx} className="flex items-start gap-3 bg-gray-700/50 rounded-lg p-3">
                                    <span className="text-green-400 font-bold flex-shrink-0">{idx + 1}.</span>
                                    <span className="text-gray-300">{tip}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Continue Button */}
                    <button
                        onClick={onContinue}
                        className={`w-full bg-gradient-to-r ${info.color} hover:opacity-90 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 text-lg`}
                    >
                        Start {company} Interview →
                    </button>
                </div>
            </div>
        </div>
    );
}
