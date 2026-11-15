
import { Link, useNavigate } from 'react-router-dom';
import './AuthNavbar.css';

export default function AuthNavbar() {
  const navigate = useNavigate();

  function handleBack() {
    navigate(-1);
  }

  return (
    <nav className="auth-navbar">

      <button
        type="button"
        className="auth-back"
        onClick={handleBack}
        aria-label="Go back"
      >
        ←
      </button>

      <Link to="/" className="auth-logo">
        Scholar Pathway
      </Link>

      <div className="auth-nav-links">
        <Link to="/login">Login</Link>
        <span>|</span>
        <Link to="/register">Register</Link>
      </div>

    </nav>
  );
}
