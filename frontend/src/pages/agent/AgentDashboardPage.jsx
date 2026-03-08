import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { FiPlusCircle, FiHome, FiCalendar, FiMessageSquare } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';
import { propertiesAPI, bookingsAPI } from '../../services/api';

export default function AgentDashboardPage() {
    const { user } = useAuthStore();
    const { data: props } = useQuery({ queryKey: ['my-properties'], queryFn: () => propertiesAPI.getAll({ agent: user?._id, limit: 100 }).then(r => r.data) });
    const { data: books } = useQuery({ queryKey: ['agent-bookings'], queryFn: () => bookingsAPI.getAll().then(r => r.data.bookings) });

    const agentProps = props?.properties || [];
    const agentBooks = books || [];
    const pendingCount = agentProps.filter(p => p.status === 'pending').length;
    const approvedCount = agentProps.filter(p => p.status === 'approved').length;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-400 pt-16 pb-12">
            <div className="max-w-5xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Agent Dashboard</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Welcome back, {user?.name?.split(' ')[0]}!</p>
                    </div>
                    <Link to="/agent/add-property" className="btn-primary flex items-center gap-2"><FiPlusCircle /> Add Property</Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total Listings', value: agentProps.length, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20', icon: <FiHome /> },
                        { label: 'Approved', value: approvedCount, color: 'text-green-500 bg-green-50 dark:bg-green-900/20', icon: <FiHome /> },
                        { label: 'Pending Review', value: pendingCount, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20', icon: <FiHome /> },
                        { label: 'Bookings', value: agentBooks.length, color: 'text-purple-500 bg-purple-50 dark:bg-purple-900/20', icon: <FiCalendar /> },
                    ].map(s => (
                        <div key={s.label} className="card p-5">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color} mb-3`}>{s.icon}</div>
                            <div className="font-display font-bold text-2xl text-gray-900 dark:text-white">{s.value}</div>
                            <div className="text-xs text-gray-400">{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Quick Links */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link to="/agent/properties" className="card p-5 hover:shadow-card-hover transition-shadow flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex items-center justify-center"><FiHome className="w-6 h-6" /></div>
                        <div><div className="font-semibold text-gray-900 dark:text-white">My Listings</div><div className="text-xs text-gray-400">Manage properties</div></div>
                    </Link>
                    <Link to="/agent/add-property" className="card p-5 hover:shadow-card-hover transition-shadow flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 flex items-center justify-center"><FiPlusCircle className="w-6 h-6" /></div>
                        <div><div className="font-semibold text-gray-900 dark:text-white">Add Property</div><div className="text-xs text-gray-400">List a new property</div></div>
                    </Link>
                    <Link to="/agent/inquiries" className="card p-5 hover:shadow-card-hover transition-shadow flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center"><FiMessageSquare className="w-6 h-6" /></div>
                        <div><div className="font-semibold text-gray-900 dark:text-white">Bookings</div><div className="text-xs text-gray-400">View visit requests</div></div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
