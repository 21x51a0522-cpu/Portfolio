import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  Mail, 
  Download, 
  ArrowRight,
  GraduationCap
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface DeveloperPosterHeroProps {
  onOpenResumeModal: () => void;
}

export const DeveloperPosterHero: React.FC<DeveloperPosterHeroProps> = ({ onOpenResumeModal }) => {
  // Tech Badge icons styled like developer suite icons
  const techBadges = [
    { label: 'Jv', name: 'Java' },
    { label: 'Sp', name: 'Spring' },
    { label: 'Re', name: 'React' },
    { label: 'Sq', name: 'SQL' },
    { label: 'Ai', name: 'AI' },
    { label: 'Ap', name: 'APIs' }
  ];

  const photoSource = '/raghu_profile.jpeg';

  return (
    <div id="developer-poster-hero-section" className="w-full mb-8">
      {/* Main Wide Editorial Profile Card Container */}
      <div
        id="developer-editorial-poster"
        className="relative w-full rounded-3xl bg-[#080c14] border border-slate-800 text-white overflow-hidden shadow-2xl p-6 sm:p-10 md:p-12 lg:p-14"
      >
        {/* Background Grid Accent */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370f_1px,transparent_1px),linear-gradient(to_bottom,#1f29370f_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Decorative Watermark Code Accents in Background */}
        <div className="absolute top-6 left-12 text-slate-800/30 font-mono text-7xl font-black select-none pointer-events-none hidden md:block">
          &lt;/&gt;
        </div>
        <div className="absolute bottom-6 right-1/3 text-slate-800/20 font-mono text-8xl font-black select-none pointer-events-none hidden lg:block">
          &#123; &#125;
        </div>

        {/* 2-Column Responsive Layout: Left Text & Badges, Right Person with Geometric Backdrop */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Editorial Typography & Tech Elements */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 text-left">
            
            {/* 2025 Graduate Badge */}
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                <span>2025 Graduate</span>
              </span>
            </div>

            {/* Main Name & Title Typography */}
            <div className="space-y-2">
              <h1
                id="poster-display-name"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-none font-sans"
              >
                DEVARASETTY RAGHU VARDHAN REDDY
              </h1>
              
              <div
                id="poster-display-role"
                className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-emerald-400 leading-tight"
              >
                ASPIRING SOFTWARE DEVELOPER
              </div>

              {/* Supporting Skills Tagline */}
              <p className="text-sm sm:text-base md:text-lg text-slate-300 font-medium pt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Java</span>
                <span className="text-slate-600">•</span>
                <span>Spring Boot</span>
                <span className="text-slate-600">•</span>
                <span>React</span>
                <span className="text-slate-600">•</span>
                <span>SQL</span>
                <span className="text-slate-600">•</span>
                <span className="text-emerald-400 font-semibold">AI</span>
              </p>
            </div>

            {/* Quick Summary Statement */}
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
              Passionate software developer building end-to-end web architectures, enterprise CRM integrations with Salesforce REST API, and high-performance Java Spring Boot backends.
            </p>

            {/* TECH / DEVELOPER ICONS */}
            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                Core Stack Modules:
              </div>
              
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {techBadges.map((badge) => (
                  <div
                    key={badge.name}
                    className="group relative flex flex-col items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-emerald-500/50 hover:scale-105 transition-all shadow-md cursor-default"
                    title={`${badge.name} Development`}
                  >
                    <span className="text-sm sm:text-base font-black text-white font-mono leading-none">
                      {badge.label}
                    </span>
                    <span className="text-[9px] text-slate-400 font-semibold tracking-tighter mt-0.5">
                      {badge.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-emerald-400 transition-all shadow-md active:scale-[0.98]"
              >
                <Briefcase className="w-4 h-4" />
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm border border-slate-700 transition-all active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-slate-300" />
                <span>View Resume</span>
              </button>

              <Link
                to="/contact"
                onClick={() => {
                  setTimeout(() => {
                    const contactElem = document.getElementById('contact-section');
                    if (contactElem) {
                      contactElem.scrollIntoView({ behavior: 'smooth' });
                    }
                  }, 50);
                }}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white font-medium text-xs sm:text-sm border border-slate-800 transition-all active:scale-[0.98]"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>Contact</span>
              </Link>
            </div>

          </div>

          {/* RIGHT COLUMN: Person with Geometric Backdrop */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            
            {/* The Bold Geometric Background Circle */}
            <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[420px] flex items-center justify-center">
              
              {/* Dynamic Backdrop Circular Shape with Gradient */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-transparent border-2 border-emerald-400/40 shadow-[0_0_50px_rgba(16,185,129,0.25)] backdrop-blur-xs transition-all duration-500" />

              {/* Decorative Geometric Rings */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-white/10 animate-[spin_60s_linear_infinite] pointer-events-none" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-emerald-500 opacity-20 blur-xl pointer-events-none" />

              {/* Floating Code Accents around photo */}
              <div className="absolute -top-3 -right-3 z-20 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700 text-[11px] font-mono text-emerald-400 shadow-md">
                &lt;Spring/&gt;
              </div>
              <div className="absolute bottom-10 -left-4 z-20 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700 text-[11px] font-mono text-sky-400 shadow-md">
                &#123; React 19 &#125;
              </div>

              {/* The Person's Exact Photograph Frame with Rim Contour */}
              <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
                <img
                  id="poster-hero-photo"
                  src={photoSource}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.includes('unsplash')) {
                      target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80';
                    }
                  }}
                  className="w-full h-full object-cover object-top filter brightness-[1.03] contrast-[1.05]"
                />

                {/* Subtle Neon Rim Contour Overlay */}
                <div className="absolute inset-0 rounded-2xl ring-2 ring-inset border-emerald-400/40 pointer-events-none" />
              </div>

              {/* Status Pill on Poster */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-700 shadow-lg text-[11px] font-bold text-white whitespace-nowrap flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open for Opportunities</span>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Poster Bar with Metadata */}
        <div className="relative z-10 mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Location: {PERSONAL_INFO.location}</span>
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span>Education: B.Tech – CSE (2025)</span>
          </div>

          <div className="flex items-center gap-4 text-slate-300 font-mono text-[11px]">
            <span>JAVA • SPRING BOOT • REACT • SQL • REST</span>
          </div>
        </div>

      </div>

    </div>
  );
};
