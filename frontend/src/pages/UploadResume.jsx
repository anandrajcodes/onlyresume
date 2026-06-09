import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

const UploadResume = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const handleLogout = () => {
        logout();
        navigate("/login");
    };
    const handleUpload = async () => {
        if (!file) {
            alert("Select a PDF first");
            return;
        }

        try {
            setUploading(true);

            const formData = new FormData();
            formData.append("resume", file);

            await api.post(
                "/user/upload-resume",
                formData
            );

            alert("Resume Uploaded ✅");
        } catch (error) {
            console.log(error);
            alert("Upload Failed ❌");
        } finally {
            setUploading(false);
        }
    };
    return (
        <div className="min-h-screen bg-background text-on-background font-body-md">
            {/* Sidebar Navigation */}
            <aside className="h-screen w-64 fixed left-0 top-0 bg-surface-container border-r border-outline-variant flex flex-col py-md z-40">
                <div className="px-md mb-xl">
                    <h1 className="font-display-lg text-headline-md text-primary tracking-tight">ONLYRESUME</h1>
                </div>
                <div className="flex-grow overflow-y-auto custom-scrollbar">
                    <nav className="flex flex-col gap-base">
                        <Link
                            to="/dashboard"
                            className="text-on-surface transition-all"
                        >
                            <span className="material-symbols-outlined">
                                dashboard
                            </span>
                            Dashboard
                        </Link>
                        {/* Active Navigation: My Resume */}
                        <a className="bg-surface-container-highest text-primary border-r-4 border-primary px-4 py-3 flex items-center gap-3 transition-all" href="#">
                            <span className="material-symbols-outlined" data-icon="description">description</span>
                            <span>My Resume</span>
                        </a>
                        <a className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" href="#">
                            <span className="material-symbols-outlined" data-icon="insights">insights</span>
                            <span>Analytics</span>
                        </a>
                        <a className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" href="#">
                            <span className="material-symbols-outlined" data-icon="settings">settings</span>
                            <span>Profile Settings</span>
                        </a>
                        <Link
                            to="/edit-profile"
                            className="text-on-surface-variant px-4 py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all"
                        >
                            <span
                                className="material-symbols-outlined"
                                data-icon="settings"
                            >
                                settings
                            </span>
                            <span>Profile Settings</span>
                        </Link>
                    </nav>
                </div>
                <div className="px-md mt-auto pt-md border-t border-outline-variant flex flex-col gap-sm">
                    <div className="flex items-center gap-sm mb-md">
                        <img alt="Alexander Vance" className="w-10 h-10 rounded-full border border-outline" data-alt="A sophisticated professional portrait of a man in his late 30s with a confident expression. The lighting is moody and cinematic, consistent with a high-end editorial aesthetic. He is wearing a dark, tailored suit against a muted obsidian background. The image has a sharp, high-contrast finish suitable for a premium SaaS dashboard environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHllsI6HpypN27MFugLoEFGPiuvgQvboDT5jOXeoVAbfdrkMVr1oGAR4Ho3eU2zLnfR6Uecb3HxolL5mdpOTIjNPLJt51XCdnQFw9gRUqEagoi6OrHEvjTfNWa5ciY0uwV7XO8_BkLRLVpoBS7A-iJLf2_mBCp--6zWf0Nr0m-QwplLmz_4ED3CK_yWgDLCvHDLSn7ohGzTxtRSchsmUDiJ9hJhAx7p5PFAKQ1aqf6vLZvsNsESRzTcgUoHbgBncRSYWYJNaqLUOId" />
                        <div>
                            <p className="font-body-md text-on-surface leading-none">Alexander Vance</p>
                            <p className="font-label-sm text-primary">Premium Member</p>
                        </div>
                    </div>
                    <button className="w-full bg-primary text-on-primary py-sm font-medium hover:opacity-90 active:scale-95 transition-all">
                        Upgrade to Pro
                    </button>
                    <div className="flex flex-col mt-sm">
                        <a className="text-on-surface-variant px-4 py-2 flex items-center gap-3 text-label-sm hover:text-on-surface" href="#">
                            <span className="material-symbols-outlined" data-icon="help">help</span>
                            <span>Support</span>
                        </a>
                        <button
  onClick={handleLogout}
  className="text-on-surface-variant px-4 py-2 flex items-center gap-3 text-label-sm hover:text-on-surface"
>
  <span className="material-symbols-outlined">
    logout
  </span>
  Logout
</button>
                    </div>
                </div>
            </aside>
            {/* Main Content Area */}
            <main className="ml-64 min-h-screen flex flex-col">
                {/* Top Utility Bar (Not a Shell Nav, but Page Header) */}
                <header className="h-16 flex items-center justify-between px-xl border-b border-outline-variant">
                    <div className="flex items-center gap-sm">
                        <span className="font-label-sm text-on-surface-variant uppercase tracking-widest">Workspace</span>
                        <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: "14px" }}>chevron_right</span>
                        <span className="font-label-sm text-primary uppercase tracking-widest">Resume Upload</span>
                    </div>
                    <div className="flex items-center gap-md">
                        <button className="material-symbols-outlined text-on-surface-variant hover:text-on-surface">notifications</button>
                        <div className="h-4 w-px bg-outline-variant"></div>
                        <p className="font-label-sm text-on-surface-variant">Last activity: 2h ago</p>
                    </div>
                </header>
                {/* Page Canvas */}
                <section className="flex-grow px-xl py-xl max-w-container-max mx-auto w-full">
                    <div className="mb-xl">
                        <h2 className="font-display-lg text-headline-lg text-on-surface mb-xs">Refine your narrative.</h2>
                        <p className="font-body-lg text-on-surface-variant max-w-2xl">Upload your latest career progression. Our engine analyzes PDF structures to preserve your editorial integrity while optimizing for professional visibility.</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
                        {/* Left Column: Upload Utility */}
                        <div className="lg:col-span-7">
                            <div className="relative group bg-surface-container-low border-2 border-dashed border-outline-variant rounded-xl p-xl flex flex-col items-center justify-center transition-all duration-300 hover:border-primary cursor-pointer h-[400px]" id="drop-zone">
                                <input
                                    accept=".pdf"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    id="file-input"
                                    type="file"
                                    onChange={(e) => setFile(e.target.files[0])}
                                />                                <div className="flex flex-col items-center text-center">
                                    <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mb-md border border-outline-variant group-hover:border-primary transition-colors">
                                        <span className="material-symbols-outlined text-primary text-headline-md" data-icon="upload">upload</span>
                                    </div>
                                    <p className="font-headline-md text-on-surface mb-xs">Drag and drop your file</p>
                                    <p className="font-body-md text-on-surface-variant mb-md">or click to browse from your computer</p>
                                    <div className="bg-surface-container-highest px-md py-xs rounded-full border border-outline-variant">
                                        <span className="font-label-sm text-primary">PDF only</span>
                                    </div>
                                </div>
                            </div>
                            {/* Guidelines */}
                            <div className="mt-md flex gap-md items-start p-md bg-surface-container-lowest border border-outline-variant rounded-lg">
                                <span className="material-symbols-outlined text-primary" data-icon="info">info</span>
                                <div>
                                    <p className="font-label-sm text-on-surface mb-base">Optimization Tip</p>
                                    <p className="font-body-md text-on-surface-variant text-sm">For the best parsing results, ensure your PDF is not password-protected and contains selectable text rather than flattened images.</p>
                                </div>
                            </div>
                        </div>
                        {/* Right Column: Current File Status */}
                        <div className="lg:col-span-5">
                            <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden">
                                <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-high">
                                    <span className="font-label-sm text-on-surface">Active Document</span>
                                    <span className="font-label-sm text-primary bg-primary/10 px-xs py-[2px] rounded border border-primary/20">LIVE</span>
                                </div>
                                <div className="p-xl flex flex-col items-center">
                                    <div className="w-24 h-32 bg-white border border-outline-variant shadow-lg mb-md flex items-center justify-center relative group overflow-hidden">
                                        {/* Minimalist Mockup of a Document */}
                                        <div className="w-full h-full p-xs flex flex-col gap-xs opacity-20">
                                            <div className="w-3/4 h-2 bg-black"></div>
                                            <div className="w-1/2 h-1 bg-black"></div>
                                            <div className="w-full h-1 bg-black"></div>
                                            <div className="w-full h-1 bg-black"></div>
                                            <div className="w-5/6 h-1 bg-black"></div>
                                        </div>
                                        <span className="absolute inset-0 flex items-center justify-center text-black font-label-sm bg-white/60 opacity-0 group-hover:opacity-100 transition-opacity">PDF</span>
                                    </div>
                                    <h3 className="font-headline-md text-on-surface text-center mb-base" id="filename-display">alex_vance_resume.pdf</h3>
                                    <p className="font-label-sm text-on-surface-variant mb-xl" id="date-display">Uploaded: May 12, 2024</p>
                                    <div className="w-full space-y-sm">
                                        <button
                                            onClick={handleUpload}
                                            className="w-full bg-primary text-on-primary py-sm font-medium"
                                        >
                                            {uploading ? "Uploading..." : "Upload Resume"}
                                        </button>
                                        <button className="w-full border border-transparent text-on-surface-variant py-sm font-medium hover:text-error transition-colors flex items-center justify-center gap-sm">
                                            <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>delete</span>
                                            Delete Document
                                        </button>
                                    </div>
                                </div>
                                {/* Stats Bar */}
                                <div className="grid grid-cols-2 divide-x divide-outline-variant border-t border-outline-variant">
                                    <div className="p-md text-center">
                                        <p className="font-label-sm text-on-surface-variant mb-base uppercase">Size</p>
                                        <p className="font-body-md text-on-surface">1.2 MB</p>
                                    </div>
                                    <div className="p-md text-center">
                                        <p className="font-label-sm text-on-surface-variant mb-base uppercase">Views</p>
                                        <p className="font-body-md text-on-surface">42</p>
                                    </div>
                                </div>
                            </div>
                            {/* Progress Indicator (Hidden by default, shown during upload) */}
                            <div className="hidden mt-md" id="upload-progress">
                                <div className="flex justify-between items-center mb-xs">
                                    <span className="font-label-sm text-primary">Uploading...</span>
                                    <span className="font-label-sm text-on-surface">75%</span>
                                </div>
                                <div className="w-full h-1 bg-surface-container-highest overflow-hidden">
                                    <div className="h-full bg-primary transition-all duration-300" style={{ width: "75%" }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Footer */}
                <footer className="mt-auto border-t border-outline-variant bg-surface-container-lowest w-full py-xl">
                    <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto w-full">
                        <p className="font-label-sm text-on-surface-variant mb-md md:mb-0">© 2024 ONLYRESUME. All rights reserved.</p>
                        <div className="flex gap-lg">
                            <a className="font-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Privacy Policy</a>
                            <a className="font-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Terms of Service</a>
                            <a className="font-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Contact</a>
                            <a className="font-label-sm text-on-surface-variant hover:text-on-surface underline transition-all" href="#">Press Kit</a>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
};

export default UploadResume;
