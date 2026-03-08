import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import useAuthStore from './store/authStore';
import Layout from './components/layout/Layout';
import AdminLayout from './components/layout/AdminLayout';
import LoadingPage from './components/ui/LoadingPage';
import SecretLoginModal from './components/auth/SecretLoginModal';
import AdminProtectedRoute from './components/auth/AdminProtectedRoute';

// Lazy load pages
const HomePage = lazy(() => import('./pages/HomePage'));
const PropertiesPage = lazy(() => import('./pages/PropertiesPage'));
const PropertyDetailsPage = lazy(() => import('./pages/PropertyDetailsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));

// Auth
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const OAuthCallbackPage = lazy(() => import('./pages/auth/OAuthCallbackPage'));

// User Dashboard
const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage'));
const FavoritesPage = lazy(() => import('./pages/dashboard/FavoritesPage'));
const BookingsPage = lazy(() => import('./pages/dashboard/BookingsPage'));
const PaymentsPage = lazy(() => import('./pages/dashboard/PaymentsPage'));
const ProfilePage = lazy(() => import('./pages/dashboard/ProfilePage'));

// Agent
const AgentDashboardPage = lazy(() => import('./pages/agent/AgentDashboardPage'));
const AddPropertyPage = lazy(() => import('./pages/agent/AddPropertyPage'));
const MyPropertiesPage = lazy(() => import('./pages/agent/MyPropertiesPage'));
const EditPropertyPage = lazy(() => import('./pages/agent/EditPropertyPage'));
const InquiriesPage = lazy(() => import('./pages/agent/InquiriesPage'));

// Admin
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage'));
const AdminPropertiesPage = lazy(() => import('./pages/admin/AdminPropertiesPage'));
const AdminPaymentsPage = lazy(() => import('./pages/admin/AdminPaymentsPage'));

// Payment
const PaymentSuccessPage = lazy(() => import('./pages/payment/PaymentSuccessPage'));
const PaymentCancelPage = lazy(() => import('./pages/payment/PaymentCancelPage'));

// Protected Route
function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/auth/login" replace />;
  if (roles && !roles.includes(user?.role)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const navigate = useNavigate();
  const [showSecretModal, setShowSecretModal] = React.useState(false);
  const [keyBuffer, setKeyBuffer] = React.useState('');

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      // Skip if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
        return;
      }

      const newBuffer = (keyBuffer + e.key).toLowerCase().slice(-10);
      setKeyBuffer(newBuffer);

      if (newBuffer.endsWith('?admin')) {
        setShowSecretModal(true);
        setKeyBuffer('');
      } else if (newBuffer.endsWith('admin')) {
        navigate('/admin/login');
        setKeyBuffer('');
      }

      if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        navigate('/admin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, keyBuffer]);

  return (
    <Suspense fallback={<LoadingPage />}>
      <SecretLoginModal
        isOpen={showSecretModal}
        onClose={() => setShowSecretModal(false)}
      />
      <Routes>
        {/* Public routes */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/properties/:id" element={<PropertyDetailsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/payment/success" element={<PaymentSuccessPage />} />
          <Route path="/payment/cancel" element={<PaymentCancelPage />} />
        </Route>

        {/* Auth routes */}
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/auth/callback" element={<OAuthCallbackPage />} />

        {/* User dashboard */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/dashboard/favorites" element={<ProtectedRoute><FavoritesPage /></ProtectedRoute>} />
          <Route path="/dashboard/bookings" element={<ProtectedRoute><BookingsPage /></ProtectedRoute>} />
          <Route path="/dashboard/payments" element={<ProtectedRoute><PaymentsPage /></ProtectedRoute>} />
          <Route path="/dashboard/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        </Route>

        {/* Agent routes */}
        <Route element={<Layout />}>
          <Route path="/agent" element={<ProtectedRoute roles={['agent', 'admin']}><AgentDashboardPage /></ProtectedRoute>} />
          <Route path="/agent/properties" element={<ProtectedRoute roles={['agent', 'admin']}><MyPropertiesPage /></ProtectedRoute>} />
          <Route path="/agent/add-property" element={<ProtectedRoute roles={['agent', 'admin']}><AddPropertyPage /></ProtectedRoute>} />
          <Route path="/agent/edit-property/:id" element={<ProtectedRoute roles={['agent', 'admin']}><EditPropertyPage /></ProtectedRoute>} />
          <Route path="/agent/inquiries" element={<ProtectedRoute roles={['agent', 'admin']}><InquiriesPage /></ProtectedRoute>} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminProtectedRoute><AdminLayout /></AdminProtectedRoute>}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="properties" element={<AdminPropertiesPage />} />
          <Route path="payments" element={<AdminPaymentsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
