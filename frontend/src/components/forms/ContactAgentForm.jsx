import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import useAuthStore from '../../store/authStore';

export default function ContactAgentForm({ propertyId, agentId }) {
    const { user, isAuthenticated } = useAuthStore();
    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        message: '',
    });
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) { toast.error('Please login to contact agent'); return; }
        setLoading(true);
        // Simulate email send (backend would send email via nodemailer)
        setTimeout(() => {
            setLoading(false);
            setSent(true);
            toast.success('Message sent to agent!');
        }, 1200);
    };

    if (sent) return (
        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 text-center">
            <div className="text-3xl mb-2">✅</div>
            <p className="text-green-700 dark:text-green-300 font-semibold text-sm">Message sent!</p>
            <p className="text-green-600 dark:text-green-400 text-xs mt-1">The agent will contact you shortly.</p>
        </div>
    );

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-sm">Send a Message</h4>
            <input type="text" placeholder="Your name" className="input-field text-sm py-2.5" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
            <input type="email" placeholder="Your email" className="input-field text-sm py-2.5" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
            <input type="tel" placeholder="Phone number" className="input-field text-sm py-2.5" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            <textarea
                className="input-field text-sm resize-none"
                rows={3}
                placeholder="I'm interested in this property..."
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                required
            />
            <button type="submit" disabled={loading} className="btn-secondary w-full flex items-center justify-center gap-2 text-sm py-2.5">
                <FiSend /> {loading ? 'Sending...' : 'Send Message'}
            </button>
        </form>
    );
}
