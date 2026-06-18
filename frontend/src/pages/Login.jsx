import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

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

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md flex flex-col">
      {/* Header Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface dark:bg-surface border-b border-outline-variant flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto left-0 right-0">
        <div className="font-display-lg text-headline-md text-primary dark:text-primary tracking-tight">
          <Link to="/">ONLYRESUME</Link>
        </div>
        <div className="flex gap-md items-center">
          <Link className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors duration-200" to="/">Help</Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center px-gutter pt-xl pb-xl mt-16">
        <div className="w-full max-w-[440px] login-card p-xl flex flex-col gap-lg shadow-[0_20px_40px_rgba(0,0,0,0.6)] border border-outline-variant rounded-xl bg-surface-container">
          {/* Branding/Title */}
          <div className="space-y-base">
            <h1 className="font-display-lg text-headline-lg text-on-surface tracking-tight">Welcome Back</h1>
            <p className="font-body-md text-on-surface-variant">Please enter your credentials to access your professional gallery.</p>
          </div>

          {/* Form */}
          <form className="flex flex-col gap-md" onSubmit={handleSubmit}>
            {error && <p className="text-error text-sm">{error}</p>}
            
            {/* Username Field */}
            <div className="space-y-xs group">
              <label className="font-label-sm text-label-sm text-secondary transition-colors group-focus-within:text-primary" htmlFor="username">
                USERNAME
              </label>
              <div className="relative flex items-center login-card input-glow transition-all duration-300">
                <span className="material-symbols-outlined absolute left-md text-on-surface-variant">person</span>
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

            {/* Password Field */}
            <div className="space-y-xs group">
              <div className="flex justify-between items-center">
                <label className="font-label-sm text-label-sm text-secondary transition-colors group-focus-within:text-primary" htmlFor="password">
                  PASSWORD
                </label>
              </div>
              <div className="relative flex items-center login-card input-glow transition-all duration-300">
  <span className="material-symbols-outlined absolute left-md text-on-surface-variant">
    lock
  </span>

  <input
    className="w-full bg-surface-container-high border border-outline-variant py-md pl-[52px] pr-[52px] text-on-surface focus:outline-none focus:border-primary transition-all duration-300 font-body-md rounded"
    id="password"
    placeholder="••••••••"
    type={showPassword ? "text" : "password"}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
    autoComplete="current-password"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-md text-on-surface-variant hover:text-primary"
  >
    <span className="material-symbols-outlined">
      {showPassword ? "visibility_off" : "visibility"}
    </span>
  </button>
</div>
            </div>

            {/* CTA */}
            <button 
              className="mt-xs w-full bg-primary-container text-on-primary py-md font-body-md font-medium hover:opacity-90 active:scale-[0.98] transition-all flex justify-center items-center gap-xs rounded disabled:opacity-60 disabled:cursor-not-allowed" 
              type="submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
              {!loading && <span className="material-symbols-outlined text-[20px]">arrow_forward</span>}
            </button>
          </form>

          {/* Secondary Actions */}
          <div className="pt-md border-t border-outline-variant flex flex-col items-center gap-xs">
            <span className="text-on-surface-variant font-label-sm text-label-sm">NEW TO THE PLATFORM?</span>
            <Link className="text-primary font-body-md font-medium hover:underline underline-offset-4 decoration-primary/30 transition-all" to="/signup">
              Create Account
            </Link>
          </div>
        </div>
      </main>

      {/* Visual Anchor Decoration */}
      <div className="fixed bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-20">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      </div>

      {/* Footer */}
      <footer className="w-full py-xl bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto gap-md">
          <div className="font-label-sm text-label-sm text-on-surface-variant">
            © 2024 ONLYRESUME. All rights reserved.
          </div>
          <div className="flex gap-md">
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Privacy Policy</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Terms of Service</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Login;
