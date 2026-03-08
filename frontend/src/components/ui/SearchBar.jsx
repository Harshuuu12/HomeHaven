import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import Select from 'react-select';

const typeOptions = [
    { value: '', label: 'All Types' },
    { value: 'buy', label: 'Buy' },
    { value: 'rent', label: 'Rent' },
    { value: 'commercial', label: 'Commercial' },
];

const bedroomOptions = [
    { value: '', label: 'Any Beds' },
    { value: '1', label: '1+' },
    { value: '2', label: '2+' },
    { value: '3', label: '3+' },
    { value: '4', label: '4+' },
    { value: '5', label: '5+' },
];

const selectStyles = {
    control: (base, { isFocused }) => ({
        ...base,
        border: 'none',
        boxShadow: 'none',
        background: 'transparent',
        minHeight: '44px',
        cursor: 'pointer',
    }),
    option: (base, { isSelected, isFocused }) => ({
        ...base,
        backgroundColor: isSelected ? '#3b3df5' : isFocused ? '#f0f4ff' : 'white',
        color: isSelected ? 'white' : '#374151',
        cursor: 'pointer',
    }),
    menu: (base) => ({ ...base, zIndex: 100, borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }),
    singleValue: (base) => ({ ...base, color: '#374151', fontSize: '14px' }),
    placeholder: (base) => ({ ...base, color: '#9ca3af', fontSize: '14px' }),
    indicatorSeparator: () => ({ display: 'none' }),
};

export default function SearchBar({ hero = false }) {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [location, setLocation] = useState(searchParams.get('city') || '');
    const [type, setType] = useState(typeOptions.find(o => o.value === searchParams.get('type')) || typeOptions[0]);
    const [bedrooms, setBedrooms] = useState(bedroomOptions.find(o => o.value === searchParams.get('bedrooms')) || bedroomOptions[0]);

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (location) params.set('city', location);
        if (type?.value) params.set('type', type.value);
        if (bedrooms?.value) params.set('bedrooms', bedrooms.value);
        navigate(`/properties?${params.toString()}`);
    };

    return (
        <form onSubmit={handleSearch} className={`w-full ${hero ? 'max-w-3xl mx-auto' : ''}`}>
            <div className={`flex flex-col md:flex-row gap-2 ${hero
                    ? 'bg-white dark:bg-dark-200 rounded-2xl p-2 shadow-xl'
                    : 'bg-white dark:bg-dark-200 rounded-xl border border-gray-200 dark:border-gray-700 p-2'
                }`}>
                {/* Location */}
                <div className="flex-1 flex items-center gap-2 px-3 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-700 pb-2 md:pb-0 md:pr-2">
                    <FiMapPin className="text-primary-500 flex-shrink-0" />
                    <input
                        type="text"
                        placeholder="City or location..."
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="flex-1 text-sm text-gray-700 dark:text-gray-300 bg-transparent outline-none placeholder-gray-400"
                    />
                </div>

                {/* Type */}
                <div className="md:w-36 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-700 pb-2 md:pb-0">
                    <Select
                        options={typeOptions}
                        value={type}
                        onChange={setType}
                        styles={selectStyles}
                        isSearchable={false}
                    />
                </div>

                {/* Bedrooms */}
                <div className="md:w-32 pb-2 md:pb-0">
                    <Select
                        options={bedroomOptions}
                        value={bedrooms}
                        onChange={setBedrooms}
                        styles={selectStyles}
                        isSearchable={false}
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className={`btn-primary flex items-center justify-center gap-2 ${hero ? 'px-8 py-3' : 'px-6 py-2.5 text-sm'}`}
                >
                    <FiSearch className="w-4 h-4" />
                    <span>Search</span>
                </button>
            </div>
        </form>
    );
}
