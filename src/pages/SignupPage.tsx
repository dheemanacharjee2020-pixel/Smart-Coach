import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signUp } from '../lib/supabase';
import AuthForm from '../components/AuthForm';

export default function SignupPage() {
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSignup = async (email: string, password: string) => {
        const { error } = await signUp(email, password);
        if (error) {
            setError(error.message);
        } else {
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Get Started</h1>
                    <p className="text-gray-400">Create an account to start practicing interviews</p>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-gray-700">
                    <AuthForm mode="signup" onSubmit={handleSignup} error={error} />

                    <div className="mt-6 text-center">
                        <p className="text-gray-400">
                            Already have an account?{' '}
                            <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
