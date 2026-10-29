import "./Admin.css";
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { getAdminToken, clearAdminToken } from "../services/adminSession";

const Admin = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = getAdminToken();

  const logout = useCallback(() => {
    clearAdminToken();
    navigate("/login", { replace: true });
  }, [navigate]);

  const fetchUsers = useCallback(async () => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.get("/admin/users", {
        params: { page, limit: 20, search: search.trim() },
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(response.data.users || []);
      setTotalUsers(response.data.totalUsers || 0);
      setTotalPages(Math.max(1, response.data.totalPages || 1));
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        clearAdminToken();
        navigate("/login", { replace: true });
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to load users. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [token, page, search, navigate]);

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    fetchUsers();
  }, [token, fetchUsers, navigate]);

  const formatDate = (date) => {
    if (!date) return "—";
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "—";
    return parsed.toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="admin-header-inner">
          <Link to="/" className="admin-brand">
            <span className="admin-brand-mark">O</span>
            <span className="admin-brand-name">ONLY<span>RESUME</span></span>
            <span className="admin-brand-tag">ADMIN</span>
          </Link>

          <div className="admin-header-actions">
            <span className="admin-secure-label"><span className="admin-live-dot" /> Secure workspace</span>
            <button type="button" onClick={logout} className="admin-button admin-logout">
              <span aria-hidden="true">↗</span> Admin logout
            </button>
          </div>
        </div>
      </header>

      <main className="admin-container">
        <div className="admin-breadcrumb"><Link to="/">Home</Link><span>/</span><span>Admin</span></div>

        <div className="admin-heading">
          <div>
            <p className="admin-eyebrow"><span className="admin-live-dot" /> PRIVATE ADMINISTRATION</p>
            <h1 className="admin-title">User directory<span>.</span></h1>
            <p className="admin-subtitle">Monitor registrations and open public profiles from one place.</p>
          </div>

          <button type="button" onClick={fetchUsers} disabled={loading} className="admin-button admin-refresh">
            <span className={loading ? "admin-refresh-icon admin-is-spinning" : "admin-refresh-icon"} aria-hidden="true">↻</span>
            {loading ? "Refreshing…" : "Refresh data"}
          </button>
        </div>

        <div className="admin-stats">
          <div className="admin-stat admin-stat-featured">
            <div className="admin-stat-top"><span className="admin-stat-icon">◎</span><span className="admin-stat-chip">ALL TIME</span></div>
            <p className="admin-stat-label">Total registered users</p>
            <p className="admin-stat-value">{totalUsers.toLocaleString()}</p>
            <p className="admin-stat-foot">Across all profile pages</p>
          </div>

          <div className="admin-stat">
            <div className="admin-stat-top"><span className="admin-stat-icon">▤</span><span className="admin-stat-chip">PAGINATION</span></div>
            <p className="admin-stat-label">Current page</p>
            <p className="admin-stat-value">{page}<span className="admin-stat-total"> / {totalPages}</span></p>
            <p className="admin-stat-foot">Browse the directory in pages</p>
          </div>

          <div className="admin-stat">
            <div className="admin-stat-top"><span className="admin-stat-icon">◉</span><span className="admin-stat-chip">ON SCREEN</span></div>
            <p className="admin-stat-label">Users on this page</p>
            <p className="admin-stat-value">{users.length}</p>
            <p className="admin-stat-foot">Profiles in this result set</p>
          </div>
        </div>

        <section className="admin-search-section">
          <div className="admin-search-copy">
            <label htmlFor="admin-search" className="admin-label">Find a profile</label>
            <p>Search registered users by name or username.</p>
          </div>
          <div className="admin-search-wrap">
            <span className="admin-search-icon" aria-hidden="true">⌕</span>
            <input
              id="admin-search"
              type="search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search name or username..."
              className="admin-search"
            />
            {search && <button type="button" className="admin-search-clear" onClick={() => setSearch("")} aria-label="Clear search">×</button>}
            <span className="admin-search-shortcut">⌕</span>
          </div>
        </section>

        {error && (
          <div role="alert" className="admin-error">
            <span className="admin-error-icon">!</span>
            <p>{error}</p>
            <button type="button" onClick={fetchUsers}>Try again <span aria-hidden="true">↗</span></button>
          </div>
        )}

        <section className="admin-directory">
          <div className="admin-directory-header">
            <div>
              <p className="admin-eyebrow">DATABASE OVERVIEW</p>
              <h2>Registered profiles</h2>
            </div>
            <div className="admin-directory-meta"><span className="admin-live-dot" /> Newest registrations first</div>
          </div>

          {loading ? (
            <div className="admin-empty">
              <span className="admin-spinner" />
              <h3>Loading users</h3>
              <p>Fetching the latest directory data…</p>
            </div>
          ) : users.length === 0 ? (
            <div className="admin-empty">
              <span className="admin-empty-icon">⌕</span>
              <h3>No users found</h3>
              <p>Try a different search term, or clear the search field.</p>
            </div>
          ) : (
            <div className="admin-user-list">
              {users.map((user) => (
                <article key={user._id || user.username} className="admin-user-row">
                  <div className="admin-user-info">
                    {user.profilePicture ? (
                      <img
                        src={user.profilePicture}
                        alt={`${user.name || user.username}'s profile`}
                        className="admin-avatar"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="admin-avatar admin-avatar-placeholder">
                        {(user.name || user.username || "?").charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div className="admin-user-text">
                      <h3 className="admin-user-name">{user.name || "Name not provided"}</h3>
                      <p className="admin-user-meta">@{user.username}</p>
                      <p className="admin-user-joined"><span aria-hidden="true">↳</span> Joined {formatDate(user.createdAt)}</p>
                    </div>
                  </div>

                  <a
                    href={`/${encodeURIComponent(user.username)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="admin-profile-link"
                  >
                    View public profile <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="admin-pagination">
          <p>Showing <strong>{users.length}</strong> of <strong>{totalUsers}</strong> users <span>·</span> Page <strong>{page}</strong> of <strong>{totalPages}</strong></p>
          <div className="admin-pagination-actions">
            <button type="button" disabled={page <= 1 || loading} onClick={() => setPage((current) => Math.max(1, current - 1))} className="admin-button">
              <span aria-hidden="true">←</span> Previous
            </button>
            <button type="button" disabled={page >= totalPages || loading} onClick={() => setPage((current) => Math.min(totalPages, current + 1))} className="admin-button admin-next">
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <footer className="admin-footer">
          <Link to="/" className="admin-footer-brand">ONLY<span>RESUME</span></Link>
          <p>Private administration · Handle profile data responsibly.</p>
          <span>© 2026 ONLYRESUME</span>
        </footer>
      </main>
    </div>
  );
};

export default Admin;
