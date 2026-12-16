
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const MENU = [
  { icon: '📊', name: 'Dashboard' },
  { icon: '🎓', name: 'Students' },
  { icon: '🏛️', name: 'Institutions' },
  { icon: '📘', name: 'Courses' },
  { icon: '🏅', name: 'Scholarships' },
  { icon: '📈', name: 'Reports' },
  { icon: '⚙️', name: 'Settings' },
];

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function AdminDashboard() {
  const [active, setActive] = useState('Dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

  const [stats, setStats] = useState({
    totalStudents: 0,
    totalInstitutions: 0,
    totalApplications: 0,
    pendingApplications: 0,
  });

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    fetchAdminData();
  }, []);

  async function fetchAdminData() {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [statsResponse, studentsResponse] = await Promise.all([
        fetch(`${API_URL}/api/admin/stats`, { headers }),
        fetch(`${API_URL}/api/admin/students`, { headers }),
      ]);

      const statsData = await statsResponse.json();
      const studentsData = await studentsResponse.json();

      if (
        statsResponse.status === 401 ||
        statsResponse.status === 403 ||
        studentsResponse.status === 401 ||
        studentsResponse.status === 403
      ) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        return;
      }

      if (!statsResponse.ok) {
        throw new Error(
          statsData.message || 'Unable to load dashboard statistics'
        );
      }

      if (!studentsResponse.ok) {
        throw new Error(
          studentsData.message || 'Unable to load students'
        );
      }

      setStats(statsData.stats || {});
      setStudents(studentsData.students || []);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  }

  const districts = [
    ...new Set(
      students
        .map((student) => student.district?.trim())
        .filter(Boolean)
    ),
  ].sort((a, b) => a.localeCompare(b));

  const filteredStudents = students.filter((student) => {
    const name = String(student.fullName || student.name || '').toLowerCase();
    const email = String(student.email || '').toLowerCase();
    const district = String(student.district || '').toLowerCase();
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      name.includes(searchText) || email.includes(searchText);

    const matchesDistrict =
      selectedDistrict === '' ||
      district === selectedDistrict.toLowerCase();

    return matchesSearch && matchesDistrict;
  });

  function clearFilters() {
    setSearch('');
    setSelectedDistrict('');
  }

  function renderStudents() {
    return (
      <section className="ad-card">
        <div className="ad-section-header">
          <h2>Students ({filteredStudents.length})</h2>

          <button
            className="ad-refresh-btn"
            onClick={fetchAdminData}
            disabled={loading}
          >
            🔄 Refresh
          </button>
        </div>

        <div className="ad-filter-row">
          <input
            type="text"
            className="ad-search"
            placeholder="Search by student name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="ad-search ad-district-filter"
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
          >
            <option value="">All Districts</option>

            {districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>

          <button
            className="ad-refresh-btn"
            onClick={clearFilters}
            type="button"
          >
            Clear Filters
          </button>
        </div>

        {loading ? (
          <p>Loading students...</p>
        ) : error ? (
          <p className="ad-error">{error}</p>
        ) : filteredStudents.length === 0 ? (
          <p>No students found. Try changing your search or filters.</p>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Photo</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>District</th>
                  <th>Registered Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student._id}>
                 <td>
              {student.profileImage ? (
                   <img
                  src={student.profileImage}
                  alt="Student"
                  className="ad-student-table-image"
               />
                ) : (
                <div className="ad-student-table-avatar">
                   {(student.fullName || student.name || 'S')
                     .charAt(0)
                     .toUpperCase()}
                  </div>
                      )}
                   </td>

                    <td>{student.fullName || student.name || 'N/A'}</td>
                    <td>{student.email || 'N/A'}</td>
                    <td>{student.phone || student.phoneNumber || 'N/A'}</td>
                    <td>{student.district || 'N/A'}</td>
                    <td>
                      {student.createdAt
                        ? new Date(student.createdAt).toLocaleDateString()
                        : 'N/A'}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="ad-view-btn"
                        onClick={() => setSelectedStudent(student)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    );
  }

  function renderContent() {
    switch (active) {
      case 'Students':
        return renderStudents();

      case 'Institutions':
        return (
          <section className="ad-card">
            <h2>Institutions</h2>
            <p>Institution management will be connected next.</p>
          </section>
        );

      case 'Courses':
        return (
          <section className="ad-card">
            <h2>Courses</h2>
            <p>Course management will be connected next.</p>
          </section>
        );

      case 'Scholarships':
        return (
          <section className="ad-card">
            <h2>Scholarships</h2>
            <p>Scholarship management will be connected next.</p>
          </section>
        );

      case 'Reports':
        return (
          <section className="ad-card">
            <h2>Reports</h2>
            <p>Reports and analytics will be available here.</p>
          </section>
        );

      case 'Settings':
        return (
          <section className="ad-card">
            <h2>Settings</h2>
            <p>Admin account settings will be available here.</p>
          </section>
        );

      default:
        return (
          <>
            <section className="ad-welcome">
              <h1>Welcome, Site Admin!</h1>
              <p>Here is what is happening on Scholar Pathway.</p>
            </section>

            {error && <p className="ad-error">{error}</p>}

            <section className="ad-stats">
              <div className="ad-stat-card">
                <span>🎓</span>
                <div>
                  <h2>{loading ? '...' : stats.totalStudents ?? 0}</h2>
                  <p>Total Students</p>
                </div>
              </div>

              <div className="ad-stat-card">
                <span>🏛️</span>
                <div>
                  <h2>{loading ? '...' : stats.totalInstitutions ?? 0}</h2>
                  <p>Total Institutions</p>
                </div>
              </div>

              <div className="ad-stat-card">
                <span>📄</span>
                <div>
                  <h2>{loading ? '...' : stats.totalApplications ?? 0}</h2>
                  <p>Total Applications</p>
                </div>
              </div>

              <div className="ad-stat-card">
                <span>⏳</span>
                <div>
                  <h2>{loading ? '...' : stats.pendingApplications ?? 0}</h2>
                  <p>Pending Applications</p>
                </div>
              </div>
            </section>

            <section className="ad-card">
              <div className="ad-section-header">
                <h2>Newest Students</h2>
                <button
                  className="ad-refresh-btn"
                  onClick={() => setActive('Students')}
                >
                  View All
                </button>
              </div>

              {loading ? (
                <p>Loading students...</p>
              ) : students.length === 0 ? (
                <p>No students registered yet.</p>
              ) : (
                students.slice(0, 5).map((student) => (
                  <div className="ad-list-item" key={student._id}>
                    <div>
                      <strong>
                        {student.fullName || student.name || 'N/A'}
                      </strong>
                      <p>{student.email}</p>
                    </div>
                    <span>{student.district || 'N/A'}</span>
                  </div>
                ))
              )}
            </section>
          </>
        );
    }
  }

  return (
    <div className="ad-page">
      <aside className={`ad-sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="ad-brand">
          🎓 Scholar<span>Pathway</span>
        </div>

        <p className="ad-admin-label">ADMIN PANEL</p>

        {MENU.map((item) => (
          <button
            key={item.name}
            className={`ad-menu-item ${
              active === item.name ? 'active' : ''
            }`}
            onClick={() => {
              setActive(item.name);
              setMenuOpen(false);
            }}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}

        <button
          className="ad-menu-item ad-logout"
          onClick={handleLogout}
        >
          <span>🚪</span> Logout
        </button>
      </aside>

      <main className="ad-main">
        <header className="ad-topbar">
          <button
            className="ad-burger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          <span>Administrator Panel</span>

          <div className="ad-user">
            <div className="ad-avatar">A</div>
            <strong>Site Admin</strong>
          </div>
        </header>

        <div className="ad-content">
          {renderContent()}
        </div>
      </main>

      {/* Student Details Popup */}
      {selectedStudent && (
        <div
          className="ad-modal-overlay"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="ad-student-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ad-modal-header">
              <h2>Student Profile</h2>

              <button
                type="button"
                className="ad-modal-close"
                onClick={() => setSelectedStudent(null)}
                aria-label="Close student details"
              >
                ✕
              </button>
            </div>

            <div className="ad-modal-body">
              {selectedStudent.profileImage ? (
             <img
                src={selectedStudent.profileImage}
                alt="Student Profile"
                className="ad-student-profile-image"
             />
            ) : (
            <div className="ad-student-avatar">
                {(selectedStudent.fullName || selectedStudent.name || 'S')
                  .charAt(0)
                  .toUpperCase()}
            </div>
            )}

              <h3>
                {selectedStudent.fullName ||
                  selectedStudent.name ||
                  'N/A'}
              </h3>

              <p className="ad-student-role">Student Account</p>

              <div className="ad-detail-list">
                <div className="ad-detail-row">
                  <strong>Full Name</strong>
                  <span>
                    {selectedStudent.fullName ||
                      selectedStudent.name ||
                      'N/A'}
                  </span>
                </div>

                <div className="ad-detail-row">
                  <strong>Email</strong>
                  <span>{selectedStudent.email || 'N/A'}</span>
                </div>

                <div className="ad-detail-row">
                  <strong>Phone</strong>
                  <span>
                    {selectedStudent.phone ||
                      selectedStudent.phoneNumber ||
                      'N/A'}
                  </span>
                </div>

                <div className="ad-detail-row">
                  <strong>District</strong>
                  <span>{selectedStudent.district || 'N/A'}</span>
                </div>

                <div className="ad-detail-row">
                  <strong>Interests</strong>

                  <span>
                  {selectedStudent.interests?.length > 0
                   ? selectedStudent.interests.join(', ')
                    : 'No interests added'}
                  </span>
                </div>

                <div className="ad-detail-row">
                  <strong>Registered Date</strong>
                  <span>
                    {selectedStudent.createdAt
                      ? new Date(
                          selectedStudent.createdAt
                        ).toLocaleString()
                      : 'N/A'}
                  </span>
                </div>

                <div className="ad-detail-row">
                  <strong>Student ID</strong>
                  <span>{selectedStudent._id || 'N/A'}</span>
                </div>
              </div>
            </div>

            <div className="ad-modal-footer">
              <button
                type="button"
                className="ad-modal-done"
                onClick={() => setSelectedStudent(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;