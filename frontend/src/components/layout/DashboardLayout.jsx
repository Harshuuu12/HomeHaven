import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { FiGrid, FiHeart, FiCalendar, FiCreditCard, FiUser } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';

const dashboardLinks = [
    { to: '/dashboard', icon: <FiGrid />, label: 'Overview', end: true },
    { to: '/dashboard/favorites', icon: <FiHeart />, label: 'Saved Properties' },
    { to: '/dashboard/bookings', icon: <FiCalendar />, label: 'My Bookings' },
    { to: '/dashboard/payments', icon: <FiCreditCard />, label: 'Payments' },
    { to: '/dashboard/profile', icon: <FiUser />, label: 'Profile' },
];

export default function DashboardLayout({ children }) {
    const { user } = useAuthStore();
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-400 pt-16">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex gap-6">
                    {/* Sidebar */}
                    <aside className="hidden md:block w-60 flex-shrink-0">
                        {/* User info */}
                        <div className="card p-5 mb-4">
                            <div className="flex items-center gap-3">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-xl object-cover" />
                                ) : (
                                    <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-lg">
                                        {user?.name?.[0]?.toUpperCase()}
                                    </div>
                                )}
                                <div className="min-w-0">
                                    <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">{user?.name}</p>
                                    <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
                                </div>
                            </div>
                        </div>
                        {/* Nav */}
                        <nav className="card p-2 space-y-0.5">
                            {dashboardLinks.map(l => (
                                <NavLink key={l.to} to={l.to} end={l.end}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive
                                            ? 'bg-primary-600 text-white shadow-sm'
                                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-300 hover:text-gray-900 dark:hover:text-white'
                                        }`
                                    }
                                >
                                    <span className="text-base">{l.icon}</span> {l.label}
                                </NavLink>
                            ))}
                            {(user?.role === 'agent' || user?.role === 'admin') && (
                                <Link to="/agent" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-300 hover:text-gray-900 dark:hover:text-white transition-colors mt-2 border-t border-gray-100 dark:border-gray-700">
                                    Agent Panel →
                                </Link>
                            )}
                        </nav>
                    </aside>
                    {/* Content */}
                    <main className="flex-1 min-w-0">{children}</main>
                </div>
            </div>
        </div>
    );
}
