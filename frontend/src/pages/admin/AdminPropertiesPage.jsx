import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FiHome, FiCheck, FiX, FiStar, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { adminAPI } from '../../services/api';

const statusColors = { pending: 'badge-amber', approved: 'badge-green', rejected: 'badge-red' };

export default function AdminPropertiesPage() {
    const qc = useQueryClient();
    const [status, setStatus] = useState('');
    const { data, isLoading } = useQuery({
        queryKey: ['admin-properties', status],
        queryFn: () => adminAPI.getProperties({ status }).then(r => r.data),
    });

    const statusMutation = useMutation({
        mutationFn: ({ id, s }) => adminAPI.updatePropertyStatus(id, s),
        onSuccess: () => { toast.success('Status updated'); qc.invalidateQueries(['admin-properties']); qc.invalidateQueries(['admin-stats']); },
        onError: () => toast.error('Failed'),
    });

    const featuredMutation = useMutation({
        mutationFn: (id) => adminAPI.toggleFeatured(id),
        onSuccess: () => { toast.success('Featured updated'); qc.invalidateQueries(['admin-properties']); },
    });

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><FiHome /> Manage Properties</h1>
                <div className="flex gap-2">
                    {['', 'pending', 'approved', 'rejected'].map(s => (
                        <button key={s} onClick={() => setStatus(s)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors capitalize ${status === s ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-primary-400'}`}
                        >{s || 'All'}</button>
                    ))}
                </div>
            </div>

            {isLoading ? <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="card p-4 animate-pulse h-20" />)}</div> : (
                <div className="card overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 dark:bg-dark-300 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            <tr>
                                <th className="text-left px-5 py-3">Property</th>
                                <th className="text-left px-5 py-3 hidden md:table-cell">Agent</th>
                                <th className="text-left px-5 py-3">Price</th>
                                <th className="text-left px-5 py-3">Status</th>
                                <th className="text-right px-5 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {data?.properties?.map(p => (
                                <tr key={p._id} className="hover:bg-gray-50 dark:hover:bg-dark-300 transition-colors">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={p.images?.[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=60&q=60'} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" alt="" />
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white truncate max-w-[150px]">{p.title}</p>
                                                <p className="text-xs text-gray-400 capitalize">{p.type} · {p.propertyType}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 hidden md:table-cell text-gray-500 dark:text-gray-400 text-xs">{p.agent?.name}</td>
                                    <td className="px-5 py-4 text-gray-700 dark:text-gray-300 font-medium">₹{p.price?.toLocaleString('en-IN')}</td>
                                    <td className="px-5 py-4"><span className={`badge ${statusColors[p.status]} capitalize`}>{p.status}</span></td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-end gap-1">
                                            {p.status !== 'approved' && (
                                                <button onClick={() => statusMutation.mutate({ id: p._id, s: 'approved' })} className="p-2 rounded-lg text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors" title="Approve">
                                                    <FiCheck className="w-4 h-4" />
                                                </button>
                                            )}
                                            {p.status !== 'rejected' && (
                                                <button onClick={() => statusMutation.mutate({ id: p._id, s: 'rejected' })} className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors" title="Reject">
                                                    <FiX className="w-4 h-4" />
                                                </button>
                                            )}
                                            <button onClick={() => featuredMutation.mutate(p._id)} className={`p-2 rounded-lg transition-colors ${p.featured ? 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-300'}`} title="Toggle Featured">
                                                <FiStar className={`w-4 h-4 ${p.featured ? 'fill-amber-400' : ''}`} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {data?.properties?.length === 0 && <div className="text-center py-12 text-gray-400">No properties found</div>}
                </div>
            )}
        </div>
    );
}
