import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import "./EditProfile.css";

const EditProfile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [skillsInput, setSkillsInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setBio(user.bio || "");
      setSkillsInput(user.skills?.join(", ") || "");
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const skills = skillsInput
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

      await api.put("/user/profile", { name, bio, skills });
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      e.target.value = "";
      return;
    }

    setError("");
    setSuccess("");

    try {
      setUploadingImage(true);
      const formData = new FormData();
      formData.append("image", file);
      await api.post("/user/upload-profile-picture", formData);
      window.location.reload();
    } catch (uploadErr) {
      console.error(uploadErr);
      setError(
        uploadErr.response?.data?.message || "Failed to upload image."
      );
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleDeleteAccount = async () => {
    if (!deletePassword) {
      setDeleteError("Please enter your password.");
      return;
    }

    try {
      setDeletingAccount(true);
      setDeleteError("");

      await api.delete("/user/account", {
        data: { password: deletePassword },
      });

      setShowDeleteModal(false);
      setDeletePassword("");
      logout();
      navigate("/login");
    } catch (err) {
      setDeleteError(err.response?.data?.message || "Failed to delete account.");
    } finally {
      setDeletingAccount(false);
    }
  };

  const avatarLetter = user?.username?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="or-edit-page">
      <aside className="or-edit-sidebar">
        <Link to="/" className="or-edit-brand">
          ONLY<span>RESUME</span>
        </Link>

        <div className="or-edit-sidebar-user">
          <div className="or-edit-mini-avatar">
            {user?.profilePicture ? (
              <img src={user.profilePicture} alt="" />
            ) : (
              avatarLetter
            )}
          </div>
          <div className="or-edit-sidebar-user-copy">
            <strong>{user?.name || user?.username || "Member"}</strong>
            <span>@{user?.username}</span>
          </div>
        </div>

        <p className="or-edit-nav-label">WORKSPACE</p>
        <nav className="or-edit-nav">
          <Link to="/dashboard"><span className="material-symbols-outlined">dashboard</span>Dashboard</Link>
          <Link to="/upload-resume"><span className="material-symbols-outlined">description</span>My Resume</Link>
          <span className="is-active"><span className="material-symbols-outlined">manage_accounts</span>Edit Profile</span>
          <Link to={`/${user?.username || ""}`}><span className="material-symbols-outlined">open_in_new</span>Public Profile</Link>
          <Link to="/search"><span className="material-symbols-outlined">search</span>Discover People</Link>
        </nav>

        <div className="or-edit-sidebar-bottom">
          <div className="or-edit-sidebar-note">
            <span className="material-symbols-outlined">tips_and_updates</span>
            <p>Keep your profile updated so people can get to know your work.</p>
          </div>
          <button type="button" className="or-edit-logout" onClick={handleLogout}>
            <span className="material-symbols-outlined">logout</span>Log out
          </button>
        </div>
      </aside>

      <main className="or-edit-main">
        <header className="or-edit-topbar">
          <div className="or-edit-breadcrumb">
            <span>Workspace</span>
            <span className="material-symbols-outlined">chevron_right</span>
            <strong>Profile settings</strong>
          </div>
          <Link to={`/${user?.username || ""}`} className="or-edit-view-profile">
            <span className="material-symbols-outlined">visibility</span>
            View public profile
          </Link>
        </header>

        <div className="or-edit-content">
          <header className="or-edit-page-heading">
            <div>
              <p className="or-edit-eyebrow">YOUR ACCOUNT</p>
              <h1>Edit your profile</h1>
              <p className="or-edit-subtitle">Make your profile feel like you. Update your details and show people what you do.</p>
            </div>
            <div className="or-edit-heading-mark" aria-hidden="true">
              <span className="material-symbols-outlined">person_edit</span>
            </div>
          </header>

          {error && <div className="or-edit-alert is-error" role="alert"><span className="material-symbols-outlined">error</span>{error}</div>}
          {success && <div className="or-edit-alert is-success" role="status"><span className="material-symbols-outlined">check_circle</span>{success}</div>}

          <form onSubmit={handleSubmit} className="or-edit-form">
            <section className="or-edit-card or-edit-photo-card">
              <div className="or-edit-section-heading">
                <div>
                  <h2>Profile photo</h2>
                  <p>This is how people will recognize you across OnlyResume.</p>
                </div>
                <span className="or-edit-section-icon material-symbols-outlined">account_circle</span>
              </div>

              <div className="or-edit-photo-row">
                <div className="or-edit-large-avatar">
                  {user?.profilePicture ? (
                    <img src={user.profilePicture} alt="Your profile" />
                  ) : (
                    <span>{avatarLetter}</span>
                  )}
                  <span className="or-edit-avatar-status" title="Profile avatar" />
                </div>
                <div className="or-edit-photo-copy">
                  <strong>{user?.name || user?.username || "Your profile"}</strong>
                  <span className="or-edit-muted">@{user?.username}</span>
                  <p>Use a clear image so your profile is easy to recognize.</p>
                  <label className={`or-edit-button or-edit-button-secondary ${uploadingImage ? "is-disabled" : ""}`} htmlFor="or-profile-picture">
                    <span className="material-symbols-outlined">upload</span>
                    {uploadingImage ? "Uploading picture..." : "Change photo"}
                  </label>
                  <input id="or-profile-picture" type="file" accept="image/*" onChange={handleImageUpload} disabled={uploadingImage} hidden />
                </div>
              </div>
            </section>

            <section className="or-edit-card">
              <div className="or-edit-section-heading">
                <div>
                  <h2>Personal details</h2>
                  <p>Share the basics people need to know about you.</p>
                </div>
                <span className="or-edit-section-icon material-symbols-outlined">badge</span>
              </div>

              <div className="or-edit-fields-grid">
                <div className="or-edit-field">
                  <label htmlFor="or-full-name">Full name</label>
                  <input id="or-full-name" type="text" placeholder="e.g. Jane Doe" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="or-edit-field">
                  <label htmlFor="or-username">Username <span>FIXED</span></label>
                  <div className="or-edit-input-prefix">
                    <span>@</span>
                    <input id="or-username" type="text" value={user?.username || ""} disabled />
                  </div>
                  <small>Your username cannot be changed.</small>
                </div>
              </div>

              <div className="or-edit-field or-edit-bio-field">
                <div className="or-edit-label-row">
                  <label htmlFor="or-bio">About you</label>
                  <span>{bio.length}/500</span>
                </div>
                <textarea id="or-bio" placeholder="Write a short professional summary. What do you do, what are you interested in, and what are you building?" rows={5} maxLength={500} value={bio} onChange={(e) => setBio(e.target.value)} />
                <small>A few genuine sentences can make your profile more memorable.</small>
              </div>

              <div className="or-edit-field">
                <label htmlFor="or-skills">Skills and expertise</label>
                <input id="or-skills" type="text" placeholder="React, Node.js, UI Design" value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} />
                <small>Separate each skill with a comma.</small>
                {skillsInput.trim() && (
                  <div className="or-edit-skill-preview">
                    {skillsInput.split(",").map((skill) => skill.trim()).filter(Boolean).map((skill, index) => (
                      <span key={`${skill}-${index}`}>{skill}</span>
                    ))}
                  </div>
                )}
              </div>
            </section>

            <div className="or-edit-form-actions">
              <Link to="/dashboard" className="or-edit-cancel">Cancel</Link>
              <button type="submit" className="or-edit-button or-edit-button-primary" disabled={saving}>
                <span className="material-symbols-outlined">{saving ? "progress_activity" : "save"}</span>
                {saving ? "Saving changes..." : "Save changes"}
              </button>
            </div>
          </form>

          <section className="or-edit-danger-card">
            <div className="or-edit-danger-symbol"><span className="material-symbols-outlined">warning</span></div>
            <div className="or-edit-danger-copy">
              <p className="or-edit-eyebrow">ACCOUNT CONTROL</p>
              <h2>Danger zone</h2>
              <p>Deleting your account is permanent. Your account and associated profile data will be removed.</p>
            </div>
            <button type="button" className="or-edit-delete-button" onClick={() => { setDeleteError(""); setDeletePassword(""); setShowDeleteModal(true); }}>
              Delete account
            </button>
          </section>

          <footer className="or-edit-footer">© 2026 ONLYRESUME <span>Built for your next opportunity.</span></footer>
        </div>
      </main>

      <header className="or-edit-mobile-header">
        <Link to="/" className="or-edit-brand">ONLY<span>RESUME</span></Link>
        <Link to="/dashboard" aria-label="Dashboard"><span className="material-symbols-outlined">dashboard</span></Link>
      </header>

      <nav className="or-edit-mobile-nav" aria-label="Mobile navigation">
        <Link to="/dashboard"><span className="material-symbols-outlined">dashboard</span><small>Home</small></Link>
        <Link to="/upload-resume"><span className="material-symbols-outlined">description</span><small>Resume</small></Link>
        <Link to="/search"><span className="material-symbols-outlined">search</span><small>Search</small></Link>
        <span className="is-active"><span className="material-symbols-outlined">person</span><small>Profile</small></span>
      </nav>

      {showDeleteModal && (
        <div className="or-edit-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget && !deletingAccount) setShowDeleteModal(false); }}>
          <section className="or-edit-delete-modal" role="dialog" aria-modal="true" aria-labelledby="or-delete-title">
            <div className="or-edit-modal-icon"><span className="material-symbols-outlined">delete_forever</span></div>
            <p className="or-edit-eyebrow">THIS ACTION CANNOT BE UNDONE</p>
            <h2 id="or-delete-title">Delete your account?</h2>
            <p className="or-edit-modal-description">We're sorry to see you go. Your account and profile data will be permanently deleted.</p>
            <label htmlFor="or-delete-password">Confirm with your password</label>
            <input id="or-delete-password" type="password" value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)} placeholder="Enter your password" autoFocus />
            {deleteError && <p className="or-edit-delete-error" role="alert">{deleteError}</p>}
            <div className="or-edit-modal-actions">
              <button type="button" className="or-edit-cancel" disabled={deletingAccount} onClick={() => { setShowDeleteModal(false); setDeletePassword(""); setDeleteError(""); }}>Keep account</button>
              <button type="button" className="or-edit-delete-button" disabled={deletingAccount} onClick={handleDeleteAccount}>{deletingAccount ? "Deleting..." : "Delete permanently"}</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default EditProfile;
