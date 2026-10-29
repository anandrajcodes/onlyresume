import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { setAdminToken } from '../services/adminSession';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);
  const [showAdminCode, setShowAdminCode] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAdminError('');
    setAdminLoading(true);
    try {
      const response = await api.post('/admin/login', { code: adminCode });
      setAdminToken(response.data.token);
      setAdminCode('');
      setShowAdminModal(false);
      navigate('/admin');
    } catch (err) {
      setAdminError(
        err.response?.status === 429
          ? 'Too many attempts. Please try again later.'
          : err.response?.data?.message || 'Admin login failed. Please try again.'
      );
    } finally {
      setAdminLoading(false);
    }
  };

  const closeAdminModal = () => {
    if (adminLoading) return;
    setShowAdminModal(false);
    setAdminCode('');
    setAdminError('');
    setShowAdminCode(false);
  };

  return (
    <div className="auth-page login-page">
      <header className="auth-header">
        <Link className="auth-brand" to="/">ONLY<span>RESUME</span></Link>
        <div className="auth-header-right">
          <button className="auth-admin-trigger" type="button" onClick={() => { setAdminError(''); setShowAdminModal(true); }}>Admin access <span aria-hidden="true">↗</span></button>
        </div>
      </header>

      <main className="auth-main">
        <section className="auth-side-copy">
          <div className="auth-eyebrow"><span className="auth-eyebrow-dot" /> YOUR PROFESSIONAL SPACE</div>
          <h1>Your next chapter<br />starts <span>here.</span></h1>
          <p>Pick up where you left off. Your skills, resume, and professional story are just a sign-in away.</p>
          <div className="auth-quote">
            <div className="auth-quote-mark">“</div>
            <p>Make it easy for the right people to discover what you do best.</p>
            <span>THE ONLYRESUME APPROACH</span>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-card-topline"><span>MEMBER SIGN IN</span><span className="auth-secure"><span /> SECURE ACCESS</span></div>
          <div className="auth-card-heading">
            <h2>Welcome back.</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <p className="auth-alert" role="alert">{error}</p>}
            <div className="auth-field">
              <label htmlFor="login-username">USERNAME</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon" aria-hidden="true">@</span>
                <input id="login-username" placeholder="Your username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required autoComplete="username" />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">PASSWORD</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon" aria-hidden="true">⌑</span>
                <input id="login-password" placeholder="Enter your password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
                <button className="auth-password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button>
              </div>
            </div>

            <button className="auth-submit" type="submit" disabled={loading}>
              <span>{loading ? 'Signing in…' : 'Sign in to your account'}</span><span className="auth-submit-arrow">↗</span>
            </button>
          </form>

          <div className="auth-card-bottom">
            <span>New to ONLYRESUME?</span><Link to="/signup">Create an account</Link>
          </div>
        </section>
      </main>

      <footer className="auth-footer"><span>© {new Date().getFullYear()} ONLYRESUME</span><span>One link. Your whole professional story.</span></footer>

      {showAdminModal && (
        <div className="auth-modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) closeAdminModal(); }} onKeyDown={(e) => { if (e.key === 'Escape') closeAdminModal(); }}>
          <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title">
            <div className="auth-modal-heading">
              <div><div className="auth-modal-icon">⌘</div><h2 id="admin-modal-title">Admin access</h2><p>Enter your administrator access code.</p></div>
              <button className="auth-modal-close" type="button" onClick={closeAdminModal} disabled={adminLoading} aria-label="Close admin login">×</button>
            </div>
            <form className="auth-form" onSubmit={handleAdminLogin}>
              <div className="auth-field">
                <label htmlFor="admin-code">ACCESS CODE</label>
                <div className="auth-input-wrap">
                  <span className="auth-input-icon" aria-hidden="true">⌑</span>
                  <input id="admin-code" type={showAdminCode ? 'text' : 'password'} value={adminCode} onChange={(e) => setAdminCode(e.target.value)} autoComplete="off" autoFocus required maxLength={256} placeholder="Enter admin code" />
                  <button className="auth-password-toggle" type="button" onClick={() => setShowAdminCode(!showAdminCode)} aria-label={showAdminCode ? 'Hide access code' : 'Show access code'}>{showAdminCode ? 'Hide' : 'Show'}</button>
                </div>
              </div>
              {adminError && <p className="auth-alert" role="alert">{adminError}</p>}
              <button className="auth-submit" type="submit" disabled={adminLoading || !adminCode.trim()}><span>{adminLoading ? 'Verifying…' : 'Enter admin dashboard'}</span><span className="auth-submit-arrow">↗</span></button>
            </form>
            <p className="auth-modal-footnote">Authorized administrators only.</p>
          </section>
        </div>
      )}
    </div>
  );
};

export default Login;
