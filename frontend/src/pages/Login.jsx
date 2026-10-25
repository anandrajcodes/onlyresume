
import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { setAdminToken } from '../services/adminSession';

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
      setError(
        err.response?.data?.message || 'Login failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAdminError('');
    setAdminLoading(true);

    try {
      const response = await api.post('/admin/login', {
        code: adminCode,
      });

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
    <div className="min-h-screen bg-background text-on-background font-body-md flex flex-col">
      {/* Header Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface dark:bg-surface border-b border-outline-variant flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto left-0 right-0">
        <div className="font-display-lg text-headline-md text-primary dark:text-primary tracking-tight">
          <Link to="/">ONLYRESUME</Link>
        </div>

        <div className="flex gap-md items-center">
          <Link
            className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors duration-200"
            to="/"
          >
            Help
          </Link>

          <button
            type="button"
            onClick={() => {
              setAdminError('');
              setShowAdminModal(true);
            }}
            className="text-xs font-medium border border-outline-variant rounded-lg px-3 py-2 text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
          >
            Admin
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center px-gutter pt-xl pb-xl mt-16">
        <div className="w-full max-w-[440px] login-card p-xl flex flex-col gap-lg shadow-[0_20px_40px_rgba(0,0,0,0.6)] border border-outline-variant rounded-xl bg-surface-container">
          <div className="space-y-base">
            <h1 className="font-display-lg text-headline-lg text-on-surface tracking-tight">
              Welcome Back
            </h1>
            <p className="font-body-md text-on-surface-variant">
              Please enter your credentials to access your professional gallery.
            </p>
          </div>

          <form className="flex flex-col gap-md" onSubmit={handleSubmit}>
            {error && <p className="text-error text-sm">{error}</p>}

            {/* Username */}
            <div className="space-y-xs group">
              <label
                className="font-label-sm text-label-sm text-secondary transition-colors group-focus-within:text-primary"
                htmlFor="username"
              >
                USERNAME
              </label>

              <div className="relative flex items-center login-card input-glow transition-all duration-300">
                <span className="material-symbols-outlined absolute left-md text-on-surface-variant">
                  person
                </span>

                <input
                  className="w-full bg-surface-container-high border border-outline-variant py-md pl-[52px] pr-md text-on-surface focus:outline-none focus:border-primary transition-all duration-300 font-body-md rounded"
                  id="username"
                  placeholder="alexander.vance"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-xs group">
              <label
                className="font-label-sm text-label-sm text-secondary transition-colors group-focus-within:text-primary"
                htmlFor="password"
              >
                PASSWORD
              </label>

              <div className="relative flex items-center login-card input-glow transition-all duration-300">
                <span className="material-symbols-outlined absolute left-md text-on-surface-variant">
                  lock
                </span>

                <input
                  className="w-full bg-surface-container-high border border-outline-variant py-md pl-[52px] pr-[52px] text-on-surface focus:outline-none focus:border-primary transition-all duration-300 font-body-md rounded"
                  id="password"
                  placeholder="••••••••"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-md text-on-surface-variant hover:text-primary"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <button
              className="mt-xs w-full bg-primary-container text-on-primary py-md font-body-md font-medium hover:opacity-90 active:scale-[0.98] transition-all flex justify-center items-center gap-xs rounded disabled:opacity-60 disabled:cursor-not-allowed"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
              {!loading && (
                <span className="material-symbols-outlined text-[20px]">
                  arrow_forward
                </span>
              )}
            </button>
          </form>

          <div className="pt-md border-t border-outline-variant flex flex-col items-center gap-xs">
            <span className="text-on-surface-variant font-label-sm text-label-sm">
              NEW TO THE PLATFORM?
            </span>
            <Link
              className="text-primary font-body-md font-medium hover:underline underline-offset-4 decoration-primary/30 transition-all"
              to="/signup"
            >
              Create Account
            </Link>
          </div>
        </div>
      </main>

      {/* Admin Code Modal */}
      {showAdminModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeAdminModal();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') closeAdminModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-modal-title"
            className="w-full max-w-[400px] rounded-2xl border border-outline-variant bg-surface-container p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined">admin_panel_settings</span>
                </div>

                <h2
                  id="admin-modal-title"
                  className="text-xl font-semibold text-on-surface"
                >
                  Admin Access
                </h2>

                <p className="mt-1 text-sm text-on-surface-variant">
                  Enter your administrator access code.
                </p>
              </div>

              <button
                type="button"
                onClick={closeAdminModal}
                disabled={adminLoading}
                aria-label="Close admin login"
                className="rounded-lg p-2 text-on-surface-variant hover:bg-surface-container-high"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <label
                htmlFor="admin-code"
                className="block text-xs font-semibold tracking-wider text-on-surface-variant"
              >
                ACCESS CODE
              </label>

              <div className="relative">
                <input
                  id="admin-code"
                  type={showAdminCode ? 'text' : 'password'}
                  value={adminCode}
                  onChange={(e) => setAdminCode(e.target.value)}
                  autoComplete="off"
                  autoFocus
                  required
                  maxLength={256}
                  placeholder="Enter admin code"
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-high px-4 py-3 pr-12 text-on-surface outline-none focus:border-primary"
                />

                <button
                  type="button"
                  onClick={() => setShowAdminCode(!showAdminCode)}
                  aria-label={showAdminCode ? 'Hide access code' : 'Show access code'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary"
                >
                  <span className="material-symbols-outlined">
                    {showAdminCode ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>

              {adminError && (
                <p role="alert" className="text-sm text-error">
                  {adminError}
                </p>
              )}

              <button
                type="submit"
                disabled={adminLoading || !adminCode.trim()}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-container py-3 font-medium text-on-primary transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {adminLoading ? 'Verifying...' : 'Enter Admin Dashboard'}
                {!adminLoading && (
                  <span className="material-symbols-outlined text-lg">
                    arrow_forward
                  </span>
                )}
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-on-surface-variant">
              Authorized administrators only.
            </p>
          </div>
        </div>
      )}

      {/* Visual Anchor */}
      <div className="fixed bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-20">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>

      {/* Footer */}
      <footer className="w-full py-xl bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto gap-md">
          <div className="font-label-sm text-label-sm text-on-surface-variant">
            © 2024 ONLYRESUME. All rights reserved.
          </div>

          <div className="flex gap-md">
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">
              Privacy Policy
            </a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">
              Terms of Service
            </a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Login;
