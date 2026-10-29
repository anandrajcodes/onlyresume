import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Dashboard.css";

const Dashboard = () => {
  const { user, loading, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [showResumePopup, setShowResumePopup] = useState(false);

  useEffect(() => {
    const popupClosed = localStorage.getItem(
      "onlyresume_resume_popup_closed"
    );

    if (!popupClosed && !user?.resumeUrl) {
      setShowResumePopup(true);
    }
  }, [user?.resumeUrl]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const closeResumePopup = () => {
    setShowResumePopup(false);
    localStorage.setItem("onlyresume_resume_popup_closed", "true");
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <span className="dashboard-loader" />
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  const completionFields = [
    !!user?.name,
    !!user?.bio,
    !!user?.skills?.length,
    !!user?.resumeUrl,
  ];

  const completionPct = Math.round(
    (completionFields.filter(Boolean).length / completionFields.length) * 100
  );

  const displayName = user?.name?.trim() || user?.username || "User";
  const initial = (displayName.charAt(0) || "U").toUpperCase();

  const navItems = [
    { label: "Dashboard", icon: "grid_view", to: "/dashboard", active: true },
    { label: "My Resume", icon: "description", to: "/upload-resume" },
    { label: "Profile Settings", icon: "settings", to: "/edit-profile" },
    { label: "Public View", icon: "open_in_new", to: `/${user?.username}` },
    { label: "Search", icon: "search", to: "/search" },
  ];

  return (
    <div className="or-dashboard">
      {/* Desktop sidebar */}
      <aside className="or-sidebar">
        <Link to="/" className="or-brand">
          <span className="or-brand-mark">O</span>
          <span>ONLYRESUME</span>
        </Link>

        <div className="or-sidebar-label">YOUR WORKSPACE</div>

        <div className="or-sidebar-user">
          <div className="or-avatar or-avatar-small">
            {user?.profilePicture ? (
              <img src={user.profilePicture} alt="Your profile" />
            ) : (
              <span>{initial}</span>
            )}
          </div>

          <div className="or-sidebar-user-details">
            <span className="or-user-name">{displayName}</span>
            <span className="or-user-caption">Member account</span>
          </div>

          <span className="or-status-dot" title="Account" />
        </div>

        <nav className="or-side-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`or-nav-link ${item.active ? "is-active" : ""}`}
              aria-current={item.active ? "page" : undefined}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
              {item.active && <span className="or-nav-indicator" />}
            </Link>
          ))}
        </nav>

        <div className="or-sidebar-bottom">
          <div className="or-sidebar-note">
            <span className="material-symbols-outlined">lock</span>
            <span>Your profile, your control.</span>
          </div>

          <button className="or-nav-link or-logout" onClick={handleLogout}>
            <span className="material-symbols-outlined">logout</span>
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="or-main">
        {/* Top bar */}
        <header className="or-topbar">
          <div className="or-breadcrumb">
            <span>Workspace</span>
            <span className="material-symbols-outlined">chevron_right</span>
            <strong>Dashboard</strong>
          </div>

          <div className="or-topbar-actions">
            <Link
              to={`/${user?.username}`}
              className="or-top-profile"
              title="View your public profile"
            >
              <div className="or-avatar or-top-avatar">
                {user?.profilePicture ? (
                  <img src={user.profilePicture} alt="" />
                ) : (
                  <span>{initial}</span>
                )}
              </div>
              <span className="or-top-profile-name">{displayName}</span>
              <span className="material-symbols-outlined">expand_more</span>
            </Link>
          </div>
        </header>

        <div className="or-content">
          {/* Page heading */}
          <section className="or-page-heading">
            <div>
              <div className="or-eyebrow">
                <span className="or-eyebrow-line" />
                YOUR PERSONAL WORKSPACE
              </div>

              <h1>
                Welcome back, <span>{displayName}</span>
              </h1>

              <p>
                Manage your resume and keep your professional profile up to
                date.
              </p>
            </div>

            <div className="or-heading-actions">
              <Link to={`/${user?.username}`} className="or-button or-button-secondary">
                <span className="material-symbols-outlined">visibility</span>
                Public profile
              </Link>

              <Link to="/upload-resume" className="or-button or-button-primary">
                <span className="material-symbols-outlined">upload_file</span>
                {user?.resumeUrl ? "Manage resume" : "Upload resume"}
              </Link>
            </div>
          </section>

          <div className="or-section-divider">
            <span />
          </div>
              
{/* Profile hero */}
<section className="or-profile-hero">
  <div className="or-profile-portrait-wrap">
    <div className="or-profile-portrait">
      {user?.profilePicture ? (
        <img
          src={user.profilePicture}
          alt={`${displayName}'s profile`}
        />
      ) : (
        <span>{initial}</span>
      )}
    </div>
    <span className="or-profile-online-dot" />
  </div>

  <div className="or-profile-intro">
    <span className="or-card-kicker">YOUR PROFESSIONAL PROFILE</span>
    <h2>{displayName}</h2>
    <p className="or-profile-username">@{user?.username}</p>

    <p className="or-profile-bio">
      {user?.bio?.trim() || "Add a professional bio to introduce yourself."}
    </p>

    <div className="or-profile-hero-actions">
      <Link to="/edit-profile" className="or-button or-button-primary">
        <span className="material-symbols-outlined">edit</span>
        Edit profile
      </Link>

      <Link to={`/${user?.username}`} className="or-button or-button-secondary">
        <span className="material-symbols-outlined">open_in_new</span>
        Public profile
      </Link>
    </div>
  </div>

  <div className="or-profile-quick-stats">
    <div>
      <span className="or-profile-stat-number">
        {user?.skills?.length || 0}
      </span>
      <span className="or-profile-stat-label">Skills</span>
    </div>

    <div>
      <span className="or-profile-stat-number">
        {(user?.views || 0).toLocaleString()}
      </span>
      <span className="or-profile-stat-label">Profile views</span>
    </div>
  </div>
</section>

{/* Profile details */}
<section className="or-profile-details-card">
  <div className="or-profile-details-heading">
    <div>
      <span className="or-card-kicker">ABOUT YOU</span>
      <h2>Profile details</h2>
    </div>

    <Link to="/edit-profile" className="or-text-link">
      Edit details
      <span className="material-symbols-outlined">arrow_forward</span>
    </Link>
  </div>

  <div className="or-profile-detail-row">
    <span className="material-symbols-outlined">person</span>
    <div>
      <span className="or-profile-detail-label">Full name</span>
      <strong>{user?.name?.trim() || "Not added yet"}</strong>
    </div>
  </div>

  <div className="or-profile-detail-row">
    <span className="material-symbols-outlined">alternate_email</span>
    <div>
      <span className="or-profile-detail-label">Username</span>
      <strong>@{user?.username}</strong>
    </div>
  </div>

  <div className="or-profile-detail-row or-skills-detail-row">
    <span className="material-symbols-outlined">psychology</span>
    <div className="or-profile-skills-content">
      <span className="or-profile-detail-label">Skills</span>

      {user?.skills?.length > 0 ? (
        <div className="or-profile-skills">
          {user.skills.map((skill, index) => (
            <span className="or-profile-skill" key={`${skill}-${index}`}>
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <strong>No skills added yet</strong>
      )}
    </div>
  </div>
</section>

          {/* Existing dashboard information */}
          <section className="or-overview-grid" aria-label="Account overview">
            {/* Profile completion */}
            <article className="or-card or-completion-card">
              <div className="or-card-heading">
                <div>
                  <span className="or-card-kicker">PROFILE</span>
                  <h2>Profile completion</h2>
                </div>

                <div className="or-icon-box">
                  <span className="material-symbols-outlined">person_check</span>
                </div>
              </div>

              <div className="or-completion-number">
                <span>{completionPct}%</span>
                <span className="or-completion-caption">
                  {completionPct === 100 ? "Profile complete" : "Completed"}
                </span>
              </div>

              <div
                className="or-progress-track"
                role="progressbar"
                aria-valuenow={completionPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Profile completion"
              >
                <div
                  className="or-progress-fill"
                  style={{ width: `${completionPct}%` }}
                />
              </div>

              <div className="or-completion-footer">
                <span>
                  {completionPct === 100
                    ? "Everything looks good."
                    : "Complete your details to strengthen your profile."}
                </span>

                <Link to="/edit-profile" className="or-text-link">
                  {completionPct === 100 ? "Review" : "Complete profile"}
                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>

            {/* Resume status */}
            <article className="or-card or-resume-status-card">
              <div className="or-card-heading">
                <div>
                  <span className="or-card-kicker">DOCUMENT</span>
                  <h2>Resume status</h2>
                </div>

                <div
                  className={`or-icon-box ${
                    user?.resumeUrl ? "or-icon-success" : ""
                  }`}
                >
                  <span className="material-symbols-outlined">
                    {user?.resumeUrl ? "task_alt" : "description"}
                  </span>
                </div>
              </div>

              <div className="or-status-content">
                <span
                  className={`or-status-pill ${
                    user?.resumeUrl ? "is-uploaded" : "is-missing"
                  }`}
                >
                  <span className="or-status-dot" />
                  {user?.resumeUrl ? "Uploaded" : "Not uploaded"}
                </span>

                <p>
                  {user?.resumeUrl
                    ? "Your resume is available in your account."
                    : "Upload your resume to get your profile ready."}
                </p>
              </div>

              <Link to="/upload-resume" className="or-card-bottom-link">
                {user?.resumeUrl ? "Manage your resume" : "Upload a resume"}
                <span className="material-symbols-outlined">
                  arrow_forward
                </span>
              </Link>
            </article>

            {/* Profile views */}
            <article className="or-card or-views-card">
              <div className="or-card-heading">
                <div>
                  <span className="or-card-kicker">VISIBILITY</span>
                  <h2>Total profile views</h2>
                </div>

                <div className="or-icon-box">
                  <span className="material-symbols-outlined">visibility</span>
                </div>
              </div>

              <div className="or-views-number">
                {(user?.views || 0).toLocaleString()}
              </div>

              <p className="or-muted-copy">
                Total visits to your public profile.
              </p>

              <Link to={`/${user?.username}`} className="or-card-bottom-link">
                View public profile
                <span className="material-symbols-outlined">
                  arrow_forward
                </span>
              </Link>
            </article>

            {/* Account information */}
            <article className="or-card or-account-card">
              <div className="or-card-heading">
                <div>
                  <span className="or-card-kicker">ACCOUNT</span>
                  <h2>Your profile</h2>
                </div>

                <div className="or-icon-box">
                  <span className="material-symbols-outlined">account_circle</span>
                </div>
              </div>

              <div className="or-account-identity">
                <div className="or-avatar or-account-avatar">
                  {user?.profilePicture ? (
                    <img src={user.profilePicture} alt="Your profile" />
                  ) : (
                    <span>{initial}</span>
                  )}
                </div>

                <div className="or-account-identity-details">
                  <strong>{displayName}</strong>
                  <span>@{user?.username}</span>
                </div>
              </div>

              <div className="or-account-fields">
                <div>
                  <span>Skills added</span>
                  <strong>{user?.skills?.length || 0}</strong>
                </div>

                <div>
                  <span>Bio</span>
                  <strong>{user?.bio?.trim() ? "Added" : "Not added"}</strong>
                </div>
              </div>

              <Link to="/edit-profile" className="or-card-bottom-link">
                Edit profile details
                <span className="material-symbols-outlined">
                  arrow_forward
                </span>
              </Link>
            </article>
          </section>

          {/* Resume preview: only shown when a resume exists */}
          {user?.resumeUrl && (
            <section className="or-resume-section">
              <div className="or-resume-section-heading">
                <div>
                  <span className="or-card-kicker">YOUR DOCUMENT</span>
                  <h2>My resume</h2>
                  <p>Preview or download your current resume.</p>
                </div>

                <div className="or-resume-actions">
                  <a
                    href={user.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="or-button or-button-secondary"
                  >
                    <span className="material-symbols-outlined">open_in_new</span>
                    Open
                  </a>

                  <a
                    href={user.resumeUrl}
                    download={user.resumeOriginalName || "resume.pdf"}
                    className="or-button or-button-primary"
                  >
                    <span className="material-symbols-outlined">download</span>
                    Download
                  </a>
                </div>
              </div>

              <div className="or-resume-filebar">
                <div className="or-resume-file-icon">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                </div>

                <div className="or-resume-file-details">
                  <strong>{user.resumeOriginalName || "My Resume"}</strong>
                  <span>Uploaded resume</span>
                </div>

                <span className="or-status-pill is-uploaded">
                  <span className="or-status-dot" />
                  Available
                </span>
              </div>

              <div className="or-resume-preview">
                <iframe
                  src={`https://docs.google.com/viewer?url=${encodeURIComponent(
                    user.resumeUrl
                  )}&embedded=true`}
                  title="Resume Preview"
                  loading="lazy"
                />
              </div>
            </section>
          )}

          <footer className="or-footer">
            <Link to="/" className="or-footer-brand">
              ONLYRESUME
            </Link>
            <span>One username. One resume. One link.</span>
          </footer>
        </div>
      </main>

      {/* Resume onboarding popup */}
      {showResumePopup && !user?.resumeUrl && (
        <div className="or-modal-backdrop">
          <section
            className="or-onboarding-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="or-onboarding-title"
          >
            <button
              type="button"
              onClick={closeResumePopup}
              className="or-modal-close"
              aria-label="Close dialog"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="or-modal-icon">
              <span className="material-symbols-outlined">description</span>
            </div>

            <span className="or-card-kicker">GET STARTED</span>
            <h2 id="or-onboarding-title">Make your profile complete.</h2>

            <p>
              Upload your resume and we'll automatically fill in profile
              details such as your name and skills. You can review and edit
              these details anytime from Profile Settings.
            </p>

            <Link
              to="/upload-resume"
              className="or-button or-button-primary or-modal-upload"
              onClick={closeResumePopup}
            >
              <span className="material-symbols-outlined">upload_file</span>
              Upload resume
            </Link>

            <button
              type="button"
              className="or-modal-later"
              onClick={closeResumePopup}
            >
              I'll do this later
            </button>
          </section>
        </div>
      )}

      {/* Mobile bottom navigation */}
      <nav className="or-mobile-nav" aria-label="Mobile navigation">
        <Link to="/dashboard" className="is-active">
          <span className="material-symbols-outlined">grid_view</span>
          <span>Home</span>
        </Link>

        <Link to="/upload-resume">
          <span className="material-symbols-outlined">description</span>
          <span>Resume</span>
        </Link>

        <Link to="/search">
          <span className="material-symbols-outlined">search</span>
          <span>Search</span>
        </Link>

        <Link to="/edit-profile">
          <span className="material-symbols-outlined">settings</span>
          <span>Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default Dashboard;