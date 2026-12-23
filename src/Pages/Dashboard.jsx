
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  onAuthStateChanged,
  signOut,
  updateProfile,
} from 'firebase/auth';

import { auth } from '../Cofig/Config';
import '../Stalyes/Dashboard.css';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [displayName, setDisplayName] = useState('');
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  // Detectar sesión de Firebase
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        setDisplayName(currentUser.displayName || '');
        setNewName(currentUser.displayName || '');
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Actualizar nombre
  const handleUpdateName = async (event) => {
    event.preventDefault();

    if (!newName.trim()) {
      setError('Please enter your name.');
      setMessage('');
      return;
    }

    if (!auth.currentUser) return;

    setSaving(true);
    setError('');
    setMessage('');

    try {
      await updateProfile(auth.currentUser, {
        displayName: newName.trim(),
      });

      setDisplayName(newName.trim());
      setMessage('Your name has been updated successfully!');
    } catch (err) {
      console.error('Profile update error:', err);
      setError('We could not update your name. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Cerrar sesión
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (err) {
      console.error('Logout error:', err);
      setError('Could not sign out. Please try again.');
    }
  };

  if (loading) {
    return (
      <main className="dashboard-loading">
        <div className="dashboard-spinner"></div>
        <p>Loading your dashboard...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="dashboard-loading">
        <h2>Please log in to continue.</h2>
        <Link to="/login" className="dashboard-primary-btn">
          Log in
        </Link>
      </main>
    );
  }

  const firstLetter = (
    displayName || user.email || 'U'
  ).charAt(0).toUpperCase();

  return (
    <main className="dashboard-page">

      {/* ENCABEZADO */}
      <section className="dashboard-welcome">
        <div className="dashboard-welcome-content">
          <span className="dashboard-eyebrow">
            CITIZENTEST STUDENT PORTAL
          </span>

          <h1>
            Welcome back, {displayName || 'Student'}!
          </h1>

          <p>
            Your journey to U.S. citizenship continues here.
            Keep learning, practicing, and moving forward.
          </p>
        </div>

        <div className="dashboard-welcome-decoration">
          <div className="dashboard-book-icon">★</div>
          <span>LEARN · PRACTICE · SUCCEED</span>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <div className="dashboard-container">

        {/* PERFIL */}
        <section className="dashboard-profile-card">
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-label">YOUR ACCOUNT</span>
              <h2>My Profile</h2>
            </div>

            <span className="dashboard-status">
              <span></span>
              Active account
            </span>
          </div>

          <div className="dashboard-profile-info">
            <div className="dashboard-avatar">
              {firstLetter}
            </div>

            <div className="dashboard-user-details">
              <h3>{displayName || 'Student'}</h3>
              <p>{user.email}</p>
              <span>CitizenTest Member</span>
            </div>
          </div>

          <div className="dashboard-profile-divider"></div>

          <h3 className="dashboard-form-title">
            Personal information
          </h3>

          <form
            className="dashboard-name-form"
            onSubmit={handleUpdateName}
          >
            <label htmlFor="student-name">
              Your full name
            </label>

            <input
              id="student-name"
              type="text"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />

            <button
              type="submit"
              className="dashboard-primary-btn"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save changes'}
            </button>
          </form>

          {message && (
            <p className="dashboard-success-message">
              {message}
            </p>
          )}

          {error && (
            <p className="dashboard-error-message">
              {error}
            </p>
          )}
        </section>

        {/* ACCESOS DE APRENDIZAJE */}
        <section className="dashboard-learning">
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-label">YOUR LEARNING</span>
              <h2>Continue learning</h2>
            </div>
          </div>

          <div className="dashboard-learning-grid">

            <Link to="/practice" className="dashboard-learning-card">
              <div className="learning-card-icon practice-icon">
                ✓
              </div>
              <h3>Practice Questions</h3>
              <p>
                Answer civics questions and improve your knowledge.
              </p>
              <span>Start practicing →</span>
            </Link>

            <Link to="/study" className="dashboard-learning-card">
              <div className="learning-card-icon study-icon">
                📚
              </div>
              <h3>Study Materials</h3>
              <p>
                Review important topics and study lessons.
              </p>
              <span>Continue studying →</span>
            </Link>

            <Link to="/mock-exam" className="dashboard-learning-card">
              <div className="learning-card-icon exam-icon">
                ★
              </div>
              <h3>Mock Exam</h3>
              <p>
                Test your knowledge with a practice exam.
              </p>
              <span>Take an exam →</span>
            </Link>

          </div>
        </section>

        {/* MENSAJE */}
        <section className="dashboard-motivation">
          <div className="motivation-star">★</div>
          <div>
            <h3>Your goal is within reach.</h3>
            <p>
              Every question you practice brings you one step
              closer to your U.S. citizenship goal.
            </p>
          </div>
        </section>

        {/* CERRAR SESIÓN */}
        <div className="dashboard-logout-area">
          <button
            type="button"
            className="dashboard-logout-btn"
            onClick={handleLogout}
          >
            Sign Out
          </button>
        </div>

      </div>
    </main>
  );
}

export default Dashboard;
