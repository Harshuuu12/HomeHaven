import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FiUsers, FiTrash2, FiEdit3 } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { adminAPI } from '../../services/api';

export default function AdminUsersPage() {
    const qc = useQueryClient();
    const [search, setSearch] = useState('');
    const [role, setRole] = useState('');

    const { data, isLoading } = useQuery({
        queryKey: ['admin-users', search, role],
        queryFn: () => adminAPI.getUsers({ search, role }).then(r => r.data),
        keepPreviousData: true,
    });

    const toggleActive = useMutation({
        mutationFn: ({ id, isActive }) => adminAPI.updateUser(id, { isActive }),
        onSuccess: () => { toast.success('User updated'); qc.invalidateQueries(['admin-users']); },
    });

    const deleteUser = useMutation({
        mutationFn: (id) => adminAPI.deleteUser(id),
        onSuccess: () => { toast.success('User deleted'); qc.invalidateQueries(['admin-users']); },
        onError: () => toast.error('Failed to delete'),
    });

    return (
        <div>
            <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2"><FiUsers /> Manage Users</h1>

            <div className="flex gap-3 mb-5 flex-wrap">
                <input type="text" placeholder="Search by name or email..." className="input-field max-w-xs py-2" value={search} onChange={e => setSearch(e.target.value)} />
                <div className="flex gap-2">
                    {['', 'user', 'agent', 'admin'].map(r => (
                        <button key={r} onClick={() => setRole(r)} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors capitalize ${role === r ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400'}`}>
                            {r || 'All'}
                        </button>
                    ))}
                </div>
            </div>

            <div className="card overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-dark-300 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                        <tr>
                            <th className="text-left px-5 py-3">User</th>
                            <th className="text-left px-5 py-3 hidden md:table-cell">Role</th>
                            <th className="text-left px-5 py-3 hidden md:table-cell">Joined</th>
                            <th className="text-left px-5 py-3">Status</th>
                            <th className="text-right px-5 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {isLoading ? [...Array(5)].map((_, i) => <tr key={i}><td colSpan={5} className="px-5 py-4"><div className="h-5 bg-gray-200 dark:bg-dark-300 rounded animate-pulse" /></td></tr>) :
                            data?.users?.map(u => (
                                <tr key={u._id} className="hover:bg-gray-50 dark:hover:bg-dark-300 transition-colors">
                                    <td className="px-5 py-3">
                                        <div className="flex items-center gap-3">
                                            {u.avatar ? <img src={u.avatar} className="w-9 h-9 rounded-xl object-cover flex-shrink-0" alt="" /> : (
                                                <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold flex-shrink-0">{u.name?.[0]}</div>
                                            )}
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white">{u.name}</p>
                                                <p className="text-xs text-gray-400">{u.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-3 hidden md:table-cell">
                                        <span className={`badge capitalize ${u.role === 'admin' ? 'badge-red' : u.role === 'agent' ? 'badge-blue' : 'badge-green'}`}>{u.role}</span>
                                    </td>
                                    <td className="px-5 py-3 hidden md:table-cell text-xs text-gray-400">{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                                    <td className="px-5 py-3">
                                        <button
                                            onClick={() => toggleActive.mutate({ id: u._id, isActive: !u.isActive })}
                                            className={`badge cursor-pointer ${u.isActive ? 'badge-green' : 'badge-red'}`}
                                        >{u.isActive ? 'Active' : 'Inactive'}</button>
                                    </td>
                                    <td className="px-5 py-3">
                                        <div className="flex justify-end">
                                            <button onClick={() => { if (window.confirm('Delete this user?')) deleteUser.mutate(u._id); }} className="p-2 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                                                <FiTrash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
                {!isLoading && data?.users?.length === 0 && <div className="text-center py-12 text-gray-400">No users found</div>}
            </div>
        </div>
    );
}
