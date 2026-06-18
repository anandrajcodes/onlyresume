import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isAvailable, setIsAvailable] = useState(null);
  const { signup, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleUsernameChange = async (e) => {
    const val = e.target.value;
    setUsername(val);
    if (val.length >= 3) {
      try {
        const res = await api.get(`/auth/check-username/${val}`);
        setIsAvailable(res.data.available);
      } catch {
        setIsAvailable(false);
      }
    } else {
      setIsAvailable(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup({ username, password });
      await login(username, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md flex flex-col">
      <header className="fixed top-0 w-full z-50 bg-surface dark:bg-surface border-b border-outline-variant/30">
        <div className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
          <div className="font-display-lg text-headline-md text-primary tracking-tight">
            <Link to="/">ONLYRESUME</Link>
          </div>
          <Link className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors duration-200" to="/login">Log In</Link>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center px-gutter pt-16 mt-16">
        <div className="w-full max-w-[440px] bg-surface-container border border-outline-variant rounded-xl p-lg flex flex-col gap-md shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
          <div className="space-y-base">
            <h1 className="font-headline-md text-headline-md text-on-surface">Secure Registration</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Step into the professional elite.</p>
          </div>

          <form className="flex flex-col gap-sm" onSubmit={handleSubmit}>
            {error && <p className="text-error text-sm">{error}</p>}

            <div className="flex flex-col gap-base">
              <label className="font-label-sm text-label-sm text-outline uppercase tracking-widest" htmlFor="username">Username</label>
              <div className="relative group">
                <input
                  className="w-full bg-surface-container-high border border-outline-variant rounded px-sm py-sm focus:outline-none focus:border-primary transition-all duration-300 font-body-md text-body-md placeholder:text-on-surface-variant/40"
                  id="username"
                  placeholder="alexander_vance"
                  type="text"
                  value={username}
                  onChange={handleUsernameChange}
                  required
                  autoComplete="username"
                />
                {isAvailable === true && (
                  <div className="absolute right-sm top-1/2 -translate-y-1/2 flex items-center gap-xs text-primary-container transition-opacity duration-300">
                    <span className="font-label-sm text-label-sm">Available</span>
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                )}
                {isAvailable === false && (
                  <div className="absolute right-sm top-1/2 -translate-y-1/2 flex items-center gap-xs text-error transition-opacity duration-300">
                    <span className="font-label-sm text-label-sm">Taken</span>
                    <span className="material-symbols-outlined text-[16px]">cancel</span>
                  </div>
                )}
              </div>
              <p className="font-label-sm text-label-sm text-tertiary-container mt-base leading-relaxed">
                Username is permanent and cannot be changed later. Choose carefully.
              </p>
            </div>

            <div className="flex flex-col gap-base mt-base">
              <label className="font-label-sm text-label-sm text-outline uppercase tracking-widest" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  className="w-full bg-surface-container-high border border-outline-variant rounded px-sm py-sm pr-12 focus:outline-none focus:border-primary transition-all duration-300 font-body-md text-body-md placeholder:text-on-surface-variant/40"
                  id="password"
                  placeholder="Min. 6 characters"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary"
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            <button
              className="w-full bg-primary text-on-primary font-body-md text-body-md py-sm rounded-lg mt-md hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(78,222,163,0.15)] disabled:opacity-60 disabled:cursor-not-allowed"
              type="submit"
              disabled={loading || isAvailable === false}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="flex flex-col items-center gap-sm mt-base pt-sm border-t border-outline-variant/30">
            <p className="font-label-sm text-label-sm text-on-surface-variant">
              Already part of the network?
              <Link className="text-primary hover:underline transition-all ml-1" to="/login">Log In</Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="w-full py-xl bg-transparent mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto gap-md">
          <div className="font-label-sm text-label-sm text-on-surface-variant">
            © 2024 ONLYRESUME. All rights reserved.
          </div>
          <nav className="flex gap-md">
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Privacy Policy</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Terms of Service</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default Signup;
