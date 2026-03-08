import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { FiUploadCloud, FiX, FiPlus } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { propertiesAPI } from '../../services/api';

const propertyTypes = ['apartment', 'house', 'villa', 'condo', 'townhouse', 'land', 'office', 'shop'];
const amenitiesList = ['Air Conditioning', 'Furnished', 'Swimming Pool', 'Gym', 'Parking', 'Security', 'Solar Energy', 'Internet', 'Garden', 'Lift', 'Power Backup', 'Water Storage'];

export default function AddPropertyPage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState([]);
    const [amenities, setAmenities] = useState([]);
    const [features, setFeatures] = useState({ parking: false, pool: false, gym: false, lift: false, security: false, garden: false });
    const [form, setForm] = useState({
        title: '', description: '', price: '', type: 'buy', propertyType: 'apartment',
        bedrooms: '', bathrooms: '', area: '', yearBuilt: '',
        address: '', city: '', state: '', zipCode: '',
    });

    const onDrop = useCallback((acceptedFiles) => {
        const newFiles = acceptedFiles.map(f => Object.assign(f, { preview: URL.createObjectURL(f) }));
        setImages(prev => [...prev, ...newFiles].slice(0, 10));
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
        maxFiles: 10,
    });

    const removeImage = (i) => setImages(prev => prev.filter((_, idx) => idx !== i));

    const toggleAmenity = (a) => setAmenities(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
    const toggleFeature = (f) => setFeatures(prev => ({ ...prev, [f]: !prev[f] }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (images.length === 0) { toast.error('Please add at least one image'); return; }
        setLoading(true);
        try {
            const fd = new FormData();
            Object.entries(form).forEach(([k, v]) => fd.append(k, v));
            fd.append('location', JSON.stringify({ address: form.address, city: form.city, state: form.state, zipCode: form.zipCode }));
            fd.append('amenities', JSON.stringify(amenities));
            fd.append('features', JSON.stringify(features));
            images.forEach(img => fd.append('images', img));

            await propertiesAPI.create(fd);
            toast.success('Property submitted for review!');
            navigate('/agent/properties');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to add property');
        } finally {
            setLoading(false);
        }
    };

    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-400 pt-16 pb-12">
            <div className="max-w-3xl mx-auto px-4 py-8">
                <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                    <FiPlus className="text-primary-600" /> Add New Property
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="card p-6 space-y-4">
                        <h2 className="font-semibold text-gray-900 dark:text-white">Basic Information</h2>
                        <input type="text" className="input-field" placeholder="Property Title *" value={form.title} onChange={set('title')} required />
                        <textarea className="input-field resize-none" rows={4} placeholder="Description *" value={form.description} onChange={set('description')} required />
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Listing Type</label>
                                <select className="input-field" value={form.type} onChange={set('type')}>
                                    <option value="buy">For Sale</option>
                                    <option value="rent">For Rent</option>
                                    <option value="commercial">Commercial</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Property Type</label>
                                <select className="input-field" value={form.propertyType} onChange={set('propertyType')}>
                                    {propertyTypes.map(t => <option key={t} value={t} className="capitalize">{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Price (₹) *</label>
                                <input type="number" className="input-field" placeholder="e.g. 5000000" value={form.price} onChange={set('price')} required min="0" />
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Area (sqft) *</label>
                                <input type="number" className="input-field" placeholder="e.g. 1200" value={form.area} onChange={set('area')} required />
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Bedrooms</label>
                                <input type="number" className="input-field" placeholder="0" value={form.bedrooms} onChange={set('bedrooms')} min="0" />
                            </div>
                            <div>
                                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">Bathrooms</label>
                                <input type="number" className="input-field" placeholder="0" value={form.bathrooms} onChange={set('bathrooms')} min="0" />
                            </div>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="card p-6 space-y-4">
                        <h2 className="font-semibold text-gray-900 dark:text-white">Location</h2>
                        <input type="text" className="input-field" placeholder="Street Address *" value={form.address} onChange={set('address')} required />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" className="input-field" placeholder="City *" value={form.city} onChange={set('city')} required />
                            <input type="text" className="input-field" placeholder="State *" value={form.state} onChange={set('state')} required />
                            <input type="text" className="input-field" placeholder="ZIP / Pincode" value={form.zipCode} onChange={set('zipCode')} />
                            <input type="number" className="input-field" placeholder="Year Built" value={form.yearBuilt} onChange={set('yearBuilt')} min="1900" />
                        </div>
                    </div>

                    {/* Images */}
                    <div className="card p-6">
                        <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Property Images (max 10)</h2>
                        <div
                            {...getRootProps()}
                            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${isDragActive
                                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                    : 'border-gray-200 dark:border-gray-700 hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-dark-300'
                                }`}
                        >
                            <input {...getInputProps()} />
                            <FiUploadCloud className="w-10 h-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {isDragActive ? 'Drop images here...' : 'Drag & drop images, or click to select'}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP up to 10MB each</p>
                        </div>

                        {images.length > 0 && (
                            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-4">
                                {images.map((img, i) => (
                                    <div key={i} className="relative group aspect-square">
                                        <img src={img.preview} className="w-full h-full object-cover rounded-xl" alt="" />
                                        {i === 0 && <div className="absolute top-1 left-1 bg-primary-600 text-white text-xs px-1.5 py-0.5 rounded-full">Cover</div>}
                                        <button type="button" onClick={() => removeImage(i)} className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs items-center justify-center hidden group-hover:flex transition-all">
                                            <FiX className="w-3 h-3" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Amenities */}
                    <div className="card p-6">
                        <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Amenities</h2>
                        <div className="flex flex-wrap gap-2">
                            {amenitiesList.map(a => (
                                <button
                                    key={a}
                                    type="button"
                                    onClick={() => toggleAmenity(a)}
                                    className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${amenities.includes(a)
                                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium'
                                            : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-primary-300'
                                        }`}
                                >
                                    {amenities.includes(a) ? '✓ ' : ''}{a}
                                </button>
                            ))}
                        </div>

                        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {Object.keys(features).map(f => (
                                <label key={f} className="flex items-center gap-2 cursor-pointer select-none">
                                    <input type="checkbox" checked={features[f]} onChange={() => toggleFeature(f)} className="w-4 h-4 rounded accent-primary-600" />
                                    <span className="text-sm text-gray-700 dark:text-gray-300 capitalize">{f}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-base">
                        {loading ? 'Submitting...' : 'Submit for Review'}
                    </button>
                </form>
            </div>
        </div>
    );
}
