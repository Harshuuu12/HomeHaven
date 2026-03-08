import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { FiCreditCard, FiCheck, FiX, FiClock } from 'react-icons/fi';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { paymentsAPI } from '../../services/api';

const statusIcon = { success: <FiCheck className="text-green-500" />, failed: <FiX className="text-red-500" />, pending: <FiClock className="text-amber-500" />, refunded: <FiClock className="text-gray-500" /> };
const statusColor = { success: 'badge-green', failed: 'badge-red', pending: 'badge-amber', refunded: 'badge-blue' };

export default function PaymentsPage() {
    const { data, isLoading } = useQuery({
        queryKey: ['payments'],
        queryFn: () => paymentsAPI.getAll().then(r => r.data.payments),
    });

    const total = data?.filter(p => p.status === 'success').reduce((s, p) => s + p.amount, 0) || 0;

    return (
        <DashboardLayout>
            <div>
                <div className="flex items-start justify-between mb-6">
                    <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <FiCreditCard className="text-green-500" /> Payment History
                    </h1>
                    <div className="card px-5 py-3 text-right">
                        <p className="text-xs text-gray-400">Total Spent</p>
                        <p className="font-display font-bold text-lg text-primary-600 dark:text-primary-400">₹{total.toLocaleString('en-IN')}</p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="card p-5 animate-pulse h-16" />)}</div>
                ) : data?.length === 0 ? (
                    <div className="card p-12 text-center">
                        <FiCreditCard className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-500">No payment history</p>
                    </div>
                ) : (
                    <div className="card overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 dark:bg-dark-300">
                                <tr>
                                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Property</th>
                                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Type</th>
                                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
                                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {data.map(p => (
                                    <tr key={p._id} className="hover:bg-gray-50 dark:hover:bg-dark-300 transition-colors">
                                        <td className="px-5 py-4">
                                            <p className="font-medium text-gray-900 dark:text-white truncate max-w-[180px]">{p.property?.title || 'N/A'}</p>
                                            <p className="text-xs text-gray-400">{p.description}</p>
                                        </td>
                                        <td className="px-5 py-4 hidden md:table-cell">
                                            <span className="capitalize text-gray-600 dark:text-gray-400 text-xs">{p.type}</span>
                                        </td>
                                        <td className="px-5 py-4 font-semibold text-gray-900 dark:text-white">₹{p.amount?.toLocaleString('en-IN')}</td>
                                        <td className="px-5 py-4">
                                            <span className={`badge ${statusColor[p.status]} capitalize flex items-center gap-1 w-fit`}>
                                                {statusIcon[p.status]} {p.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-gray-400 text-xs hidden md:table-cell">{new Date(p.createdAt).toLocaleDateString('en-IN')}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
