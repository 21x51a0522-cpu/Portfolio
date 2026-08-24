import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';

export const ExperiencePage: React.FC = () => {
  return (
    <div id="experience-page" className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Journey</span>
          </div>
          <h1 id="experience-page-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Work Experience
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">
            Practical development training, engineering projects, and team-based full-stack software development.
          </p>
        </div>

        {/* Experience List */}
        <div className="space-y-6">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <div
              key={idx}
              id={`experience-card-${idx}`}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 hover:border-slate-300 transition-all"
            >
              {/* Card Top */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md mb-2">
                    Professional Training / Internship
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {exp.role}
                  </h2>
                  <p className="text-base font-semibold text-slate-700 mt-0.5">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.period}</span>
                  </span>
                  {exp.location && (
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="w-3 h-3" />
                      <span>{exp.location}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="py-6 space-y-4">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  &ldquo;{exp.description}&rdquo;
                </p>

                <div className="space-y-2 pt-2">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider text-slate-500">
                    Key Technical Responsibilities & Outcomes:
                  </h3>
                  <div className="space-y-2 text-sm text-slate-700">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>Developed full-stack web applications using Spring Boot backend services and MySQL relational database.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>Implemented RESTful API endpoints, request validation, and error handling mechanisms.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>Strengthened backend-to-frontend communication workflows with JavaScript and modern responsive UI components.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>Utilized Git and GitHub for version control, branch management, and collaborative development.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technologies */}
              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  Technologies Used:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-medium transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Navigation Footer */}
        <div className="mt-8 flex items-center justify-between">
          <Link
            to="/training"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <span>Next: View Training Topics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
};
