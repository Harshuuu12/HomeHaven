import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

export default function AdminProtectedRoute({ children }) {
    const { isAuthenticated, user } = useAuthStore();
    const location = useLocation();

    console.log('AdminProtectedRoute Check:', { isAuthenticated, role: user?.role });

    if (!isAuthenticated) {
        console.log('Redirecting to admin login - Not Authenticated');
        return <Navigate to="/admin/login" state={{ from: location }} replace />;
    }

    if (user?.role !== 'admin') {
        console.log('Redirecting to HOME - Not Admin:', user?.role);
        return <Navigate to="/" replace />;
    }

    console.log('Access GRANTED to Admin Path');

    return children;
}
