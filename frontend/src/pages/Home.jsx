import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import heroImage from '../assets/hero2.png';
import './Home.css';

const PORTFOLIO_URL = 'https://linktr.ee/the.anand.raj'; // Replace with your actual portfolio URL.

const Home = () => {
  const { user } = useContext(AuthContext);
  const [query, setQuery] = useState('');
  const [recentProfiles, setRecentProfiles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecentProfiles = async () => {
      try {
        const res = await api.get('/user/recent-profiles');
        setRecentProfiles(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error('Could not fetch recently joined profiles:', error);
      }
    };

    fetchRecentProfiles();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <div className="home-page">
      <nav className="home-nav">
        <Link className="home-brand" to="/" aria-label="ONLYRESUME home">
          <span className="home-brand-mark">O</span>
          <span>onlyresume<span className="home-brand-period">.</span></span>
        </Link>

        <div className="home-nav-links">
          <Link className="home-nav-link home-nav-link-active" to="/">Home</Link>
          <Link className="home-nav-link" to="/search">Directory</Link>
        </div>

        <div className="home-nav-actions">
          {user ? (
            <Link className="home-nav-login" to="/dashboard">Dashboard</Link>
          ) : (
            <Link className="home-nav-login" to="/login">Log in</Link>
          )}
          <Link className="home-nav-cta" to={user ? '/dashboard' : '/signup'}>
            {user ? 'My profile' : 'Get started'} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </nav>

      <main>
        <section className="home-hero">
          <div className="home-hero-grain" aria-hidden="true" />
          <div className="home-hero-content">
            <div className="home-kicker"><span /> YOUR WORK, ONE LINK</div>
            <h1>
              Let your professional<br className="desktop-break" /> story <span>grow.</span>
            </h1>
            <p className="home-hero-subtitle">
              Your resume deserves more than an attachment lost in someone’s inbox.
              Build your profile, share one link, and make your next move easier.
            </p>

            <form className="home-search" onSubmit={handleSearch}>
              <span className="home-search-icon" aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search people, skills, or usernames..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search profiles"
              />
              <button type="submit">Explore <span aria-hidden="true">↗</span></button>
            </form>

            <div className="home-hero-actions">
              {!user && <Link className="home-primary-button" to="/signup">Create your profile <span aria-hidden="true">↗</span></Link>}
              <Link className="home-secondary-button" to="/search">Browse the directory <span aria-hidden="true">→</span></Link>
            </div>
          </div>

          <div className="home-hero-art" aria-hidden="true">
            <div className="home-art-glow" />
            <img src={heroImage} alt="" />
          </div>
          <div className="home-hero-caption"><span>01 /</span> YOUR NEXT OPPORTUNITY STARTS HERE</div>
        </section>

        <section className="home-recent" id="recently-joined">
          <div className="home-section-heading">
            <div>
              <div className="home-kicker"><span /> THE COMMUNITY</div>
              <h2>Fresh faces<span>.</span></h2>
              <p>Recently joined members of ONLYRESUME. Go say hi (professionally, of course).</p>
            </div>
            <Link className="home-view-all" to="/search">View directory <span aria-hidden="true">↗</span></Link>
          </div>

          {recentProfiles.length > 0 ? (
            <div className="home-profile-grid">
              {recentProfiles.map((profile) => (
                <Link key={profile._id} to={`/${encodeURIComponent(profile.username)}`} className="home-profile-card">
                  <div className="home-profile-image">
                    {profile.profilePicture ? (
                      <img src={profile.profilePicture} alt={profile.name || profile.username} loading="lazy" />
                    ) : (
                      <div className="home-profile-fallback">{profile.username?.charAt(0)?.toUpperCase() || '?'}</div>
                    )}
                    <span className="home-profile-open" aria-hidden="true">↗</span>
                  </div>
                  <div className="home-profile-info">
                    <div>
                      <h3>{profile.name || profile.username}</h3>
                      <p>@{profile.username}</p>
                    </div>
                    <span className="home-profile-index">PROFILE</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="home-empty-profiles">
              <span className="home-empty-icon">✳</span>
              <div>
                <strong>The next fresh face could be yours.</strong>
                <p>New members will show up here when they join.</p>
              </div>
              {!user && <Link to="/signup">Create a profile ↗</Link>}
            </div>
          )}
        </section>
      </main>

      <footer className="home-footer">
        <div className="home-footer-main">
          <div className="home-footer-brand">
            <Link className="home-brand" to="/">
              <span className="home-brand-mark">O</span>
              <span>onlyresume<span className="home-brand-period">.</span></span>
            </Link>
            <p>One link. Your whole professional story.</p>
          </div>

          <div className="home-footer-creator">
            <span className="home-footer-label">A SMALL NOTE FROM THE BUILDER</span>
            <p>Built by Anand Raj — engineering student by day, bug negotiator by night.</p>
            <a className="home-portfolio-button" href={PORTFOLIO_URL} target="_blank" rel="noreferrer">
              Meet the human behind the code <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="home-footer-bottom">
          <span>© {new Date().getFullYear()} ONLYRESUME</span>
          <span>Made with ambition, caffeine, and occasional console.logs.</span>
          <Link to="/search">Explore profiles ↗</Link>
        </div>
      </footer>
    </div>
  );
};

export default Home;
