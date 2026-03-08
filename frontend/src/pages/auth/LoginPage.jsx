import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import { toast } from 'react-hot-toast';
import useAuthStore from '../../store/authStore';
import { authAPI } from '../../services/api';

export default function LoginPage() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const from = new URLSearchParams(location.search).get('from') || '/dashboard';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const result = await login(form);
        setLoading(false);
        if (result.success) {
            toast.success('Welcome back!');
            navigate(from, { replace: true });
        } else {
            toast.error(result.message);
        }
    };

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-dark-400">
            {/* Left panel - Image */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 to-dark-400/60" />
                <div className="relative z-10 flex flex-col justify-between p-12">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                            <HiOutlineBuildingOffice2 className="text-white w-5 h-5" />
                        </div>
                        <span className="font-display font-bold text-xl text-white">HomeHaven</span>
                    </Link>
                    <div>
                        <h2 className="font-display text-3xl font-bold text-white mb-4">Find Your Perfect Home</h2>
                        <p className="text-white/70 leading-relaxed">Join thousands of happy homeowners who found their dream property on HomeHaven.</p>
                    </div>
                </div>
            </div>

            {/* Right panel - Form */}
            <div className="flex-1 flex items-center justify-center p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="mb-8 text-center lg:text-left">
                        <Link to="/" className="lg:hidden flex items-center gap-2 justify-center mb-6">
                            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                                <HiOutlineBuildingOffice2 className="text-white w-4 h-4" />
                            </div>
                            <span className="font-display font-bold text-lg">Home<span className="text-primary-600">Haven</span></span>
                        </Link>
                        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back</h1>
                        <p className="text-gray-500 dark:text-gray-400">Sign in to your HomeHaven account</p>
                    </div>

                    {/* Google Sign In */}
                    <button
                        onClick={() => authAPI.googleLogin()}
                        className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-200 hover:bg-gray-50 dark:hover:bg-dark-100 transition-colors text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm mb-4"
                    >
                        <FcGoogle className="w-5 h-5" />
                        Continue with Google
                    </button>

                    <div className="relative flex items-center gap-3 mb-4">
                        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
                        <span className="text-xs text-gray-400">or</span>
                        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Email</label>
                            <div className="relative">
                                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="email"
                                    className="input-field pl-10"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Password</label>
                            <div className="relative">
                                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    className="input-field pl-10 pr-10"
                                    placeholder="••••••••"
                                    value={form.password}
                                    onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
                                    required
                                />
                                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                    {showPass ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                    Signing in...
                                </span>
                            ) : 'Sign In'}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-5">
                        Don't have an account?{' '}
                        <Link to="/auth/register" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">Create one →</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
