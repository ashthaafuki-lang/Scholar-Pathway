
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Navbar from './pages/Home/Navbar';
import Home from './pages/Home/Home';
import Footer from './pages/Home/Footer';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/StudentDashboard/Dashboard';
import InstitutionApplication from './pages/InstitutionApplication/InstitutionApplication.jsx';

// Protected Route
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  const user = JSON.parse(
    localStorage.getItem('user') || 'null'
  );

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'student') {
    return <Navigate to="/" replace />;
  }

  return children;
}

// Institution Dashboard
function InstitutionDashboard() {
  return <h1>Welcome to Institution Dashboard 🏛️</h1>;
}

// Admin Dashboard
function AdminDashboard() {
  return <h1>Welcome to Admin Dashboard ⚙️</h1>;
}

export default function App() {
  const location = useLocation();

  const isStudentDashboard =
    location.pathname.startsWith('/student/dashboard');

  return (
    <>
      {/* Global Navbar */}
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Protected Student Dashboard */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Institution Dashboard */}
        <Route
          path="/institution/dashboard"
          element={<InstitutionDashboard />}
        />

        {/* Institution Application */}
        <Route
          path="/institution-application"
          element={<InstitutionApplication />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        {/* Unknown URL */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Footer */}
      {!isStudentDashboard && <Footer />}
    </>
  );
}
