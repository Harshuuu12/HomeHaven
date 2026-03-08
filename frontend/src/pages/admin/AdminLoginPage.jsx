import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiLock, FiMail, FiEye, FiEyeOff, FiShield, FiAlertTriangle } from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import useAuthStore from '../../store/authStore';

export default function AdminLoginPage() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/admin';

    // Clear any existing user session when entering the admin portal
    React.useEffect(() => {
        logout();
    }, [logout]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const result = await login(form);
        setLoading(false);
        if (result.success) {
            console.log('Login Result SUCCESS:', result);
            const userState = useAuthStore.getState().user;
            console.log('User Role after success:', userState?.role);
            toast.success('System Override Successful. Access Granted.');
            navigate(from, { replace: true });
        } else {
            toast.error(result.message || 'Access Denied: Invalid Credentials');
        }
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden font-mono">
            {/* Background Grid & Scanline */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <motion.div
                animate={{ top: ['-10%', '110%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-px bg-primary-500/50 shadow-[0_0_15px_rgba(59,61,245,0.8)] z-1"
            />

            {/* Glowing Orbs */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary-600/10 blur-[100px] rounded-full" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent-500/10 blur-[100px] rounded-full" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-[420px] relative z-10"
            >
                {/* Header Section */}
                <div className="mb-10 text-center">
                    <motion.div
                        initial={{ rotate: -10 }}
                        animate={{ rotate: 0 }}
                        className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-dark-300 border border-white/10 shadow-2xl mb-6 relative group"
                    >
                        <FiShield className="text-primary-500 w-10 h-10 transition-transform group-hover:scale-110" />
                        <div className="absolute inset-0 border border-primary-500/50 rounded-3xl animate-pulse" />
                    </motion.div>
                    <h1 className="text-3xl font-bold text-white tracking-tighter uppercase mb-2">Admin Portal</h1>
                    <div className="flex items-center justify-center gap-2 text-xs text-gray-500 uppercase tracking-widest">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        Secure Terminal v4.0.2
                    </div>
                </div>

                {/* Main Auth Card */}
                <div className="bg-dark-300/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-10 shadow-3xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent" />

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-primary-500 uppercase tracking-[0.2em] ml-1">Identity Vector</label>
                            <div className="relative group">
                                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-primary-500" />
                                <input
                                    type="email"
                                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-primary-500/50 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none"
                                    placeholder="USER_ID@DOMAIN"
                                    value={form.email}
                                    onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-primary-500 uppercase tracking-[0.2em] ml-1">Encrypted Hash</label>
                            <div className="relative group">
                                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-primary-500" />
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-12 text-white placeholder:text-gray-700 focus:outline-none focus:border-primary-500/50 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none"
                                    placeholder="••••••••"
                                    value={form.password}
                                    onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white transition-colors"
                                >
                                    {showPass ? <FiEyeOff /> : <FiEye />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary-900/20 transition-all active:scale-[0.98] disabled:opacity-50 overflow-hidden relative group"
                        >
                            <span className="relative z-10">
                                {loading ? 'BYPASSING SECURITY...' : 'EXECUTE LOGIN'}
                            </span>
                            <motion.div
                                animate={{ x: ['-100%', '100%'] }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-0 bg-white/10 -skew-x-12 translate-x-[-100%]"
                            />
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
                        <div className="flex items-center gap-2 text-[10px] text-gray-600 uppercase tracking-widest font-bold">
                            <FiAlertTriangle className="text-amber-500" /> Administrative Area
                        </div>
                    </div>
                </div>

                {/* Footer Deco */}
                <div className="mt-8 text-center text-gray-700 text-[10px] uppercase tracking-[0.3em]">
                    [ Encryption: AES-256-GCM ]
                </div>
            </motion.div>
        </div>
    );
}
