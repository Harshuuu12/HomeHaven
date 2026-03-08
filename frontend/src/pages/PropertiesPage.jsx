import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGrid, FiList, FiFilter, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

import PropertyCard from '../components/ui/PropertyCard';
import { PropertyCardSkeleton } from '../components/ui/Skeleton';
import SearchBar from '../components/ui/SearchBar';
import { propertiesAPI } from '../services/api';

const typeOptions = [
    { value: '', label: 'All Types' },
    { value: 'buy', label: 'For Sale' },
    { value: 'rent', label: 'For Rent' },
    { value: 'commercial', label: 'Commercial' },
];

const propertyTypeOptions = [
    { value: '', label: 'Property Type' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'house', label: 'House' },
    { value: 'villa', label: 'Villa' },
    { value: 'condo', label: 'Condo' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'land', label: 'Land' },
    { value: 'office', label: 'Office' },
    { value: 'shop', label: 'Shop' },
];

const sortOptions = [
    { value: '-createdAt', label: 'Newest First' },
    { value: 'createdAt', label: 'Oldest First' },
    { value: 'price', label: 'Price: Low to High' },
    { value: '-price', label: 'Price: High to Low' },
];

export default function PropertiesPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [view, setView] = useState('grid');
    const [filtersOpen, setFiltersOpen] = useState(false);

    // Filter state
    const [filters, setFilters] = useState({
        city: searchParams.get('city') || '',
        type: searchParams.get('type') || '',
        propertyType: searchParams.get('propertyType') || '',
        bedrooms: searchParams.get('bedrooms') || '',
        bathrooms: searchParams.get('bathrooms') || '',
        minPrice: searchParams.get('minPrice') || '',
        maxPrice: searchParams.get('maxPrice') || '',
        sort: searchParams.get('sort') || '-createdAt',
        page: Number(searchParams.get('page')) || 1,
    });

    const queryParams = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '' && v !== null)
    );

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['properties', queryParams],
        queryFn: () => propertiesAPI.getAll(queryParams).then(r => r.data),
        keepPreviousData: true,
    });

    const properties = data?.properties || [];
    const totalPages = data?.totalPages || 1;
    const total = data?.total || 0;

    const updateFilter = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
    };

    useEffect(() => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
        setSearchParams(params);
    }, [filters]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-400 pt-16">
            {/* Header */}
            <div className="bg-white dark:bg-dark-300 border-b border-gray-100 dark:border-gray-800 py-8">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="section-title mb-4">Browse Properties</h1>
                    <SearchBar />
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex gap-6">
                    {/* Sidebar Filters */}
                    <AnimatePresence>
                        {(filtersOpen || true) && (
                            <motion.aside
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                className="hidden lg:block w-64 flex-shrink-0"
                            >
                                <FilterSidebar filters={filters} updateFilter={updateFilter} />
                            </motion.aside>
                        )}
                    </AnimatePresence>

                    {/* Main */}
                    <div className="flex-1 min-w-0">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm">
                                    Found <span className="font-semibold text-gray-900 dark:text-white">{total}</span> properties
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                {/* Sort */}
                                <select
                                    value={filters.sort}
                                    onChange={(e) => updateFilter('sort', e.target.value)}
                                    className="input-field py-2 w-48 text-sm"
                                >
                                    {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                                </select>
                                {/* View Toggle */}
                                <div className="flex gap-1 bg-white dark:bg-dark-200 border border-gray-200 dark:border-gray-700 rounded-xl p-1">
                                    <button onClick={() => setView('grid')} className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-gray-600'}`}>
                                        <FiGrid className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => setView('list')} className={`p-2 rounded-lg transition-colors ${view === 'list' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-gray-600'}`}>
                                        <FiList className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Grid / List */}
                        {isLoading ? (
                            <div className={`grid gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                                {[...Array(9)].map((_, i) => <PropertyCardSkeleton key={i} />)}
                            </div>
                        ) : properties.length === 0 ? (
                            <div className="text-center py-20">
                                <div className="text-6xl mb-4">🏠</div>
                                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No properties found</h3>
                                <p className="text-gray-400">Try adjusting your filters</p>
                            </div>
                        ) : (
                            <div className={`grid gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                                {properties.map(p => <PropertyCard key={p._id} property={p} />)}
                            </div>
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex items-center justify-center gap-2 mt-10">
                                <button
                                    onClick={() => updateFilter('page', Math.max(1, filters.page - 1))}
                                    disabled={filters.page === 1}
                                    className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                                >
                                    <FiChevronLeft />
                                </button>
                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => updateFilter('page', i + 1)}
                                        className={`w-10 h-10 rounded-xl text-sm font-medium transition-colors ${filters.page === i + 1
                                            ? 'bg-primary-600 text-white shadow-md'
                                            : 'border border-gray-200 dark:border-gray-700 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-gray-600 dark:text-gray-400'
                                            }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                                <button
                                    onClick={() => updateFilter('page', Math.min(totalPages, filters.page + 1))}
                                    disabled={filters.page === totalPages}
                                    className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                                >
                                    <FiChevronRight />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function FilterSidebar({ filters, updateFilter }) {
    return (
        <div className="card p-5 sticky top-20 space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <FiFilter className="text-primary-500" /> Filters
                </h3>
                <button
                    onClick={() => {
                        updateFilter('type', '');
                        updateFilter('propertyType', '');
                        updateFilter('bedrooms', '');
                        updateFilter('bathrooms', '');
                        updateFilter('minPrice', '');
                        updateFilter('maxPrice', '');
                    }}
                    className="text-xs text-primary-500 hover:text-primary-700 font-medium"
                >
                    Clear All
                </button>
            </div>

            {/* Type */}
            <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Listing Type</label>
                <div className="flex flex-col gap-1">
                    {typeOptions.map(o => (
                        <button
                            key={o.value}
                            onClick={() => updateFilter('type', o.value)}
                            className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${filters.type === o.value
                                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-medium'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-300'
                                }`}
                        >
                            {o.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Property Type */}
            <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Property Type</label>
                <select
                    value={filters.propertyType}
                    onChange={(e) => updateFilter('propertyType', e.target.value)}
                    className="input-field py-2 text-sm"
                >
                    {propertyTypeOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
            </div>

            {/* Price Range */}
            <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Price Range (₹)</label>
                <div className="flex gap-2">
                    <input
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => updateFilter('minPrice', e.target.value)}
                        className="input-field py-2 text-sm"
                    />
                    <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => updateFilter('maxPrice', e.target.value)}
                        className="input-field py-2 text-sm"
                    />
                </div>
            </div>

            {/* Bedrooms */}
            <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Bedrooms</label>
                <div className="flex gap-1 flex-wrap">
                    {['', '1', '2', '3', '4', '5+'].map(b => (
                        <button
                            key={b}
                            onClick={() => updateFilter('bedrooms', b === '5+' ? '5' : b)}
                            className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${filters.bedrooms === (b === '5+' ? '5' : b)
                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                                : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-primary-300'
                                }`}
                        >
                            {b || 'Any'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Bathrooms */}
            <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Bathrooms</label>
                <div className="flex gap-1 flex-wrap">
                    {['', '1', '2', '3', '4'].map(b => (
                        <button
                            key={b}
                            onClick={() => updateFilter('bathrooms', b)}
                            className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${filters.bathrooms === b
                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                                : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-primary-300'
                                }`}
                        >
                            {b || 'Any'}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
