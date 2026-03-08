import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import { toast } from 'react-hot-toast';
import useAuthStore from '../../store/authStore';
import { authAPI } from '../../services/api';

export default function RegisterPage() {
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const { register } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
        setLoading(true);
        const result = await register(form);
        setLoading(false);
        if (result.success) {
            toast.success('Account created! Welcome to HomeHaven 🏠');
            navigate('/dashboard');
        } else {
            toast.error(result.message);
        }
    };

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-dark-400">
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200&q=80')" }} />
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 to-dark-400/60" />
                <div className="relative z-10 flex flex-col justify-between p-12">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                            <HiOutlineBuildingOffice2 className="text-white w-5 h-5" />
                        </div>
                        <span className="font-display font-bold text-xl text-white">HomeHaven</span>
                    </Link>
                    <blockquote>
                        <p className="font-display text-2xl font-bold text-white mb-3">"Join India's Largest Real Estate Community"</p>
                        <p className="text-white/70 text-sm">Thousands of verified properties. Real agents. Real results.</p>
                    </blockquote>
                </div>
            </div>

            <div className="flex-1 flex items-center justify-center p-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
                    <div className="mb-8">
                        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Account</h1>
                        <p className="text-gray-500 dark:text-gray-400">Join HomeHaven and find your dream home</p>
                    </div>

                    <button
                        onClick={() => authAPI.googleLogin()}
                        className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-200 hover:bg-gray-50 dark:hover:bg-dark-100 transition-colors text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm mb-4"
                    >
                        <FcGoogle className="w-5 h-5" /> Continue with Google
                    </button>

                    <div className="flex items-center gap-3 mb-4">
                        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
                        <span className="text-xs text-gray-400">or</span>
                        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Full Name</label>
                            <div className="relative">
                                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input type="text" className="input-field pl-10" placeholder="John Doe" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Email</label>
                            <div className="relative">
                                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input type="email" className="input-field pl-10" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Password</label>
                            <div className="relative">
                                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input type={showPass ? 'text' : 'password'} className="input-field pl-10 pr-10" placeholder="Min 6 characters" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
                                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                                    {showPass ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Role */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">I want to</label>
                            <div className="grid grid-cols-2 gap-3">
                                {[{ value: 'user', label: '🏠 Buy / Rent' }, { value: 'agent', label: '🏢 List Properties' }].map(o => (
                                    <button
                                        key={o.value}
                                        type="button"
                                        onClick={() => setForm(f => ({ ...f, role: o.value }))}
                                        className={`py-3 rounded-xl border text-sm font-medium transition-all ${form.role === o.value
                                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                                                : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400'
                                            }`}
                                    >
                                        {o.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
                            {loading ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Creating...</span> : 'Create Account'}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-5">
                        Already have an account? <Link to="/auth/login" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">Sign in →</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
