import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Layers, 
  Calendar, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle,
  Terminal,
  Server,
  Code
} from 'lucide-react';
import { ALL_PROJECTS } from '../data/portfolioData';

export const ProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  // Find matching project by id or alias
  const project = ALL_PROJECTS.find(
    (p) => p.id === projectId || (projectId === 'onedeploy' && p.id === 'one-deploy') || (projectId === 'salesforce-data-manager' && p.id === 'salesforce')
  );

  if (!project) {
    return (
      <div className="py-20 text-center max-w-xl mx-auto px-4">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-slate-900">Project Not Found</h1>
        <p className="text-slate-600 text-sm mt-2 mb-6">
          The requested project could not be found or has been moved.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold text-xs shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  // Visual header accent styling
  const getHeaderAccent = (id: string) => {
    switch (id) {
      case 'salesforce':
        return 'from-blue-700 via-indigo-800 to-slate-900';
      case 'raghu-ai':
        return 'from-violet-700 via-purple-800 to-slate-900';
      case 'linkedin-clone':
        return 'from-sky-700 via-blue-800 to-slate-900';
      case 'weather-app':
        return 'from-cyan-600 via-blue-700 to-slate-900';
      case 'vegetables-website':
        return 'from-emerald-700 via-teal-800 to-slate-900';
      case 'book-my-show':
        return 'from-rose-700 via-red-800 to-slate-900';
      case 'link-bio':
        return 'from-amber-600 via-orange-700 to-slate-900';
      case 'one-deploy':
        return 'from-slate-800 via-slate-900 to-black';
      default:
        return 'from-indigo-700 via-indigo-900 to-slate-900';
    }
  };

  return (
    <div id="project-detail-page" className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back to Projects Navigation */}
        <div className="mb-6">
          <Link
            id="back-to-projects-link"
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50/70 hover:bg-indigo-50 px-3.5 py-1.5 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* Project Header Banner */}
        <div className={`rounded-3xl bg-gradient-to-br ${getHeaderAccent(project.id)} text-white p-6 sm:p-10 shadow-md mb-8 relative overflow-hidden`}>
          <div className="relative z-10 space-y-4">
            
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold text-white">
                {project.categoryLabel}
              </span>
              {project.badge && (
                <span className="px-3 py-1 rounded-full bg-white text-slate-900 text-xs font-bold shadow-xs">
                  {project.badge}
                </span>
              )}
              {project.isBuilding && (
                <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold">
                  🚧 Under Active Development
                </span>
              )}
            </div>

            {/* Title & Subtitle */}
            <div>
              <h1 id="project-detail-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                {project.title}
              </h1>
              {project.subtitle && (
                <p className="text-base sm:text-xl text-white/80 font-medium mt-1">
                  {project.subtitle}
                </p>
              )}
            </div>

            {/* Vision (if applicable) */}
            {project.vision && (
              <p className="text-sm sm:text-base font-semibold text-amber-300 italic border-l-2 border-amber-400 pl-3">
                &ldquo;{project.vision}&rdquo;
              </p>
            )}

            {/* Top Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              {project.liveUrl && (
                <a
                  id="project-live-demo-btn"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs sm:text-sm shadow-xs transition-all"
                >
                  <ExternalLink className="w-4 h-4 text-indigo-600" />
                  <span>Open Live Demo</span>
                </a>
              )}

              {/* Salesforce and Raghu AI specific separate frontend/backend buttons */}
              {project.githubFrontend && (
                <a
                  id="project-frontend-github-btn"
                  href={project.githubFrontend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 backdrop-blur-md transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>Frontend GitHub</span>
                </a>
              )}

              {project.githubBackend && (
                <a
                  id="project-backend-github-btn"
                  href={project.githubBackend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 backdrop-blur-md transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>Backend GitHub</span>
                </a>
              )}

              {project.github && !project.githubFrontend && (
                <a
                  id="project-generic-github-btn"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 backdrop-blur-md transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>

          </div>

          {/* Background code graphics */}
          <div className="absolute -right-8 -bottom-10 opacity-10 text-white font-mono text-9xl font-black select-none pointer-events-none">
            {project.id === 'salesforce' ? 'CRM' : project.id === 'raghu-ai' ? 'AI' : '</>'}
          </div>
        </div>

        {/* Main Content Grid: Description, Features, Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left / Main Column: Overview & Features */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Detailed Description */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                Project Overview
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Key Features & Capabilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Case Study Deep Dive for Salesforce / Raghu AI / OneDeploy */}
            {project.id === 'salesforce' && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Architecture & Integration Workflow
                </h2>
                <div className="text-xs sm:text-sm text-slate-600 space-y-2 leading-relaxed">
                  <p>
                    <strong>1. Authentication:</strong> Uses Salesforce OAuth 2.0 Web Server flow with client credentials and refresh tokens to safely authorize REST API requests.
                  </p>
                  <p>
                    <strong>2. Spring Boot Middle Tier:</strong> Acts as a secure proxy backend that encapsulates credentials, provides data validation, and manages standard sObjects (Accounts, Contacts, Leads, Cases, Opportunities).
                  </p>
                  <p>
                    <strong>3. React Frontend:</strong> Delivers a clean, responsive web interface for tabular record viewing, modal editing, real-time status alerts, and synchronized record updates.
                  </p>
                </div>
              </div>
            )}

            {project.id === 'raghu-ai' && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Intelligent Agent Capabilities
                </h2>
                <div className="text-xs sm:text-sm text-slate-600 space-y-2 leading-relaxed">
                  <p>
                    <strong>1. Resume & Job Matching:</strong> Parses candidate qualifications against target job descriptions, extracting skill overlap, identifying critical gaps, and suggesting resume adjustments.
                  </p>
                  <p>
                    <strong>2. Query Assistance:</strong> Provides contextual conversational assistance, mathematical computations, date/time queries, and automated utility task handling.
                  </p>
                  <p>
                    <strong>3. Java Backend Integration:</strong> Seamlessly routes client prompts through Spring Boot microservice controllers for sanitization, rate management, and standardized JSON outputs.
                  </p>
                </div>
              </div>
            )}

            {project.id === 'one-deploy' && (
              <div className="bg-amber-50/50 p-6 sm:p-8 rounded-2xl border border-amber-200 shadow-xs space-y-3">
                <h2 className="text-lg font-bold text-amber-900 border-b border-amber-200 pb-3">
                  Development Roadmap & Vision
                </h2>
                <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                  OneDeploy is currently in active development. The platform roadmap focuses on building a unified build-and-deploy pipeline capable of bundling static frontend SPAs, containerized Java/Spring Boot services, and database provisioning into one consolidated workflow.
                </p>
                <div className="text-xs text-amber-700 italic">
                  Note: Live links and public repositories will be published upon initial stable release.
                </div>
              </div>
            )}

          </div>

          {/* Right Sidebar: Tech Stack, Links, Metadata */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Tech Stack Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Links & Repositories */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Project Resources
              </h3>
              
              <div className="space-y-2 pt-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                  >
                    <span>View Live Deployment</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.githubFrontend && (
                  <a
                    href={project.githubFrontend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                  >
                    <span>Frontend Source (GitHub)</span>
                    <Github className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.githubBackend && (
                  <a
                    href={project.githubBackend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                  >
                    <span>Backend Source (GitHub)</span>
                    <Github className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.github && !project.githubFrontend && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                  >
                    <span>GitHub Repository</span>
                    <Github className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.isBuilding && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800">
                    Repository and deployment links will be released with v1.0.
                  </div>
                )}
              </div>
            </div>

            {/* Back Button Card */}
            <div className="pt-2">
              <Link
                to="/projects"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to All Projects</span>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
