import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './index.css';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import NetBanking from './pages/NetBanking';
import OpenAccountForm from './pages/OpenAccountForm';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState(() => {
    const saved = localStorage.getItem('glbpay_admin_active_tab');
    return saved || 'dashboard';
  });

  // ✅ Active tab change par save
  useEffect(() => {
    localStorage.setItem('glbpay_admin_active_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    const path = location.pathname;

    // ✅ Admin session restore — agar /admin ya /admin/dashboard pe hai
    if (path.startsWith('/admin')) {
      const token = localStorage.getItem('glbpay_admin_token');
      const savedUsername = localStorage.getItem('glbpay_admin_user');

      if (token && savedUsername) {
        setAdmin({
          username: savedUsername,
          role: 'Super Admin',
          token,
        });
        const savedTab = localStorage.getItem('glbpay_admin_active_tab');
        setActiveTab(savedTab || 'dashboard');
        // Agar sirf /admin pe hai aur logged in hai to dashboard pe bhejo
        if (path === '/admin' || path === '/admin/') {
          navigate('/admin/dashboard', { replace: true });
        }
      } else {
        // Logged out hai to /admin pe raho (login page)
        if (path === '/admin/dashboard') {
          navigate('/admin', { replace: true });
        }
      }
    }

    setAuthChecked(true);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('glbpay_user_token', userData.token || 'logged_in');
    navigate('/netbanking');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('glbpay_user_token');
    navigate('/');
  };

  const handleAdminLogin = (adminData) => {
    setAdmin(adminData);
    setActiveTab('dashboard');
    navigate('/admin/dashboard');
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('glbpay_admin_token');
    localStorage.removeItem('glbpay_admin_user');
    localStorage.removeItem('glbpay_admin_active_tab');
    setAdmin(null);
    setActiveTab('dashboard');
    navigate('/');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (!authChecked) return null;

  return (
    <Routes>
      {/* ✅ Landing Page */}
      <Route
        path="/"
        element={
          <LandingPage
            onLogin={() => navigate('/login')}
            onOpenAccount={() => navigate('/?blocked=1')}
            onOpenAccountBlocked={location.search.includes('blocked=1')}
            onDismissBlocked={() => navigate('/')}
          />
        }
      />

      {/* ✅ User Login */}
      <Route
        path="/login"
        element={
          <LoginPage
            onLogin={handleLogin}
            onAdminLogin={handleAdminLogin}
            onBack={() => navigate('/')}
          />
        }
      />

      {/* ✅ Net Banking */}
      <Route
        path="/netbanking"
        element={<NetBanking user={user} onLogout={handleLogout} />}
      />

      {/* ✅ Admin Login — /admin */}
      <Route
        path="/admin"
        element={
          admin ? (
            // Already logged in ho to dashboard pe redirect
            <AdminDashboard
              admin={admin}
              onLogout={handleAdminLogout}
              onOpenAccount={() => {
                setActiveTab('savings-account');
              }}
              activeTab={activeTab}
              setActiveTab={handleTabChange}
            />
          ) : (
            <LoginPage
              onLogin={handleLogin}
              onAdminLogin={handleAdminLogin}
              onBack={() => navigate('/')}
            />
          )
        }
      />

      {/* ✅ Admin Dashboard — /admin/dashboard */}
      <Route
        path="/admin/dashboard"
        element={
          admin ? (
            <AdminDashboard
              admin={admin}
              onLogout={handleAdminLogout}
              onOpenAccount={() => {
                setActiveTab('savings-account');
              }}
              activeTab={activeTab}
              setActiveTab={handleTabChange}
            />
          ) : (
            // Logged out hai to login pe bhejo
            <LoginPage
              onLogin={handleLogin}
              onAdminLogin={handleAdminLogin}
              onBack={() => navigate('/')}
            />
          )
        }
      />

      {/* ✅ Admin Open Account */}
      <Route
        path="/admin/open-account"
        element={
          <OpenAccountForm
            isAdmin={true}
            onBack={() => {
              setActiveTab('savings-account');
              navigate('/admin/dashboard');
            }}
            onSuccess={() => {
              setActiveTab('savings-account');
              navigate('/admin/dashboard');
            }}
          />
        }
      />

      {/* ✅ Fallback — koi bhi unknown URL landing pe */}
      <Route path="*" element={
        <LandingPage
          onLogin={() => navigate('/login')}
          onOpenAccount={() => navigate('/?blocked=1')}
          onOpenAccountBlocked={false}
          onDismissBlocked={() => navigate('/')}
        />
      } />
    </Routes>
  );
}