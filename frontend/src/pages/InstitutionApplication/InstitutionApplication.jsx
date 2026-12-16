
import { useState } from 'react';
import './InstitutionApplication.css';

export default function InstitutionApplication() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    jobTitle: '',
    institutionName: '',
    email: '',
    message: '',
    consent: false,
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle input changes
  function handleChange(e) {
    const { name, value, checked, type } = e.target;

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  }

  // Submit application to backend
  async function handleSubmit(e) {
    e.preventDefault();

    setSuccess('');
    setError('');
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/institution-applications`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Application submission failed.'
        );
      }

      setSuccess(
        'Your application has been submitted successfully!'
      );

      // Clear form after successful submission
      setForm({
        firstName: '',
        lastName: '',
        jobTitle: '',
        institutionName: '',
        email: '',
        message: '',
        consent: false,
      });

    } catch (err) {
      console.error('Application Error:', err);

      setError(
        err.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="institution-page">
      <div className="institution-container">

        <div className="institution-heading">
          <span>PARTNER WITH US</span>
          <h1>Join Scholar Pathway</h1>
          <p>
            Connect your institution with students
            and help them discover their future.
          </p>
        </div>

        <form
          className="institution-form"
          onSubmit={handleSubmit}
        >
          <h2>Institution Application</h2>
          <p>Fill in your institution details below.</p>

          {/* Success Message */}
          {success && (
            <div className="institution-success">
              {success}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="institution-error">
              {error}
            </div>
          )}

          <div className="institution-grid">

            <div>
              <label>First Name *</label>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label>Last Name *</label>
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label>Job Title *</label>
              <input
                name="jobTitle"
                value={form.jobTitle}
                onChange={handleChange}
                placeholder="e.g. Director"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label>Institution Name *</label>
              <input
                name="institutionName"
                value={form.institutionName}
                onChange={handleChange}
                placeholder="Enter institution name"
                required
                disabled={loading}
              />
            </div>

            <div className="institution-full">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="institution@example.com"
                required
                disabled={loading}
              />
            </div>

            <div className="institution-full">
              <label>Your Message *</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your institution..."
                rows="5"
                required
                disabled={loading}
              />
            </div>

          </div>

          <label className="institution-consent">
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={handleChange}
              required
              disabled={loading}
            />
            I agree to the Privacy Policy and Terms.
          </label>

          <button
            type="submit"
            className="institution-submit"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Application'}
          </button>

        </form>
      </div>
    </main>
  );
}
