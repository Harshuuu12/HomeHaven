import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FiCalendar } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { bookingsAPI } from '../../services/api';

const statusColors = { pending: 'badge-amber', confirmed: 'badge-green', cancelled: 'badge-red', completed: 'badge-blue' };

export default function BookingsPage() {
    const qc = useQueryClient();
    const { data, isLoading } = useQuery({
        queryKey: ['bookings'],
        queryFn: () => bookingsAPI.getAll().then(r => r.data.bookings),
    });

    const cancelMutation = useMutation({
        mutationFn: (id) => bookingsAPI.update(id, { status: 'cancelled' }),
        onSuccess: () => { toast.success('Booking cancelled'); qc.invalidateQueries(['bookings']); },
        onError: () => toast.error('Failed to cancel'),
    });

    return (
        <DashboardLayout>
            <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <FiCalendar className="text-primary-500" /> My Bookings ({data?.length || 0})
            </h1>

            {isLoading ? (
                <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="card p-5 animate-pulse h-24" />)}</div>
            ) : data?.length === 0 ? (
                <div className="card p-12 text-center">
                    <FiCalendar className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500">No bookings yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {data.map(b => (
                        <div key={b._id} className="card p-5 flex flex-col sm:flex-row gap-4">
                            <div className="w-full sm:w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                                <img src={b.property?.images?.[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=150&q=60'} className="w-full h-full object-cover" alt="" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2 flex-wrap">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{b.property?.title}</h3>
                                        <p className="text-xs text-gray-400 mt-0.5">{b.property?.location?.city}</p>
                                    </div>
                                    <div className="flex gap-2 flex-wrap">
                                        <span className={`badge ${statusColors[b.status]} capitalize`}>{b.status}</span>
                                        <span className={`badge ${b.paymentStatus === 'paid' ? 'badge-green' : 'badge-amber'} capitalize`}>{b.paymentStatus}</span>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500 dark:text-gray-400">
                                    <span>📅 {new Date(b.visitDate).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                    <span>🕐 {b.visitTime}</span>
                                    {b.agent && <span>👤 {b.agent.name}</span>}
                                    {b.amount > 0 && <span>💰 ₹{b.amount?.toLocaleString('en-IN')}</span>}
                                </div>
                                {b.message && <p className="text-xs text-gray-400 mt-2 italic">"{b.message}"</p>}
                            </div>
                            {b.status === 'pending' && (
                                <button
                                    onClick={() => cancelMutation.mutate(b._id)}
                                    disabled={cancelMutation.isPending}
                                    className="self-start text-xs text-red-500 hover:text-red-700 border border-red-200 dark:border-red-800 px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </DashboardLayout>
    );
}
