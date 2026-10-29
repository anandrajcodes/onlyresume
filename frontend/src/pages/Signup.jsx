import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import './Signup.css';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isAvailable, setIsAvailable] = useState(null);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUploading, setResumeUploading] = useState(false);
  const [resumeError, setResumeError] = useState('');
  const [resumeResult, setResumeResult] = useState(null);
  const { signup, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleUsernameChange = async (e) => {
    const val = e.target.value;
    setUsername(val);
    setError('');

    if (val.length >= 3) {
      try {
        const res = await api.get(`/auth/check-username/${encodeURIComponent(val)}`);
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

    if (isAvailable === false) {
      setError('That username is already taken. Please choose another.');
      return;
    }

    setLoading(true);
    try {
      await signup({ username, password });
      await login(username, password);
      setShowWelcomeModal(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResumeChange = (e) => {
    const selected = e.target.files?.[0];
    setResumeError('');
    setResumeResult(null);
    if (!selected) { setResumeFile(null); return; }
    if (selected.type !== 'application/pdf' && !selected.name.toLowerCase().endsWith('.pdf')) {
      setResumeFile(null);
      setResumeError('Please choose a PDF file.');
      e.target.value = '';
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      setResumeFile(null);
      setResumeError('Your PDF must be smaller than 5 MB.');
      e.target.value = '';
      return;
    }
    setResumeFile(selected);
  };

  const handleResumeUpload = async (e) => {
    e.preventDefault();
    if (!resumeFile) { setResumeError('Choose a PDF resume first.'); return; }
    setResumeUploading(true);
    setResumeError('');
    try {
      const formData = new FormData();
      formData.append('resume', resumeFile);
      const response = await api.post('/user/upload-resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const data = response.data || {};
      setResumeResult({
        name: data.profileName || data.extractedName || '',
        skills: Array.isArray(data.profileSkills || data.extractedSkills)
          ? (data.profileSkills || data.extractedSkills) : [],
      });
      setResumeFile(null);
      const input = document.getElementById('signup-welcome-resume');
      if (input) input.value = '';
    } catch (err) {
      setResumeError(err.response?.data?.message || 'Resume upload failed. Try again, or continue to your dashboard.');
    } finally {
      setResumeUploading(false);
    }
  };

  const continueToDashboard = () => navigate('/dashboard');

  return (
    <div className="auth-page signup-page">
      <header className="auth-header">
        <Link className="auth-brand" to="/">ONLY<span>RESUME</span></Link>
        <div className="auth-header-right">
          <span className="auth-header-note">Already have an account?</span>
          <Link className="auth-header-link" to="/login">Log in <span aria-hidden="true">↗</span></Link>
        </div>
      </header>

      <main className="auth-main">
        <section className="auth-side-copy">
          <div className="auth-eyebrow"><span className="auth-eyebrow-dot" /> YOUR CAREER, YOUR SPACE</div>
          <h1>Make your work<br /><span>easy to find.</span></h1>
          <p>Create your personal resume page and share one simple link with the world.</p>
          <div className="auth-feature-list">
            <div><span className="auth-feature-icon">↗</span><span><strong>One link, all your work</strong><small>Keep your professional profile in one place.</small></span></div>
            <div><span className="auth-feature-icon">⌘</span><span><strong>Built around you</strong><small>Showcase your skills and experience.</small></span></div>
            <div><span className="auth-feature-icon">✓</span><span><strong>Always within reach</strong><small>Share your profile whenever opportunity calls.</small></span></div>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-card-topline"><span>GET STARTED</span><span className="auth-step">01 / 01</span></div>
          <div className="auth-card-heading">
            <h2>Create your account</h2>
            <p>A few details and you're on your way.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <p className="auth-alert" role="alert">{error}</p>}

            <div className="auth-field">
              <label htmlFor="signup-username">USERNAME</label>
              <div className={`auth-input-wrap ${isAvailable === true ? 'is-valid' : ''} ${isAvailable === false ? 'is-invalid' : ''}`}>
                <span className="auth-input-icon" aria-hidden="true">@</span>
                <input
                  id="signup-username"
                  placeholder="e.g. alexander_vance"
                  type="text"
                  value={username}
                  onChange={handleUsernameChange}
                  required
                  minLength={3}
                  autoComplete="username"
                  maxLength={30}
                />
                {isAvailable === true && <span className="auth-status available">Available ✓</span>}
                {isAvailable === false && <span className="auth-status taken">Taken ×</span>}
              </div>
              <p className="auth-field-hint">Your username becomes your public profile link and cannot be changed later.</p>
            </div>

            <div className="auth-field">
              <label htmlFor="signup-password">PASSWORD</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon" aria-hidden="true">⌑</span>
                <input
                  id="signup-password"
                  placeholder="At least 6 characters"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                />
                <button className="auth-password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button className="auth-submit" type="submit" disabled={loading || isAvailable === false}>
              <span>{loading ? 'Creating account…' : 'Create account'}</span><span className="auth-submit-arrow">↗</span>
            </button>
            <p className="auth-legal">By creating an account, you agree to use ONLYRESUME responsibly.</p>
          </form>

          <div className="auth-card-bottom">
            <span>Already part of the network?</span><Link to="/login">Log in instead</Link>
          </div>
        </section>
      </main>

      <footer className="auth-footer"><span>© {new Date().getFullYear()} ONLYRESUME</span><span>Made for your next opportunity.</span></footer>

      {showWelcomeModal && (
        <div className="signup-welcome-backdrop">
          <section className="signup-welcome-modal" role="dialog" aria-modal="true" aria-labelledby="signup-welcome-title">
            <div className="signup-welcome-top">
              <span className="signup-welcome-symbol">✳</span>
              <button type="button" className="signup-welcome-close" onClick={continueToDashboard} aria-label="Skip resume upload">×</button>
            </div>
            {resumeResult ? (
              <>
                <p className="signup-welcome-eyebrow">PROFILE BOOSTED</p>
                <h2 id="signup-welcome-title">Nice. We found some details.</h2>
                <p className="signup-welcome-copy">Here’s what we could extract from your resume. You can review and update your profile later.</p>
                <div className="signup-resume-results">
                  {resumeResult.name && <div><small>NAME FOUND</small><strong>{resumeResult.name}</strong></div>}
                  {resumeResult.skills.length > 0 && <div><small>SKILLS FOUND</small><div className="signup-resume-skills">{resumeResult.skills.map((skill, i) => <span key={`${skill}-${i}`}>{skill}</span>)}</div></div>}
                  {!resumeResult.name && resumeResult.skills.length === 0 && <p className="signup-welcome-copy">Upload complete, but no name or skills were returned. You can add them from Edit Profile.</p>}
                </div>
                <button className="auth-submit" type="button" onClick={continueToDashboard}><span>Continue to dashboard</span><span className="auth-submit-arrow">↗</span></button>
              </>
            ) : (
              <>
                <p className="signup-welcome-eyebrow">WELCOME TO ONLYRESUME</p>
                <h2 id="signup-welcome-title">Let’s get your profile growing.</h2>
                <p className="signup-welcome-copy">Upload your resume and we’ll fetch your name and skills automatically when available. You can review your profile afterward.</p>
                <form className="auth-form" onSubmit={handleResumeUpload}>
                  <label className={`signup-resume-drop ${resumeFile ? 'has-file' : ''}`} htmlFor="signup-welcome-resume">
                    <span className="signup-resume-upload-icon">↑</span>
                    <strong>{resumeFile ? resumeFile.name : 'Choose your resume'}</strong>
                    <small>{resumeFile ? `${(resumeFile.size / 1024 / 1024).toFixed(2)} MB · Ready to upload` : 'PDF only · Maximum 5 MB'}</small>
                    <input id="signup-welcome-resume" type="file" accept=".pdf,application/pdf" onChange={handleResumeChange} />
                  </label>
                  {resumeError && <p className="auth-alert" role="alert">{resumeError}</p>}
                  <button className="auth-submit" type="submit" disabled={resumeUploading || !resumeFile}>
                    <span>{resumeUploading ? 'Uploading and extracting…' : 'Upload and fetch details'}</span><span className="auth-submit-arrow">↗</span>
                  </button>
                </form>
                <button type="button" className="signup-skip-button" onClick={continueToDashboard} disabled={resumeUploading}>I’ll do this later — take me to my dashboard</button>
                <p className="signup-welcome-footnote">No pressure. You can upload a resume anytime from My Resume.</p>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default Signup;
