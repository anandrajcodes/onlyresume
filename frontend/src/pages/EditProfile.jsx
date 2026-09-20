import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const EditProfile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBio(user.bio || '');
      setSkillsInput(user.skills?.join(', ') || '');
    }
  }, [user]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const handleLogout = () => {
    logout();
    navigate('/login');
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
        data: {
          password: deletePassword,
        },
      });

      setShowDeleteModal(false);
      setDeletePassword("");

      // Logout existing user
      logout();

      // Redirect to login
      navigate("/login");

    } catch (error) {
      setDeleteError(
        error.response?.data?.message ||
        "Failed to delete account."
      );
    } finally {
      setDeletingAccount(false);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const skills = skillsInput.split(',').map((s) => s.trim()).filter(Boolean);
      await api.put('/user/profile', { name, bio, skills });
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      setUploadingImage(true);

      const formData = new FormData();
      formData.append("image", file);

      await api.post(
        "/user/upload-profile-picture",
        formData
      );

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Failed to upload image");
    } finally {
      setUploadingImage(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md">
      {/* SideNavBar */}
      <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container border-r border-outline-variant z-40 py-md">
        <div className="px-gutter mb-xl">
          <Link to="/" className="font-display-lg text-headline-md text-primary tracking-tight">ONLYRESUME</Link>
        </div>
        <div className="px-gutter mb-md">
          <div className="flex items-center gap-sm mb-xs">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant text-primary font-bold">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-body-md font-bold text-on-surface capitalize">{user?.username}</p>
              <p className="font-label-sm text-primary uppercase text-[10px]">Member</p>
            </div>
          </div>
        </div>
        <nav className="flex-grow">
          <ul className="space-y-base">
            <li>
              <Link className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" to="/dashboard">
                <span className="material-symbols-outlined">dashboard</span> Dashboard
              </Link>
            </li>
            <li>
              <Link className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" to="/upload-resume">
                <span className="material-symbols-outlined">description</span> My Resume
              </Link>
            </li>
            <li>
              <span className="bg-surface-container-highest text-primary border-r-4 border-primary px-gutter py-3 flex items-center gap-3">
                <span className="material-symbols-outlined">settings</span> Profile Settings
              </span>
            </li>
            <li>
              <Link className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" to={`/${user?.username}`}>
                <span className="material-symbols-outlined">visibility</span> Public View
              </Link>
            </li>
            <li>
              <Link className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" to="/search">
                <span className="material-symbols-outlined">search</span> Search
              </Link>
            </li>
          </ul>
        </nav>
        <div className="px-gutter mt-auto pt-md border-t border-outline-variant/30">
          <button
            onClick={handleLogout}
            className="w-full text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:text-on-surface transition-all"
          >
            <span className="material-symbols-outlined">logout</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="md:ml-64 min-h-screen">
        {/* Mobile Header */}
        <header className="md:hidden bg-surface h-16 px-gutter flex justify-between items-center border-b border-outline-variant fixed top-0 w-full z-50">
          <Link to="/" className="font-display-lg text-headline-md text-primary tracking-tight">ONLYRESUME</Link>
          <Link to="/dashboard" className="text-on-surface">
            <span className="material-symbols-outlined">dashboard</span>
          </Link>
        </header>

        <div className="max-w-[800px] mx-auto pt-xl pb-xl px-gutter md:pt-[100px] mt-16 md:mt-0">
          {/* Header Section */}
          <section className="mb-xl">
            <span className="font-label-sm text-primary uppercase mb-base inline-block">Account Management</span>
            <h2 className="font-display-lg text-headline-lg mb-sm">Edit Profile</h2>
          </section>

          {error && (
            <div className="mb-md p-md bg-error/10 border border-error/30 rounded-lg">
              <p className="text-error font-body-md">{error}</p>
            </div>
          )}
          {success && (
            <div className="mb-md p-md bg-primary/10 border border-primary/30 rounded-lg">
              <p className="text-primary font-body-md">{success}</p>
            </div>
          )}

          {/* Profile Form */}
          <form className="space-y-lg" onSubmit={handleSubmit}>
            <div className="flex flex-col items-center mb-8">
              <div className="w-32 h-32 rounded-full overflow-hidden border border-outline-variant mb-4">
                {user?.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-surface-container flex items-center justify-center text-3xl font-bold text-primary">
                    {user?.username?.charAt(0)?.toUpperCase()}
                  </div>
                )}
              </div>

             <div className="flex flex-col items-center mt-4">
  <label
    htmlFor="profile-picture"
    className="cursor-pointer px-5 py-2.5 bg-primary text-on-primary rounded-lg font-medium hover:opacity-90 transition-all flex items-center gap-2"
  >
    <span className="material-symbols-outlined text-[20px]">
      upload
    </span>
    Upload Picture
  </label>

  <input
    id="profile-picture"
    type="file"
    accept="image/*"
    onChange={handleImageUpload}
    className="hidden"
  />
</div>

              {uploadingImage && (
                <p className="mt-2 text-primary">
                  Uploading...
                </p>
              )}
            </div>
            {/* Identity Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="flex flex-col gap-base">
                <label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="full_name">Full Name</label>
                <input
                  className="bg-surface-container border border-outline-variant px-md py-sm rounded text-on-surface focus:outline-none focus:border-primary transition-all font-body-md"
                  id="full_name"
                  placeholder="e.g. Jane Doe"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-base">
                <label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="username_display">Username</label>
                <input
                  className="bg-surface-container border border-outline-variant px-md py-sm rounded text-on-surface-variant font-body-md cursor-not-allowed opacity-60"
                  id="username_display"
                  type="text"
                  value={user?.username || ''}
                  disabled
                />
                <p className="font-label-sm text-label-sm text-on-surface-variant text-xs">Username cannot be changed.</p>
              </div>
            </div>

            {/* Bio Section */}
            <div className="flex flex-col gap-base">
              <label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="bio">Bio</label>
              <textarea
                className="bg-surface-container border border-outline-variant px-md py-sm rounded text-on-surface focus:outline-none focus:border-primary transition-all font-body-md resize-none"
                id="bio"
                placeholder="Brief professional summary..."
                rows={4}
                maxLength={500}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
              <p className="text-[11px] text-on-surface-variant text-right">{bio.length}/500</p>
            </div>

            {/* Skills */}
            <div className="flex flex-col gap-base">
              <label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="skills">Skills</label>
              <input
                className="bg-surface-container border border-outline-variant px-md py-sm rounded text-on-surface focus:outline-none focus:border-primary transition-all font-body-md"
                id="skills"
                placeholder="e.g. React, Node.js, UI Design (comma-separated)"
                type="text"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
              />
              <p className="font-label-sm text-label-sm text-on-surface-variant text-xs">Separate skills with commas.</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-md pt-xl">
              <Link
                to="/dashboard"
                className="w-full sm:w-auto px-lg py-sm font-body-md text-on-surface-variant hover:text-on-surface transition-colors text-center"
              >
                Cancel
              </Link>
              <button
                className="w-full sm:w-auto px-xl py-sm bg-primary-container text-on-primary-container font-body-md font-bold rounded hover:opacity-90 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                type="submit"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
          <div className="mt-12 border-t border-outline-variant pt-8">
            <h2 className="text-xl font-semibold text-error">
              Danger Zone
            </h2>

            <p className="mt-2 text-sm text-on-surface-variant">
              Permanently delete your OnlyResume account and all
              associated profile data.
            </p>

            <button
              type="button"
              onClick={() => {
                setDeleteError("");
                setDeletePassword("");
                setShowDeleteModal(true);
              }}
              className="mt-5 px-5 py-3 bg-error text-on-error rounded-lg font-semibold hover:opacity-90 transition"
            >
              Delete Account
            </button>
          </div>
        </div>


        {/* Footer */}
        <footer className="w-full py-xl border-t border-outline-variant bg-surface-container-lowest">
          <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto">
            <p className="font-label-sm text-on-surface-variant">© 2024 ONLYRESUME. All rights reserved.</p>
          </div>
        </footer>
      </main>
      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4">
          <div className="w-[90vw] max-w-[500px] bg-surface-container-high border border-outline-variant rounded-xl p-8 shadow-2xl">
            <h2 className="font-display-lg text-3xl text-on-surface">
              Hate to see you go 💔
            </h2>

            <p className="mt-3 text-sm text-on-surface-variant">
              We're sorry to see you leave. Your account and profile
              data will be permanently deleted.
            </p>

            <label
              htmlFor="delete-password"
              className="block mt-6 mb-2 font-label-sm text-on-surface-variant uppercase"
            >
              Enter your password
            </label>

            <input
              id="delete-password"
              type="password"
              value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
              placeholder="Enter your password"
              autoFocus
              className="w-full bg-surface-container border border-outline-variant px-4 py-3 rounded text-on-surface focus:outline-none focus:border-primary transition-all"
            />

            {deleteError && (
              <p className="mt-3 text-sm text-error">
                {deleteError}
              </p>
            )}

            <div className="flex justify-end gap-3 mt-6">

              <button
                type="button"
                disabled={deletingAccount}
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeletePassword("");
                  setDeleteError("");
                }}
                className="px-5 py-2 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deletingAccount}
                onClick={handleDeleteAccount}
                className="px-5 py-2 bg-error text-on-error font-bold rounded hover:opacity-90 transition-all disabled:opacity-50"
              >
                {deletingAccount ? "Deleting..." : "Delete Account"}
              </button>

            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface border-t border-outline-variant flex justify-around items-center py-sm z-50">
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="/dashboard">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-sm">Home</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="/upload-resume">
          <span className="material-symbols-outlined">description</span>
          <span className="font-label-sm">Resume</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="/search">
          <span className="material-symbols-outlined">search</span>
          <span className="font-label-sm">Search</span>
        </Link>
        <span className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>settings</span>
          <span className="font-label-sm">Profile</span>
        </span>
      </nav>
    </div>

  );


};

export default EditProfile;
