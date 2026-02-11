import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ResumeData, extractTextFromPDF, analyzeResumeWithAI, generatePersonalizedQuestions } from '../lib/resumeParser';

export default function ProfilePage() {
    const navigate = useNavigate();
    const [resumeData, setResumeData] = useState<ResumeData | null>(null);
    const [uploading, setUploading] = useState(false);
    const [questionMode, setQuestionMode] = useState<'general' | 'resume-based'>('general');

    useEffect(() => {
        // Load resume data from localStorage
        const saved = localStorage.getItem('resumeData');
        if (saved) {
            setResumeData(JSON.parse(saved));
        }

        const savedMode = localStorage.getItem('questionMode');
        if (savedMode) {
            setQuestionMode(savedMode as 'general' | 'resume-based');
        }
    }, []);

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Validate PDF
        if (file.type !== 'application/pdf') {
            alert('Please upload a PDF file');
            return;
        }

        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            alert('File size must be less than 5MB');
            return;
        }

        setUploading(true);

        try {
            // Extract text from PDF
            const text = await extractTextFromPDF(file);

            // Analyze with AI
            const { skills, experiences } = await analyzeResumeWithAI(text);

            // Generate personalized questions
            const personalizedQuestions = await generatePersonalizedQuestions(skills, experiences);

            const newResumeData: ResumeData = {
                fileName: file.name,
                uploadDate: new Date().toISOString(),
                skills,
                experiences,
                personalizedQuestions
            };

            // Save to localStorage
            localStorage.setItem('resumeData', JSON.stringify(newResumeData));
            setResumeData(newResumeData);
        } catch (error) {
            console.error('Error processing resume:', error);
            alert('Failed to process resume. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const handleModeChange = (mode: 'general' | 'resume-based') => {
        setQuestionMode(mode);
        localStorage.setItem('questionMode', mode);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
            {/* Header */}
            <header className="bg-gray-800/50 backdrop-blur-lg border-b border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-white">👤 Profile</h1>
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
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
                {/* Resume Upload Section */}
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-gray-700">
                    <h2 className="text-2xl font-bold text-white mb-4">📄 Resume Upload</h2>
                    <p className="text-gray-300 mb-6">
                        Upload your resume to get personalized interview questions based on your experience and skills.
                    </p>

                    {!resumeData ? (
                        <div className="border-2 border-dashed border-gray-600 rounded-xl p-12 text-center">
                            <div className="text-6xl mb-4">📎</div>
                            <h3 className="text-xl font-semibold text-white mb-2">Upload Your Resume</h3>
                            <p className="text-gray-400 mb-6">PDF files only, max 5MB</p>
                            <label className="cursor-pointer">
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={handleFileUpload}
                                    className="hidden"
                                    disabled={uploading}
                                />
                                <span className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-lg inline-block transition-all">
                                    {uploading ? 'Processing...' : 'Choose PDF File'}
                                </span>
                            </label>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Resume Info */}
                            <div className="bg-gray-700/50 rounded-lg p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-white mb-1">{resumeData.fileName}</h3>
                                        <p className="text-sm text-gray-400">
                                            Uploaded {new Date(resumeData.uploadDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <label className="cursor-pointer">
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            onChange={handleFileUpload}
                                            className="hidden"
                                            disabled={uploading}
                                        />
                                        <span className="bg-gray-600 hover:bg-gray-500 text-white text-sm font-semibold py-2 px-4 rounded-lg inline-block transition-colors">
                                            {uploading ? 'Processing...' : 'Replace'}
                                        </span>
                                    </label>
                                </div>

                                {/* Skills */}
                                <div className="mb-4">
                                    <h4 className="text-sm font-semibold text-gray-300 mb-2">Skills Detected</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {resumeData.skills.map((skill, idx) => (
                                            <span key={idx} className="bg-blue-600/30 border border-blue-500 text-blue-200 px-3 py-1 rounded-full text-sm">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Experiences */}
                                {resumeData.experiences.length > 0 && (
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Experiences</h4>
                                        <ul className="space-y-2">
                                            {resumeData.experiences.map((exp, idx) => (
                                                <li key={idx} className="text-sm text-gray-400 flex items-start gap-2">
                                                    <span className="text-purple-400">•</span>
                                                    <span>{exp}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>

                            {/* Personalized Questions Preview */}
                            <div className="bg-green-900/20 border border-green-700 rounded-lg p-6">
                                <h4 className="text-lg font-semibold text-green-300 mb-3">
                                    ✨ {resumeData.personalizedQuestions.length} Personalized Questions Generated
                                </h4>
                                <p className="text-sm text-gray-400">
                                    Enable "Resume-Based Questions" mode below to practice with questions tailored to your background.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Question Mode Toggle */}
                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-gray-700">
                    <h2 className="text-2xl font-bold text-white mb-4">🎯 Interview Question Mode</h2>
                    <p className="text-gray-300 mb-6">
                        Choose which type of questions you want to practice with during interviews.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button
                            onClick={() => handleModeChange('general')}
                            className={`p-6 rounded-xl border-2 transition-all ${questionMode === 'general'
                                    ? 'border-blue-500 bg-blue-900/30'
                                    : 'border-gray-600 bg-gray-700/30 hover:border-gray-500'
                                }`}
                        >
                            <div className="text-4xl mb-3">📚</div>
                            <h3 className="text-lg font-semibold text-white mb-2">General Questions</h3>
                            <p className="text-sm text-gray-400">
                                Practice with standard behavioral interview questions across all categories.
                            </p>
                            {questionMode === 'general' && (
                                <div className="mt-3 text-blue-400 font-semibold text-sm">✓ Currently Active</div>
                            )}
                        </button>

                        <button
                            onClick={() => handleModeChange('resume-based')}
                            disabled={!resumeData}
                            className={`p-6 rounded-xl border-2 transition-all ${questionMode === 'resume-based'
                                    ? 'border-purple-500 bg-purple-900/30'
                                    : resumeData
                                        ? 'border-gray-600 bg-gray-700/30 hover:border-gray-500'
                                        : 'border-gray-700 bg-gray-800/30 opacity-50 cursor-not-allowed'
                                }`}
                        >
                            <div className="text-4xl mb-3">✨</div>
                            <h3 className="text-lg font-semibold text-white mb-2">Resume-Based Questions</h3>
                            <p className="text-sm text-gray-400">
                                {resumeData
                                    ? 'Practice with questions personalized to your resume and experience.'
                                    : 'Upload your resume to unlock personalized questions.'}
                            </p>
                            {questionMode === 'resume-based' && (
                                <div className="mt-3 text-purple-400 font-semibold text-sm">✓ Currently Active</div>
                            )}
                        </button>
                    </div>
                </div>

                {/* Action Button */}
                <div className="text-center">
                    <button
                        onClick={() => navigate('/interview')}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-xl font-bold py-4 px-12 rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-200"
                    >
                        Start Interview with {questionMode === 'general' ? 'General' : 'Resume-Based'} Questions →
                    </button>
                </div>
            </main>
        </div>
    );
}
