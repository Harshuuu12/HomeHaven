import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs } from 'swiper/modules';
import {
    FiMapPin, FiDroplet, FiMaximize2, FiHeart, FiShare2,
    FiCalendar, FiPhone, FiMail, FiStar, FiCheck, FiArrowLeft,
} from 'react-icons/fi';
import { IoBedOutline } from 'react-icons/io5';
import { HiOutlineHome } from 'react-icons/hi2';
import { toast } from 'react-hot-toast';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';

import { propertiesAPI, bookingsAPI, usersAPI, paymentsAPI, reviewsAPI } from '../services/api';
import useAuthStore from '../store/authStore';
import BookVisitModal from '../components/modals/BookVisitModal';
import ContactAgentForm from '../components/forms/ContactAgentForm';

export default function PropertyDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated, user } = useAuthStore();
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [bookModalOpen, setBookModalOpen] = useState(false);
    const [review, setReview] = useState({ rating: 5, comment: '' });

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['property', id],
        queryFn: () => propertiesAPI.getById(id).then(r => r.data.property),
    });

    const { data: reviews, refetch: refetchReviews } = useQuery({
        queryKey: ['reviews', id],
        queryFn: () => reviewsAPI.getByProperty(id).then(r => r.data.reviews),
    });

    const isSaved = user?.savedProperties?.includes(id);

    const handleFavorite = async () => {
        if (!isAuthenticated) { toast.error('Please login first'); return; }
        try {
            await usersAPI.toggleFavorite(id);
            toast.success(isSaved ? 'Removed from saved' : 'Saved!');
        } catch { toast.error('Failed'); }
    };

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        toast.success('Link copied to clipboard!');
    };

    const handleFeaturedPayment = async () => {
        if (!isAuthenticated) { toast.error('Please login first'); return; }
        try {
            const { data } = await paymentsAPI.createCheckout({ type: 'featured', propertyId: id });
            window.location.href = data.url;
        } catch { toast.error('Payment initialization failed'); }
    };

    const submitReview = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) { toast.error('Please login to review'); return; }
        try {
            await reviewsAPI.create({ propertyId: id, ...review });
            toast.success('Review submitted!');
            refetchReviews();
            setReview({ rating: 5, comment: '' });
        } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    };

    if (isLoading) return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-400 pt-20">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="animate-pulse space-y-4">
                    <div className="h-80 bg-gray-200 dark:bg-dark-300 rounded-2xl" />
                    <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2 h-6 bg-gray-200 dark:bg-dark-300 rounded-full" />
                    </div>
                </div>
            </div>
        </div>
    );

    if (!data) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <div className="text-6xl mb-4">🏠</div>
                <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200">Property not found</h2>
                <button onClick={() => navigate(-1)} className="btn-primary mt-4">Go Back</button>
            </div>
        </div>
    );

    const price = data.price?.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
    const amenityIcons = { parking: '🚗', pool: '🏊', gym: '💪', lift: '🛗', security: '🔒', garden: '🌿' };
    const avgRating = reviews?.length ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1) : null;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-400 pt-16">
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-500 hover:text-primary-600 text-sm mb-6 transition-colors"
                >
                    <FiArrowLeft /> Back to listings
                </button>

                {/* Image Gallery */}
                <div className="mb-8">
                    <Swiper
                        modules={[Navigation, Pagination, Thumbs]}
                        navigation
                        pagination={{ clickable: true }}
                        thumbs={{ swiper: thumbsSwiper }}
                        className="rounded-2xl overflow-hidden aspect-video shadow-xl mb-3"
                    >
                        {(data.images?.length > 0 ? data.images : [{ url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80' }]).map((img, i) => (
                            <SwiperSlide key={i}>
                                <img src={img.url} alt={`Property ${i + 1}`} className="w-full h-full object-cover" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    {data.images?.length > 1 && (
                        <Swiper
                            modules={[Thumbs]}
                            onSwiper={setThumbsSwiper}
                            spaceBetween={8}
                            slidesPerView={Math.min(data.images.length, 5)}
                            watchSlidesProgress
                            className="h-20 rounded-xl overflow-hidden"
                        >
                            {data.images.map((img, i) => (
                                <SwiperSlide key={i}>
                                    <img src={img.url} alt="" className="w-full h-full object-cover cursor-pointer rounded-lg" />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Title & Actions */}
                        <div className="card p-6">
                            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                <div>
                                    <div className="flex gap-2 mb-2 flex-wrap">
                                        <span className="badge badge-blue capitalize">{data.type === 'buy' ? 'For Sale' : data.type === 'rent' ? 'For Rent' : 'Commercial'}</span>
                                        <span className="badge bg-gray-100 dark:bg-dark-300 text-gray-600 dark:text-gray-400 capitalize">{data.propertyType}</span>
                                        {data.featured && <span className="badge bg-amber-100 text-amber-700">⭐ Featured</span>}
                                    </div>
                                    <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{data.title}</h1>
                                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mt-2 text-sm">
                                        <FiMapPin className="text-primary-500" />
                                        {data.location?.address}, {data.location?.city}, {data.location?.state}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-display font-bold text-primary-600 dark:text-primary-400">{price}</div>
                                    {data.type === 'rent' && <div className="text-gray-400 text-sm">per month</div>}
                                    {avgRating && (
                                        <div className="flex items-center gap-1 justify-end mt-1">
                                            <FiStar className="text-amber-400 fill-amber-400 w-4 h-4" />
                                            <span className="font-semibold text-gray-900 dark:text-white text-sm">{avgRating}</span>
                                            <span className="text-gray-400 text-xs">({reviews.length} reviews)</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="flex flex-wrap gap-6 py-4 border-t border-b border-gray-100 dark:border-gray-700 mb-4">
                                {data.bedrooms > 0 && <StatItem icon={<IoBedOutline />} value={`${data.bedrooms} Beds`} />}
                                {data.bathrooms > 0 && <StatItem icon={<FiDroplet />} value={`${data.bathrooms} Baths`} />}
                                {data.area && <StatItem icon={<FiMaximize2 />} value={`${data.area?.toLocaleString()} sqft`} />}
                                {data.yearBuilt && <StatItem icon={<HiOutlineHome />} value={`Built ${data.yearBuilt}`} />}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3">
                                <button onClick={handleFavorite} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${isSaved ? 'border-red-300 bg-red-50 text-red-500' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-red-300 hover:text-red-500'}`}>
                                    <FiHeart className={isSaved ? 'fill-red-500 text-red-500' : ''} /> {isSaved ? 'Saved' : 'Save'}
                                </button>
                                <button onClick={handleShare} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300 hover:text-primary-500 text-sm font-medium transition-all">
                                    <FiShare2 /> Share
                                </button>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="card p-6">
                            <h2 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-3">About this Property</h2>
                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{data.description}</p>
                        </div>

                        {/* Amenities */}
                        {data.amenities?.length > 0 && (
                            <div className="card p-6">
                                <h2 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4">Amenities</h2>
                                <div className="flex flex-wrap gap-2">
                                    {data.amenities.map(a => (
                                        <span key={a} className="flex items-center gap-1.5 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 px-3 py-1.5 rounded-lg text-sm">
                                            <FiCheck className="w-3.5 h-3.5" /> {a}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Features */}
                        {data.features && Object.values(data.features).some(Boolean) && (
                            <div className="card p-6">
                                <h2 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4">Features</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {Object.entries(data.features).filter(([, v]) => v).map(([k]) => (
                                        <div key={k} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 text-sm">
                                            <span className="text-lg">{amenityIcons[k] || '✅'}</span>
                                            <span className="capitalize">{k}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Map Placeholder */}
                        <div className="card p-6">
                            <h2 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4">Location</h2>
                            <div className="rounded-xl overflow-hidden bg-gray-100 dark:bg-dark-300 h-64 flex items-center justify-center">
                                {data.location?.lat && data.location?.lng ? (
                                    <iframe
                                        title="Property Location"
                                        className="w-full h-full"
                                        loading="lazy"
                                        src={`https://maps.google.com/maps?q=${data.location.lat},${data.location.lng}&z=15&output=embed`}
                                    />
                                ) : (
                                    <div className="text-center text-gray-400">
                                        <FiMapPin className="w-8 h-8 mx-auto mb-2" />
                                        <p className="text-sm">{data.location?.address}, {data.location?.city}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Reviews */}
                        <div className="card p-6">
                            <h2 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4">Reviews ({reviews?.length || 0})</h2>

                            {/* Submit Review */}
                            <form onSubmit={submitReview} className="bg-gray-50 dark:bg-dark-300 rounded-xl p-4 mb-6">
                                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Leave a Review</h3>
                                <div className="flex gap-2 mb-3">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <button key={s} type="button" onClick={() => setReview(r => ({ ...r, rating: s }))} className="text-2xl transition-transform hover:scale-110">
                                            {s <= review.rating ? '⭐' : '☆'}
                                        </button>
                                    ))}
                                </div>
                                <textarea
                                    className="input-field text-sm resize-none"
                                    rows={3}
                                    placeholder="Write your review..."
                                    value={review.comment}
                                    onChange={(e) => setReview(r => ({ ...r, comment: e.target.value }))}
                                    required
                                />
                                <button type="submit" className="btn-primary text-sm mt-3 py-2.5">Submit Review</button>
                            </form>

                            {/* Review List */}
                            <div className="space-y-4">
                                {reviews?.map(r => (
                                    <div key={r._id} className="flex gap-3 pb-4 border-b border-gray-100 dark:border-gray-700 last:border-0">
                                        {r.user?.avatar ? (
                                            <img src={r.user.avatar} className="w-10 h-10 rounded-full object-cover flex-shrink-0" alt={r.user.name} />
                                        ) : (
                                            <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-600 dark:text-primary-400 font-semibold flex-shrink-0">
                                                {r.user?.name?.[0]}
                                            </div>
                                        )}
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <span className="font-semibold text-sm text-gray-900 dark:text-white">{r.user?.name}</span>
                                                <span className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            <div className="flex gap-0.5 my-1">
                                                {[...Array(r.rating)].map((_, i) => <FiStar key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                                            </div>
                                            <p className="text-gray-600 dark:text-gray-300 text-sm">{r.comment}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Sidebar — Agent + Book */}
                    <div className="space-y-6">
                        {/* Agent Card */}
                        {data.agent && (
                            <div className="card p-5 sticky top-20">
                                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4">Listed by Agent</h3>
                                <div className="flex items-center gap-3 mb-5">
                                    {data.agent.avatar ? (
                                        <img src={data.agent.avatar} className="w-14 h-14 rounded-2xl object-cover" alt={data.agent.name} />
                                    ) : (
                                        <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 text-xl font-bold">
                                            {data.agent.name?.[0]}
                                        </div>
                                    )}
                                    <div>
                                        <div className="font-semibold text-gray-900 dark:text-white">{data.agent.name}</div>
                                        <div className="text-xs text-gray-400 capitalize">{data.agent.role}</div>
                                    </div>
                                </div>

                                {data.agent.phone && (
                                    <a href={`tel:${data.agent.phone}`} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mb-2 hover:text-primary-600 transition-colors">
                                        <FiPhone className="text-primary-500" /> {data.agent.phone}
                                    </a>
                                )}
                                {data.agent.email && (
                                    <a href={`mailto:${data.agent.email}`} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mb-5 hover:text-primary-600 transition-colors">
                                        <FiMail className="text-primary-500" /> {data.agent.email}
                                    </a>
                                )}

                                <button
                                    onClick={() => setBookModalOpen(true)}
                                    className="btn-primary w-full flex items-center justify-center gap-2 mb-3"
                                >
                                    <FiCalendar /> Book a Visit
                                </button>

                                <ContactAgentForm propertyId={id} agentId={data.agent._id} />
                            </div>
                        )}

                        {/* Featured Listing */}
                        {(user?._id === data.agent?._id?.toString() || user?.role === 'admin') && !data.featured && (
                            <div className="card p-5 border-2 border-accent-200 dark:border-accent-800">
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">⚡ Boost this Listing</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Get 10x more views by promoting this property to the Featured section.</p>
                                <button onClick={handleFeaturedPayment} className="btn-accent w-full text-sm">
                                    Pay ₹1,000 to Feature
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Book Visit Modal */}
            {bookModalOpen && (
                <BookVisitModal
                    property={data}
                    onClose={() => setBookModalOpen(false)}
                />
            )}
        </div>
    );
}

function StatItem({ icon, value }) {
    return (
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 text-sm">
            <span className="text-primary-500">{icon}</span>
            {value}
        </div>
    );
}
