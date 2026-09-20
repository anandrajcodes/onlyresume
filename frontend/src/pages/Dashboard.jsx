import { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user, loading, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [showResumePopup, setShowResumePopup] = useState(false);

  useEffect(() => {
    const popupClosed =
      localStorage.getItem("onlyresume_resume_popup_closed");

    if (!popupClosed && !user?.resumeUrl) {
      setShowResumePopup(true);
    }
  }, [user?.resumeUrl]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-on-surface-variant font-body-md">Loading...</p>
      </div>
    );
  }

  // Calculate profile completion
  const completionFields = [
    !!user?.name,
    !!user?.bio,
    user?.skills?.length > 0,
    !!user?.resumeUrl,
  ];
  const completionPct = Math.round((completionFields.filter(Boolean).length / completionFields.length) * 100);

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md flex">
      {/* SideNavBar */}
      <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container dark:bg-surface-container border-r border-outline-variant flex-col py-md z-40 hidden md:flex">
        <div className="px-gutter mb-xl">
          <Link to="/" className="font-display-lg text-headline-md text-primary">ONLYRESUME</Link>
        </div>

        <div className="px-gutter mb-lg">
          <div className="flex items-center gap-3 mb-base">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-outline">
              {user?.profilePicture ? (
                <img
                  src={user.profilePicture}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-surface-container-highest flex items-center justify-center text-primary font-bold">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div>
              <p className="font-body-md font-bold text-on-surface capitalize">
                {user?.name?.trim() || user?.username || 'User'}
              </p>              <p className="font-label-sm text-primary uppercase">Member</p>
            </div>
          </div>
        </div>

        <nav className="flex-grow">
          <span className="bg-surface-container-highest text-primary border-r-4 border-primary px-4 py-3 flex items-center gap-3 transition-all ease-in-out duration-150">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-body-md">Dashboard</span>
          </span>
          <Link className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all ease-in-out duration-150" to="/upload-resume">
            <span className="material-symbols-outlined">description</span>
            <span className="font-body-md">My Resume</span>
          </Link>
          <Link className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all ease-in-out duration-150" to="/edit-profile">
            <span className="material-symbols-outlined">settings</span>
            <span className="font-body-md">Profile Settings</span>
          </Link>
          <Link className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all ease-in-out duration-150" to={`/${user?.username}`}>
            <span className="material-symbols-outlined">visibility</span>
            <span className="font-body-md">Public View</span>
          </Link>
          <Link className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all ease-in-out duration-150" to="/search">
            <span className="material-symbols-outlined">search</span>
            <span className="font-body-md">Search</span>
          </Link>
        </nav>

        <footer className="mt-auto border-t border-outline-variant pt-md">
          <button onClick={handleLogout} className="w-full text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-body-md">Logout</span>
          </button>
        </footer>
      </aside>

      {/* Main Content Canvas */}
      <main className="md:ml-64 flex-grow min-h-screen px-gutter py-xl bg-surface flex flex-col pb-20 md:pb-0">
        <div className="max-w-container-max mx-auto w-full flex-grow">
          {/* Header Section */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md mb-xl">
            <div>
              <p className="font-label-sm text-primary mb-base">WELCOME BACK</p>
              <h2 className="font-display-lg text-headline-lg text-on-surface">Welcome back, <span className="capitalize">{user?.username}</span></h2>
            </div>
            <div className="flex gap-sm">
              <Link to={`/${user?.username}`} className="px-md py-xs border border-outline-variant text-on-surface font-body-md rounded hover:border-on-surface transition-all">
                View Public Profile
              </Link>
              <Link to="/upload-resume" className="px-md py-xs bg-primary text-on-primary font-bold rounded hover:opacity-90 transition-all">
                Upload Resume
              </Link>
            </div>
          </header>

          {/* Bento Dashboard Grid */}
          <div className="grid grid-cols-12 gap-md">
            {/* Profile Completion */}
            {completionPct < 100 && (
              <div className="col-span-12 md:col-span-8 bg-surface-container-low border border-outline-variant rounded-xl p-lg flex flex-col justify-between shadow-lg">
                <div className="flex justify-between items-start mb-lg">
                  <div>
                    <h3 className="font-headline-md text-on-surface mb-base">
                      Profile Completion
                    </h3>
                    <p className="text-on-surface-variant">
                      Complete your profile to stand out to recruiters.
                    </p>
                  </div>

                  <span className="text-headline-md font-display-lg text-primary">
                    {completionPct}%
                  </span>
                </div>

                <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${completionPct}%` }}
                  ></div>
                </div>

                <div className="mt-md flex gap-sm">
                  <Link
                    to="/edit-profile"
                    className="font-label-sm text-primary flex items-center gap-1 hover:underline"
                  >
                    Edit Profile
                    <span className="material-symbols-outlined text-[14px]">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            )}

            {/* Resume Status Card */}
            <div className="col-span-12 md:col-span-4 bg-surface-container-low border border-outline-variant rounded-xl p-lg flex flex-col items-center justify-center text-center shadow-lg">
              <div className="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center mb-md">
                {user?.resumeUrl ? (
                  <span className="material-symbols-outlined text-primary text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                ) : (
                  <span className="material-symbols-outlined text-on-surface-variant text-[32px]">upload_file</span>
                )}
              </div>
              <p className="font-label-sm text-on-surface-variant uppercase mb-base">Resume Status</p>
              <h3 className="font-headline-md text-on-surface">{user?.resumeUrl ? 'Uploaded' : 'Not Uploaded'}</h3>
              {!user?.resumeUrl && (
                <Link to="/upload-resume" className="mt-md font-label-sm text-primary hover:underline">Upload Now</Link>
              )}
            </div>

            {/* Stats: Views */}
            <div className="col-span-12 md:col-span-6 bg-surface-container-low border border-outline-variant rounded-xl p-lg shadow-lg">
              <div className="flex items-center gap-xs text-on-surface-variant mb-md">
                <span className="material-symbols-outlined">visibility</span>
                <span className="font-label-sm uppercase">Total Profile Views</span>
              </div>
              <div className="flex items-baseline gap-xs">
                <span className="text-display-lg font-display-lg text-on-surface">{user?.views?.toLocaleString() || 0}</span>
              </div>
            </div>
          </div>

          {user?.resumeUrl && (
            <div className="mt-md bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden shadow-lg">
              <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
                <div className="flex items-center gap-xs">
                  <span className="material-symbols-outlined text-primary">
                    description
                  </span>
                  <span className="font-label-sm text-on-surface">
                    {user.resumeOriginalName || "My Resume"}
                  </span>
                </div>

                <div className="flex gap-sm">
                  <a
                    href={user.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label-sm text-primary hover:underline flex items-center gap-xs"
                  >
                    <span className="material-symbols-outlined text-sm">
                      open_in_new
                    </span>
                    Open
                  </a>

                  <a
                    href={user.resumeUrl}
                    download={user.resumeOriginalName || "resume.pdf"}
                    className="font-label-sm text-primary hover:underline flex items-center gap-xs"
                  >
                    <span className="material-symbols-outlined text-sm">
                      download
                    </span>
                    Download
                  </a>
                </div>
              </div>

              <iframe
                src={`https://docs.google.com/viewer?url=${encodeURIComponent(
                  user.resumeUrl
                )}&embedded=true`}
                className="w-full h-[500px]"
                title="Resume Preview"
              />
            </div>
          )}
        </div>

        <footer className="w-full mt-xl pt-xl border-t border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto gap-md">
            <p className="font-label-sm text-on-surface-variant">
              © 2024 ONLYRESUME. All rights reserved.
            </p>
          </div>
        </footer>
      </main>

{/* Resume Onboarding Popup */}
{showResumePopup && !user?.resumeUrl && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4">

    <div className="relative w-[90vw] max-w-[520px] min-w-[320px] flex-shrink-0 bg-surface-container-high border border-outline-variant rounded-2xl p-8 shadow-2xl">

      {/* Close Button */}
      <button
        type="button"
        onClick={() => {
          setShowResumePopup(false);
          localStorage.setItem(
            "onlyresume_resume_popup_closed",
            "true"
          );
        }}
        className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface transition-all"
        aria-label="Close"
      >
        <span className="material-symbols-outlined">
          close
        </span>
      </button>

      {/* Icon */}
      <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-primary text-3xl">
          description
        </span>
      </div>

      {/* Heading */}
      <h2 className="font-display-lg text-3xl text-on-surface pr-10">
        Complete your profile
      </h2>

      {/* Description */}
      <p className="mt-4 text-on-surface-variant leading-relaxed">
        Upload your resume and we'll automatically fill in
        your profile details such as your name and skills.
      </p>

      <p className="mt-3 text-sm text-on-surface-variant leading-relaxed">
        You can review and edit these details anytime from{" "}
        <span className="text-primary font-medium">
          Profile Settings
        </span>.
      </p>

      {/* Upload Button */}
      <Link
        to="/upload-resume"
        onClick={() => {
          setShowResumePopup(false);
          localStorage.setItem(
            "onlyresume_resume_popup_closed",
            "true"
          );
        }}
        className="mt-7 w-full bg-primary text-on-primary py-3 px-5 rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
      >
        <span className="material-symbols-outlined">
          upload_file
        </span>

        Upload Resume
      </Link>

      {/* Bottom text */}
      <p className="mt-4 text-center text-xs text-on-surface-variant">
        You can also do this later from the My Resume section.
      </p>

    </div>
  </div>
)}

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface border-t border-outline-variant flex justify-around items-center py-sm z-50">
        <span className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
          <span className="font-label-sm">Home</span>
        </span>
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="/upload-resume">
          <span className="material-symbols-outlined">description</span>
          <span className="font-label-sm">Resume</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="/search">
          <span className="material-symbols-outlined">search</span>
          <span className="font-label-sm">Search</span>
        </Link>
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="/edit-profile">
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-sm">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default Dashboard;
