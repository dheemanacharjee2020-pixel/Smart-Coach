import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { behavioralQuestions } from '../data/questions';
import { getCompanyQuestions } from '../data/companyQuestions';
import { evaluateAnswer } from '../lib/claude';
import { Answer, Question, InterviewSession, QuestionCategory, CompanyType } from '../types';
import CategorySelector from '../components/CategorySelector';
import CompanySelector from '../components/CompanySelector';
import CompanyTips from '../components/CompanyTips';
import StarHelper from '../components/StarHelper';

const TOTAL_QUESTIONS = 5;

export default function InterviewPage() {
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | null | undefined>(undefined);
    const [selectedCompany, setSelectedCompany] = useState<CompanyType | null | undefined>(undefined);
    const [showCompanyTips, setShowCompanyTips] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);
    const [answer, setAnswer] = useState('');
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [currentFeedback, setCurrentFeedback] = useState<{ score: number; tips: string[]; starCompliance?: { situation: boolean; task: boolean; action: boolean; result: boolean } } | null>(null);
    const [loading, setLoading] = useState(false);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        if (selectedCategory !== undefined && selectedCompany !== undefined && !showCompanyTips) {
            let questionsPool: Question[];

            // Check for resume-based mode
            const questionMode = localStorage.getItem('questionMode');
            const resumeData = localStorage.getItem('resumeData');

            if (questionMode === 'resume-based' && resumeData) {
                // Use personalized questions from resume
                const parsed = JSON.parse(resumeData);
                questionsPool = parsed.personalizedQuestions || [];
            } else if (selectedCompany) {
                // Use company-specific questions
                questionsPool = getCompanyQuestions(selectedCompany);
            } else if (selectedCategory) {
                // Use category-filtered questions
                questionsPool = behavioralQuestions.filter(q => q.category === selectedCategory);
            } else {
                // Use all general questions
                questionsPool = behavioralQuestions;
            }

            // Select 5 random questions from pool
            const shuffled = [...questionsPool].sort(() => Math.random() - 0.5);
            setSelectedQuestions(shuffled.slice(0, TOTAL_QUESTIONS));
        }
    }, [selectedCategory, selectedCompany, showCompanyTips]);

    const currentQuestion = selectedQuestions[currentQuestionIndex];

    const handleSubmit = async () => {
        if (!answer.trim() || !currentQuestion) return;

        setLoading(true);
        try {
            const feedback = await evaluateAnswer(currentQuestion.text, answer);
            setCurrentFeedback(feedback);

            const newAnswer: Answer = {
                questionId: currentQuestion.id,
                questionText: currentQuestion.text,
                answer: answer,
                feedback: feedback,
            };

            setAnswers([...answers, newAnswer]);
        } catch (error) {
            console.error('Error submitting answer:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setAnswer('');
            setCurrentFeedback(null);
        } else {
            finishInterview();
        }
    };

    const finishInterview = () => {
        setIsComplete(true);

        // Calculate final score
        const totalScore = answers.reduce((sum, ans) => sum + ans.feedback.score, 0);
        const avgScore = Math.round((totalScore / TOTAL_QUESTIONS) * 10) / 10;

        // Save to localStorage
        const session: InterviewSession = {
            date: new Date().toISOString(),
            final_score: avgScore,
            questions_answered: TOTAL_QUESTIONS,
            category: selectedCategory || undefined,
            answers: answers,
        };

        const savedSessions = localStorage.getItem('interviewSessions');
        const sessions = savedSessions ? JSON.parse(savedSessions) : [];
        sessions.unshift(session); // Add to beginning
        localStorage.setItem('interviewSessions', JSON.stringify(sessions.slice(0, 10))); // Keep last 10
    };

    const getFinalScore = () => {
        const totalScore = answers.reduce((sum, ans) => sum + ans.feedback.score, 0);
        return (totalScore / TOTAL_QUESTIONS).toFixed(1);
    };

    // Show category selector first
    if (selectedCategory === undefined) {
        return <CategorySelector onSelectCategory={setSelectedCategory} />;
    }

    // Show company selector after category
    if (selectedCompany === undefined) {
        return <CompanySelector onSelectCompany={(company) => {
            setSelectedCompany(company);
            if (company) {
                setShowCompanyTips(true);
            }
        }} />;
    }

    // Show company tips before interview
    if (showCompanyTips && selectedCompany) {
        return <CompanyTips company={selectedCompany} onContinue={() => setShowCompanyTips(false)} />;
    }

    if (selectedQuestions.length === 0) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="text-white text-xl">Loading questions...</div>
            </div>
        );
    }

    if (isComplete) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 flex items-center justify-center p-4">
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl p-12 border border-gray-700 max-w-2xl w-full text-center">
                    <div className="mb-8">
                        <div className="text-6xl mb-4">🎉</div>
                        <h1 className="text-4xl font-bold text-white mb-4">Interview Complete!</h1>
                        <p className="text-gray-300 text-lg">Great job completing the practice session</p>
                    </div>

                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 mb-8">
                        <div className="text-gray-200 text-sm uppercase tracking-wide mb-2">Final Score</div>
                        <div className="text-6xl font-bold text-white">{getFinalScore()}/10</div>
                    </div>

                    <div className="space-y-4 mb-8 text-left">
                        {answers.map((ans, idx) => (
                            <div key={idx} className="bg-gray-700/50 rounded-lg p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="text-sm text-gray-400">Question {idx + 1}</div>
                                    <div className="text-lg font-semibold text-blue-400">{ans.feedback.score}/10</div>
                                </div>
                                <div className="text-sm text-gray-300">{ans.questionText}</div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => navigate('/dashboard')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4">
            <div className="max-w-4xl mx-auto py-12">
                {/* Progress */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 font-semibold">
                            Question {currentQuestionIndex + 1} of {TOTAL_QUESTIONS}
                        </span>
                        <span className="text-gray-400 text-sm">
                            {answers.length} answered
                        </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100}%` }}
                        />
                    </div>
                </div>

                {/* Question Card */}
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-gray-700 mb-6">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-white mb-4">{currentQuestion.text}</h2>
                        {selectedCategory && (
                            <div className="inline-block bg-purple-600/30 border border-purple-500 text-purple-200 px-3 py-1 rounded-full text-sm">
                                {selectedCategory}
                            </div>
                        )}
                    </div>

                    {!currentFeedback ? (
                        <>
                            <StarHelper />

                            <textarea
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder="Type your answer here... Use the STAR method (Situation, Task, Action, Result) for best results."
                                className="w-full h-48 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none mb-4"
                            />

                            <button
                                onClick={handleSubmit}
                                disabled={loading || !answer.trim()}
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-700 disabled:to-gray-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200"
                            >
                                {loading ? 'Evaluating with AI...' : 'Submit Answer'}
                            </button>
                        </>
                    ) : (
                        <div className="space-y-6">
                            {/* Score */}
                            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-center">
                                <div className="text-gray-200 text-sm uppercase tracking-wide mb-2">Your Score</div>
                                <div className="text-5xl font-bold text-white">{currentFeedback.score}/10</div>
                            </div>

                            {/* STAR Compliance */}
                            {currentFeedback.starCompliance && (
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-3">⭐ STAR Method Analysis</h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className={`rounded-lg p-3 ${currentFeedback.starCompliance.situation ? 'bg-green-900/30 border border-green-700' : 'bg-red-900/30 border border-red-700'}`}>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xl">{currentFeedback.starCompliance.situation ? '✅' : '❌'}</span>
                                                <span className={currentFeedback.starCompliance.situation ? 'text-green-300' : 'text-red-300'}>Situation</span>
                                            </div>
                                        </div>
                                        <div className={`rounded-lg p-3 ${currentFeedback.starCompliance.task ? 'bg-green-900/30 border border-green-700' : 'bg-red-900/30 border border-red-700'}`}>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xl">{currentFeedback.starCompliance.task ? '✅' : '❌'}</span>
                                                <span className={currentFeedback.starCompliance.task ? 'text-green-300' : 'text-red-300'}>Task</span>
                                            </div>
                                        </div>
                                        <div className={`rounded-lg p-3 ${currentFeedback.starCompliance.action ? 'bg-green-900/30 border border-green-700' : 'bg-red-900/30 border border-red-700'}`}>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xl">{currentFeedback.starCompliance.action ? '✅' : '❌'}</span>
                                                <span className={currentFeedback.starCompliance.action ? 'text-green-300' : 'text-red-300'}>Action</span>
                                            </div>
                                        </div>
                                        <div className={`rounded-lg p-3 ${currentFeedback.starCompliance.result ? 'bg-green-900/30 border border-green-700' : 'bg-red-900/30 border border-red-700'}`}>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xl">{currentFeedback.starCompliance.result ? '✅' : '❌'}</span>
                                                <span className={currentFeedback.starCompliance.result ? 'text-green-300' : 'text-red-300'}>Result</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tips */}
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-3">💡 Improvement Tips</h3>
                                <ul className="space-y-3">
                                    {currentFeedback.tips.map((tip, idx) => (
                                        <li key={idx} className="flex items-start gap-3 bg-gray-700/50 rounded-lg p-4">
                                            <span className="text-purple-400 font-bold">{idx + 1}.</span>
                                            <span className="text-gray-300">{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button
                                onClick={handleNext}
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors"
                            >
                                {currentQuestionIndex < TOTAL_QUESTIONS - 1 ? 'Next Question →' : 'Finish Interview'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
