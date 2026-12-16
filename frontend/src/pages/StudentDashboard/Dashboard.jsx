import UniversitiesSection from './components/UniversitiesSection.jsx';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Dashboard.css';
import './ProfilePage.css';

import {
  OL_SUBJECTS,
  OL_BASKETS,
  OL_GRADES,
  AL_GRADES,
  STREAMS,
  COURSES,
} from './data.js';

import {
  summariseOL,
  summariseAL,
  evaluateCourses,
  evaluateScholarships,
  matchingUniversities,
  buildGuidance,
  olQualifiesForAL,
  govEligible,
} from './eligibility.js';

const MENU = [
  ['📊', 'Dashboard'],
  ['🏛️', 'Universities'],
  ['📘', 'Courses'],
  ['🏅', 'Scholarships'],
  ['👤', 'My Profile'],
  ['🤖', 'AI Career Guide'],
  ['❤️', 'Saved Items'],
  ['🔔', 'Notifications'],
  ['⚙️', 'Settings'],
];

const STATUS_LABEL = {
  match: 'Meets the guideline',
  check: 'Check requirements',
  later: 'Available later',
  no: 'Not matched yet',
};

const EMPTY_FORM = {
  ol: {
    year: '',
    language: '',
    religion: '',
    english: '',
    maths: '',
    science: '',
    history: '',
    b1: { subject: '', grade: '' },
    b2: { subject: '', grade: '' },
    b3: { subject: '', grade: '' },
  },
  al: {
    year: '',
    stream: '',
    cgt: '',
    subjects: [
      { name: '', grade: '' },
      { name: '', grade: '' },
      { name: '', grade: '' },
    ],
  },
};


// Load saved student results
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem('sp_results')) || null;
  } catch {
    return null;
  }
}

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  // Get logged-in student's name
 const [currentUser, setCurrentUser] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    return {};
  }
  });

  const studentName = currentUser.name?.trim() || 'Student';
  const avatarLetter = studentName.charAt(0).toUpperCase() || 'S';
  const profileImage = currentUser.profileImage || '';

  const [active, setActive] = useState('Dashboard');

