import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShield, FiUsers, FiHome, FiAward } from 'react-icons/fi';

const values = [
    { icon: <FiShield />, title: 'Trusted', desc: 'All agents and listings are verified for your safety.' },
    { icon: <FiUsers />, title: 'Community', desc: 'Built by a team passionate about helping people find homes.' },
    { icon: <FiHome />, title: 'Transparency', desc: 'No hidden fees. Clear, honest pricing on every listing.' },
    { icon: <FiAward />, title: 'Excellence', desc: 'Award-winning customer service available 7 days a week.' },
];

const team = [
    { name: 'Harsh Sharma', role: 'CEO & Co-Founder', avatar: 'frontend/public/assets/team/harsh.jpg' },
    { name: 'Manish Moriya', role: 'Head of Product', avatar: 'frontend/public/assets/team/manish.jpg' },
    { name: 'Prince Talaviya', role: 'Lead Engineer', avatar: 'frontend/public/assets/team/prince.jpg' },
    { name: 'Ankush Purohit', role: 'Head of Marketing', avatar: 'frontend/public/assets/team/ankush.jpg' },
];

export default function AboutPage() {
    return (
        <div className="pt-16">
            {/* Hero */}
            <section className="relative bg-gradient-to-br from-primary-700 to-primary-900 py-24 text-center overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1920&q=20')] bg-cover" />
                <div className="relative max-w-3xl mx-auto px-4">
                    <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">About HomeHaven</h1>
                    <p className="text-primary-100 text-lg">India's most trusted real estate platform, matching people with their perfect homes since 2020.</p>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 bg-white dark:bg-dark-400">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="section-title text-center mb-4">Our Values</h2>
                    <p className="section-subtitle text-center mb-12">What drives us every day</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map(v => (
                            <motion.div key={v.title} whileHover={{ y: -4 }} className="card p-6 text-center">
                                <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-xl flex items-center justify-center text-xl mx-auto mb-4">{v.icon}</div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{v.title}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 bg-gray-50 dark:bg-dark-300">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="section-title mb-4">Meet the Team</h2>
                    <p className="section-subtitle mb-12">Passionate people building the future of real estate</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {team.map(t => (
                            <div key={t.name} className="card p-5 text-center">
                                <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-2xl object-cover mx-auto mb-3 ring-2 ring-primary-100" />
                                <p className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</p>
                                <p className="text-xs text-gray-400">{t.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-primary-600">
                <div className="max-w-2xl mx-auto text-center px-4">
                    <h2 className="font-display text-3xl font-bold text-white mb-4">Ready to Find Your Home?</h2>
                    <Link to="/properties" className="bg-white text-primary-700 font-bold px-8 py-3 rounded-xl hover:bg-primary-50 transition-colors inline-block">Browse Properties</Link>
                </div>
            </section>
        </div>
    );
}
