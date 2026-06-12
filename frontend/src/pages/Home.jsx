import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from "../services/api";

const Home = () => {
  const { user } = useContext(AuthContext);
  const [query, setQuery] = useState('');
  const [recentProfiles, setRecentProfiles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecentProfiles = async () => {
      try {
        const res = await api.get(
          "/user/recent-profiles"
        );

        setRecentProfiles(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRecentProfiles();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface dark:bg-surface border-b border-outline-variant flat no shadows">
        <div className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
          <div className="font-display-lg text-headline-md text-primary dark:text-primary tracking-tight">ONLYRESUME</div>
          <div className="hidden md:flex items-center gap-md">
            <Link className="text-primary font-bold border-b-2 border-primary pb-1 font-body-md text-body-md" to="/">Home</Link>
            <Link className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors duration-200" to="/search">Directory</Link>
          </div>
          <div className="flex items-center gap-sm">
            <Link
              to="/login"
              className="text-on-surface-variant font-body-md text-body-md hover:text-on-surface transition-all px-4 py-2"
            >
              Log In
            </Link>

            <Link
              to="/signup"
              className="bg-primary text-on-primary font-medium px-6 py-2 rounded-lg hover:opacity-90 active:scale-95 transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-xl pb-xl md:pt-[160px] md:pb-[120px] px-gutter overflow-hidden mt-16">
        <div className="max-w-container-max mx-auto text-center relative z-10">
          <div className="mb-lg inline-block animate-fade-in">
            <img
              src="/logo.png"
              alt="ONLYRESUME Logo"
              className="h-32 w-32 md:h-48 md:w-48 mx-auto object-contain"
            />          </div>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg mb-md max-w-4xl mx-auto">
            One Username. One Resume. <br className="hidden md:block" /> <span className="text-primary">One Link.</span>
          </h1>

          <form
            onSubmit={handleSearch}
            className="w-full max-w-4xl mx-auto mb-8 relative"
          >
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline">
                search
              </span>
            </div>

            <input
              type="text"
              placeholder="Find a professional (e.g. software engineer)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-14 bg-surface-container border border-outline-variant rounded-xl pl-12 pr-4 text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </form>

          <div className="flex flex-col md:flex-row items-center justify-center gap-md">
            {!user && (
              <Link to="/signup" className="w-full md:w-auto bg-primary text-on-primary px-8 py-4 rounded-lg font-medium text-lg hover:shadow-[0_0_20px_rgba(78,222,163,0.3)] transition-all">
                Create Profile
              </Link>
            )}
            <Link to="/search" className="w-full md:w-auto border border-outline-variant text-on-surface px-8 py-4 rounded-lg font-medium text-lg hover:bg-surface-container-high transition-all">
              Explore Profiles
            </Link>
          </div>
        </div>

        {/* Atmospheric Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      </header>

      {/* How It Works (Bento Grid Style) */}
      <section className="py-xl px-gutter bg-surface-container-lowest border-t border-outline-variant">
        <div className="max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-xl gap-md">
            <div className="max-w-xl">
              <span className="font-label-sm text-primary uppercase tracking-widest mb-sm block">The Blueprint</span>
              <h2 className="font-display-lg text-headline-lg">Simplicity by design.</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            <div className="editorial-border bg-surface-container p-md hover:border-primary transition-colors group rounded-xl border border-outline-variant">
              <span className="font-label-sm text-outline-variant group-hover:text-primary transition-colors">01.</span>
              <h3 className="font-headline-md mt-sm mb-md">Claim your handle.</h3>
              <p className="text-on-surface-variant">Secure your unique URL. One name that stays with you throughout your entire career journey.</p>
            </div>
            <div className="editorial-border bg-surface-container p-md hover:border-primary transition-colors group rounded-xl border border-outline-variant">
              <span className="font-label-sm text-outline-variant group-hover:text-primary transition-colors">02.</span>
              <h3 className="font-headline-md mt-sm mb-md">Curate your craft.</h3>
              <p className="text-on-surface-variant">Import your history or build from scratch. Our editor ensures every line reflects absolute quality.</p>
            </div>
            <div className="editorial-border bg-surface-container p-md hover:border-primary transition-colors group rounded-xl border border-outline-variant">
              <span className="font-label-sm text-outline-variant group-hover:text-primary transition-colors">03.</span>
              <h3 className="font-headline-md mt-sm mb-md">Publish & Prosper.</h3>
              <p className="text-on-surface-variant">Go live with a single click. Share a beautiful, print-ready, SEO-optimized professional landing page.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-xl px-gutter">
        <div className="max-w-container-max mx-auto">

          <div className="mb-xl">
            <h2 className="font-display-lg text-headline-lg mb-sm">
              Recently Joined
            </h2>

            <p className="text-on-surface-variant">
              Discover the newest members of ONLYRESUME.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">

            {recentProfiles.map((profile) => (
              <Link
                key={profile._id}
                to={`/${profile.username}`}
                className="group"
              >
                <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container">

                  <div className="aspect-[4/5] overflow-hidden">

                    {profile.profilePicture ? (
                      <img
                        src={profile.profilePicture}
                        alt={profile.username}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-surface-container-highest text-6xl font-bold text-primary">
                        {profile.username?.charAt(0)?.toUpperCase()}
                      </div>
                    )}

                  </div>

                  <div className="p-md">
                    <h3 className="font-bold text-lg">
                      {profile.name || profile.username}
                    </h3>

                    <p className="text-on-surface-variant">
                      @{profile.username}
                    </p>
                  </div>

                </div>
              </Link>
            ))}

          </div>

        </div>
      </section>

      {/* Benefits (Minimalist List) */}
      <section className="py-xl px-gutter bg-surface-container border-t border-outline-variant">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
            <div>
              <h2 className="font-display-lg text-headline-lg mb-lg">Designed by <br /> ANAND RAJ</h2>
              <ul className="space-y-md">
                <li className="flex items-start gap-md pb-md border-b border-outline-variant">
                  <span className="material-symbols-outlined text-primary mt-1">verified</span>
                  <div>
                    <h4 className="font-bold text-lg">Verified Identity</h4>
                    <p className="text-on-surface-variant">A permanent professional anchor that link-in-bios can't replicate.</p>
                  </div>
                </li>
                <li className="flex items-start gap-md pb-md border-b border-outline-variant">
                  <span className="material-symbols-outlined text-primary mt-1">print</span>
                  <div>
                    <h4 className="font-bold text-lg">Editorial Typography</h4>
                    <p className="text-on-surface-variant">Automatically formatted using high-end serif and mono typefaces.</p>
                  </div>
                </li>
                <li className="flex items-start gap-md pb-md border-b border-outline-variant">
                  <span className="material-symbols-outlined text-primary mt-1">insights</span>
                  <div>
                    <h4 className="font-bold text-lg">Engagement Analytics</h4>
                    <p className="text-on-surface-variant">Deep insights into who is viewing your profile and where they come from.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="paper-preview p-10 rounded-none w-[520px] h-[720px] transform rotate-2 hover:rotate-0 transition-transform duration-500 mx-auto bg-[#fafafa] text-black shadow-2xl border border-black/10">                <div className="border-b-2 border-black pb-md mb-md">
                <h2 className="font-display-lg text-5xl uppercase tracking-tight leading-none">Anand Raj</h2>
                <p className="font-label-md text-black/60 text-lg mt-2">SOFTWARE DEVELOPER • BENGALURU, IN</p>
              </div>
                <div className="space-y-md">
                  <div className="h-4 bg-black/5 w-full"></div>
                  <div className="h-4 bg-black/5 w-5/6"></div>
                  <div className="h-4 bg-black/5 w-4/6"></div>
                  <div className="mt-lg pt-md border-t border-black/10">
                    <div className="grid grid-cols-2 gap-sm">
                      <div className="h-20 bg-black/5"></div>
                      <div className="h-20 bg-black/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-xl bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant">
        <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto gap-md">
          <div className="text-left">
            <div className="font-display-lg text-headline-md text-on-surface mb-xs">ONLYRESUME</div>
            <p className="text-on-surface-variant font-label-sm">© 2024 ONLYRESUME. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-md">
            <a className="text-on-surface-variant font-label-sm hover:text-on-surface underline transition-all" href="#">Privacy Policy</a>
            <a className="text-on-surface-variant font-label-sm hover:text-on-surface underline transition-all" href="#">Terms of Service</a>
            <a className="text-on-surface-variant font-label-sm hover:text-on-surface underline transition-all" href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
