import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import PropertyCard from '../../components/ui/PropertyCard';
import { PropertyCardSkeleton } from '../../components/ui/Skeleton';
import { usersAPI } from '../../services/api';

export default function FavoritesPage() {
    const { data, isLoading, refetch } = useQuery({
        queryKey: ['favorites'],
        queryFn: () => usersAPI.getFavorites().then(r => r.data.properties),
    });

    return (
        <DashboardLayout>
            <div>
                <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <FiHeart className="text-red-500" /> Saved Properties ({data?.length || 0})
                </h1>

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {[...Array(4)].map((_, i) => <PropertyCardSkeleton key={i} />)}
                    </div>
                ) : data?.length === 0 ? (
                    <div className="card p-12 text-center">
                        <FiHeart className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                        <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">No saved properties</h3>
                        <p className="text-gray-400 text-sm mb-4">Start exploring and save properties you love</p>
                        <Link to="/properties" className="btn-primary text-sm">Browse Properties</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {data.map(p => <PropertyCard key={p._id} property={p} onFavoriteToggle={refetch} />)}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
