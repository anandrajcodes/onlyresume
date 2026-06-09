import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md flex">
      {/* SideNavBar (The Anchor) */}
      <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container dark:bg-surface-container border-r border-outline-variant flex flex-col py-md z-40 hidden md:flex">
        <div className="px-gutter mb-xl">
          <Link to="/" className="font-display-lg text-headline-md text-primary">ONLYRESUME</Link>
        </div>
        
        <div className="px-gutter mb-lg">
          <div className="flex items-center gap-3 mb-base">
            <img alt="User avatar" className="w-10 h-10 rounded-full grayscale border border-outline object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn998FRH2MLf6cyWy0f-ngzQNb-tNw5nxrFvzlkj9sKzW-Qs_u7IRd63nF9ADZu3J9ZefKZWyMWgtdk_J5640B0-i9AmtHUDPRirkYOxXpThvFa2YrMnXBBmI37yw66FhtHon-7nvlNSUDId6u0JpPFlEQd3la5elfx7WDZotpIl8czSm5TaZoT_Z1VelTfG_BnjezmYIigjIrI4wYuB95dm6UzA4IsurLTPUbRJjPpF7UbB0SK2d8pl6KR2ldm1RTYQjHbubKBzt-" />
            <div>
              <p className="font-body-md font-bold text-on-surface capitalize">{user?.username || 'User'}</p>
              <p className="font-label-sm text-primary uppercase">Member</p>
            </div>
          </div>
        </div>

        <nav className="flex-grow">
          <Link className="bg-surface-container-highest text-primary border-r-4 border-primary px-4 py-3 flex items-center gap-3 transition-all ease-in-out duration-150" to="/dashboard">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-body-md">Dashboard</span>
          </Link>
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
      <main className="md:ml-64 flex-grow min-h-screen px-gutter py-xl bg-surface flex flex-col">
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
            <div className="col-span-12 md:col-span-8 bg-surface-container-low border border-outline-variant rounded-xl p-lg flex flex-col justify-between shadow-lg">
              <div className="flex justify-between items-start mb-lg">
                <div>
                  <h3 className="font-headline-md text-on-surface mb-base">Profile Completion</h3>
                  <p className="text-on-surface-variant">Complete your profile to unlock premium analytics.</p>
                </div>
                <span className="text-headline-md font-display-lg text-primary">75%</span>
              </div>
              <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: "75%" }}></div>
              </div>
              <div className="mt-md flex gap-sm">
                <Link to="/edit-profile" className="font-label-sm text-primary flex items-center gap-1 hover:underline">
                  Edit Profile <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Status Card */}
            <div className="col-span-12 md:col-span-4 bg-surface-container-low border border-outline-variant rounded-xl p-lg flex flex-col items-center justify-center text-center shadow-lg">
              <div className="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center mb-md">
                <span className="material-symbols-outlined text-primary text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
              <p className="font-label-sm text-on-surface-variant uppercase mb-base">Resume Status</p>
              <h3 className="font-headline-md text-on-surface">Active</h3>
            </div>

            {/* Stats: Views */}
            <div className="col-span-12 md:col-span-6 bg-surface-container-low border border-outline-variant rounded-xl p-lg shadow-lg">
              <div className="flex items-center gap-xs text-on-surface-variant mb-md">
                <span className="material-symbols-outlined">visibility</span>
                <span className="font-label-sm uppercase">Total Views</span>
              </div>
              <div className="flex items-baseline gap-xs">
                <span className="text-display-lg font-display-lg text-on-surface">1.2k</span>
                <span className="text-primary font-label-sm">+12%</span>
              </div>
            </div>

            {/* Stats: Downloads */}
            <div className="col-span-12 md:col-span-6 bg-surface-container-low border border-outline-variant rounded-xl p-lg shadow-lg">
              <div className="flex items-center gap-xs text-on-surface-variant mb-md">
                <span className="material-symbols-outlined">download</span>
                <span className="font-label-sm uppercase">Downloads</span>
              </div>
              <div className="flex items-baseline gap-xs">
                <span className="text-display-lg font-display-lg text-on-surface">450</span>
                <span className="text-primary font-label-sm">+5%</span>
              </div>
            </div>
          </div>
        </div>

        <footer className="w-full mt-xl pt-xl border-t border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto gap-md">
            <div className="flex flex-col items-center md:items-start">
              <h4 className="font-display-lg text-headline-md text-on-surface mb-base">ONLYRESUME</h4>
              <p className="font-label-sm text-on-surface-variant">© 2024 ONLYRESUME. All rights reserved.</p>
            </div>
            <div className="flex gap-lg">
              <a className="font-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Privacy Policy</a>
              <a className="font-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Terms of Service</a>
              <a className="font-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Contact</a>
            </div>
          </div>
        </footer>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface border-t border-outline-variant flex justify-around items-center py-sm z-50">
        <Link className="flex flex-col items-center gap-1 text-primary" to="/dashboard">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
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
        <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="/edit-profile">
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-sm">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default Dashboard;
