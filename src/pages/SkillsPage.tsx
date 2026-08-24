import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Layout, Server, Database, Share2, Wrench, Layers, ArrowRight } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsPage: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-5 h-5 text-indigo-600" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-indigo-600" />;
      case 'Server':
        return <Server className="w-5 h-5 text-indigo-600" />;
      case 'Database':
        return <Database className="w-5 h-5 text-indigo-600" />;
      case 'Share2':
        return <Share2 className="w-5 h-5 text-indigo-600" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-indigo-600" />;
      case 'Layers':
      default:
        return <Layers className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div id="skills-page" className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-3">
            <Code className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h1 id="skills-page-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Skills
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1 max-w-2xl">
            Clean overview of programming languages, frameworks, databases, and engineering tools applied across projects.
          </p>
        </div>

        {/* Skills Category Grid - Simple Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.title}
              id={`skill-category-card-${idx}`}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 hover:border-indigo-200 transition-all flex flex-col"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-4">
                <div className="p-2.5 rounded-xl bg-indigo-50 shrink-0">
                  {getIcon(cat.iconName)}
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 tracking-wider">
                    {cat.title}
                  </h2>
                  <span className="text-[11px] text-slate-400">
                    {cat.skills.length} core competencies
                  </span>
                </div>
              </div>

              {/* Skills Badges */}
              <div className="flex flex-wrap gap-2 grow items-start">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 text-slate-800 text-xs font-medium border border-slate-200/80 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Next Step */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <span>Next: Explore Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
};
