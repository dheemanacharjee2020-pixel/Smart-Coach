import { CompanyType } from '../types';

interface CompanySelectorProps {
    onSelectCompany: (company: CompanyType | null) => void;
}

const companies = [
    {
        name: 'Google' as CompanyType,
        icon: '🔍',
        description: 'Innovation, scale, and user-centric thinking',
        color: 'from-blue-500 to-green-500',
        tips: ['Focus on scalability', 'Data-driven decisions', 'User impact']
    },
    {
        name: 'Amazon' as CompanyType,
        icon: '📦',
        description: 'Customer obsession and leadership principles',
        color: 'from-orange-500 to-yellow-500',
        tips: ['Customer first', 'Ownership mindset', 'Deliver results']
    },
    {
        name: 'Microsoft' as CompanyType,
        icon: '💼',
        description: 'Growth mindset and collaboration',
        color: 'from-blue-600 to-cyan-500',
        tips: ['Learn from failure', 'Team collaboration', 'Inclusive culture']
    },
    {
        name: 'Startup' as CompanyType,
        icon: '🚀',
        description: 'Agility, resourcefulness, and wearing multiple hats',
        color: 'from-purple-500 to-pink-500',
        tips: ['Move fast', 'Be scrappy', 'Embrace ambiguity']
    },
    {
        name: 'Consulting' as CompanyType,
        icon: '💡',
        description: 'Problem-solving, client management, and analysis',
        color: 'from-indigo-500 to-purple-500',
        tips: ['Structured thinking', 'Client focus', 'Clear communication']
    }
];

export default function CompanySelector({ onSelectCompany }: CompanySelectorProps) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900 flex items-center justify-center p-4">
            <div className="max-w-6xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-white mb-4">Choose Your Target Company</h1>
                    <p className="text-gray-300 text-lg">Practice with company-specific questions and interview styles</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {companies.map((company) => (
                        <button
                            key={company.name}
                            onClick={() => onSelectCompany(company.name)}
                            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 hover:scale-105 transform transition-all duration-200 text-left group"
                        >
                            <div className={`bg-gradient-to-r ${company.color} w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                                {company.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">{company.name}</h3>
                            <p className="text-gray-400 mb-4">{company.description}</p>
                            <div className="space-y-1">
                                {company.tips.map((tip, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                                        <span className="text-xs">•</span>
                                        <span>{tip}</span>
                                    </div>
                                ))}
                            </div>
                        </button>
                    ))}
                </div>

                <div className="text-center">
                    <button
                        onClick={() => onSelectCompany(null)}
                        className="bg-gray-700/50 hover:bg-gray-700 border border-gray-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors"
                    >
                        Skip - Practice General Questions
                    </button>
                </div>
            </div>
        </div>
    );
}
