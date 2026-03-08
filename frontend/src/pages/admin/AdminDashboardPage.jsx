import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { FiUsers, FiHome, FiCreditCard, FiClock } from 'react-icons/fi';
import { adminAPI } from '../../services/api';

const COLORS = ['#3b3df5', '#10b981', '#f59e0b', '#ef4444'];

export default function AdminDashboardPage() {
    const { data, isLoading } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: () => adminAPI.getStats().then(r => r.data.stats),
    });

    const stats = data ? [
        { label: 'Total Users', value: data.totalUsers, icon: <FiUsers />, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' },
        { label: 'Agents', value: data.totalAgents, icon: <FiUsers />, color: 'text-purple-500 bg-purple-50 dark:bg-purple-900/20' },
        { label: 'Approved Listings', value: data.totalProperties, icon: <FiHome />, color: 'text-green-500 bg-green-50 dark:bg-green-900/20' },
        { label: 'Pending Review', value: data.pendingProperties, icon: <FiClock />, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' },
        { label: 'Total Bookings', value: data.totalBookings, icon: <FiCreditCard />, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' },
        { label: 'Total Revenue', value: `₹${(data.totalRevenue || 0).toLocaleString('en-IN')}`, icon: <FiCreditCard />, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' },
    ] : [];

    const monthlyData = data?.monthlyBookings?.map(m => ({
        name: new Date(m._id.year, m._id.month - 1).toLocaleString('en-IN', { month: 'short' }),
        bookings: m.count,
    })) || [];

    const pieData = data?.propertiesByType?.map(p => ({ name: p._id, value: p.count })) || [];

    return (
        <div>
            <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">Admin Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
                {isLoading ? [...Array(6)].map((_, i) => <div key={i} className="card p-5 animate-pulse h-20" />) :
                    stats.map(s => (
                        <div key={s.label} className="card p-5">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>{s.icon}</div>
                                <div>
                                    <div className="font-display font-bold text-lg text-gray-900 dark:text-white">{s.value}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">{s.label}</div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Monthly Bookings Bar Chart */}
                <div className="card p-5 lg:col-span-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Monthly Bookings</h3>
                    {monthlyData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f4ff" />
                                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.15)', fontSize: '13px' }} />
                                <Bar dataKey="bookings" fill="#3b3df5" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : <div className="h-52 flex items-center justify-center text-gray-400 text-sm">No data yet</div>}
                </div>

                {/* Property Types Pie */}
                <div className="card p-5">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Properties by Type</h3>
                    {pieData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                </Pie>
                                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : <div className="h-52 flex items-center justify-center text-gray-400 text-sm">No data yet</div>}
                </div>
            </div>

            {/* Recent Payments */}
            <div className="card p-5">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Payments</h3>
                {data?.recentPayments?.length ? (
                    <table className="w-full text-sm">
                        <thead><tr className="text-xs text-gray-400 uppercase border-b border-gray-100 dark:border-gray-700">
                            <th className="text-left pb-3">User</th><th className="text-left pb-3">Property</th>
                            <th className="text-left pb-3">Amount</th><th className="text-left pb-3">Date</th>
                        </tr></thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                            {data.recentPayments.map(p => (
                                <tr key={p._id}>
                                    <td className="py-3 text-gray-700 dark:text-gray-300">{p.user?.name}</td>
                                    <td className="py-3 text-gray-500 dark:text-gray-400 truncate max-w-[140px]">{p.property?.title || 'N/A'}</td>
                                    <td className="py-3 font-semibold text-green-600">₹{p.amount?.toLocaleString('en-IN')}</td>
                                    <td className="py-3 text-gray-400 text-xs">{new Date(p.createdAt).toLocaleDateString('en-IN')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : <p className="text-gray-400 text-sm text-center py-4">No payments yet</p>}
            </div>
        </div>
    );
}
