import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { useQuery } from '@tanstack/react-query';
import { FiArrowRight, FiShield, FiStar, FiTrendingUp, FiHome, FiSearch, FiKey } from 'react-icons/fi';
import { HiBuildingOffice2, HiOutlineHome, HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import SearchBar from '../components/ui/SearchBar';
import PropertyCard from '../components/ui/PropertyCard';
import { PropertyCardSkeleton } from '../components/ui/Skeleton';
import { propertiesAPI } from '../services/api';

const categories = [
    { icon: <HiOutlineHome className="w-8 h-8" />, label: 'Buy', description: 'Find your forever home', to: '/properties?type=buy', color: 'from-blue-500 to-primary-600', count: '2.4k+' },
    { icon: <FiKey className="w-8 h-8" />, label: 'Rent', description: 'Flexible rental options', to: '/properties?type=rent', color: 'from-green-500 to-teal-600', count: '1.8k+' },
    { icon: <HiBuildingOffice2 className="w-8 h-8" />, label: 'Commercial', description: 'Grow your business', to: '/properties?type=commercial', color: 'from-orange-500 to-accent-600', count: '900+' },
];

const steps = [
    { icon: <FiSearch className="w-7 h-7" />, step: '01', title: 'Search Property', desc: 'Browse thousands of verified listings with smart filters.' },
    { icon: <FiHome className="w-7 h-7" />, step: '02', title: 'Book a Visit', desc: 'Schedule a visit at your convenience with one click.' },
    { icon: <FiKey className="w-7 h-7" />, step: '03', title: 'Get the Keys', desc: 'Complete the process securely and move into your new home.' },
];

const testimonials = [
    { name: 'Priya Sharma', role: 'Home Buyer', avatar: 'https://i.pravatar.cc/100?img=1', comment: 'HomeHaven made finding my dream home so easy. The search filters are incredible and the team is very helpful!', rating: 5, location: 'Mumbai' },
    { name: 'Rajesh Mehta', role: 'Property Investor', avatar: 'https://i.pravatar.cc/100?img=2', comment: 'Best platform for real estate in India. Found 3 investment properties through HomeHaven in just one month!', rating: 5, location: 'Pune' },
    { name: 'Ananya Kapoor', role: 'First-time Buyer', avatar: 'https://i.pravatar.cc/100?img=3', comment: 'Seamless experience from search to booking. The virtual tours saved me so much time.', rating: 5, location: 'Bangalore' },
];

const stats = [
    { value: '50k+', label: 'Properties Listed' },
    { value: '12k+', label: 'Happy Clients' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '15+', label: 'Cities Covered' },
];

function AnimatedSection({ children, className = '' }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-50px' });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export default function HomePage() {
    const { data, isLoading } = useQuery({
        queryKey: ['featured-properties'],
        queryFn: () => propertiesAPI.getFeatured().then(r => r.data.properties),
    });

    const featuredProperties = data || [];

    return (
        <div className="overflow-hidden">
            {/* ─── HERO ────────────────────────────────────────────────── */}
            <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-400 via-dark-300 to-primary-950 overflow-hidden">
                {/* Background image */}
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80')" }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-dark-400/60 via-dark-400/40 to-dark-400/80" />

                {/* Floating shapes */}
                <div className="absolute top-20 right-20 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl animate-spin-slow" />
                <div className="absolute bottom-20 left-20 w-60 h-60 bg-accent-500/10 rounded-full blur-3xl" />

                <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-flex items-center gap-2 bg-primary-600/20 border border-primary-500/30 text-primary-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
                            <FiTrendingUp className="w-4 h-4" /> #1 Real Estate Platform in India
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
                    >
                        Find Your Perfect{' '}
                        <span className="gradient-text">Dream Home</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        Discover thousands of verified properties across India. Buy, rent, or invest — your dream home is just a search away.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="mb-12"
                    >
                        <SearchBar hero />
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6"
                    >
                        {stats.map((s) => (
                            <div key={s.label} className="text-center">
                                <div className="text-3xl font-display font-bold text-white">{s.value}</div>
                                <div className="text-gray-400 text-sm">{s.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
                        <div className="w-1 h-3 bg-white/60 rounded-full" />
                    </div>
                </motion.div>
            </section>

            {/* ─── CATEGORIES ─────────────────────────────────────────── */}
            <section className="py-20 bg-gray-50 dark:bg-dark-300">
                <div className="max-w-7xl mx-auto px-4">
                    <AnimatedSection className="text-center mb-12">
                        <h2 className="section-title">Browse by Category</h2>
                        <p className="section-subtitle">Find exactly what you're looking for</p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {categories.map((cat, i) => (
                            <AnimatedSection key={cat.label}>
                                <motion.div whileHover={{ scale: 1.03 }} transition={{ type: 'spring', stiffness: 300 }}>
                                    <Link
                                        to={cat.to}
                                        className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.color} p-8 flex flex-col items-center text-center text-white shadow-lg hover:shadow-xl transition-shadow`}
                                    >
                                        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors" />
                                        <div className="relative z-10">
                                            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                                                {cat.icon}
                                            </div>
                                            <div className="text-3xl font-display font-bold mb-1">{cat.label}</div>
                                            <div className="text-white/80 text-sm mb-3">{cat.description}</div>
                                            <div className="inline-flex items-center gap-1 bg-white/20 rounded-full px-4 py-1 text-sm font-semibold">
                                                {cat.count} Properties <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── FEATURED PROPERTIES ────────────────────────────────── */}
            <section className="py-20 bg-white dark:bg-dark-400">
                <div className="max-w-7xl mx-auto px-4">
                    <AnimatedSection className="flex items-end justify-between mb-12">
                        <div>
                            <h2 className="section-title">Featured Properties</h2>
                            <p className="section-subtitle">Hand-picked premium listings</p>
                        </div>
                        <Link to="/properties?featured=true" className="btn-secondary hidden md:flex items-center gap-2 text-sm py-2.5">
                            View All <FiArrowRight />
                        </Link>
                    </AnimatedSection>

                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[...Array(6)].map((_, i) => <PropertyCardSkeleton key={i} />)}
                        </div>
                    ) : featuredProperties.length > 0 ? (
                        <Swiper
                            modules={[Autoplay, Navigation, Pagination]}
                            spaceBetween={24}
                            slidesPerView={1}
                            navigation
                            pagination={{ clickable: true }}
                            autoplay={{ delay: 4000, disableOnInteraction: false }}
                            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
                            className="pb-12"
                        >
                            {featuredProperties.map((p) => (
                                <SwiperSlide key={p._id}>
                                    <PropertyCard property={p} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    ) : (
                        <div className="text-center py-12 text-gray-400">No featured properties yet.</div>
                    )}

                    <div className="text-center mt-6 md:hidden">
                        <Link to="/properties" className="btn-primary">View All Properties</Link>
                    </div>
                </div>
            </section>

            {/* ─── HOW IT WORKS ───────────────────────────────────────── */}
            <section className="py-20 bg-gradient-to-br from-primary-50 to-blue-50 dark:from-dark-300 dark:to-dark-200">
                <div className="max-w-7xl mx-auto px-4">
                    <AnimatedSection className="text-center mb-14">
                        <h2 className="section-title">How It Works</h2>
                        <p className="section-subtitle">Simple steps to your dream home</p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Connecting line */}
                        <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200 dark:from-primary-900 dark:via-primary-600 dark:to-primary-900" />

                        {steps.map((step, i) => (
                            <AnimatedSection key={step.step}>
                                <motion.div whileHover={{ y: -6 }} className="card p-8 text-center relative">
                                    <div className="absolute -top-3 right-4 text-5xl font-display font-black text-gray-100 dark:text-dark-200 select-none">
                                        {step.step}
                                    </div>
                                    <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center mx-auto mb-5">
                                        {step.icon}
                                    </div>
                                    <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">{step.title}</h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                                </motion.div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── TESTIMONIALS ───────────────────────────────────────── */}
            <section className="py-20 bg-white dark:bg-dark-400">
                <div className="max-w-7xl mx-auto px-4">
                    <AnimatedSection className="text-center mb-14">
                        <h2 className="section-title">What Our Clients Say</h2>
                        <p className="section-subtitle">Thousands of happy homeowners trust HomeHaven</p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <AnimatedSection key={t.name}>
                                <div className="card p-6 h-full flex flex-col">
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(t.rating)].map((_, j) => (
                                            <FiStar key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                        ))}
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed flex-1 mb-5 italic">"{t.comment}"</p>
                                    <div className="flex items-center gap-3">
                                        <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-primary-100" />
                                        <div>
                                            <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                                            <div className="text-gray-400 text-xs">{t.role} · {t.location}</div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CTA ────────────────────────────────────────────────── */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-900" />
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1920&q=30')] bg-cover bg-center" />
                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <AnimatedSection>
                        <span className="inline-flex items-center gap-2 bg-white/20 text-white text-sm px-4 py-1.5 rounded-full mb-6">
                            <FiShield className="w-4 h-4" /> Trusted by 12,000+ families
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Ready to Find Your Dream Home?
                        </h2>
                        <p className="text-primary-100 text-lg mb-10 max-w-xl mx-auto">
                            Join India's fastest-growing real estate platform and discover your perfect property today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/auth/register" className="bg-white text-primary-700 hover:bg-gray-50 px-8 py-4 rounded-xl font-bold text-base transition-all shadow-lg hover:shadow-xl active:scale-95">
                                Get Started Free
                            </Link>
                            <Link to="/properties" className="border-2 border-white/50 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-base transition-all">
                                Browse Properties
                            </Link>
                        </div>
                    </AnimatedSection>
                </div>
            </section>
        </div>
    );
}
