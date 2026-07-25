import { useState, useEffect, useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-on-surface-variant font-body-md">Loading profile...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-md">
        <h1 className="text-headline-lg text-on-surface font-display-lg">Profile Not Found</h1>
        <p className="text-on-surface-variant">@{username} doesn't exist on ONLYRESUME.</p>
        <Link to="/" className="text-primary hover:underline">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-surface dark:bg-surface border-b border-outline-variant">
        <div className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
          <div className="font-display-lg text-headline-md text-primary dark:text-primary tracking-tight">
            <Link to="/">ONLYRESUME</Link>
          </div>
          <div className="hidden md:flex items-center gap-md">
            <Link className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors duration-200" to="/search">Explore</Link>
          </div>
          <div className="flex items-center gap-sm">
            {!currentUser ? (
              <>
                <Link to="/login" className="px-md py-xs font-label-sm text-label-sm border border-outline-variant hover:border-primary transition-all rounded">Log In</Link>
                <Link to="/signup" className="px-md py-xs font-label-sm text-label-sm bg-primary-container text-on-primary-container rounded hover:opacity-90 transition-all">Get Started</Link>
              </>
            ) : (
              <Link to="/dashboard" className="px-md py-xs font-label-sm text-label-sm text-primary hover:underline transition-all">Dashboard</Link>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-xl pb-xl">
        <div className="max-w-container-max mx-auto px-gutter">
          {/* Header Section */}
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-xl pt-lg">
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
  <div className="w-98 h-98 rounded-full overflow-hidden border-4 border-outline-variant shadow-lg bg-surface-container-highest">
    {profile?.profilePicture ? (
      <img
        src={profile.profilePicture}
        alt={profile.username}
        className="w-full h-full object-cover"
      />
    ) : (
      <div className="w-full h-full flex items-center justify-center text-6xl font-bold text-primary">
        {profile?.username?.charAt(0).toUpperCase()}
      </div>
    )}
  </div>
</div>
            <div className="lg:col-span-8">
              <div className="flex flex-col gap-base mb-sm">
                {profile?.name && (
                  <h1 className="font-display-lg text-display-lg text-on-surface">{profile.name}</h1>
                )}
                <p className="font-label-sm text-label-sm text-on-surface-variant">@{profile?.username}</p>
              </div>
              <div className="editorial-line mb-md w-full border-b border-outline-variant"></div>
              {profile?.bio && (
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-md">{profile.bio}</p>
              )}
              {profile?.skills && profile.skills.length > 0 && (
                <div className="flex flex-wrap gap-xs mb-lg">
                  {profile.skills.map((skill, i) => (
                    <span key={i} className="px-sm py-base bg-surface-container border border-outline-variant text-on-surface-variant font-label-sm text-label-sm rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="lg:col-span-4 flex flex-col justify-end">
              <div className="glass-card p-md border border-outline-variant rounded-lg">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">PROFILE VIEWS</p>
                    <span className="font-display-lg text-headline-lg text-primary">{profile?.views?.toLocaleString() || 0}</span>
                  </div>
                </div>
              </div>
              {profile?.resumeUrl && (
                <button
                  onClick={handleDownload}
                  className="mt-md w-full bg-primary-container text-on-primary-container font-label-sm text-label-sm py-md flex items-center justify-center gap-sm group hover:opacity-90 transition-all rounded"
                >
                  <span className="material-symbols-outlined group-hover:translate-y-0.5 transition-transform">download</span>
                  DOWNLOAD THE RESUME (PDF)
                </button>
              )}
            </div>
          </header>

          {/* Resume Preview Section */}
          {profile?.resumeUrl ? (
            <section className="mt-xl relative">
              <div className="flex justify-between items-center mb-md">
                <h2 className="font-headline-md text-headline-md text-on-surface">Resume</h2>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-md py-xs border border-outline-variant text-on-surface font-label-sm hover:border-primary hover:text-primary transition-all rounded flex items-center gap-xs"
                >
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                  Open PDF
                </a>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden">
                <iframe
                  src={profile.resumeUrl}
                  className="w-full h-[600px] md:h-[800px]"
                  title={`${username}'s resume`}
                />
              </div>

              {/* Mobile Download Button */}
              <div className="md:hidden fixed bottom-md left-gutter right-gutter z-50">
                <button
                  onClick={handleDownload}
                  className="w-full bg-primary-container text-on-primary-container font-label-sm text-label-sm py-md shadow-2xl rounded-lg"
                >
                  DOWNLOAD MY PDF
                </button>
              </div>
            </section>
          ) : (
            <section className="mt-xl">
              <div className="border border-outline-variant rounded-xl p-xl text-center">
                <span className="material-symbols-outlined text-on-surface-variant text-[48px] block mb-md">description</span>
                <p className="text-on-surface-variant font-body-md">No resume uploaded yet.</p>
              </div>
            </section>
          )}

          {/* Footer */}
          <footer className="mt-xl py-xl border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-md">
            <div className="flex flex-col gap-xs items-center md:items-start">
              <span className="font-display-lg text-headline-md text-on-surface">ONLYRESUME</span>
              <p className="font-label-sm text-label-sm text-on-surface-variant">© 2024 ONLYRESUME.</p>
            </div>
            <div className="flex gap-lg">
              <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase" to="/">Home</Link>
              <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase" to="/search">Directory</Link>
            </div>
          </footer>
        </div>
      </main>

      {/* Visual Atmosphere */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary opacity-5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary opacity-[0.03] rounded-full blur-[100px]"></div>
      </div>
    </div>
  );
};

export default Profile;
