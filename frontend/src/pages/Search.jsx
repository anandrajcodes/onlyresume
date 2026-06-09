/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useContext } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);

  async function handleSearch(searchQuery) {
    setLoading(true);
    try {
      const res = await api.get(`/user/search?q=${searchQuery}`);
      setResults(res.data);
    } catch (err) {
      console.error('Search failed:', err);
    }
    setLoading(false);
  }

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    } else {
      handleSearch('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
    handleSearch(query);
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body-md">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface border-b border-outline-variant">
        <div className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
          <div className="font-display-lg text-headline-md text-primary tracking-tight">
            <Link to="/">ONLYRESUME</Link>
          </div>
          <div className="hidden md:flex items-center gap-md">
            <nav className="flex gap-sm">
              <Link className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors duration-200" to="/search">Explore</Link>
              <Link className="text-primary font-bold border-b-2 border-primary pb-1" to="/search">Directory</Link>
            </nav>
            <div className="flex items-center gap-xs ml-md">
              {!user ? (
                <>
                  <Link to="/login" className="px-sm py-base text-secondary font-body-md hover:text-primary transition-all">Log In</Link>
                  <Link to="/signup" className="bg-primary text-on-primary px-sm py-xs font-body-md font-bold rounded-lg hover:opacity-90 active:scale-95 transition-all">Get Started</Link>
                </>
              ) : (
                <Link to="/dashboard" className="px-sm py-base text-primary font-body-md hover:opacity-80 transition-all">Dashboard</Link>
              )}
            </div>
          </div>
          {/* Mobile Menu Icon */}
          <button className="md:hidden text-primary">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      <main className="pt-xl pb-xl px-gutter max-w-container-max mx-auto mt-16">
        {/* Search Section */}
        <section className="mt-xl mb-xl">
          <div className="flex flex-col gap-md max-w-2xl">
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Find talent</h1>
            <form onSubmit={onSubmit} className="relative">
              <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">search</span>
              <input 
                className="w-full bg-surface-container border border-outline-variant px-xl py-sm rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-body-lg text-body-lg text-on-surface" 
                placeholder="Search by name, role, or skill..." 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </form>
          </div>
        </section>

        {/* Search Results Count */}
        <div className="flex justify-between items-end mb-md border-b border-outline-variant pb-xs">
          <span className="font-label-sm text-label-sm text-outline-variant uppercase">{results.length} RESULTS FOUND</span>
          <div className="flex gap-xs font-label-sm text-label-sm text-outline">
            <span>Sort by:</span>
            <button className="text-primary font-bold">Relevance</button>
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <p className="text-center py-xl">Loading...</p>
        ) : results.length === 0 ? (
          <p className="text-center py-xl text-on-surface-variant">No users found matching your query.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            {results.map((profile) => (
              <div key={profile._id} className="card-hover-effect bg-surface-container-low border border-outline-variant p-md flex flex-col gap-sm rounded-xl">
                <div className="flex justify-between items-start">
                  <div className="flex gap-sm">
                    <div className="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center text-headline-md text-primary font-bold overflow-hidden border border-outline-variant">
                      {profile.username?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-headline-md text-headline-md text-on-surface capitalize">{profile.name || profile.username}</h3>
                      <span className="font-label-sm text-label-sm text-primary">@{profile.username}</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-outline hover:text-primary cursor-pointer">bookmark</span>
                </div>
                
                <p className="text-on-surface-variant font-body-md line-clamp-2">
                  {profile.bio || 'No bio provided.'}
                </p>
                
                {profile.skills && profile.skills.length > 0 && (
                  <div className="flex flex-wrap gap-xs py-base">
                    {profile.skills.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="font-label-sm text-label-sm bg-surface-container-highest text-on-surface-variant px-sm py-base rounded-base">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="mt-auto pt-sm flex justify-between items-center border-t border-outline-variant">
                  <div className="flex gap-xs text-outline items-center">
                    <span className="material-symbols-outlined text-sm">visibility</span>
                    <span className="font-label-sm text-label-sm">{profile.views || 0} views</span>
                  </div>
                  <Link to={`/${profile.username}`} className="border border-outline-variant text-on-surface px-md py-xs font-label-sm hover:bg-primary hover:text-on-primary hover:border-primary transition-all rounded">
                    View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Search;
