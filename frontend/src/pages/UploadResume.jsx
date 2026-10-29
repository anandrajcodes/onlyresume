import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import "./UploadResume.css";

const UploadResume = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [extractedData, setExtractedData] = useState({ name: "", skills: [] });

  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    setUploadError("");
    setUploadSuccess(false);
    setExtractedData({ name: "", skills: [] });

    if (!selectedFile) {
      setFile(null);
      return;
    }

    if (selectedFile.type !== "application/pdf" && !selectedFile.name.toLowerCase().endsWith(".pdf")) {
      setFile(null);
      setUploadError("Please select a PDF file.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setFile(null);
      setUploadError("File size must be under 5MB.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      setUploadError("Please select a PDF file first.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("File size must be under 5MB.");
      return;
    }

    try {
      setUploading(true);
      setUploadError("");
      setUploadSuccess(false);

      const formData = new FormData();
      formData.append("resume", file);

      const response = await api.post("/user/upload-resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const data = response.data || {};
      setExtractedData({
        name: data.profileName || data.extractedName || "",
        skills: Array.isArray(data.profileSkills || data.extractedSkills)
          ? data.profileSkills || data.extractedSkills
          : [],
      });

      setUploadSuccess(true);
      setFile(null);
      const input = document.getElementById("or-resume-file-input");
      if (input) input.value = "";
    } catch (error) {
      setUploadError(error.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const clearSelection = () => {
    setFile(null);
    setUploadError("");
    setUploadSuccess(false);
    const input = document.getElementById("or-resume-file-input");
    if (input) input.value = "";
  };

  const avatarLetter = user?.username?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="or-resume-page">
      <aside className="or-resume-sidebar">
        <Link to="/" className="or-resume-brand">ONLY<span>RESUME</span></Link>

        <div className="or-resume-sidebar-user">
          <div className="or-resume-mini-avatar">
            {user?.profilePicture ? <img src={user.profilePicture} alt="" /> : avatarLetter}
          </div>
          <div className="or-resume-user-copy">
            <strong>{user?.name || user?.username || "Member"}</strong>
            <span>@{user?.username}</span>
          </div>
        </div>

        <p className="or-resume-nav-label">WORKSPACE</p>
        <nav className="or-resume-nav">
          <Link to="/dashboard"><span className="material-symbols-outlined">dashboard</span>Dashboard</Link>
          <span className="is-active"><span className="material-symbols-outlined">description</span>My Resume</span>
          <Link to="/edit-profile"><span className="material-symbols-outlined">manage_accounts</span>Edit Profile</Link>
          <Link to={`/${user?.username || ""}`}><span className="material-symbols-outlined">open_in_new</span>Public Profile</Link>
          <Link to="/search"><span className="material-symbols-outlined">search</span>Discover People</Link>
        </nav>

        <div className="or-resume-sidebar-bottom">
          <div className="or-resume-sidebar-tip">
            <span className="material-symbols-outlined">lightbulb</span>
            <p>A clear, current resume helps people understand your experience.</p>
          </div>
          <button type="button" className="or-resume-logout" onClick={handleLogout}>
            <span className="material-symbols-outlined">logout</span>Log out
          </button>
        </div>
      </aside>

      <main className="or-resume-main">
        <header className="or-resume-topbar">
          <div className="or-resume-breadcrumb">
            <span>Workspace</span>
            <span className="material-symbols-outlined">chevron_right</span>
            <strong>My Resume</strong>
          </div>
          <Link to={`/${user?.username || ""}`} className="or-resume-view-profile">
            <span className="material-symbols-outlined">visibility</span>View public profile
          </Link>
        </header>

        <div className="or-resume-content">
          <section className="or-resume-heading">
            <div>
              <p className="or-resume-eyebrow">YOUR CAREER, IN ONE PLACE</p>
              <h1>Make your next move.</h1>
              <p className="or-resume-subtitle">Upload your latest resume and let OnlyResume update the details it can extract from your PDF.</p>
            </div>
            <div className="or-resume-heading-icon"><span className="material-symbols-outlined">description</span></div>
          </section>

          <div className="or-resume-requirements">
            <div><span className="material-symbols-outlined">picture_as_pdf</span><span><strong>PDF format</strong><small>Only PDF files are accepted</small></span></div>
            <div><span className="material-symbols-outlined">data_usage</span><span><strong>5 MB maximum</strong><small>Keep your file lightweight</small></span></div>
            <div><span className="material-symbols-outlined">text_fields</span><span><strong>Selectable text</strong><small>Best for extracting details</small></span></div>
          </div>

          {uploadError && (
            <div className="or-resume-alert is-error" role="alert">
              <span className="material-symbols-outlined">error</span><p>{uploadError}</p>
              <button type="button" aria-label="Dismiss error" onClick={() => setUploadError("")}><span className="material-symbols-outlined">close</span></button>
            </div>
          )}

          {uploadSuccess && (
            <section className="or-resume-success-card" role="status">
              <div className="or-resume-success-icon"><span className="material-symbols-outlined">check_circle</span></div>
              <div className="or-resume-success-content">
                <p className="or-resume-eyebrow">UPLOAD COMPLETE</p>
                <h2>Resume uploaded successfully</h2>
                <p className="or-resume-muted">Here are the details returned from your uploaded resume.</p>
                {(extractedData.name || extractedData.skills.length > 0) ? (
                  <div className="or-resume-extracted-grid">
                    {extractedData.name && <div><small>NAME FOUND</small><strong>{extractedData.name}</strong></div>}
                    {extractedData.skills.length > 0 && <div className="or-resume-extracted-skills"><small>SKILLS FOUND</small><div>{extractedData.skills.map((skill, index) => <span key={`${skill}-${index}`}>{skill}</span>)}</div></div>}
                  </div>
                ) : (
                  <p className="or-resume-muted or-resume-no-extraction">The upload completed, but no name or skills were returned for display.</p>
                )}
                <p className="or-resume-success-footnote"><span className="material-symbols-outlined">info</span>Extracted details are based on the information returned by the server.</p>
              </div>
              <button type="button" className="or-resume-dismiss-success" aria-label="Dismiss success message" onClick={() => setUploadSuccess(false)}><span className="material-symbols-outlined">close</span></button>
            </section>
          )}

          <section className="or-resume-workspace">
            <div className="or-resume-upload-column">
              <div className="or-resume-card-heading">
                <div><h2>Upload a resume</h2><p>Choose a PDF from your device.</p></div>
                <span className="or-resume-card-heading-icon material-symbols-outlined">cloud_upload</span>
              </div>

              <label htmlFor="or-resume-file-input" className={`or-resume-dropzone ${file ? "has-file" : ""} ${uploading ? "is-uploading" : ""}`}>
                <input id="or-resume-file-input" type="file" accept=".pdf,application/pdf" onChange={handleFileChange} disabled={uploading} />
                <div className="or-resume-upload-illustration">
                  {file ? <span className="material-symbols-outlined">picture_as_pdf</span> : <span className="material-symbols-outlined">cloud_upload</span>}
                </div>
                {file ? (
                  <>
                    <h3>{file.name}</h3>
                    <p>{(file.size / 1024 / 1024).toFixed(2)} MB · Ready to upload</p>
                    <span className="or-resume-browse-text">Choose a different file</span>
                  </>
                ) : (
                  <>
                    <h3>Drop your resume here</h3>
                    <p>or <span className="or-resume-browse-text">browse files</span> from your device</p>
                    <span className="or-resume-file-badge">PDF ONLY <i /> UP TO 5 MB</span>
                  </>
                )}
              </label>

              <div className="or-resume-upload-note">
                <span className="material-symbols-outlined">info</span>
                <p>For best results, use a PDF that is not password-protected and contains selectable text rather than scanned images.</p>
              </div>
            </div>

            <aside className="or-resume-action-card">
              <div className="or-resume-action-top">
                <span className="or-resume-action-kicker">READY WHEN YOU ARE</span>
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <div className="or-resume-document-art" aria-hidden="true">
                <div className="or-resume-document-header"><span></span><span></span></div>
                <div className="or-resume-document-rule"></div>
                <div className="or-resume-document-lines"><i></i><i></i><i></i><i></i><i></i></div>
                <div className="or-resume-document-section"></div>
                <div className="or-resume-document-lines"><i></i><i></i><i></i></div>
                <span className="or-resume-pdf-stamp">PDF</span>
              </div>
              <h3>{file ? "Your file is ready" : "Your next chapter starts here"}</h3>
              <p>{file ? "Check the selected file, then upload it securely to your profile." : "Choose your latest resume to keep your profile current."}</p>
              <button type="button" className="or-resume-upload-button" onClick={handleUpload} disabled={uploading || !file}>
                <span className="material-symbols-outlined">{uploading ? "progress_activity" : "upload_file"}</span>
                {uploading ? "Uploading resume..." : "Upload resume"}
              </button>
              {file && <button type="button" className="or-resume-clear-button" onClick={clearSelection} disabled={uploading}>Clear selection</button>}
              <div className="or-resume-privacy-note"><span className="material-symbols-outlined">lock</span><span>Your file is handled by your OnlyResume account.</span></div>
            </aside>
          </section>

          <footer className="or-resume-footer">© 2026 ONLYRESUME <span>Built for your next opportunity.</span></footer>
        </div>
      </main>

      <header className="or-resume-mobile-header">
        <Link to="/" className="or-resume-brand">ONLY<span>RESUME</span></Link>
        <Link to="/dashboard" aria-label="Dashboard"><span className="material-symbols-outlined">dashboard</span></Link>
      </header>

      <nav className="or-resume-mobile-nav" aria-label="Mobile navigation">
        <Link to="/dashboard"><span className="material-symbols-outlined">dashboard</span><small>Home</small></Link>
        <span className="is-active"><span className="material-symbols-outlined">description</span><small>Resume</small></span>
        <Link to="/search"><span className="material-symbols-outlined">search</span><small>Search</small></Link>
        <Link to="/edit-profile"><span className="material-symbols-outlined">person</span><small>Profile</small></Link>
      </nav>
    </div>
  );
};

export default UploadResume;
