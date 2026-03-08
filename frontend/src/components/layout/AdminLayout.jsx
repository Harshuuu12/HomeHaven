import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FiGrid, FiUsers, FiHome, FiCreditCard,
    FiMenu, FiX, FiLogOut,
} from 'react-icons/fi';
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import useAuthStore from '../../store/authStore';

const adminLinks = [
    { to: '/admin', icon: <FiGrid />, label: 'Dashboard', end: true },
    { to: '/admin/users', icon: <FiUsers />, label: 'Users' },
    { to: '/admin/properties', icon: <FiHome />, label: 'Properties' },
    { to: '/admin/payments', icon: <FiCreditCard />, label: 'Payments' },
];

export default function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => { logout(); navigate('/'); };

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-dark-400 overflow-hidden">
            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: sidebarOpen ? 240 : 72 }}
                transition={{ duration: 0.2 }}
                className="bg-dark-400 flex flex-col overflow-hidden shadow-xl flex-shrink-0"
            >
                {/* Logo */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
                    {sidebarOpen && (
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
                                <HiOutlineBuildingOffice2 className="text-white w-4 h-4" />
                            </div>
                            <span className="font-display font-bold text-base text-white">HomeHaven</span>
                        </Link>
                    )}
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-dark-300 transition-colors ml-auto"
                    >
                        {sidebarOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Nav */}
                <nav className="flex-1 py-4 space-y-1 px-2">
                    {adminLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${isActive
                                    ? 'bg-primary-600 text-white shadow-md'
                                    : 'text-gray-400 hover:bg-dark-300 hover:text-white'
                                }`
                            }
                        >
                            <span className="text-lg flex-shrink-0">{link.icon}</span>
                            {sidebarOpen && <span className="text-sm font-medium">{link.label}</span>}
                        </NavLink>
                    ))}
                </nav>

                {/* User */}
                <div className="border-t border-gray-800 p-3">
                    <div className="flex items-center gap-3 px-2 py-2">
                        <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                            {user?.name?.[0]?.toUpperCase()}
                        </div>
                        {sidebarOpen && (
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                                <p className="text-xs text-gray-500 truncate">Admin</p>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={handleLogout}
                        className="mt-2 w-full flex items-center gap-3 px-3 py-2 rounded-xl text-red-400 hover:bg-red-900/20 transition-colors text-sm"
                    >
                        <FiLogOut className="flex-shrink-0" />
                        {sidebarOpen && 'Logout'}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <main className="flex-1 overflow-y-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
