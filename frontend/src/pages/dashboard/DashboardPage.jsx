import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { FiHeart, FiCalendar, FiCreditCard, FiArrowRight, FiHome } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { bookingsAPI, usersAPI, paymentsAPI } from '../../services/api';

export default function DashboardPage() {
    const { user } = useAuthStore();
    const { data: favData } = useQuery({ queryKey: ['favorites'], queryFn: () => usersAPI.getFavorites().then(r => r.data.properties) });
    const { data: bookData } = useQuery({ queryKey: ['bookings'], queryFn: () => bookingsAPI.getAll().then(r => r.data.bookings) });
    const { data: payData } = useQuery({ queryKey: ['payments'], queryFn: () => paymentsAPI.getAll().then(r => r.data.payments) });

    const stats = [
        { icon: <FiHeart />, label: 'Saved Properties', value: favData?.length || 0, color: 'text-red-500 bg-red-50 dark:bg-red-900/20', to: '/dashboard/favorites' },
        { icon: <FiCalendar />, label: 'My Bookings', value: bookData?.length || 0, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20', to: '/dashboard/bookings' },
        { icon: <FiCreditCard />, label: 'Payments', value: payData?.length || 0, color: 'text-green-500 bg-green-50 dark:bg-green-900/20', to: '/dashboard/payments' },
    ];

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
                        Good day, {user?.name?.split(' ')[0]}! 👋
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Here's your activity overview</p>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {stats.map(s => (
                        <Link key={s.label} to={s.to} className="card p-5 hover:shadow-card-hover transition-shadow">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${s.color}`}>{s.icon}</div>
                                <div>
                                    <div className="text-2xl font-display font-bold text-gray-900 dark:text-white">{s.value}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">{s.label}</div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Recent Bookings */}
                <div className="card p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-semibold text-gray-900 dark:text-white">Recent Bookings</h2>
                        <Link to="/dashboard/bookings" className="text-xs text-primary-500 hover:text-primary-700 flex items-center gap-1">View All <FiArrowRight className="w-3 h-3" /></Link>
                    </div>
                    {bookData?.slice(0, 3).length ? (
                        bookData.slice(0, 3).map(b => (
                            <div key={b._id} className="flex items-center gap-3 py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
                                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                                    <img src={b.property?.images?.[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=100&q=60'} className="w-full h-full object-cover" alt="" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{b.property?.title}</p>
                                    <p className="text-xs text-gray-400">{new Date(b.visitDate).toLocaleDateString()} · {b.visitTime}</p>
                                </div>
                                <span className={`badge ${b.status === 'confirmed' ? 'badge-green' :
                                        b.status === 'cancelled' ? 'badge-red' :
                                            b.status === 'completed' ? 'badge-blue' : 'badge-amber'
                                    } capitalize`}>{b.status}</span>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-8 text-gray-400">
                            <FiCalendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">No bookings yet. <Link to="/properties" className="text-primary-500 hover:underline">Browse properties</Link></p>
                        </div>
                    )}
                </div>

                {/* Explore CTA */}
                <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-display font-bold text-lg mb-1">Find Your Next Property</h3>
                            <p className="text-primary-100 text-sm">Thousands of listings waiting for you</p>
                        </div>
                        <Link to="/properties" className="bg-white text-primary-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-primary-50 transition-colors text-sm flex items-center gap-2 flex-shrink-0">
                            <FiHome /> Browse <FiArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
