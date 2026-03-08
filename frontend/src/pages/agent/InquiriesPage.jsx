import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { FiMessageSquare } from 'react-icons/fi';
import { bookingsAPI } from '../../services/api';

export default function InquiriesPage() {
    const { data, isLoading } = useQuery({ queryKey: ['agent-bookings'], queryFn: () => bookingsAPI.getAll().then(r => r.data.bookings) });
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-400 pt-16 pb-12">
            <div className="max-w-4xl mx-auto px-4 py-8">
                <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2"><FiMessageSquare className="text-primary-500" /> Visit Requests & Inquiries</h1>
                {isLoading ? <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="card p-5 h-20 animate-pulse" />)}</div> :
                    data?.length === 0 ? <div className="card p-12 text-center text-gray-400">No inquiries yet</div> : (
                        <div className="space-y-4">
                            {data.map(b => (
                                <div key={b._id} className="card p-5">
                                    <div className="flex flex-wrap gap-3 items-start justify-between">
                                        <div>
                                            <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{b.property?.title}</h3>
                                            <div className="flex gap-3 text-xs text-gray-400 mt-1">
                                                <span>👤 {b.user?.name} ({b.user?.email})</span>
                                                <span>📅 {new Date(b.visitDate).toLocaleDateString('en-IN')} · {b.visitTime}</span>
                                            </div>
                                            {b.message && <p className="text-xs text-gray-500 mt-1 italic">"{b.message}"</p>}
                                        </div>
                                        <div className="flex gap-2 flex-wrap">
                                            <span className={`badge capitalize ${b.status === 'confirmed' ? 'badge-green' : b.status === 'cancelled' ? 'badge-red' : b.status === 'completed' ? 'badge-blue' : 'badge-amber'}`}>{b.status}</span>
                                            <span className={`badge capitalize ${b.paymentStatus === 'paid' ? 'badge-green' : 'badge-amber'}`}>{b.paymentStatus}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                }
            </div>
        </div>
    );
}
