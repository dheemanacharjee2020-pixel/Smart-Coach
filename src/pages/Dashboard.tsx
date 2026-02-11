import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InterviewSession } from '../types';

export default function Dashboard() {
    const navigate = useNavigate();
    const [sessions, setSessions] = useState<InterviewSession[]>([]);

    useEffect(() => {
        // Load sessions from localStorage
        const savedSessions = localStorage.getItem('interviewSessions');
        if (savedSessions) {
            setSessions(JSON.parse(savedSessions));
        }
    }, []);

    const handleStartInterview = () => {
        navigate('/interview');
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
            {/* Header */}
            <header className="bg-gray-800/50 backdrop-blur-lg border-b border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-white">🎯 Interview Practice Coach</h1>
                        <div className="text-gray-300 text-sm">Powered by AI</div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Action Buttons */}
                <div className="mb-12 text-center space-y-4">
                    <button
                        onClick={handleStartInterview}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-xl font-bold py-6 px-12 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-200"
                    >
                        🎯 Start New Interview
                    </button>
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={() => navigate('/analytics')}
                            className="bg-gray-700/50 hover:bg-gray-700 border border-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                        >
                            📊 View Analytics
                        </button>
                        <button
                            onClick={() => navigate('/profile')}
                            className="bg-gray-700/50 hover:bg-gray-700 border border-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                        >
                            👤 Profile
                        </button>
                    </div>
                    <p className="mt-4 text-gray-300">Practice behavioral interviews with AI-powered feedback</p>
                </div>

                {/* Interview History */}
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-700">
                        <h2 className="text-xl font-semibold text-white">Recent Interview Sessions</h2>
                    </div>

                    {sessions.length === 0 ? (
                        <div className="px-6 py-12 text-center text-gray-400">
                            <p className="text-lg">No interview sessions yet.</p>
                            <p className="mt-2">Click "Start New Interview" to begin!</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-700/50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                            Date
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                            Category
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                            Company
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                            Final Score
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                            Questions Answered
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-700">
                                    {sessions.map((session, idx) => (
                                        <tr key={idx} className="hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                                {formatDate(session.date)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {session.category ? (
                                                    <span className="inline-block bg-purple-600/30 border border-purple-500 text-purple-200 px-2 py-1 rounded text-xs">
                                                        {session.category}
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-500 text-xs">Mixed</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {session.company ? (
                                                    <span className="inline-block bg-blue-600/30 border border-blue-500 text-blue-200 px-2 py-1 rounded text-xs">
                                                        {session.company}
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-500 text-xs">General</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-lg font-semibold text-blue-400">
                                                    {session.final_score}/10
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                                                {session.questions_answered}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
