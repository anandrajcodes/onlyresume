import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

const UploadResume = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState('');
    const [uploadSuccess, setUploadSuccess] = useState(false);

    const [extractedData, setExtractedData] = useState({
        name: "",
        skills: [],
    });

    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleFileChange = (e) => {
        setUploadError('');
        setUploadSuccess(false);

        setExtractedData({
            name: "",
            skills: [],
        });

        setFile(e.target.files[0]);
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
            setUploadError('');
            setUploadSuccess(false);

            const formData = new FormData();
            formData.append("resume", file);

            const response = await api.post("/user/upload-resume", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            const data = response.data;

            setExtractedData({
                name: data.profileName || data.extractedName || "",
                skills: data.profileSkills || data.extractedSkills || [],
            });

            setUploadSuccess(true);
            setFile(null);
        } catch (error) {
            setUploadError(error.response?.data?.message || "Upload failed. Please try again.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background text-on-background font-body-md">
            {/* Sidebar Navigation - hidden on mobile */}
            <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container border-r border-outline-variant flex-col py-md z-40 hidden md:flex">
                <div className="px-md mb-xl">
                    <Link to="/" className="font-display-lg text-headline-md text-primary tracking-tight">ONLYRESUME</Link>
                </div>
                <div className="flex-grow overflow-y-auto">
                    <nav className="flex flex-col">
                        <Link to="/dashboard" className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all">
                            <span className="material-symbols-outlined">dashboard</span>
                            <span>Dashboard</span>
                        </Link>
                        <span className="bg-surface-container-highest text-primary border-r-4 border-primary px-4 py-3 flex items-center gap-3 transition-all">
                            <span className="material-symbols-outlined">description</span>
                            <span>My Resume</span>
                        </span>
                        <Link to="/edit-profile" className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all">
                            <span className="material-symbols-outlined">settings</span>
                            <span>Profile Settings</span>
                        </Link>
                        <Link to={`/${user?.username}`} className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all">
                            <span className="material-symbols-outlined">visibility</span>
                            <span>Public View</span>
                        </Link>
                        <Link to="/search" className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all">
                            <span className="material-symbols-outlined">search</span>
                            <span>Search</span>
                        </Link>
                    </nav>
                </div>
                <div className="px-md mt-auto pt-md border-t border-outline-variant flex flex-col gap-sm">
                    <div className="flex items-center gap-sm mb-md">
                        <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline text-primary font-bold">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="font-body-md text-on-surface leading-none capitalize">{user?.username}</p>
                            <p className="font-label-sm text-primary">Member</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full text-on-surface-variant px-4 py-2 flex items-center gap-3 text-label-sm hover:text-on-surface hover:bg-surface-container-high transition-all rounded"
                    >
                        <span className="material-symbols-outlined">logout</span>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Mobile Header */}
            <header className="md:hidden fixed top-0 w-full z-50 bg-surface border-b border-outline-variant h-16 px-gutter flex justify-between items-center">
                <Link to="/" className="font-display-lg text-headline-md text-primary tracking-tight">ONLYRESUME</Link>
                <Link to="/dashboard" className="text-on-surface-variant">
                    <span className="material-symbols-outlined">dashboard</span>
                </Link>
            </header>

            {/* Main Content Area */}
            <main className="md:ml-64 min-h-screen flex flex-col pt-16 md:pt-0">
                {/* Top Utility Bar */}
                <header className="h-16 flex items-center justify-between px-xl border-b border-outline-variant">
                    <div className="flex items-center gap-sm">
                        <span className="font-label-sm text-on-surface-variant uppercase tracking-widest">Workspace</span>
                        <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: "14px" }}>chevron_right</span>
                        <span className="font-label-sm text-primary uppercase tracking-widest">Resume Upload</span>
                    </div>
                </header>

                {/* Page Canvas */}
                <section className="flex-grow px-gutter md:px-xl py-xl max-w-container-max mx-auto w-full">
                    <div className="mb-xl">
                        <h2 className="font-display-lg text-headline-lg text-on-surface mb-xs">Refine your narrative.</h2>
                        <p className="font-body-lg text-on-surface-variant max-w-2xl">Upload your latest resume. PDF only, max 5MB.</p>
                    </div>

                    {/* Status messages */}
                    {uploadError && (
                        <div className="mb-md p-md bg-error/10 border border-error/30 rounded-lg">
                            <p className="text-error font-body-md">{uploadError}</p>
                        </div>
                    )}
                    {uploadSuccess && (
                        <div className="mb-xl p-xl bg-primary/10 border border-primary/30 rounded-xl">

                            <div className="flex items-start gap-md">
                                <span className="material-symbols-outlined text-primary text-2xl">
                                    check_circle
                                </span>

                                <div className="flex-1">
                                    <h3 className="font-headline-md text-on-surface text-xl">
                                        Resume uploaded successfully
                                    </h3>

                                    <p className="mt-1 text-sm text-on-surface-variant">
                                        We found these details from your resume.
                                    </p>

                                    {/* Name */}
                                    {extractedData.name && (
                                        <div className="mt-5">
                                            <p className="font-label-sm text-on-surface-variant uppercase tracking-wider">
                                                Name
                                            </p>

                                            <p className="mt-1 text-on-surface font-medium">
                                                {extractedData.name}
                                            </p>
                                        </div>
                                    )}

                                    {/* Skills */}
                                    {extractedData.skills.length > 0 && (
                                        <div className="mt-5">
                                            <p className="font-label-sm text-on-surface-variant uppercase tracking-wider">
                                                Skills
                                            </p>

                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {extractedData.skills.map((skill, index) => (
                                                    <span
                                                        key={`${skill}-${index}`}
                                                        className="px-3 py-1.5 bg-surface-container-highest border border-outline-variant rounded-full text-sm text-primary"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <p className="mt-5 text-xs text-on-surface-variant">
                                        These details have been added to your profile automatically.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
                        {/* Left Column: Upload */}
                        <div className="lg:col-span-7">
                            <div className="relative group bg-surface-container-low border-2 border-dashed border-outline-variant rounded-xl p-xl flex flex-col items-center justify-center transition-all duration-300 hover:border-primary cursor-pointer h-[300px] md:h-[400px]">
                                <input
                                    accept=".pdf"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    id="file-input"
                                    type="file"
                                    onChange={handleFileChange}
                                />
                                <div className="flex flex-col items-center text-center">
                                    <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mb-md border border-outline-variant group-hover:border-primary transition-colors">
                                        <span className="material-symbols-outlined text-primary text-headline-md">upload</span>
                                    </div>
                                    {file ? (
                                        <>
                                            <p className="font-headline-md text-on-surface mb-xs">{file.name}</p>
                                            <p className="font-body-md text-on-surface-variant">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </>
                                    ) : (
                                        <>
                                            <p className="font-headline-md text-on-surface mb-xs">Drag and drop your file</p>
                                            <p className="font-body-md text-on-surface-variant mb-md">or click to browse</p>
                                            <div className="bg-surface-container-highest px-md py-xs rounded-full border border-outline-variant">
                                                <span className="font-label-sm text-primary">PDF only · Max 5MB</span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div className="mt-md flex gap-md items-start p-md bg-surface-container-lowest border border-outline-variant rounded-lg">
                                <span className="material-symbols-outlined text-primary">info</span>
                                <p className="font-body-md text-on-surface-variant text-sm">
                                    Ensure your PDF is not password-protected and contains selectable text for best results.
                                </p>
                            </div>
                        </div>

                        {/* Right Column: Action */}
                        <div className="lg:col-span-5">
                            <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden">
                                <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
                                    <span className="font-label-sm text-on-surface">Upload Resume</span>
                                </div>
                                <div className="p-xl flex flex-col items-center gap-md">
                                    <div className="w-24 h-32 bg-white border border-outline-variant shadow-lg flex items-center justify-center relative overflow-hidden">
                                        <div className="w-full h-full p-xs flex flex-col gap-xs opacity-20">
                                            <div className="w-3/4 h-2 bg-black"></div>
                                            <div className="w-1/2 h-1 bg-black"></div>
                                            <div className="w-full h-1 bg-black"></div>
                                            <div className="w-full h-1 bg-black"></div>
                                            <div className="w-5/6 h-1 bg-black"></div>
                                        </div>
                                        <span className="absolute inset-0 flex items-center justify-center text-black font-label-sm bg-white/60">PDF</span>
                                    </div>
                                    <div className="w-full space-y-sm">
                                        <button
                                            onClick={handleUpload}
                                            disabled={uploading || !file}
                                            className="w-full bg-primary text-on-primary py-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed rounded"
                                        >
                                            {uploading ? "Uploading..." : "Upload Resume"}
                                        </button>
                                        {file && (
                                            <button
                                                onClick={() => { setFile(null); setUploadError(''); setUploadSuccess(false); }}
                                                className="w-full border border-transparent text-on-surface-variant py-sm font-medium hover:text-error transition-colors flex items-center justify-center gap-sm"
                                            >
                                                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>clear</span>
                                                Clear Selection
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="mt-auto border-t border-outline-variant bg-surface-container-lowest w-full py-xl">
                    <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto w-full">
                        <p className="font-label-sm text-on-surface-variant mb-md md:mb-0">© 2024 ONLYRESUME. All rights reserved.</p>
                    </div>
                </footer>
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface border-t border-outline-variant flex justify-around items-center py-sm z-50">
                <Link className="flex flex-col items-center gap-1 text-on-surface-variant" to="/dashboard">
                    <span className="material-symbols-outlined">dashboard</span>
                    <span className="font-label-sm">Home</span>
                </Link>
                <span className="flex flex-col items-center gap-1 text-primary">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
                    <span className="font-label-sm">Resume</span>
                </span>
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

export default UploadResume;
