import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { InterviewSession, QuestionCategory } from '../types';

export default function AnalyticsPage() {
    const navigate = useNavigate();
    const [sessions, setSessions] = useState<InterviewSession[]>([]);

    useEffect(() => {
        const savedSessions = localStorage.getItem('interviewSessions');
        if (savedSessions) {
            setSessions(JSON.parse(savedSessions));
        }
    }, []);

    // Prepare data for line chart (last 10 sessions)
    const lineChartData = sessions.slice(0, 10).reverse().map((session, index) => ({
        session: `#${sessions.length - index}`,
        score: session.final_score,
        date: new Date(session.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }));

    // Calculate average score by category
    const categoryScores: Record<QuestionCategory, { total: number; count: number }> = {
        'Teamwork': { total: 0, count: 0 },
        'Leadership': { total: 0, count: 0 },
        'Problem-Solving': { total: 0, count: 0 },
        'Conflict': { total: 0, count: 0 }
    };

    sessions.forEach(session => {
        if (session.category) {
            categoryScores[session.category].total += session.final_score;
            categoryScores[session.category].count += 1;
        }
    });

    const barChartData = Object.entries(categoryScores)
        .map(([category, data]) => ({
            category,
            average: data.count > 0 ? Math.round((data.total / data.count) * 10) / 10 : 0,
            sessions: data.count
        }))
        .filter(item => item.sessions > 0);

    // Find best and worst categories
    const sortedCategories = [...barChartData].sort((a, b) => b.average - a.average);
    const bestCategory = sortedCategories[0];
    const worstCategory = sortedCategories[sortedCategories.length - 1];

    // Calculate overall stats
    const totalSessions = sessions.length;
    const averageScore = totalSessions > 0
        ? Math.round((sessions.reduce((sum, s) => sum + s.final_score, 0) / totalSessions) * 10) / 10
        : 0;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
            {/* Header */}
            <header className="bg-gray-800/50 backdrop-blur-lg border-b border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-white">📊 Performance Analytics</h1>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                        >
                            ← Back to Dashboard
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {sessions.length === 0 ? (
                    <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl p-12 border border-gray-700 text-center">
                        <div className="text-6xl mb-4">📈</div>
                        <h2 className="text-2xl font-bold text-white mb-4">No Data Yet</h2>
                        <p className="text-gray-300 mb-6">Complete some interview sessions to see your analytics!</p>
                        <button
                            onClick={() => navigate('/interview')}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-lg transition-all"
                        >
                            Start Your First Interview
                        </button>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {/* Summary Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl p-6 text-white">
                                <div className="text-sm uppercase tracking-wide mb-2 opacity-90">Total Sessions</div>
                                <div className="text-4xl font-bold">{totalSessions}</div>
                            </div>
                            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
                                <div className="text-sm uppercase tracking-wide mb-2 opacity-90">Average Score</div>
                                <div className="text-4xl font-bold">{averageScore}/10</div>
                            </div>
                            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-6 text-white">
                                <div className="text-sm uppercase tracking-wide mb-2 opacity-90">Categories Practiced</div>
                                <div className="text-4xl font-bold">{barChartData.length}</div>
                            </div>
                        </div>

                        {/* Score Trend Chart */}
                        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-gray-700">
                            <h2 className="text-xl font-semibold text-white mb-6">Score Progression (Last 10 Sessions)</h2>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={lineChartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                    <XAxis dataKey="date" stroke="#9CA3AF" />
                                    <YAxis domain={[0, 10]} stroke="#9CA3AF" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                                        labelStyle={{ color: '#F3F4F6' }}
                                    />
                                    <Legend />
                                    <Line type="monotone" dataKey="score" stroke="#8B5CF6" strokeWidth={3} dot={{ fill: '#8B5CF6', r: 5 }} name="Score" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Category Performance Chart */}
                        {barChartData.length > 0 && (
                            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-gray-700">
                                <h2 className="text-xl font-semibold text-white mb-6">Average Score by Category</h2>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={barChartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                        <XAxis dataKey="category" stroke="#9CA3AF" />
                                        <YAxis domain={[0, 10]} stroke="#9CA3AF" />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                                            labelStyle={{ color: '#F3F4F6' }}
                                        />
                                        <Legend />
                                        <Bar dataKey="average" fill="#3B82F6" name="Average Score" />
                                    </BarChart>
                                </ResponsiveContainer>

                                {/* Best/Worst Categories */}
                                {sortedCategories.length > 1 && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                        <div className="bg-green-900/30 border border-green-700 rounded-lg p-4">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-2xl">🏆</span>
                                                <span className="text-green-300 font-semibold">Best Category</span>
                                            </div>
                                            <div className="text-white text-xl font-bold">{bestCategory.category}</div>
                                            <div className="text-green-400">{bestCategory.average}/10 avg ({bestCategory.sessions} sessions)</div>
                                        </div>
                                        <div className="bg-orange-900/30 border border-orange-700 rounded-lg p-4">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-2xl">📈</span>
                                                <span className="text-orange-300 font-semibold">Needs Improvement</span>
                                            </div>
                                            <div className="text-white text-xl font-bold">{worstCategory.category}</div>
                                            <div className="text-orange-400">{worstCategory.average}/10 avg ({worstCategory.sessions} sessions)</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
