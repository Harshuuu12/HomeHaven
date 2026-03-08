import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { FiEdit3, FiTrash2, FiPlusCircle } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { propertiesAPI } from '../../services/api';
import useAuthStore from '../../store/authStore';

const statusColors = { pending: 'badge-amber', approved: 'badge-green', rejected: 'badge-red' };

export default function MyPropertiesPage() {
    const { user } = useAuthStore();
    const qc = useQueryClient();
    const { data, isLoading } = useQuery({
        queryKey: ['my-properties'],
        queryFn: () => propertiesAPI.getAll({ limit: 50 }).then(r => r.data.properties.filter(p => p.agent?._id === user?._id || p.agent === user?._id)),
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => propertiesAPI.delete(id),
        onSuccess: () => { toast.success('Property deleted'); qc.invalidateQueries(['my-properties']); },
        onError: () => toast.error('Delete failed'),
    });

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-400 pt-16 pb-12">
            <div className="max-w-5xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">My Listings</h1>
                    <Link to="/agent/add-property" className="btn-primary flex items-center gap-2 text-sm"><FiPlusCircle /> Add New</Link>
                </div>

                {isLoading ? (
                    <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="card p-5 animate-pulse h-20" />)}</div>
                ) : data?.length === 0 ? (
                    <div className="card p-12 text-center">
                        <p className="text-gray-400 mb-4">No properties listed yet.</p>
                        <Link to="/agent/add-property" className="btn-primary">Add your first property</Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {data.map(p => (
                            <div key={p._id} className="card p-5 flex flex-col sm:flex-row gap-4 items-start">
                                <img src={p.images?.[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=120&q=60'} className="w-full sm:w-24 h-20 rounded-xl object-cover flex-shrink-0" alt="" />
                                <div className="flex-1 min-w-0">
                                    <div className="flex gap-2 flex-wrap mb-1">
                                        <span className={`badge ${statusColors[p.status]} capitalize`}>{p.status}</span>
                                        {p.featured && <span className="badge bg-amber-100 text-amber-700">⭐ Featured</span>}
                                    </div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">{p.title}</h3>
                                    <p className="text-xs text-gray-400">{p.location?.city} · ₹{p.price?.toLocaleString('en-IN')} · {p.views} views</p>
                                </div>
                                <div className="flex gap-2 flex-shrink-0">
                                    <Link to={`/agent/edit-property/${p._id}`} className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                                        <FiEdit3 className="w-4 h-4" />
                                    </Link>
                                    <button onClick={() => { if (window.confirm('Delete this property?')) deleteMutation.mutate(p._id); }} className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                        <FiTrash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
