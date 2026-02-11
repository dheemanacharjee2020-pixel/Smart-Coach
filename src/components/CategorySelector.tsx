import { QuestionCategory } from '../types';

interface CategorySelectorProps {
    onSelectCategory: (category: QuestionCategory | null) => void;
}

const categories = [
    {
        name: 'Teamwork' as QuestionCategory,
        icon: '🤝',
        description: 'Collaboration, communication, and working with others',
        color: 'from-blue-600 to-cyan-600'
    },
    {
        name: 'Leadership' as QuestionCategory,
        icon: '👑',
        description: 'Taking initiative, decision-making, and guiding others',
        color: 'from-purple-600 to-pink-600'
    },
    {
        name: 'Problem-Solving' as QuestionCategory,
        icon: '🧩',
        description: 'Analytical thinking, creativity, and overcoming challenges',
        color: 'from-green-600 to-emerald-600'
    },
    {
        name: 'Conflict' as QuestionCategory,
        icon: '⚖️',
        description: 'Resolution, negotiation, and handling difficult situations',
        color: 'from-orange-600 to-red-600'
    }
];

export default function CategorySelector({ onSelectCategory }: CategorySelectorProps) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
            <div className="max-w-5xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-white mb-4">Choose Your Focus Area</h1>
                    <p className="text-gray-300 text-lg">Select a category to practice specific interview questions</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {categories.map((category) => (
                        <button
                            key={category.name}
                            onClick={() => onSelectCategory(category.name)}
                            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-8 hover:scale-105 transform transition-all duration-200 text-left group"
                        >
                            <div className={`bg-gradient-to-r ${category.color} w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                                {category.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                            <p className="text-gray-400">{category.description}</p>
                        </button>
                    ))}
                </div>

                <div className="text-center">
                    <button
                        onClick={() => onSelectCategory(null)}
                        className="bg-gray-700/50 hover:bg-gray-700 border border-gray-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors"
                    >
                        Practice All Categories (Random Mix)
                    </button>
                </div>
            </div>
        </div>
    );
}
