
const Profile = () => {
  return (
    <div className="min-h-screen bg-background text-on-background font-body-md">
      {/* Top Navigation Bar */}
<nav className="fixed top-0 w-full z-50 bg-surface dark:bg-surface border-b border-outline-variant flat no shadows">
<div className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
<div className="font-display-lg text-headline-md text-primary dark:text-primary tracking-tight">ONLYRESUME</div>
<div className="hidden md:flex items-center gap-md">
<a className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors duration-200" href="#">Explore</a>
<a className="text-primary font-bold border-b-2 border-primary pb-1" href="#">Public View</a>
<a className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors duration-200" href="#">Pricing</a>
</div>
<div className="flex items-center gap-sm">
<button className="px-md py-xs font-label-sm text-label-sm border border-outline-variant hover:border-primary transition-all">Log In</button>
<button className="px-md py-xs font-label-sm text-label-sm bg-primary-container text-on-primary-container rounded-sm hover:opacity-90 transition-all">Get Started</button>
</div>
</div>
</nav>
{/* Main Content */}
<main className="pt-xl pb-xl">
<div className="max-w-container-max mx-auto px-gutter">
{/* Header Section: High-End Editorial */}
<header className="grid grid-cols-1 lg:grid-cols-12 gap-lg mb-xl pt-lg">
<div className="lg:col-span-8">
<div className="flex flex-col gap-base mb-sm">
<span className="font-label-sm text-label-sm text-primary tracking-widest">DESIGN DIRECTOR</span>
<h1 className="font-display-lg text-display-lg text-on-surface">Alexander Vance</h1>
<p className="font-label-sm text-label-sm text-on-surface-variant">@alexvance_design</p>
</div>
<div className="editorial-line mb-md w-full"></div>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-md">
                        Crafting digital experiences at the intersection of architectural precision and human emotion. Currently leading design systems for Fortune 500 partners, ensuring scalable aesthetics and performance-driven UI.
                    </p>
<div className="flex flex-wrap gap-xs mb-lg">
<span className="px-sm py-base bg-surface-container border border-outline-variant text-on-surface-variant font-label-sm text-label-sm">UI/UX Strategy</span>
<span className="px-sm py-base bg-surface-container border border-outline-variant text-on-surface-variant font-label-sm text-label-sm">Creative Direction</span>
<span className="px-sm py-base bg-surface-container border border-outline-variant text-on-surface-variant font-label-sm text-label-sm">Typesetting</span>
<span className="px-sm py-base bg-surface-container border border-outline-variant text-on-surface-variant font-label-sm text-label-sm">Front-end Architecture</span>
<span className="px-sm py-base bg-surface-container border border-outline-variant text-on-surface-variant font-label-sm text-label-sm">Brand Identity</span>
</div>
<div className="flex items-center gap-md">
<a className="flex items-center gap-xs text-on-surface hover:text-primary transition-colors group" href="#">
<span className="material-symbols-outlined text-[20px]">link</span>
<span className="font-label-sm text-label-sm">vance.design</span>
</a>
<a className="flex items-center gap-xs text-on-surface hover:text-primary transition-colors" href="#">
<span className="material-symbols-outlined text-[20px]">share</span>
<span className="font-label-sm text-label-sm">LinkedIn</span>
</a>
<a className="flex items-center gap-xs text-on-surface hover:text-primary transition-colors" href="#">
<span className="material-symbols-outlined text-[20px]">alternate_email</span>
<span className="font-label-sm text-label-sm">Contact</span>
</a>
</div>
</div>
<div className="lg:col-span-4 flex flex-col justify-end">
<div className="glass-card p-md border border-outline-variant rounded-lg">
<div className="flex justify-between items-end">
<div>
<p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">PROFILE VIEWS</p>
<span className="font-display-lg text-headline-lg text-primary">12,482</span>
</div>
<div className="flex flex-col items-end">
<span className="font-label-sm text-label-sm text-primary mb-xs">+24% THIS WEEK</span>
<div className="flex gap-1 h-8 items-end">
<div className="w-1 bg-outline-variant h-3"></div>
<div className="w-1 bg-outline-variant h-5"></div>
<div className="w-1 bg-primary h-8"></div>
<div className="w-1 bg-primary h-6"></div>
<div className="w-1 bg-primary h-7"></div>
</div>
</div>
</div>
</div>
<button className="mt-md w-full bg-primary-container text-on-primary-container font-label-sm text-label-sm py-md flex items-center justify-center gap-sm group hover:opacity-90 transition-all">
<span className="material-symbols-outlined group-hover:translate-y-0.5 transition-transform">download</span>
                        DOWNLOAD RESUME (PDF)
                    </button>
</div>
</header>
{/* Resume Preview Section */}
<section className="mt-xl relative">
<div className="flex justify-between items-center mb-md">
<h2 className="font-headline-md text-headline-md text-on-surface">Curriculum Vitae</h2>
<div className="flex gap-xs">
<button className="p-xs border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary transition-all">
<span className="material-symbols-outlined">zoom_in</span>
</button>
<button className="p-xs border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary transition-all">
<span className="material-symbols-outlined">print</span>
</button>
</div>
</div>
{/* The "Virtual Paper" Resume Canvas */}
<div className="bg-surface-container-low border border-outline-variant p-gutter md:p-xl flex justify-center overflow-hidden">
<div className="bg-white text-black w-full max-w-[850px] aspect-[1/1.414] resume-shadow p-xl font-serif">
<div className="flex justify-between items-start border-b-[2px] border-black pb-md mb-lg">
<div>
<h3 className="text-3xl font-bold uppercase tracking-tight">Alexander Vance</h3>
<p className="text-sm italic">New York, NY | alex@vance.design</p>
</div>
<div className="text-right">
<p className="text-sm font-bold">ONLYRESUME</p>
<p className="text-xs">ID: AV-99202</p>
</div>
</div>
<div className="grid grid-cols-12 gap-lg text-[13px] leading-relaxed">
<div className="col-span-4 border-r border-gray-200 pr-md">
<h4 className="font-bold border-b border-black mb-sm text-xs uppercase">Core Expertise</h4>
<ul className="space-y-xs mb-md">
<li>Executive Leadership</li>
<li>Systems Thinking</li>
<li>Product Strategy</li>
<li>Visual Narratives</li>
</ul>
<h4 className="font-bold border-b border-black mb-sm text-xs uppercase">Selected Clients</h4>
<p className="mb-md">Nike, Apple, Rivian, Vercel, Linear, Modern Treasury.</p>
<h4 className="font-bold border-b border-black mb-sm text-xs uppercase">Education</h4>
<p className="font-bold">Rhode Island School of Design</p>
<p className="italic">BFA Graphic Design</p>
</div>
<div className="col-span-8">
<h4 className="font-bold border-b border-black mb-sm text-xs uppercase">Professional Experience</h4>
<div className="mb-md">
<div className="flex justify-between font-bold">
<span>Design Systems Lead</span>
<span>2021 — Present</span>
</div>
<p className="italic text-gray-700">Nebula Cloud Infrastructure</p>
<p className="mt-xs">Standardized global UI components across 40+ product teams, reducing design-to-code latency by 35%. Architected a headless CMS integration for automated documentation deployments.</p>
</div>
<div className="mb-md">
<div className="flex justify-between font-bold">
<span>Senior Product Designer</span>
<span>2018 — 2021</span>
</div>
<p className="italic text-gray-700">Stellar Fintech</p>
<p className="mt-xs">Led the redesign of the enterprise dashboard, managing $4.2B in daily transaction flows. Introduced a typography-first design language that improved user comprehension of complex financial datasets.</p>
</div>
<h4 className="font-bold border-b border-black mb-sm text-xs uppercase">Recent Projects</h4>
<p className="mb-xs"><span className="font-bold">Prism UI:</span> A high-density open-source design library for data visualization experts.</p>
<p><span className="font-bold">Echo Portfolio:</span> An editorial-focused template engine for creative professionals.</p>
</div>
</div>
</div>
</div>
{/* Floating Bottom Call to Action for Mobile */}
<div className="md:hidden fixed bottom-md left-gutter right-gutter z-50">
<button className="w-full bg-primary-container text-on-primary-container font-label-sm text-label-sm py-md shadow-2xl rounded-lg">
                        DOWNLOAD PDF
                    </button>
</div>
</section>
{/* Bottom Section / End of Profile */}
<footer className="mt-xl py-xl border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-md">
<div className="flex flex-col gap-xs items-center md:items-start">
<span className="font-display-lg text-headline-md text-on-surface">ONLYRESUME</span>
<p className="font-label-sm text-label-sm text-on-surface-variant">© 2024 Alexander Vance. Verified Profile.</p>
</div>
<div className="flex gap-lg">
<a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase" href="#">Privacy</a>
<a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase" href="#">Terms</a>
<a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase" href="#">Hire Me</a>
</div>
</footer>
</div>
</main>
{/* Visual Atmosphere Background Elements */}
<div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
<div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary opacity-5 rounded-full blur-[120px]"></div>
<div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-primary opacity-[0.03] rounded-full blur-[100px]"></div>
</div>
    </div>
  );
};

export default Profile;
