import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const footerSections = [
    {
        title: 'Company',
        links: [
            { label: 'About Us', to: '/about' },
            { label: 'Blog', to: '/blog' },
            { label: 'Careers', to: '#' },
            { label: 'Contact', to: '/contact' },
        ],
    },
    {
        title: 'Properties',
        links: [
            { label: 'Buy', to: '/properties?type=buy' },
            { label: 'Rent', to: '/properties?type=rent' },
            { label: 'Commercial', to: '/properties?type=commercial' },
            { label: 'New Listings', to: '/properties' },
        ],
    },
    {
        title: 'Account',
        links: [
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Saved', to: '/dashboard/favorites' },
            { label: 'Bookings', to: '/dashboard/bookings' },
            { label: 'Admin Panel', to: '/admin' },
            { label: 'List Property', to: '/auth/register' },
        ],
    },
];

const socials = [
    { icon: <FiFacebook />, href: '#', label: 'Facebook' },
    { icon: <FiTwitter />, href: '#', label: 'Twitter' },
    { icon: <FiInstagram />, href: '#', label: 'Instagram' },
    { icon: <FiLinkedin />, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
    return (
        <footer className="bg-dark-400 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-5">
                            <div className="w-9 h-9 bg-gradient-to-br from-primary-600 to-primary-400 rounded-xl flex items-center justify-center shadow">
                                <HiOutlineBuildingOffice2 className="text-white w-5 h-5" />
                            </div>
                            <span className="font-display font-bold text-xl text-white">
                                Home<span className="text-primary-400">Haven</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                            Your trusted partner in finding the perfect property. Discover homes, invest wisely, and live beautifully.
                        </p>
                        <div className="space-y-2 text-sm text-gray-400">
                            <div className="flex items-center gap-2"><FiMail className="text-primary-400" /> support@homehaven.in</div>
                            <div className="flex items-center gap-2"><FiPhone className="text-primary-400" /> +91 98765 43210</div>
                            <div className="flex items-center gap-2"><FiMapPin className="text-primary-400" /> Mumbai, Maharashtra, India</div>
                        </div>
                        <div className="flex gap-3 mt-6">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className="w-9 h-9 rounded-lg bg-dark-300 hover:bg-primary-600 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Nav Sections */}
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{section.title}</h3>
                            <ul className="space-y-2.5">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            to={link.to}
                                            className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm text-center sm:text-left">
                        © {new Date().getFullYear()} HomeHaven. All rights reserved.
                    </p>
                    <div className="flex gap-4 text-sm text-gray-500">
                        <Link to="#" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
                        <Link to="#" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
                        <Link to="#" className="hover:text-gray-300 transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