useEffect(() => {
  const params = new URLSearchParams(location.search);
  const tab = params.get('tab');

  const allowedTabs = MENU.map(([, name]) => name);

  if (tab && allowedTabs.includes(tab)) {
    setActive(tab);
  } else {
    setActive('Dashboard');
  }
}, [location.search]);

  const [menuOpen, setMenuOpen] = useState(false);
  // Student Profile Management
  const [profileForm, setProfileForm] = useState({
    name: currentUser.name || '',
    gender: currentUser.gender || '',
    phone: currentUser.phone || '',
    district: currentUser.district || '',
  });

  const [profileMessage, setProfileMessage] = useState('');
  const [profileError, setProfileError] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileLoadingData, setProfileLoadingData] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const imageInputRef = useRef(null);
  const [saved, setSaved] = useState(loadSaved());
  const [form, setForm] = useState(saved || EMPTY_FORM);
  const [error, setError] = useState('');
  const [uniFilter, setUniFilter] = useState('All');
  const [schFilter, setSchFilter] = useState('All');
  const [uniSearch, setUniSearch] = useState('');
  const [courseSearch, setCourseSearch] = useState('');


  // LOGOUT FUNCTION
  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // Keep sp_results so student results are not lost.
    navigate('/', { replace: true });
  }
  // GET PROFILE DETAILS FROM BACKEND
  useEffect(() => {
    if (active !== 'My Profile') return;

    async function loadMyProfile() {
      setProfileLoadingData(true);
      setProfileError('');

      try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('Please login again.');

        const response = await fetch(
          'http://localhost:5000/api/profile/me',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Could not load profile');
        }

        setCurrentUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        setProfileForm({
          name: data.user.name || '',
          gender: data.user.gender || '',
          phone: data.user.phone || '',
          district: data.user.district || '',
        });
      } catch (err) {
        setProfileError(err.message);
      } finally {
        setProfileLoadingData(false);
      }
    }

    loadMyProfile();
  }, [active]);

  // UPDATE STUDENT PROFILE
  async function handleProfileUpdate(e) {
    e.preventDefault();
    setProfileMessage('');
    setProfileError('');
    setProfileLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        'http://localhost:5000/api/profile/update',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(profileForm),
        }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Profile update failed');
      }

      setCurrentUser(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      setProfileForm({
        name: data.user.name || '',
        gender: data.user.gender || '',
        phone: data.user.phone || '',
        district: data.user.district || '',
      });
      setIsEditingProfile(false);
      setProfileMessage('Profile updated successfully!');
    } catch (err) {
      setProfileError(err.message);
    } finally {
      setProfileLoading(false);
    }
  }

  // CANCEL PROFILE EDITING
  function handleCancelProfileEdit() {
    setProfileForm({
      name: currentUser.name || '',
      gender: currentUser.gender || '',
      phone: currentUser.phone || '',
      district: currentUser.district || '',
    });
    setIsEditingProfile(false);
    setProfileError('');
    setProfileMessage('');
  }

  // UPLOAD PROFILE PICTURE
  async function handleProfileImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setProfileError('Please choose an image file.');
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setProfileError('Image must be 2 MB or smaller.');
      e.target.value = '';
      return;
    }

    setImageLoading(true);
    setProfileError('');
    setProfileMessage('');

    try {
      const token = localStorage.getItem('token');
      const imageData = new FormData();
      imageData.append('profileImage', file);

      const response = await fetch(
        'http://localhost:5000/api/profile/upload-image',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: imageData,
        }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Image upload failed');
      }

      setCurrentUser(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      setProfileMessage('Profile picture updated successfully!');
    } catch (err) {
      setProfileError(err.message);
    } finally {
      setImageLoading(false);
      e.target.value = '';
    }
  }

  // ----- form handlers -----
  function setOl(key, value) {
    setForm({
      ...form,
      ol: { ...form.ol, [key]: value },
    });
  }

  function setBasket(key, field, value) {
  setForm({
    ...form,
    ol: {
      ...form.ol,
      [key]: {
        ...form.ol[key],
        [field]: value,
        ...(field === 'subject' ? { grade: '' } : {}),
      },
    },
  });
}

  function setAl(key, value) {
    if (key === 'stream') {
      const subjects = form.al.subjects.map((s) => ({
        ...s,
        name: '',
      }));

      setForm({
        ...form,
        al: { ...form.al, stream: value, subjects },
      });
    } else {
      setForm({
        ...form,
        al: { ...form.al, [key]: value },
      });
    }
  }

  function setSubject(index, key, value) {
    const subjects = form.al.subjects.map((s, i) =>
      i === index ? { ...s, [key]: value } : s
    );

    setForm({
      ...form,
      al: { ...form.al, subjects },
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const o = summariseOL(form.ol);
    const hasAl = form.al.stream !== '';

    if (o.entered === 0 && !hasAl) {
      setError('Please enter at least your O/L results.');
      return;
    }

    if (
      hasAl &&
      form.al.subjects.some((s) => !s.name || !s.grade)
    ) {
      setError('Choose all three A/L subjects and a grade for each.');
      return;
    }

    const cgt = form.al.cgt;

    if (
      cgt !== '' &&
      (isNaN(Number(cgt)) ||
        Number(cgt) < 0 ||
        Number(cgt) > 100)
    ) {
      setError('Common General Test marks must be between 0 and 100.');
      return;
    }

    setError('');
    setSaved(form);

    try {
      localStorage.setItem('sp_results', JSON.stringify(form));
    } catch {
      // Ignore storage errors
    }
  }

  function handleClear() {
    setForm(EMPTY_FORM);
    setSaved(null);
    setError('');

    try {
      localStorage.removeItem('sp_results');
    } catch {
      // Ignore storage errors
    }
  }

  function chooseMenu(name) {
    setActive(name);
    setMenuOpen(false);
  }

  // ----- processed results -----
  const ol = saved ? saved.ol : EMPTY_FORM.ol;
  const al = saved ? saved.al : EMPTY_FORM.al;

  const olSummary = summariseOL(ol);
  const alSummary = summariseAL(al);
  const courses = evaluateCourses(ol, al);
  const guidance = buildGuidance(ol, al);
  const universities = matchingUniversities(al.stream);
  const scholarships = evaluateScholarships(al);
  const olCheck = olQualifiesForAL(olSummary);

  const subjectOptions = form.al.stream
    ? STREAMS[form.al.stream]
    : [];

  // ---------------- views ----------------


function renderResultsForm() {
  return (
    <form className="db-card" onSubmit={handleSubmit} noValidate>
      <h2 className="db-title">Enter your exam results</h2>

      <p className="db-small">
        Choose the grade you got. Leave a subject empty if you did not sit it.
      </p>

      <div className="db-grid2 db-tight">

        {/* O/L */}
        <div className="db-box">
          <h3>O/L results</h3>

          <label>Exam year</label>
          <input
            type="number"
            placeholder="e.g. 2022"
            value={form.ol.year}
            onChange={(e) => setOl('year', e.target.value)}
          />

          {/* Regular O/L Subjects */}
          {OL_SUBJECTS.map(([key, label]) => (
            <div className="db-field-row" key={key}>
              <span>{label}</span>

              <select
                value={form.ol[key]}
                onChange={(e) => setOl(key, e.target.value)}
              >
                <option value="">–</option>

                {OL_GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          ))}

          {/* O/L Basket Subjects */}
          <h3>O/L Basket Subjects</h3>

          {Object.entries(OL_BASKETS).map(([key, basket]) => (
            <div className="db-field-row" key={key}>
              <span>{basket.label}</span>

              {/* Select one subject */}
              <select
                value={form.ol[key]?.subject || ''}
                onChange={(e) =>
                  setBasket(key, 'subject', e.target.value)
                }
              >
                <option value="">Select one subject</option>

                {basket.subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>

              {/* Select grade */}
              <select
                value={form.ol[key]?.grade || ''}
                onChange={(e) =>
                  setBasket(key, 'grade', e.target.value)
                }
              >
                <option value="">Select Grade</option>

                {OL_GRADES.map((grade) => (
                  <option key={grade} value={grade}>
                    {grade}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* A/L */}
        <div className="db-box">
          <h3>A/L results</h3>

          <label>Exam year</label>
          <input
            type="number"
            placeholder="e.g. 2024"
            value={form.al.year}
            onChange={(e) => setAl('year', e.target.value)}
          />

          <label>Stream</label>
          <select
            value={form.al.stream}
            onChange={(e) => setAl('stream', e.target.value)}
          >
            <option value="">Select stream (if you did A/L)</option>

            {Object.keys(STREAMS).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          {form.al.stream &&
            form.al.subjects.map((subject, i) => (
              <div className="db-field-row" key={i}>
                <select
                  value={subject.name}
                  onChange={(e) =>
                    setSubject(i, 'name', e.target.value)
                  }
                >
                  <option value="">Subject {i + 1}</option>

                  {subjectOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <select
                  value={subject.grade}
                  onChange={(e) =>
                    setSubject(i, 'grade', e.target.value)
                  }
                >
                  <option value="">Grade</option>

                  {AL_GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            ))}

          <label>Common General Test marks (0–100)</label>

          <input
            type="number"
            placeholder="e.g. 55"
            value={form.al.cgt}
            onChange={(e) => setAl('cgt', e.target.value)}
          />
        </div>
      </div>

      {error && <p className="db-error">{error}</p>}

      <div className="db-actions">
        <button type="submit" className="db-primary">
          Show my options
        </button>

        <button
          type="button"
          className="db-secondary"
          onClick={handleClear}
        >
          Clear results
        </button>
      </div>
    </form>
  );
}


  function renderSummary() {
    if (!saved) {
      return (
        <div className="db-empty">
          Enter your results above and press “Show my options”.
        </div>
      );
    }

    return (
      <>
        <div className="db-stats">
          <div className="db-card db-stat">
            <div>
              <b>{olSummary.passes}</b>
              <span>O/L passes</span>
            </div>
          </div>

          <div className="db-card db-stat">
            <div>
              <b>{olSummary.credits}</b>
              <span>O/L credits (C or better)</span>
            </div>
          </div>

          <div className="db-card db-stat">
            <div>
              <b>{alSummary.passes}</b>
              <span>A/L passes</span>
            </div>
          </div>

          <div className="db-card db-stat">
            <div>
              <b>{alSummary.cgt === null ? '–' : alSummary.cgt}</b>
              <span>Common General Test</span>
            </div>
          </div>
        </div>

        <div className="db-card db-top-gap">
          <h2 className="db-title">Your next steps</h2>

          <ul className="db-steps">
            {guidance.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>

          {olSummary.entered > 0 && (
            <p className="db-small">
              A/L entry check:{' '}
              {olCheck.ok
                ? 'meets the usual guideline'
                : 'not yet meeting the usual guideline'}.

              {alSummary.entered === 3 &&
                ` Government university guideline: ${
                  govEligible(alSummary) ? 'met' : 'not met'
                }.`}
            </p>
          )}
        </div>

        <h2 className="db-title">
          Qualifications that match your results
        </h2>

        {renderCourses(
          courses.filter(
            (c) => c.status === 'match' || c.status === 'check'
          )
        )}
      </>
    );
  }


function renderCourses(list = []) {
  const search = courseSearch.trim().toLowerCase();

  // Search courses
  const filteredList = list.filter((c) => {
    return (
      String(c.title || '').toLowerCase().includes(search) ||
      String(c.institution || '').toLowerCase().includes(search) ||
      String(c.level || '').toLowerCase().includes(search) ||
      String(c.duration || '').toLowerCase().includes(search) ||
      String(c.faculty || '').toLowerCase().includes(search)
    );
  });

  // Group courses by University / Institution
  const groupedCourses = filteredList.reduce((groups, course) => {
    const university = course.institution || 'Other Institutions';
    const faculty = course.faculty || 'Other Courses';

    if (!groups[university]) {
      groups[university] = {};
    }

    if (!groups[university][faculty]) {
      groups[university][faculty] = [];
    }

    groups[university][faculty].push(course);

    return groups;
  }, {});

  return (
    <>
      {/* Course Search */}
      <div className="db-search">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search course, university or faculty..."
          value={courseSearch}
          onChange={(e) => setCourseSearch(e.target.value)}
        />

        {courseSearch && (
          <button
            type="button"
            onClick={() => setCourseSearch('')}
            className="db-search-clear"
          >
            Clear
          </button>
        )}
      </div>

      {/* Course Results */}
      {filteredList.length === 0 ? (
        <div className="db-empty">
          No matching courses found. Try another search.
        </div>
      ) : (
        <div className="db-course-directory">
          {Object.entries(groupedCourses).map(
            ([university, faculties]) => (
              <section
                className="db-university-group"
                key={university}
              >
                <h2 className="db-university-title">
                  🎓 {university}
                </h2>

                {Object.entries(faculties).map(
                  ([faculty, facultyCourses]) => (
                    <div
                      className="db-faculty-group"
                      key={faculty}
                    >
                      <h3 className="db-faculty-title">
                        {faculty}
                      </h3>

                      <div className="db-grid2">
                        {facultyCourses.map((c) => (
                          <div
                            className="db-card"
                            key={c.id}
                          >
                            <h3>{c.title}</h3>

                            <p>
                              {c.level || 'Course'} ·{' '}
                              {c.duration || 'Duration not specified'}
                            </p>

                            <p className="db-reason">
                              {c.degreeType || 'Course information'}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </section>
            )
          )}
        </div>
      )}
    </>
  );
}



  function renderScholarships() {
    const list = scholarships.filter(
      (s) => schFilter === 'All' || s.group === schFilter
    );

    return (
      <>
        <h2 className="db-title">Scholarships</h2>

        <div className="db-tabs">
          {['All', 'Local', 'International'].map((f) => (
            <button
              key={f}
              className={schFilter === f ? 'on' : ''}
              onClick={() => setSchFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="db-grid3">
          {list.map((s) => (
            <div className="db-card" key={s.name}>
              <span className="db-tag">{s.funding}</span>

              {s.relevantNow && (
                <span className="db-status db-st-match">
                  Relevant for you
                </span>
              )}

              <h3>{s.name}</h3>

              <p>{s.where}</p>

              <p>{s.when}</p>
            </div>
          ))}
        </div>

        <p className="db-small">
          Check the official site for eligibility and deadlines.
        </p>
      </>
    );
  }

  // STUDENT PROFILE VIEW
  function renderProfile() {
    const completionFields = [
      currentUser.profileImage,
      currentUser.name,
      currentUser.gender,
      currentUser.email,
      currentUser.phone,
      currentUser.district,
    ];
    const completedCount = completionFields.filter(
      (value) => String(value || '').trim() !== ''
    ).length;
    const completion = Math.round(
      (completedCount / completionFields.length) * 100
    );
    const createdDate = currentUser.createdAt
      ? new Date(currentUser.createdAt).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        })
      : 'Not available';

    return (
      <section className="sp-profile-page">
        <div className="sp-profile-heading">
          <div>
            <p className="sp-profile-eyebrow">STUDENT ACCOUNT</p>
            <h1>My Profile</h1>
            <p>Manage your personal information and account details.</p>
          </div>
          <span className="sp-profile-id">
            {currentUser.studentId || 'Student ID pending'}
          </span>
        </div>

        {profileMessage && <div className="sp-profile-alert success">{profileMessage}</div>}
        {profileError && <div className="sp-profile-alert error">{profileError}</div>}

        {profileLoadingData ? (
          <div className="sp-profile-panel">Loading your profile...</div>
        ) : (
          <>
            <div className="sp-profile-layout">
              <aside className="sp-profile-panel sp-profile-summary">
                <div className="sp-profile-avatar-wrap">
                  {currentUser.profileImage ? (
                    <img
                      src={currentUser.profileImage}
                      alt="Student profile"
                      className="sp-profile-avatar"
                    />
                  ) : (
                    <div className="sp-profile-avatar sp-profile-avatar-letter">
                      {avatarLetter}
                    </div>
                  )}
                </div>
                <h2>{currentUser.name || 'Student'}</h2>
                <p>{currentUser.email || 'Email not available'}</p>
                <span className="sp-profile-role">Student Account</span>

                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sp-profile-file-input"
                  onChange={handleProfileImageChange}
                />
                <button
                  type="button"
                  className="sp-profile-outline-btn"
                  onClick={() => imageInputRef.current?.click()}
                  disabled={imageLoading}
                >
                  {imageLoading ? 'Uploading...' : 'Change Profile Picture'}
                </button>
                <p className="sp-profile-hint">JPG, PNG or WEBP · Maximum 2 MB</p>

                <div className="sp-profile-completion">
                  <div className="sp-profile-completion-label">
                    <span>Profile completion</span>
                    <strong>{completion}%</strong>
                  </div>
                  <div className="sp-profile-progress">
                    <span style={{ width: `${completion}%` }} />
                  </div>
                  <small>{completedCount} of 6 details completed</small>
                </div>
              </aside>

              <div className="sp-profile-main">
                <div className="sp-profile-panel">
                  <div className="sp-profile-section-heading">
                    <div>
                      <h2>Personal Details</h2>
                      <p>Your basic contact information</p>
                    </div>
                    {!isEditingProfile && (
                      <button
                        type="button"
                        className="sp-profile-edit-btn"
                        onClick={() => {
                          setProfileMessage('');
                          setProfileError('');
                          setIsEditingProfile(true);
                        }}
                      >
                        Edit Profile
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleProfileUpdate}>
                    <div className="sp-profile-fields">
                      <div className="sp-profile-field">
                        <label>Full Name</label>
                        <input
                          type="text"
                          value={profileForm.name}
                          disabled={!isEditingProfile}
                          onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="sp-profile-field">
                        <label>Gender</label>
                        <select
                          value={profileForm.gender}
                          disabled={!isEditingProfile}
                          onChange={(e) => setProfileForm({ ...profileForm, gender: e.target.value })}
                        >
                          <option value="">Select gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="sp-profile-field">
                        <label>Email Address</label>
                        <input type="email" value={currentUser.email || ''} disabled />
                        <small>Email address cannot be changed here.</small>
                      </div>
                      <div className="sp-profile-field">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          value={profileForm.phone}
                          disabled={!isEditingProfile}
                          onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        />
                      </div>
                      <div className="sp-profile-field">
                        <label>District</label>
                        <input
                          type="text"
                          value={profileForm.district}
                          disabled={!isEditingProfile}
                          onChange={(e) => setProfileForm({ ...profileForm, district: e.target.value })}
                        />
                      </div>
                    </div>

                    {isEditingProfile && (
                      <div className="sp-profile-actions">
                        <button type="submit" className="db-primary" disabled={profileLoading}>
                          {profileLoading ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                          type="button"
                          className="db-secondary"
                          onClick={handleCancelProfileEdit}
                          disabled={profileLoading}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </form>
                </div>

                <div className="sp-profile-panel">
                  <div className="sp-profile-section-heading">
                    <div>
                      <h2>Account Information</h2>
                      <p>Your Scholar Pathway account details</p>
                    </div>
                  </div>
                  <div className="sp-profile-account-grid">
                    <div>
                      <span>Student ID</span>
                      <strong>{currentUser.studentId || 'Not assigned'}</strong>
                    </div>
                    <div>
                      <span>Account Created</span>
                      <strong>{createdDate}</strong>
                    </div>
                    <div>
                      <span>Account Type</span>
                      <strong>{currentUser.role || 'Student'}</strong>
                    </div>
                  </div>
                </div>

                <div className="sp-profile-panel">
                  <div className="sp-profile-section-heading">
                    <div>
                      <h2>Security</h2>
                      <p>Keep your account secure</p>
                    </div>
                  </div>
                  <div className="sp-profile-security-row">
                    <div>
                      <strong>Password</strong>
                      <p>Change your password to protect your account.</p>
                    </div>
                    <button type="button" className="sp-profile-outline-btn" disabled title="Password change API is not connected yet">
                      Change Password
                    </button>
                  </div>
                  <p className="sp-profile-hint">Password change will be enabled after its secure backend API is added.</p>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    );
  }


  function renderView() {
    if (active === 'Dashboard') {
      return (
        <>
          <div className="db-welcome">
            <div>
              <h1>Welcome back, {studentName}!</h1>
              <p>
                Enter your O/L and A/L results and we will show the education options that fit them.
              </p>
            </div>
          </div>

          {renderResultsForm()}
          {renderSummary()}
        </>
      );
    }

    if (active === 'Universities') {
  return (
    <UniversitiesSection
      universities={universities}
      al={al}
      uniSearch={uniSearch}
      setUniSearch={setUniSearch}
      uniFilter={uniFilter}
      setUniFilter={setUniFilter}
    />
  );
}

    if (active === 'Courses') {
      return (
        <>
          <h2 className="db-title">Courses directory</h2>

          {!saved && (
            <p className="db-small">
              Add your results on the Dashboard to see which courses match you.
            </p>
          )}

          {renderCourses(COURSES)}
        </>
      );
    }

    if (active === 'Scholarships') {
      return renderScholarships();
    }

    if (active === 'My Profile') {
      return renderProfile();
    }

    return (
      <div className="db-empty">
        The “{active}” page is not built yet.
      </div>
    );
  }

  return (
  <div className="db-page">
    <main className="db-main">

      {/* Dashboard Content */}
      {renderView()}

    </main>
  </div>
);
}

export default Dashboard;