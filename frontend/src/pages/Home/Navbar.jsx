
// import { useState } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';

// const dashboardMenus = [
//   'Dashboard',
//   'Universities',
//   'Courses',
//   'Scholarships',
//   'My Profile',
//   'AI Career Guide',
//   'Saved Items',
//   'Notifications',
//   'Settings',
// ];

// export default function Navbar() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [menuOpen, setMenuOpen] = useState(false);

//   const isStudentDashboard =
//     location.pathname.startsWith('/student/dashboard');

//   const isAuthPage =
//     location.pathname === '/login' ||
//     location.pathname === '/register';

//   function handleBack() {
//     if (window.history.length > 1) {
//       navigate(-1);
//     } else {
//       navigate('/');
//     }
//   }

//   function dashboardLink(name) {
//     return `/student/dashboard?tab=${encodeURIComponent(name)}`;
//   }

//   return (
//     <header>
//       <div className={`wrap nav ${isAuthPage ? 'auth-nav' : ''} ${isStudentDashboard ? 'student-nav' : ''}`}>

//         {isAuthPage && (
//           <button
//             type="button"
//             className="auth-back"
//             onClick={handleBack}
//             aria-label="Go back"
//           >
//             ←
//           </button>
//         )}

//         {/* Existing Logo */}
//         <Link className="logo" to="/">
//           <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
//             <defs>
//               <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
//                 <stop stopColor="#2563EB" />
//                 <stop offset="1" stopColor="#6655D9" />
//               </linearGradient>
//             </defs>

//             <rect width="40" height="40" rx="10" fill="url(#lg)" />
//             <path d="M20 9 7 15l13 6 13-6z" fill="#fff" />
//             <path
//               d="M13 19v5c0 2 3.2 4 7 4s7-2 7-4v-5l-7 3.2z"
//               fill="#fff"
//               opacity=".85"
//             />
//           </svg>

//           Scholar<em>Pathway</em>
//         </Link>

//         {/* Student Dashboard Navigation */}
// {isStudentDashboard && (
//   <>
//     <button
//       type="button"
//       className="student-menu-toggle"
//       onClick={() => setMenuOpen(!menuOpen)}
//       aria-label="Toggle dashboard menu"
//       aria-expanded={menuOpen}
//     >
//       {menuOpen ? '✕' : '☰'}
//     </button>

//     <nav className={`student-dashboard-nav ${menuOpen ? 'show' : ''}`}>
//       <ul>
//         {dashboardMenus.map((name) => (
//           <li key={name}>
//             <Link
//               to={dashboardLink(name)}
//               className={
//                 new URLSearchParams(location.search).get('tab') === name ||
//                 (!new URLSearchParams(location.search).get('tab') &&
//                   name === 'Dashboard')
//                   ? 'dashboard-nav-active'
//                   : ''
//               }
//               onClick={() => setMenuOpen(false)}
//             >
//               {name}
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </nav>
//   </>
// )}

//    {/* Same Navigation on Every Page */}
// {!isAuthPage && (
//   <nav>
//     <ul>
//       <li><Link to="/">Home</Link></li>
//       <li><a href="#">Explore Pathways</a></li>
//       <li><Link to="/universities">Universities</Link></li>
//       <li><a href="#">Courses</a></li>
//       <li><a href="#">Scholarships</a></li>
//       <li><a href="#">Foreign Education</a></li>
//       <li><Link to="/ai-guide">AI Career Guide</Link></li>
//       <li><a href="#">Contact</a></li>
//     </ul>
//   </nav>
// )}

//         {/* Login and Register */}
//         {!isStudentDashboard && (
//           <div className="auth">
//             <Link className="btn o" to="/login">Login</Link>
//             <Link className="btn p" to="/register">Register</Link>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// }



import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Home.css';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isStudentDashboard =
    location.pathname.startsWith('/student/dashboard');

  const isDashboard =
    isStudentDashboard ||
    location.pathname.startsWith('/admin/dashboard');

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register';

  // Dashboard tab navigation
  const dashboardTab = (tab) =>
    `/student/dashboard?tab=${encodeURIComponent(tab)}`;

  function handleBack() {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    navigate('/');
  }

  return (
    <header>
      <div className="wrap nav">

        {isAuthPage && (
          <button
            type="button"
            className="auth-back"
            onClick={handleBack}
            aria-label="Go back"
          >
            ←
          </button>
        )}

        {/* Scholar Pathway Logo */}
        <Link className="logo" to="/">
          <svg
            width="36"
            height="36"
            viewBox="0 0 40 40"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="lg"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop stopColor="#2563EB" />
                <stop offset="1" stopColor="#6655D9" />
              </linearGradient>
            </defs>

            <rect
              width="40"
              height="40"
              rx="10"
              fill="url(#lg)"
            />

            <path
              d="M20 9 7 15l13 6 13-6z"
              fill="#fff"
            />

            <path
              d="M13 19v5c0 2 3.2 4 7 4s7-2 7-4v-5l-7 3.2z"
              fill="#fff"
              opacity=".85"
            />
          </svg>

          Scholar<em>Pathway</em>
        </Link>

        {/* Navigation Links */}
        <nav>
          <ul>

            {/* Home */}
            <li>
              {isStudentDashboard ? (
                <Link to={dashboardTab('Dashboard')}>
                  Home
                </Link>
              ) : (
                <Link to="/">
                  Home
                </Link>
              )}
            </li>

            {/* Universities */}
            <li>
              {isStudentDashboard ? (
                <Link to={dashboardTab('Universities')}>
                  Universities
                </Link>
              ) : (
                <Link to="/universities">
                  Universities
                </Link>
              )}
            </li>

            {/* Courses */}
            <li>
              {isStudentDashboard ? (
                <Link to={dashboardTab('Courses')}>
                  Courses
                </Link>
              ) : (
                <a href="/#courses">
                  Courses
                </a>
              )}
            </li>

            {/* Scholarships */}
            <li>
              {isStudentDashboard ? (
                <Link to={dashboardTab('Scholarships')}>
                  Scholarships
                </Link>
              ) : (
                <a href="/#scholarships">
                  Scholarships
                </a>
              )}
            </li>

            {/* Foreign Education */}
            <li>
              <a href="/#foreign-education">
                Foreign Education
              </a>
            </li>

          </ul>
        </nav>

        {/* Student Dashboard Navigation */}
        {isStudentDashboard && (
          <div className="auth">

            <Link
              className="btn o"
              to={dashboardTab('My Profile')}
            >
              My Profile
            </Link>

            <button
              type="button"
              className="btn p"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>
        )}

        {/* Login and Register */}
        {!isDashboard && !isAuthPage && (
          <div className="auth">

            <Link className="btn o" to="/login">
              Login
            </Link>

            <Link className="btn p" to="/register">
              Register
            </Link>

          </div>
        )}

      </div>
    </header>
  );
}