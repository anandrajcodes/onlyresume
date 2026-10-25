import "./Admin.css";
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import {
  getAdminToken,
  clearAdminToken,
} from "../services/adminSession";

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
            ONLYRESUME <span>ADMIN</span>
          </Link>

          <button
            type="button"
            onClick={logout}
            className="admin-button"
          >
            Admin Logout
          </button>
        </div>
      </header>

      <main className="admin-container">
        <div className="admin-heading">
          <div>
            <p className="admin-eyebrow">Private administration</p>
            <h1 className="admin-title">User Directory</h1>
            <p className="admin-subtitle">
              Browse and manage registered OnlyResume profiles.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchUsers}
            disabled={loading}
            className="admin-button admin-refresh"
          >
            <span className="material-symbols-outlined">refresh</span>
            Refresh
          </button>
        </div>

        <div className="admin-stats">
          <div className="admin-stat">
            <p className="admin-stat-label">Total registered users</p>
            <p className="admin-stat-value">{totalUsers}</p>
          </div>

          <div className="admin-stat">
            <p className="admin-stat-label">Current page</p>
            <p className="admin-stat-value">
              {page}
              <span> / {totalPages}</span>
            </p>
          </div>

          <div className="admin-stat">
            <p className="admin-stat-label">Users on this page</p>
            <p className="admin-stat-value">{users.length}</p>
          </div>
        </div>

        <section className="admin-search-section">
          <label htmlFor="admin-search" className="admin-label">
            Search users
          </label>

          <div className="admin-search-wrap">
            <span className="material-symbols-outlined">search</span>
            <input
              id="admin-search"
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name or username..."
              className="admin-search"
            />
          </div>
        </section>

        {error && (
          <div role="alert" className="admin-error">
            <p>{error}</p>
            <button type="button" onClick={fetchUsers}>
              Try again
            </button>
          </div>
        )}

        <section className="admin-directory">
          <div className="admin-directory-header">
            <h2>Registered profiles</h2>
            <p>Newest registrations first</p>
          </div>

          {loading ? (
            <div className="admin-empty">
              <span className="material-symbols-outlined admin-spinner">
                progress_activity
              </span>
              <p>Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="admin-empty">
              <span className="material-symbols-outlined">
                person_search
              </span>
              <h3>No users found</h3>
              <p>Try a different search.</p>
            </div>
          ) : (
            <div>
              {users.map((user) => (
                <article
                  key={user._id || user.username}
                  className="admin-user-row"
                >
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
                        <span className="material-symbols-outlined">
                          person
                        </span>
                      </div>
                    )}

                    <div className="admin-user-text">
                      <h3 className="admin-user-name">
                        {user.name || "Name not provided"}
                      </h3>
                      <p className="admin-user-meta">@{user.username}</p>
                      <p className="admin-user-meta">
                        Joined {formatDate(user.createdAt)}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`/${encodeURIComponent(user.username)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="admin-profile-link"
                  >
                    View Public Profile
                    <span className="material-symbols-outlined">
                      open_in_new
                    </span>
                  </a>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="admin-pagination">
          <p>
            Showing {users.length} of {totalUsers} users · Page {page} of{" "}
            {totalPages}
          </p>

          <div className="admin-pagination-actions">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="admin-button"
            >
              Previous
            </button>

            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              className="admin-button"
            >
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
