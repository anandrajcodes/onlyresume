
const EditProfile = () => {
  return (
    <div className="min-h-screen bg-background text-on-background font-body-md">
      {/* SideNavBar (Hidden on Mobile) */}
<aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container border-r border-outline-variant z-40 py-md">
<div className="px-gutter mb-xl">
<h1 className="font-display-lg text-headline-md text-primary tracking-tight">ONLYRESUME</h1>
</div>
<div className="px-gutter mb-md">
<div className="flex items-center gap-sm mb-xs">
<img alt="Alexander Vance" className="w-10 h-10 rounded-full grayscale border border-outline-variant" data-alt="A sharp, professional headshot of a confident man with subtle lighting and a dark, moody background. The image is rendered in high-contrast black and white, emphasizing facial texture and structure. The aesthetic is sophisticated and editorial, aligning with a premium luxury brand identity. Soft shadows wrap around the subject, creating depth and a sense of quiet authority." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwevuLIFZKEjM1dpwZL3FqVWgABPXJp07tmEAaX-KokDepi0eZxTZ-XG2PkEKUt7Y4qdJSgfgKZ30TLK4AJ-EMdBCuj0_DzCrWTH5ZOyu8oL1b9KvP2hJwVSfl5bAsrm1XAuPiPBi4VqkGuJEpkCe5AX1vIPE8X57KWZz8lEF-w03OGSo1goZLVy01vQdcghqVk8G7LoCc53-dz83S_SQmdSHH0dpUE_NmaEDm5QZeAfYrfJ_9Pw3Wyw6nZzxe9zn5av5_BTyO29np"/>
<div>
<p className="font-body-md font-bold text-on-surface">Alexander Vance</p>
<p className="font-label-sm text-primary uppercase text-[10px]">Premium Member</p>
</div>
</div>
</div>
<nav className="flex-grow">
<ul className="space-y-base">
<li><a className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" href="#"><span className="material-symbols-outlined">dashboard</span> Dashboard</a></li>
<li><a className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" href="#"><span className="material-symbols-outlined">description</span> My Resume</a></li>
<li><a className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" href="#"><span className="material-symbols-outlined">insights</span> Analytics</a></li>
<li><a className="bg-surface-container-highest text-primary border-r-4 border-primary px-gutter py-3 flex items-center gap-3" href="#"><span className="material-symbols-outlined">settings</span> Profile Settings</a></li>
<li><a className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:bg-surface-container-high hover:text-on-surface transition-all" href="#"><span className="material-symbols-outlined">visibility</span> Public View</a></li>
</ul>
</nav>
<div className="px-gutter mt-auto pt-md border-t border-outline-variant/30">
<button className="w-full bg-primary-container text-on-primary-container font-medium py-sm px-md rounded-lg mb-md hover:opacity-90 transition-all flex items-center justify-center gap-xs">
<span className="material-symbols-outlined text-[18px]">workspace_premium</span> Upgrade to Pro
            </button>
<ul className="space-y-base">
<li><a className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:text-on-surface transition-all" href="#"><span className="material-symbols-outlined">help</span> Support</a></li>
<li><a className="text-on-surface-variant px-gutter py-3 flex items-center gap-3 hover:text-on-surface transition-all" href="#"><span className="material-symbols-outlined">logout</span> Logout</a></li>
</ul>
</div>
</aside>
{/* Main Content Canvas */}
<main className="md:ml-64 min-h-screen">
{/* Mobile Header (Visible only on mobile) */}
<header className="md:hidden bg-surface h-16 px-gutter flex justify-between items-center border-b border-outline-variant fixed top-0 w-full z-50">
<h1 className="font-display-lg text-headline-md text-primary tracking-tight">ONLYRESUME</h1>
<button className="text-on-surface"><span className="material-symbols-outlined">menu</span></button>
</header>
<div className="max-w-[800px] mx-auto pt-xl pb-xl px-gutter md:pt-[100px]">
{/* Header Section */}
<section className="mb-xl">
<span className="font-label-sm text-primary uppercase mb-base inline-block">Account Management</span>
<h2 className="font-display-lg text-headline-lg mb-sm">Edit Profile</h2>
<p className="text-on-surface-variant max-w-xl">Curate your professional identity. These details will be showcased on your public resume and portfolio pages.</p>
</section>
{/* Profile Form */}
<form className="space-y-lg" id="profile-form">
{/* Avatar Upload Section */}
<div className="flex items-center gap-md p-md bg-surface-container rounded-lg border border-outline-variant group">
<div className="relative w-24 h-24">
<img alt="Avatar" className="w-full h-full rounded-full grayscale border-2 border-primary object-cover" data-alt="A close-up photograph of a professional's face, presented in a minimalist and high-end fashion. The lighting is dramatic, with high-key whites and deep, rich blacks. The image is captured with a shallow depth of field, putting the focus entirely on the subject's expression of quiet confidence. The overall tone is sophisticated, technical, and clean." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIRUdV0yLUlNPpwrOTD3cNWcIgpAhhuGRu8G6LJfi367VAzNC_fpLanwWvavHmlq-SLGtzo942Tqpae0B6rRf0fCR9D3UnKp_pSlcFlxdGTSKPu8IaLPOpDMRhyKPXU4iaPv96SZtJ9MkxhjilfDTFAhoYXsBX3QiXOGYFBuV69GaeDBYC1Bo293IuSFO_Kh6QpO0svqSH8QpIMtHUS8lpHvbRVojULB_fCZOLBC-0jQNCoYFgxmX6Cr9GJn7Y2i9X7ncGefHko-Yl"/>
<button className="absolute bottom-0 right-0 bg-primary text-on-primary w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform" type="button">
<span className="material-symbols-outlined text-[16px]">edit</span>
</button>
</div>
<div>
<h4 className="font-bold text-on-surface mb-base">Profile Picture</h4>
<p className="font-label-sm text-on-surface-variant mb-sm">JPG, PNG or WEBP. Max 2MB.</p>
<div className="flex gap-sm">
<button className="text-label-sm font-label-sm text-primary hover:underline transition-all" type="button">Upload New</button>
<span className="text-outline-variant">|</span>
<button className="text-label-sm font-label-sm text-error hover:underline transition-all" type="button">Remove</button>
</div>
</div>
</div>
{/* Identity Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-md">
<div className="flex flex-col gap-base">
<label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="full_name">Full Name</label>
<input className="bg-surface-container border border-outline-variant px-md py-sm rounded-none text-on-surface focus:ring-0 transition-all font-body-md" id="full_name" placeholder="e.g. Jane Doe" type="text" value="Alexander Vance"/>
</div>
<div className="flex flex-col gap-base">
<label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="location">Location</label>
<div className="relative">
<input className="w-full bg-surface-container border border-outline-variant px-md py-sm rounded-none text-on-surface focus:ring-0 transition-all font-body-md pl-10" id="location" placeholder="e.g. New York, NY" type="text" value="London, United Kingdom"/>
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">location_on</span>
</div>
</div>
</div>
{/* Bio Section */}
<div className="flex flex-col gap-base">
<label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="bio">Bio</label>
<textarea className="bg-surface-container border border-outline-variant px-md py-sm rounded-none text-on-surface focus:ring-0 transition-all font-body-md resize-none" id="bio" placeholder="Brief professional summary..." rows="4">Strategic Design Lead with over 10 years of experience in creating digital products for high-end luxury brands and fintech startups.</textarea>
<p className="text-[11px] text-on-surface-variant text-right">Character count: 142/500</p>
</div>
{/* Skills Tag Input */}
<div className="flex flex-col gap-base">
<label className="font-label-sm text-on-surface-variant uppercase transition-colors">Skills</label>
<div className="bg-surface-container border border-outline-variant p-sm flex flex-wrap gap-xs items-center min-h-[56px]">
<span className="bg-surface-container-highest text-on-surface-variant font-label-sm px-sm py-1 rounded-full flex items-center gap-xs border border-outline-variant">UI Design <button className="hover:text-error transition-colors"><span className="material-symbols-outlined text-[14px]">close</span></button></span>
<span className="bg-surface-container-highest text-on-surface-variant font-label-sm px-sm py-1 rounded-full flex items-center gap-xs border border-outline-variant">Product Strategy <button className="hover:text-error transition-colors"><span className="material-symbols-outlined text-[14px]">close</span></button></span>
<span className="bg-surface-container-highest text-on-surface-variant font-label-sm px-sm py-1 rounded-full flex items-center gap-xs border border-outline-variant">Typography <button className="hover:text-error transition-colors"><span className="material-symbols-outlined text-[14px]">close</span></button></span>
<span className="bg-surface-container-highest text-on-surface-variant font-label-sm px-sm py-1 rounded-full flex items-center gap-xs border border-outline-variant">Art Direction <button className="hover:text-error transition-colors"><span className="material-symbols-outlined text-[14px]">close</span></button></span>
<input className="flex-grow bg-transparent border-none focus:ring-0 text-on-surface font-body-md min-w-[120px]" placeholder="Add skill..." type="text"/>
</div>
</div>
{/* Social URLs */}
<div className="space-y-md pt-sm">
<h3 className="font-label-sm text-on-surface-variant uppercase border-b border-outline-variant/30 pb-base">Professional Links</h3>
<div className="grid grid-cols-1 md:grid-cols-2 gap-md">
<div className="flex flex-col gap-base">
<label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="portfolio_url">Portfolio URL</label>
<div className="relative">
<input className="w-full bg-surface-container border border-outline-variant px-md py-sm rounded-none text-on-surface focus:ring-0 transition-all font-body-md pl-10" id="portfolio_url" type="url" value="https://alexvance.design"/>
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">language</span>
</div>
</div>
<div className="flex flex-col gap-base">
<label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="linkedin_url">LinkedIn URL</label>
<div className="relative">
<input className="w-full bg-surface-container border border-outline-variant px-md py-sm rounded-none text-on-surface focus:ring-0 transition-all font-body-md pl-10" id="linkedin_url" type="url" value="https://linkedin.com/in/alexvance"/>
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">link</span>
</div>
</div>
<div className="flex flex-col gap-base md:col-span-2">
<label className="font-label-sm text-on-surface-variant uppercase transition-colors" htmlFor="github_url">GitHub URL</label>
<div className="relative">
<input className="w-full bg-surface-container border border-outline-variant px-md py-sm rounded-none text-on-surface focus:ring-0 transition-all font-body-md pl-10" id="github_url" type="url" value="https://github.com/alexvance-codes"/>
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">code</span>
</div>
</div>
</div>
</div>
{/* Action Buttons */}
<div className="flex flex-col sm:flex-row items-center justify-end gap-md pt-xl">
<button className="w-full sm:w-auto px-lg py-sm font-body-md text-on-surface-variant hover:text-on-surface transition-colors" type="button">Cancel</button>
<button className="w-full sm:w-auto px-xl py-sm bg-primary-container text-on-primary-container font-body-md font-bold rounded-none hover:opacity-90 active:scale-95 transition-all shadow-[0_10px_20px_rgba(16,185,129,0.1)]" type="submit">
                        Save Changes
                    </button>
</div>
</form>
</div>
{/* Footer */}
<footer className="w-full py-xl border-t border-outline-variant bg-surface-container-lowest">
<div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto">
<div className="mb-md md:mb-0">
<p className="font-label-sm text-on-surface-variant">© 2024 ONLYRESUME. All rights reserved.</p>
</div>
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

export default EditProfile;
