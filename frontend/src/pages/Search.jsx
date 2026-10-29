import { useState, useEffect, useContext } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import './Search.css';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const { user } = useContext(AuthContext);

  async function handleSearch(searchQuery) {
    if (!searchQuery.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const res = await api.get(`/user/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setResults(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Search failed:', err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
    handleSearch(query);
  };

  return (
    <div className="or-search-page">
      <header className="or-search-nav">
        <Link to="/" className="or-search-brand">
          <span className="or-search-brand-mark">O</span>
          <span>ONLY<span>RESUME</span></span>
        </Link>

        <div className="or-search-nav-right">
          <nav className="or-search-nav-links">
            <Link to="/">Home</Link>
            <Link to="/search" className="or-search-nav-active">Directory</Link>
          </nav>
          {!user ? (
            <div className="or-search-nav-actions">
              <Link to="/login" className="or-search-login">Log in</Link>
              <Link to="/signup" className="or-search-button or-search-button-primary">Get started <span aria-hidden="true">↗</span></Link>
            </div>
          ) : (
            <Link to="/dashboard" className="or-search-button or-search-button-primary">Dashboard <span aria-hidden="true">↗</span></Link>
          )}
        </div>
      </header>

      <main className="or-search-main">
        <div className="or-search-breadcrumb"><Link to="/">Home</Link><span>/</span><span>Directory</span></div>

        <section className="or-search-intro">
          <div className="or-search-intro-copy">
            <p className="or-search-eyebrow"><span className="or-search-live-dot" /> THE PROFESSIONAL DIRECTORY</p>
            <h1>Find your next<br /><span>great connection.</span></h1>
            <p className="or-search-description">Discover people by name, skills, or experience. Every profile has one simple link to their resume.</p>
          </div>
          <div className="or-search-intro-art" aria-hidden="true">
            <div className="or-search-orbit or-search-orbit-one" />
            <div className="or-search-orbit or-search-orbit-two" />
            <div className="or-search-art-card or-search-art-card-back"><span className="or-search-art-avatar">A</span><span className="or-search-art-lines"><i /><i /><i /></span></div>
            <div className="or-search-art-card or-search-art-card-front"><span className="or-search-art-check">✓</span><span className="or-search-art-card-label">PROFILE LINK</span><strong>Ready to share</strong><span className="or-search-art-link">onlyresume.com/you ↗</span></div>
            <span className="or-search-art-spark">✳</span>
          </div>
        </section>

        <section className="or-search-search-panel">
          <form onSubmit={onSubmit} className="or-search-form">
            <span className="or-search-magnify" aria-hidden="true">⌕</span>
            <input
              className="or-search-input"
              placeholder="Search by name, username, bio, or skill..."
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search professionals"
            />
            {query && <button type="button" className="or-search-clear" onClick={() => setQuery('')} aria-label="Clear search">×</button>}
            <button type="submit" className="or-search-submit" disabled={loading}> {loading ? 'Searching…' : 'Search'} <span aria-hidden="true">↗</span></button>
          </form>
          <div className="or-search-search-hint"><span aria-hidden="true">↳</span> Try a skill like React, Python, design, or marketing</div>
        </section>

        <section className="or-search-results-section">
          {loading ? (
            <div className="or-search-state">
              <div className="or-search-loader" />
              <h2>Finding the right people</h2>
              <p>Searching profiles for “{query.trim()}”</p>
            </div>
          ) : searched && results.length === 0 ? (
            <div className="or-search-state or-search-state-box">
              <div className="or-search-state-icon">⌕</div>
              <p className="or-search-eyebrow">NO MATCHES THIS TIME</p>
              <h2>No profiles found</h2>
              <p>We couldn’t find anyone matching “{searchParams.get('q') || query}”. Try another name or skill.</p>
              <button type="button" className="or-search-button or-search-button-outline" onClick={() => { setQuery(''); setResults([]); setSearched(false); setSearchParams({}); }}>Clear search</button>
            </div>
          ) : results.length > 0 ? (
            <>
              <div className="or-search-results-heading">
                <div><p className="or-search-eyebrow">YOUR SEARCH RESULTS</p><h2>People to know<span>.</span></h2></div>
                <div className="or-search-result-count"><strong>{results.length.toString().padStart(2, '0')}</strong><span>PROFILE{results.length !== 1 ? 'S' : ''} FOUND</span></div>
              </div>
              <div className="or-search-results-grid">
                {results.map((profile) => (
                  <article key={profile._id || profile.username} className="or-search-profile-card">
                    <div className="or-search-card-top">
                      <div className="or-search-avatar">
                        {profile.profilePicture ? (
                          <img src={profile.profilePicture} alt={profile.username || 'Profile'} />
                        ) : (
                          <span>{(profile.name || profile.username || '?').charAt(0).toUpperCase()}</span>
                        )}
                      </div>
                      <div className="or-search-card-identity">
                        <h3>{profile.name || profile.username}</h3>
                        <p>@{profile.username}</p>
                      </div>
                      <span className="or-search-card-badge"><span className="or-search-live-dot" /> PROFILE</span>
                    </div>
                    <p className="or-search-card-bio">{profile.bio || 'This person hasn’t added a bio yet.'}</p>
                    <div className="or-search-card-skills">
                      {profile.skills && profile.skills.length > 0 ? (
                        <>
                          {profile.skills.slice(0, 3).map((skill, idx) => <span className="or-search-skill" key={`${skill}-${idx}`}>{skill}</span>)}
                          {profile.skills.length > 3 && <span className="or-search-skill-more">+{profile.skills.length - 3} more</span>}
                        </>
                      ) : <span className="or-search-no-skills">Skills not listed</span>}
                    </div>
                    <div className="or-search-card-footer">
                      <div className="or-search-views"><span aria-hidden="true">◉</span><span>{(profile.views || 0).toLocaleString()} views</span></div>
                      <Link to={`/${profile.username}`} className="or-search-view-profile">View profile <span aria-hidden="true">↗</span></Link>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="or-search-empty">
              <div className="or-search-empty-graphic"><span className="or-search-empty-ring" /><span className="or-search-empty-person">⌕</span><span className="or-search-empty-star">✳</span></div>
              <p className="or-search-eyebrow">YOUR NEXT CONNECTION STARTS HERE</p>
              <h2>Good people are<br /><span>one search away.</span></h2>
              <p>Search by a name, username, bio, or skill to discover professionals and explore their resumes.</p>
            </div>
          )}
        </section>

        <footer className="or-search-footer">
          <Link to="/" className="or-search-brand"><span className="or-search-brand-mark">O</span><span>ONLY<span>RESUME</span></span></Link>
          <p>One profile. One link. Your next opportunity.</p>
          <div className="or-search-footer-links"><Link to="/">Home</Link><Link to="/search">Directory</Link>{!user && <Link to="/signup">Create profile</Link>}</div>
          <span className="or-search-copyright">© 2026 ONLYRESUME</span>
        </footer>
      </main>
    </div>
  );
};

export default Search;
