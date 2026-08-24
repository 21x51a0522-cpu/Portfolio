import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Clock, 
  Code2,
  Database,
  Cloud
} from 'lucide-react';
import { ALL_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

export const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();

  const featuredProjects = ALL_PROJECTS.filter((p) => p.category === 'featured');
  const frontendProjects = ALL_PROJECTS.filter((p) => p.category === 'frontend');
  const aiAssistedProjects = ALL_PROJECTS.filter((p) => p.category === 'ai-assisted');
  const ongoingProjects = ALL_PROJECTS.filter((p) => p.category === 'building');

  const handleProjectClick = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  // Helper for project visual placeholder / banner
  const getProjectAccent = (projectId: string) => {
    switch (projectId) {
      case 'salesforce':
        return 'from-blue-600 to-indigo-700';
      case 'raghu-ai':
        return 'from-violet-600 to-purple-800';
      case 'linkedin-clone':
        return 'from-sky-600 to-blue-800';
      case 'weather-app':
        return 'from-cyan-500 to-blue-600';
      case 'vegetables-website':
        return 'from-emerald-600 to-teal-700';
      case 'book-my-show':
        return 'from-rose-600 to-red-700';
      case 'link-bio':
        return 'from-amber-500 to-orange-600';
      case 'one-deploy':
        return 'from-slate-700 to-slate-900';
      default:
        return 'from-indigo-600 to-indigo-800';
    }
  };

  return (
    <div id="projects-listing-page" className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Portfolio Work</span>
          </div>
          <h1 id="projects-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Projects
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1 max-w-2xl">
            Explore featured full-stack applications, enterprise integrations, frontend builds, and ongoing developments. Click any card for detailed case studies.
          </p>
        </div>

        {/* 1. FEATURED PROJECTS SECTION */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight uppercase text-xs sm:text-sm text-indigo-700">
              Featured Projects
            </h2>
            <div className="h-px bg-slate-200 grow ml-2"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                onClick={() => handleProjectClick(project.id)}
                className="group bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all cursor-pointer flex flex-col overflow-hidden"
              >
                {/* Visual Header / Banner */}
                <div className={`h-44 sm:h-52 bg-gradient-to-br ${getProjectAccent(project.id)} p-6 flex flex-col justify-between text-white relative overflow-hidden`}>
                  <div className="flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-md text-xs font-semibold text-white">
                      {project.categoryLabel}
                    </span>
                    {project.badge && (
                      <span className="px-2.5 py-1 rounded-md bg-white/90 text-slate-900 text-xs font-bold shadow-xs">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <div className="z-10">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:translate-x-1 transition-transform">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Subtle decorative code backdrop */}
                  <div className="absolute right-4 bottom-2 text-white/10 font-mono text-6xl font-black select-none pointer-events-none">
                    &lt;/&gt;
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col grow justify-between space-y-4">
                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-4 pt-2">
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Card Action */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-indigo-600 group-hover:text-indigo-700 inline-flex items-center gap-1">
                        <span>View Project Details</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>

                      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-md text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                            title="Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        {(project.github || project.githubFrontend) && (
                          <a
                            href={project.github || project.githubFrontend}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-md text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                            title="GitHub"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. FRONTEND PROJECTS SECTION */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight uppercase text-xs sm:text-sm text-slate-600">
              Frontend Projects
            </h2>
            <div className="h-px bg-slate-200 grow ml-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {frontendProjects.map((project) => (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                onClick={() => handleProjectClick(project.id)}
                className="group bg-white rounded-xl border border-slate-200 shadow-2xs hover:shadow-xs hover:border-indigo-300 transition-all cursor-pointer flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                      Frontend
                    </span>
                    {project.liveUrl && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500" title="Live Ready"></span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-indigo-600">
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                    {project.liveUrl && (
                      <span className="text-slate-400 font-normal text-[11px]">Live Demo ↗</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. AI-ASSISTED PROJECTS SECTION */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight uppercase text-xs sm:text-sm text-violet-700 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-violet-600" />
              <span>AI-Assisted Projects</span>
            </h2>
            <div className="h-px bg-slate-200 grow ml-2"></div>
          </div>
          <p className="text-xs text-slate-500 mb-6 italic">
            Projects developed with assistance from AI-powered development tools.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {aiAssistedProjects.map((project) => (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                onClick={() => handleProjectClick(project.id)}
                className="group bg-white rounded-xl border border-slate-200 shadow-2xs hover:shadow-xs hover:border-violet-300 transition-all cursor-pointer flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-semibold text-violet-700 bg-violet-50 border border-violet-100 px-2 py-0.5 rounded">
                      AI-Assisted
                    </span>
                    {project.liveUrl && (
                      <span className="text-xs text-slate-400 font-medium">Live Active</span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-violet-700">
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>View Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. CURRENTLY BUILDING SECTION */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight uppercase text-xs sm:text-sm text-amber-700 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>Currently Building</span>
            </h2>
            <div className="h-px bg-slate-200 grow ml-2"></div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {ongoingProjects.map((project) => (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                onClick={() => handleProjectClick(project.id)}
                className="group bg-white rounded-2xl border border-amber-200 bg-amber-50/20 shadow-xs hover:shadow-md hover:border-amber-300 transition-all cursor-pointer p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-100/80 px-2.5 py-1 rounded-md">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
                      <span>Currently in Development</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-amber-800 transition-colors">
                      {project.title}
                    </h3>
                    
                    {project.subtitle && (
                      <p className="text-sm font-medium text-slate-600">
                        {project.subtitle}
                      </p>
                    )}

                    {project.vision && (
                      <blockquote className="text-xs sm:text-sm font-semibold text-slate-800 italic border-l-2 border-amber-500 pl-3 py-0.5 mt-2">
                        &ldquo;{project.vision}&rdquo;
                      </blockquote>
                    )}

                    <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <span className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-amber-600 text-white text-xs font-semibold shadow-xs">
                      <span>View Roadmap</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-amber-200/60 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-md bg-white border border-amber-200/60 text-slate-700 text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
