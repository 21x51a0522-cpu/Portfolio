import React from 'react';
import { Link } from 'react-router-dom';
import { User, CheckCircle2, ArrowRight, Code, Database, Server, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ProfilePhoto } from '../components/ProfilePhoto';

interface AboutPageProps {
  onOpenResumeModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenResumeModal }) => {
  return (
    <div id="about-page" className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </div>
          <h1 id="about-page-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            About Me
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1 max-w-2xl">
            {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
          </p>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Photo Column */}
          <div className="md:col-span-4 flex justify-center">
            <ProfilePhoto size="md" />
          </div>

          {/* Main About Details */}
          <div className="md:col-span-8 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                Software Engineering & Technical Background
              </h2>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                I am a <strong>Computer Science Engineering graduate</strong> with specialized <strong>Java Full Stack training</strong>. My focus is on developing robust, end-to-end web applications with clean backend architectures, reliable REST APIs, and responsive user interfaces.
              </p>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                On the backend, I work extensively with <strong>Java</strong>, <strong>Spring Boot</strong>, and <strong>REST APIs</strong> backed by <strong>MySQL</strong> for structured data persistence. For frontend development, I build clean and component-driven applications using <strong>React</strong>, <strong>JavaScript</strong>, and modern CSS tooling.
              </p>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                My hands-on project work includes <strong>Salesforce integration</strong> via Salesforce REST APIs and OAuth 2.0, as well as <strong>AI application development</strong> creating intelligent agent utilities with context-aware responses.
              </p>
            </div>

            {/* Core Competencies Summary */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider text-slate-500">
                Key Technical Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Computer Science Engineering Graduate</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Java Full Stack Training</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Spring Boot & RESTful APIs</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>MySQL Database & CRUD Design</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>React Frontend Engineering</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>Salesforce REST API & OAuth 2.0</span>
                </div>
              </div>
            </div>

            {/* Next Step Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/education"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
              >
                <span>View Education</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
              >
                <span>Browse Projects</span>
              </Link>
              <button
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
              >
                <span>Download Resume</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
