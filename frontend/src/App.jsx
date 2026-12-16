
// import { Routes, Route, useLocation, Navigate } from 'react-router-dom';

// import Navbar from './pages/Home/Navbar';
// import Home from './pages/Home/Home';
// import Footer from './pages/Home/Footer';

// import Login from './pages/Login/Login';
// import Register from './pages/Register/Register';

// import Dashboard from './pages/StudentDashboard/Dashboard';
// import AdminDashboard from './pages/AdminDashboard/AdminDashboard';

// import InstitutionApplication from './pages/InstitutionApplication/InstitutionApplication.jsx';

// // Student and Admin Protected Route
// function ProtectedRoute({ children, role }) {
//   const token = localStorage.getItem('token');
//   const user = JSON.parse(localStorage.getItem('user') || 'null');

//   if (!token || !user) {
//     return <Navigate to="/login" replace />;
//   }

//   if (user.role !== role) {
//     return <Navigate to="/" replace />;
//   }

//   return children;
// }

// function InstitutionDashboard() {
//   return <h1>Welcome to Institution Dashboard 🏛️</h1>;
// }

// export default function App() {
//   const location = useLocation();

//   const isAdminDashboard =
//   location.pathname.startsWith('/admin/dashboard');

//   const isDashboard =
//   location.pathname.startsWith('/student/dashboard') ||
//   isAdminDashboard;

//   return (
//     <>
//       {!isAdminDashboard && <Navbar />}

//       <Routes>
//         {/* Home */}
//         <Route path="/" element={<Home />} />

//         {/* Authentication */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />

//         {/* Student Dashboard */}
//         <Route
//           path="/student/dashboard"
//           element={
//             <ProtectedRoute role="student">
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />

//         {/* Admin Dashboard */}
//         <Route
//           path="/admin/dashboard"
//           element={
//             <ProtectedRoute role="admin">
//               <AdminDashboard />
//             </ProtectedRoute>
//           }
//         />

//         {/* Institution */}
//         <Route
//           path="/institution/dashboard"
//           element={<InstitutionDashboard />}
//         />

//         <Route
//           path="/institution-application"
//           element={<InstitutionApplication />}
//         />

//         {/* Invalid URL */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>

//       {!isDashboard && <Footer />}
//     </>
//   );
// }


import { Routes, Route, useLocation, Navigate } from 'react-router-dom';

import Navbar from './pages/Home/Navbar';
import Home from './pages/Home/Home';
import Footer from './pages/Home/Footer';

import Login from './pages/Login/Login';
import Register from './pages/Register/Register';

import Dashboard from './pages/StudentDashboard/Dashboard';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';

import InstitutionApplication from './pages/InstitutionApplication/InstitutionApplication.jsx';
import PrivateUniversities from "./pages/PrivetUniversity/PrivetUniversity";

// Protected Route
function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function InstitutionDashboard() {
  return <h1>Welcome to Institution Dashboard 🏛️</h1>;
}

export default function App() {
  const location = useLocation();

  // Dashboard Pages
  const isDashboard =
    location.pathname.startsWith('/student/dashboard') ||
    location.pathname.startsWith('/admin/dashboard');

  // Login and Register Pages
  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register';

  return (
    <>
      {/* Hide Navbar on Login and Register */}
      {!isAuthPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute role="student">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/institution/dashboard"
          element={<InstitutionDashboard />}
        />

        <Route
          path="/institution-application"
          element={<InstitutionApplication />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
        <Route
          path="/private-universities"
          element={<PrivateUniversities />}
        />
      </Routes>

      {/* Hide Footer on Dashboard, Login and Register */}
      {!isAuthPage && <Footer />}
    </>
  );
}