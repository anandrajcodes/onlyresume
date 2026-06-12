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
    <div className="min-h-screen bg-background text-on-background font-body-md">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface border-b border-outline-variant">
        <div className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
          <div className="font-display-lg text-headline-md text-primary tracking-tight">
            <Link to="/">ONLYRESUME</Link>
          </div>
          <div className="hidden md:flex items-center gap-md">
            <nav className="flex gap-sm">
              <Link className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors duration-200" to="/">Home</Link>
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
          {/* Mobile Menu */}
          <div className="md:hidden flex items-center gap-sm">
            {!user ? (
              <Link to="/login" className="text-primary font-body-md text-sm">Log In</Link>
            ) : (
              <Link to="/dashboard" className="text-primary font-body-md text-sm">Dashboard</Link>
            )}
          </div>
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
                placeholder="Search by name, username, bio, or skill..."
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="submit"
                className="absolute right-sm top-1/2 -translate-y-1/2 bg-primary text-on-primary px-md py-xs rounded font-label-sm hover:opacity-90 transition-all"
              >
                Search
              </button>
            </form>
          </div>
        </section>

        {/* Results */}
        {loading ? (
          <div className="text-center py-xl">
            <p className="text-on-surface-variant font-body-md">Searching...</p>
          </div>
        ) : searched && results.length === 0 ? (
          <div className="text-center py-xl">
            <span className="material-symbols-outlined text-on-surface-variant text-[48px] block mb-md">search_off</span>
            <p className="text-on-surface-variant font-body-md">No users found matching your query.</p>
          </div>
        ) : results.length > 0 ? (
          <>
            <div className="flex justify-between items-end mb-md border-b border-outline-variant pb-xs">
              <span className="font-label-sm text-label-sm text-outline-variant uppercase">{results.length} RESULT{results.length !== 1 ? 'S' : ''} FOUND</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {results.map((profile) => (
                <div key={profile._id} className="card-hover-effect bg-surface-container-low border border-outline-variant p-md flex flex-col gap-sm rounded-xl">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-sm">
                      <div className="w-16 h-16 rounded-full overflow-hidden border border-outline-variant bg-surface-container-highest">
                        {profile.profilePicture ? (
                          <img
                            src={profile.profilePicture}
                            alt={profile.username}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-headline-md text-primary font-bold">
                            {profile.username?.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-headline-md text-headline-md text-on-surface capitalize">{profile.name || profile.username}</h3>
                        <span className="font-label-sm text-label-sm text-primary">@{profile.username}</span>
                      </div>
                    </div>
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
                      {profile.skills.length > 3 && (
                        <span className="font-label-sm text-label-sm text-on-surface-variant">+{profile.skills.length - 3} more</span>
                      )}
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
          </>
        ) : !searched ? (
          <div className="text-center py-xl">
            <span className="material-symbols-outlined text-on-surface-variant text-[48px] block mb-md">group_search</span>
            <p className="text-on-surface-variant font-body-md">Enter a name, username, bio, or skill to find professionals.</p>
          </div>
        ) : null}
      </main>
    </div>
  );
};

export default Search;
