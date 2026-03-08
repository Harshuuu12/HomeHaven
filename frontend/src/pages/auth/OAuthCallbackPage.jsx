import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import LoadingPage from '../../components/ui/LoadingPage';

export default function OAuthCallbackPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { setTokenFromOAuth } = useAuthStore();

    useEffect(() => {
        const token = searchParams.get('token');
        if (token) {
            setTokenFromOAuth(token).then(() => navigate('/dashboard', { replace: true }));
        } else {
            navigate('/auth/login?error=oauth_failed', { replace: true });
        }
    }, []);

    return <LoadingPage />;
}
