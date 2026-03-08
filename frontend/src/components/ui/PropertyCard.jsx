import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiMapPin, FiDroplet, FiMaximize2, FiStar } from 'react-icons/fi';
import { IoBedOutline } from 'react-icons/io5';
import useAuthStore from '../../store/authStore';
import { usersAPI } from '../../services/api';
import { toast } from 'react-hot-toast';

const typeLabels = { buy: 'For Sale', rent: 'For Rent', commercial: 'Commercial' };
const typeColors = { buy: 'badge-blue', rent: 'badge-green', commercial: 'badge-amber' };

export default function PropertyCard({ property, onFavoriteToggle }) {
    const { isAuthenticated, user } = useAuthStore();
    const isSaved = user?.savedProperties?.includes(property._id);

    const handleFavorite = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isAuthenticated) {
            toast.error('Please login to save properties');
            return;
        }
        try {
            await usersAPI.toggleFavorite(property._id);
            toast.success(isSaved ? 'Removed from saved' : 'Saved to favorites');
            onFavoriteToggle?.();
        } catch {
            toast.error('Failed to update favorites');
        }
    };

    const price = property.price?.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ y: -4 }}
            className="card overflow-hidden group cursor-pointer"
        >
            <Link to={`/properties/${property._id}`}>
                {/* Image */}
                <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                        src={property.images?.[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80'}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                    />
                    {/* Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                    {/* Featured badge */}
                    {property.featured && (
                        <div className="absolute top-3 left-3 flex items-center gap-1 bg-accent-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                            <FiStar className="w-3 h-3 fill-white" /> Featured
                        </div>
                    )}

                    {/* Type badge */}
                    <div className={`absolute top-3 ${property.featured ? 'left-24' : 'left-3'}`}>
                        <span className={`badge ${typeColors[property.type] || 'badge-blue'} shadow-sm`}>
                            {typeLabels[property.type]}
                        </span>
                    </div>

                    {/* Favorite */}
                    <button
                        onClick={handleFavorite}
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${isSaved
                            ? 'bg-red-500 text-white scale-110'
                            : 'bg-white/90 text-gray-500 hover:bg-red-50 hover:text-red-500'
                            }`}
                    >
                        <FiHeart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
                    </button>

                    {/* Image count */}
                    {property.images?.length > 1 && (
                        <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                            +{property.images.length - 1} photos
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-display font-semibold text-gray-900 dark:text-white text-base leading-snug line-clamp-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {property.title}
                        </h3>
                    </div>

                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-3">
                        <FiMapPin className="w-3.5 h-3.5 flex-shrink-0 text-primary-400" />
                        <span className="truncate">{property.location?.address}, {property.location?.city}</span>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                        {property.bedrooms > 0 && (
                            <div className="flex items-center gap-1">
                                <IoBedOutline className="w-4 h-4 text-primary-400" />
                                <span>{property.bedrooms} Beds</span>
                            </div>
                        )}
                        {property.bathrooms > 0 && (
                            <div className="flex items-center gap-1">
                                <FiDroplet className="w-4 h-4 text-primary-400" />
                                <span>{property.bathrooms} Baths</span>
                            </div>
                        )}
                        {property.area && (
                            <div className="flex items-center gap-1">
                                <FiMaximize2 className="w-4 h-4 text-primary-400" />
                                <span>{property.area?.toLocaleString()} sqft</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
                        <div>
                            <span className="text-xl font-bold font-display text-primary-600 dark:text-primary-400">{price}</span>
                            {property.type === 'rent' && <span className="text-gray-400 text-xs">/mo</span>}
                        </div>
                        {property.agent && (
                            <div className="flex items-center gap-1.5">
                                {property.agent.avatar ? (
                                    <img src={property.agent.avatar} alt={property.agent.name} className="w-6 h-6 rounded-full object-cover" />
                                ) : (
                                    <div className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-600 dark:text-primary-400 text-xs font-semibold">
                                        {property.agent.name?.[0]}
                                    </div>
                                )}
                                <span className="text-xs text-gray-400 hidden sm:block truncate max-w-[80px]">{property.agent.name}</span>
                            </div>
                        )}
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
