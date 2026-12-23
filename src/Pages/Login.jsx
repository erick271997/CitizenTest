
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Cofig/Config';
import '../Stalyes/Login.css';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);

      await signInWithEmailAndPassword(auth, email, password);

      navigate('/dashboard');
    } catch (error) {
      console.error(error);

      if (error.code === 'auth/invalid-credential') {
        setError('Incorrect email or password.');
      } else if (error.code === 'auth/user-not-found') {
        setError('No account found with this email.');
      } else if (error.code === 'auth/wrong-password') {
        setError('Incorrect password.');
      } else if (error.code === 'auth/invalid-email') {
        setError('Please enter a valid email.');
      } else {
        setError('Unable to sign in. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">

        <div className="login-header">
          <h1>Welcome Back!</h1>
          <p>Sign in to continue your citizenship journey.</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>

          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

        </form>

        <p className="login-register">
          Don't have an account?{' '}
          <Link to="/register">Create Account</Link>
        </p>

        <div className="login-divider">
          <span>OR</span>
        </div>

        <Link to="/practice" className="login-guest">
          Continue without an account
        </Link>

        <Link to="/" className="login-home">
          ← Back to Home
        </Link>

      </section>
    </main>
  );
}

export default Login;
