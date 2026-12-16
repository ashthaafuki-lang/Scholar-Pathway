// export default function Footer() {
//   return (
//     <footer>
//       <div className="wrap">
//         <div className="cols">
//           <div>
//             <div className="logo" style={{ color: '#fff' }}>Scholar<em>Pathway</em></div>
//             <p>Your Future Starts Here! Education and career guidance for Sri Lankan students.</p>
//           </div>
//           <div>
//             <h3>Explore</h3>
//             <a href="#">Courses</a>
//             <a href="#">Universities</a>
//             <a href="#">Scholarships</a>
//           </div>
//           <div>
//             <h3>Institutions</h3>
//             <a href="#">Become a partner</a>
//             <a href="#">Advertise</a>
//           </div>
//           <div>
//             <h3>Company</h3>
//             <a href="#">Contact Us</a>
//             <a href="#">Terms &amp; Privacy</a>
//           </div>
//         </div>
//         <div className="copy">© 2026 Scholar Pathway. Frontend prototype.</div>
//       </div>
//     </footer>
//   );
// }



import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="sp-footer">
      <div className="sp-footer-container">

        <div className="sp-footer-cols">

          {/* Brand */}
          <div className="sp-footer-brand">
            <Link to="/" className="sp-footer-logo">
              Scholar<em>Pathway</em>
            </Link>

            <p>
              Your Future Starts Here!
              Education and career guidance for Sri Lankan students.
            </p>

            <div className="sp-social-links">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>

          {/* Explore */}
          <div className="sp-footer-links">
            <h3>Explore</h3>
            <a href="/universities">Universities</a>
            <a href="/#courses">Courses</a>
            <a href="/#scholarships">Scholarships</a>
            <a href="/#foreign-education">Foreign Education</a>
          </div>

          {/* Institutions */}
          <div className="sp-footer-links">
            <h3>Institutions</h3>
            <a href="/institution-application">Become a Partner</a>
            <a href="/institution-application">Partner With Us</a>
          </div>

          {/* Company */}
          <div className="sp-footer-links">
            <h3>Company</h3>
            <a href="/#about">About Us</a>
            <a href="/#privacy">Terms &amp; Privacy</a>
          </div>

        </div>

        <div className="sp-footer-bottom">
          <p>© 2026 Scholar Pathway. All Rights Reserved.</p>
          <p>Designed for Sri Lankan Students 🇱🇰</p>
        </div>

      </div>
    </footer>
  );
}
