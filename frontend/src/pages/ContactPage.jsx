import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => { setLoading(false); toast.success('Message sent! We\'ll respond within 24 hours.'); setForm({ name: '', email: '', subject: '', message: '' }); }, 1500);
    };

    return (
        <div className="pt-16 min-h-screen bg-gray-50 dark:bg-dark-400">
            <div className="bg-gradient-to-br from-primary-700 to-primary-900 py-16 text-center">
                <h1 className="font-display text-4xl font-bold text-white mb-3">Get in Touch</h1>
                <p className="text-primary-100">We're here to help with all your real estate needs</p>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Info */}
                    <div className="space-y-6">
                        {[
                            { icon: <FiMail className="text-primary-500 w-5 h-5" />, title: 'Email', value: 'support@homehaven.in', href: 'mailto:support@homehaven.in' },
                            { icon: <FiPhone className="text-primary-500 w-5 h-5" />, title: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
                            { icon: <FiMapPin className="text-primary-500 w-5 h-5" />, title: 'Office', value: 'BKC, Mumbai, Maharashtra 400051', href: null },
                        ].map(c => (
                            <div key={c.title} className="card p-5 flex gap-4 items-start">
                                <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">{c.icon}</div>
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-white text-sm mb-0.5">{c.title}</p>
                                    {c.href ? <a href={c.href} className="text-gray-500 dark:text-gray-400 text-sm hover:text-primary-600 transition-colors">{c.value}</a> : <p className="text-gray-500 dark:text-gray-400 text-sm">{c.value}</p>}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-2">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
                            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-6">Send a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Name</label>
                                        <input type="text" className="input-field" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Email</label>
                                        <input type="email" className="input-field" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Subject</label>
                                    <input type="text" className="input-field" placeholder="How can we help?" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Message</label>
                                    <textarea className="input-field resize-none" rows={5} placeholder="Tell us more..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required />
                                </div>
                                <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
                                    <FiSend /> {loading ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
