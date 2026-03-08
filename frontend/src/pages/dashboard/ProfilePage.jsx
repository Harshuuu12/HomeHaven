import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FiUser, FiSave, FiCamera, FiLock } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { usersAPI } from '../../services/api';
import useAuthStore from '../../store/authStore';

export default function ProfilePage() {
    const { user, updateUser } = useAuthStore();
    const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
    const [avatarFile, setAvatarFile] = useState(null);
    const [preview, setPreview] = useState(user?.avatar || null);

    // Password change state
    const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

    const handleAvatarChange = (e) => {
        const f = e.target.files[0];
        if (f) { setAvatarFile(f); setPreview(URL.createObjectURL(f)); }
    };

    const mutation = useMutation({
        mutationFn: async () => {
            const fd = new FormData();
            fd.append('name', form.name);
            fd.append('phone', form.phone);
            if (avatarFile) fd.append('avatar', avatarFile);
            return usersAPI.updateProfile(fd).then(r => r.data.user);
        },
        onSuccess: (updatedUser) => {
            updateUser(updatedUser);
            toast.success('Profile updated!');
        },
        onError: () => toast.error('Update failed'),
    });

    const pwMutation = useMutation({
        mutationFn: (data) => usersAPI.changePassword(data),
        onSuccess: () => {
            toast.success('Password updated successfully!');
            setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Failed to update password'),
    });

    const handlePwSubmit = (e) => {
        e.preventDefault();
        if (pwForm.newPassword !== pwForm.confirmPassword) return toast.error('Passwords do not match');
        if (pwForm.newPassword.length < 6) return toast.error('New password must be at least 6 characters');
        pwMutation.mutate({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
    };

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto">
                <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <FiUser className="text-primary-500" /> Account Settings
                </h1>

                <div className="space-y-6">
                    {/* Profile Information */}
                    <div className="card p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <FiUser className="text-gray-400" /> Profile Information
                        </h2>

                        <div className="flex items-center gap-5 mb-8">
                            <div className="relative">
                                {preview ? (
                                    <img src={preview} className="w-20 h-20 rounded-2xl object-cover border-4 border-white dark:border-dark-300 shadow-sm" alt="Avatar" />
                                ) : (
                                    <div className="w-20 h-20 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 text-3xl font-bold">
                                        {user?.name?.[0]}
                                    </div>
                                )}
                                <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary-600 rounded-xl flex items-center justify-center cursor-pointer hover:bg-primary-700 transition-colors shadow-md border-2 border-white dark:border-dark-400">
                                    <FiCamera className="text-white w-4 h-4" />
                                    <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                                </label>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{user?.name}</h3>
                                <p className="text-sm text-gray-500 capitalize flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                    {user?.role} Account
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Full Name</label>
                                <input type="text" className="input-field" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Email (read-only)</label>
                                <input type="email" className="input-field opacity-60 bg-gray-50 dark:bg-dark-300 cursor-not-allowed" value={user?.email} readOnly />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Phone Number</label>
                                <input type="tel" className="input-field" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                            </div>
                        </div>

                        <button onClick={() => mutation.mutate()} disabled={mutation.isPending} className="btn-primary mt-6 flex items-center gap-2">
                            <FiSave /> {mutation.isPending ? 'Saving Statistics...' : 'Update Profile'}
                        </button>
                    </div>

                    {/* Change Password */}
                    <div className="card p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <FiLock className="text-gray-400" /> Security & Password
                        </h2>

                        <form onSubmit={handlePwSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Current Password</label>
                                    <input
                                        type="password"
                                        className="input-field"
                                        required
                                        value={pwForm.currentPassword}
                                        onChange={e => setPwForm(f => ({ ...f, currentPassword: e.target.value }))}
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">New Password</label>
                                    <input
                                        type="password"
                                        className="input-field"
                                        required
                                        value={pwForm.newPassword}
                                        onChange={e => setPwForm(f => ({ ...f, newPassword: e.target.value }))}
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Confirm New Password</label>
                                    <input
                                        type="password"
                                        className="input-field"
                                        required
                                        value={pwForm.confirmPassword}
                                        onChange={e => setPwForm(f => ({ ...f, confirmPassword: e.target.value }))}
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <button type="submit" disabled={pwMutation.isPending} className="btn-secondary flex items-center gap-2">
                                    <FiLock /> {pwMutation.isPending ? 'Updating...' : 'Change Password'}
                                </button>
                                <p className="text-xs text-gray-500 mt-3 italic">
                                    Pick a unique password that hasn't been used elsewhere to keep your account secure.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
