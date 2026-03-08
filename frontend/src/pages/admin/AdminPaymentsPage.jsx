import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { FiCreditCard } from 'react-icons/fi';
import { adminAPI } from '../../services/api';

export default function AdminPaymentsPage() {
    const { data, isLoading } = useQuery({
        queryKey: ['admin-payments'],
        queryFn: () => adminAPI.getPayments().then(r => r.data.payments),
    });

    const totalRevenue = data?.filter(p => p.status === 'success').reduce((s, p) => s + p.amount, 0) || 0;

    return (
        <div>
            <div className="flex items-start justify-between mb-6">
                <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><FiCreditCard /> All Payments</h1>
                <div className="card px-5 py-3 text-right flex-shrink-0">
                    <p className="text-xs text-gray-400">Total Revenue</p>
                    <p className="font-display font-bold text-xl text-green-600">₹{totalRevenue.toLocaleString('en-IN')}</p>
                </div>
            </div>
            <div className="card overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-dark-300 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase"><tr>
                        <th className="text-left px-5 py-3">User</th>
                        <th className="text-left px-5 py-3 hidden md:table-cell">Property</th>
                        <th className="text-left px-5 py-3">Type</th>
                        <th className="text-left px-5 py-3">Amount</th>
                        <th className="text-left px-5 py-3">Status</th>
                        <th className="text-left px-5 py-3 hidden md:table-cell">Date</th>
                    </tr></thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {isLoading ? [...Array(5)].map((_, i) => <tr key={i}><td colSpan={6} className="px-5 py-4"><div className="h-5 bg-gray-200 dark:bg-dark-300 rounded animate-pulse" /></td></tr>) :
                            data?.map(p => (
                                <tr key={p._id} className="hover:bg-gray-50 dark:hover:bg-dark-300 transition-colors">
                                    <td className="px-5 py-3">
                                        <p className="font-medium text-gray-900 dark:text-white">{p.user?.name}</p>
                                        <p className="text-xs text-gray-400">{p.user?.email}</p>
                                    </td>
                                    <td className="px-5 py-3 hidden md:table-cell text-gray-500 dark:text-gray-400 truncate max-w-[120px]">{p.property?.title || '—'}</td>
                                    <td className="px-5 py-3"><span className="capitalize text-xs text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-dark-300 px-2 py-1 rounded-lg">{p.type}</span></td>
                                    <td className="px-5 py-3 font-semibold text-gray-900 dark:text-white">₹{p.amount?.toLocaleString('en-IN')}</td>
                                    <td className="px-5 py-3"><span className={`badge capitalize ${p.status === 'success' ? 'badge-green' : p.status === 'failed' ? 'badge-red' : 'badge-amber'}`}>{p.status}</span></td>
                                    <td className="px-5 py-3 hidden md:table-cell text-xs text-gray-400">{new Date(p.createdAt).toLocaleDateString('en-IN')}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
                {!isLoading && data?.length === 0 && <div className="text-center py-12 text-gray-400">No payments yet</div>}
            </div>
        </div>
    );
}
