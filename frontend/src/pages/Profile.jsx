import { useState, useEffect, useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import './PublicProfile.css';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setNotFound(false);
        const res = await api.get(`/user/${username}`);
        setProfile(res.data.user || res.data);
      } catch (err) {
        if (err.response?.status === 404) {
          setNotFound(true);
        }
      } finally {
        setLoading(false);
      }
    };

    if (username) fetchProfile();
  }, [username]);

  const handleDownload = () => {
    if (!profile?.resumeUrl) return;
    const link = document.createElement('a');
    link.href = profile.resumeUrl;
    link.setAttribute('download', profile.resumeOriginalName || `${username}-resume.pdf`);
    link.setAttribute('target', '_blank');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="or-public-state">
        <div className="or-public-loader" />
        <p>Loading profile...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="or-public-state">
        <div className="or-public-notfound-icon">?</div>
        <p className="or-public-eyebrow">ONLYRESUME DIRECTORY</p>
        <h1>Profile not found</h1>
        <p className="or-public-muted">@{username} doesn’t exist on ONLYRESUME.</p>
        <Link to="/" className="or-public-button or-public-button-primary">Go home <span aria-hidden="true">↗</span></Link>
      </div>
    );
  }

  return (
    <div className="or-public-page">
      <nav className="or-public-nav">
        <Link to="/" className="or-public-brand">
          <span className="or-public-brand-mark">O</span>
          <span>ONLY<span>RESUME</span></span>
        </Link>

        <div className="or-public-nav-links">
          <Link to="/search" className="or-public-nav-link">Explore talent <span aria-hidden="true">↗</span></Link>
          {!currentUser ? (
            <div className="or-public-nav-actions">
              <Link to="/login" className="or-public-button or-public-button-quiet">Log in</Link>
              <Link to="/signup" className="or-public-button or-public-button-primary">Create profile <span aria-hidden="true">↗</span></Link>
            </div>
          ) : (
            <Link to="/dashboard" className="or-public-button or-public-button-primary">Dashboard <span aria-hidden="true">↗</span></Link>
          )}
        </div>
      </nav>

      <main className="or-public-main">
        <div className="or-public-breadcrumb">
          <Link to="/">Home</Link><span>/</span><Link to="/search">Directory</Link><span>/</span><span>@{profile?.username}</span>
        </div>

        <section className="or-public-hero">
          <div className="or-public-profile-topline">
            <span className="or-public-live-dot" />
            PUBLIC PROFILE
            <span className="or-public-topline-divider" />
            <span>ONLYRESUME DIRECTORY</span>
          </div>

          <div className="or-public-profile-grid">
            <div className="or-public-avatar-wrap">
              <div className="or-public-avatar">
                {profile?.profilePicture ? (
                  <img src={profile.profilePicture} alt={profile.username || 'Profile'} />
                ) : (
                  <span>{(profile?.name || profile?.username || '?').charAt(0).toUpperCase()}</span>
                )}
              </div>
              <div className="or-public-avatar-caption"><span className="or-public-live-dot" /> Available profile</div>
            </div>

            <div className="or-public-profile-copy">
              <p className="or-public-eyebrow">PROFESSIONAL PROFILE</p>
              <h1>{profile?.name || profile?.username}</h1>
              <p className="or-public-username">@{profile?.username}</p>
              {profile?.bio ? (
                <p className="or-public-bio">{profile.bio}</p>
              ) : (
                <p className="or-public-bio or-public-muted">This person hasn’t added a bio yet.</p>
              )}

              {profile?.skills && profile.skills.length > 0 && (
                <div className="or-public-skills">
                  {profile.skills.map((skill, i) => (
                    <span className="or-public-skill" key={`${skill}-${i}`}>{skill}</span>
                  ))}
                </div>
              )}
            </div>

            <aside className="or-public-profile-aside">
              <div className="or-public-stat-card">
                <span className="or-public-stat-label">PROFILE VIEWS</span>
                <strong>{profile?.views?.toLocaleString() || 0}</strong>
                <span className="or-public-stat-footnote">People who viewed this page</span>
              </div>
              {profile?.resumeUrl ? (
                <button onClick={handleDownload} className="or-public-button or-public-button-primary or-public-download">
                  <span className="or-public-download-icon" aria-hidden="true">↓</span>
                  Download resume <span className="or-public-button-arrow" aria-hidden="true">↗</span>
                </button>
              ) : (
                <div className="or-public-no-resume-note">Resume hasn’t been uploaded yet.</div>
              )}
              <p className="or-public-private-note"><span aria-hidden="true">↗</span> A shareable professional profile</p>
            </aside>
          </div>
        </section>

        <section className="or-public-resume-section">
          <div className="or-public-section-heading">
            <div>
              <p className="or-public-eyebrow">THE DOCUMENT</p>
              <h2>Resume <span className="or-public-heading-dot">.</span></h2>
            </div>
            {profile?.resumeUrl && (
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="or-public-open-link">
                Open PDF in new tab <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

          {profile?.resumeUrl ? (
            <div className="or-public-pdf-frame">
              <div className="or-public-pdf-toolbar">
                <div className="or-public-pdf-file">
                  <span className="or-public-pdf-icon">PDF</span>
                  <div><strong>{profile.resumeOriginalName || `${profile.username}-resume.pdf`}</strong><span>Resume document</span></div>
                </div>
                <span className="or-public-pdf-status"><span className="or-public-live-dot" /> Preview</span>
              </div>
              <iframe
                src={profile.resumeUrl}
                className="or-public-pdf"
                title={`${username}'s resume`}
              />
            </div>
          ) : (
            <div className="or-public-empty-resume">
              <div className="or-public-empty-icon">▤</div>
              <h3>No resume to preview</h3>
              <p>This profile is live, but a resume hasn’t been added yet.</p>
            </div>
          )}
        </section>

        <footer className="or-public-footer">
          <Link to="/" className="or-public-brand or-public-footer-brand">
            <span className="or-public-brand-mark">O</span>
            <span>ONLY<span>RESUME</span></span>
          </Link>
          <p>One profile. One link. Your next opportunity.</p>
          <div className="or-public-footer-links">
            <Link to="/">Home</Link>
            <Link to="/search">Directory</Link>
            {!currentUser && <Link to="/signup">Get started</Link>}
          </div>
          <span className="or-public-copyright">© 2026 ONLYRESUME</span>
        </footer>
      </main>

      {profile?.resumeUrl && (
        <div className="or-public-mobile-download">
          <button onClick={handleDownload} className="or-public-button or-public-button-primary or-public-download">
            <span className="or-public-download-icon" aria-hidden="true">↓</span>
            Download resume
            <span className="or-public-button-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;
