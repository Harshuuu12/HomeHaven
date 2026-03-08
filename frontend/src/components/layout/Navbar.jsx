import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiHome, FiSearch, FiUser, FiHeart, FiMenu, FiX,
    FiSun, FiMoon, FiLogOut, FiSettings, FiList, FiGrid,
} from 'react-icons/fi';
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import useAuthStore from '../../store/authStore';
import useThemeStore from '../../store/themeStore';

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/properties', label: 'Properties' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
    { to: '/blog', label: 'Blog' },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const { isAuthenticated, user, logout } = useAuthStore();
    const { theme, toggleTheme } = useThemeStore();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
        setUserMenuOpen(false);
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-white/95 dark:bg-dark-400/95 backdrop-blur-md shadow-md border-b border-gray-100 dark:border-gray-800'
                : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-400 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                            <HiOutlineBuildingOffice2 className="text-white w-5 h-5" />
                        </div>
                        <span className="font-display font-bold text-xl text-gray-900 dark:text-white">
                            Home<span className="text-primary-600">Haven</span>
                        </span>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === '/'}
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${isActive
                                        ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                                        : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-dark-200'
                                    }`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3">
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
                        </button>

                        {isAuthenticated ? (
                            <div className="relative">
                                <button
                                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
                                >
                                    {user?.avatar ? (
                                        <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-500" />
                                    ) : (
                                        <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold text-sm">
                                            {user?.name?.[0]?.toUpperCase()}
                                        </div>
                                    )}
                                    <span className="hidden md:block text-sm font-medium text-gray-800 dark:text-gray-200 max-w-[100px] truncate">
                                        {user?.name}
                                    </span>
                                </button>

                                <AnimatePresence>
                                    {userMenuOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -8, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -8, scale: 0.95 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute right-0 top-12 w-52 bg-white dark:bg-dark-200 rounded-2xl shadow-card border border-gray-100 dark:border-gray-700 py-2 overflow-hidden"
                                        >
                                            <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                                                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name}</p>
                                                <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                                            </div>
                                            <MenuItem icon={<FiGrid />} to="/dashboard" label="Dashboard" onClick={() => setUserMenuOpen(false)} />
                                            <MenuItem icon={<FiHeart />} to="/dashboard/favorites" label="Saved" onClick={() => setUserMenuOpen(false)} />
                                            {(user?.role === 'agent' || user?.role === 'admin') && (
                                                <MenuItem icon={<FiList />} to="/agent" label="Agent Panel" onClick={() => setUserMenuOpen(false)} />
                                            )}
                                            {user?.role === 'admin' && (
                                                <MenuItem icon={<FiSettings />} to="/admin" label="Admin Panel" onClick={() => setUserMenuOpen(false)} />
                                            )}
                                            <MenuItem icon={<FiSettings />} to="/dashboard/profile" label="Profile" onClick={() => setUserMenuOpen(false)} />
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                                            >
                                                <FiLogOut className="w-4 h-4" /> Logout
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <div className="hidden md:flex items-center gap-2">
                                <Link to="/auth/login" className="btn-secondary py-2 px-4 text-sm">Sign In</Link>
                                <Link to="/auth/register" className="btn-primary py-2 px-4 text-sm">Get Started</Link>
                            </div>
                        )}

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden bg-white dark:bg-dark-400 border-t border-gray-100 dark:border-gray-800 px-4 pb-4"
                    >
                        <div className="pt-3 space-y-1">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    end={link.to === '/'}
                                    onClick={() => setMobileOpen(false)}
                                    className={({ isActive }) =>
                                        `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive
                                            ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-300'
                                        }`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            ))}
                            {!isAuthenticated && (
                                <div className="flex gap-2 pt-2">
                                    <Link to="/auth/login" onClick={() => setMobileOpen(false)} className="flex-1 btn-secondary py-2.5 text-sm text-center">Sign In</Link>
                                    <Link to="/auth/register" onClick={() => setMobileOpen(false)} className="flex-1 btn-primary py-2.5 text-sm text-center">Sign Up</Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

function MenuItem({ icon, to, label, onClick }) {
    return (
        <Link
            to={to}
            onClick={onClick}
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-100 transition-colors"
        >
            <span className="text-gray-400 dark:text-gray-500">{icon}</span>
            {label}
        </Link>
    );
}
