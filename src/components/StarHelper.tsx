import { useState } from 'react';

export default function StarHelper() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="mb-6">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-between"
            >
                <span className="flex items-center gap-2">
                    <span className="text-xl">⭐</span>
                    <span>STAR Method Helper</span>
                </span>
                <span className="text-xl">{isOpen ? '▼' : '▶'}</span>
            </button>

            {isOpen && (
                <div className="mt-4 bg-gray-700/50 backdrop-blur-lg rounded-xl p-6 border border-gray-600 space-y-4 animate-fadeIn">
                    <p className="text-gray-300 mb-4">
                        Use the STAR method to structure your behavioral interview answers for maximum impact:
                    </p>

                    <div className="space-y-3">
                        <div className="bg-gray-800/50 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white flex-shrink-0">
                                    S
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold mb-1">Situation</h4>
                                    <p className="text-gray-400 text-sm">Set the context. Describe the challenge or situation you faced.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-800/50 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white flex-shrink-0">
                                    T
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold mb-1">Task</h4>
                                    <p className="text-gray-400 text-sm">Explain your responsibility. What was your role or goal?</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-800/50 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white flex-shrink-0">
                                    A
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold mb-1">Action</h4>
                                    <p className="text-gray-400 text-sm">Detail the steps you took. Focus on YOUR specific actions.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-800/50 rounded-lg p-4">
                            <div className="flex items-start gap-3">
                                <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white flex-shrink-0">
                                    R
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold mb-1">Result</h4>
                                    <p className="text-gray-400 text-sm">Share the outcome. Use metrics when possible (e.g., "increased by 25%").</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 bg-indigo-900/30 border border-indigo-700 rounded-lg p-4">
                        <p className="text-indigo-200 text-sm">
                            💡 <strong>Pro Tip:</strong> Include all four components in your answer for the best score!
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
