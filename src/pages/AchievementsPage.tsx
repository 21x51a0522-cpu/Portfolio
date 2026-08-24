import React from 'react';
import { Link } from 'react-router-dom';
import { Award, FileCheck2, Calendar, BookOpen, ArrowRight } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

export const AchievementsPage: React.FC = () => {
  return (
    <div id="achievements-page" className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Honors & Publications</span>
          </div>
          <h1 id="achievements-page-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Achievements
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">
            Research paper presentations and academic publications in international computing conferences.
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="space-y-6">
          {ACHIEVEMENTS_DATA.map((item, idx) => (
            <div
              key={idx}
              id={`achievement-card-${idx}`}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 hover:border-slate-300 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                      <FileCheck2 className="w-3 h-3" />
                      <span>{item.indexInfo}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                      <Calendar className="w-3 h-3" />
                      <span>{item.year}</span>
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="text-sm font-semibold text-slate-700">
                    {item.conference}
                  </p>
                </div>
              </div>

              {/* Paper Information */}
              <div className="pt-6 space-y-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Presented Research Paper Title:
                  </h3>
                  <div className="p-5 rounded-2xl bg-slate-900 text-white shadow-md border border-slate-800">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-lg sm:text-xl font-black text-white leading-snug tracking-tight font-sans">
                          &ldquo;{item.paperTitle}&rdquo;
                        </p>
                        <p className="text-xs text-emerald-400 font-mono font-medium mt-1">
                          ICRDICCT 2025 • Scopus-Indexed Proceedings
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Abstract Section */}
                {item.abstract && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Research Overview & Abstract:
                    </h4>
                    <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-700 leading-relaxed">
                      {item.abstract}
                    </div>
                  </div>
                )}

                {/* Methodology Breakdown */}
                {item.methodology && item.methodology.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Technical Methodology & Core Architecture:
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {item.methodology.map((m, i) => (
                        <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700">
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="leading-relaxed">{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Research Contributions */}
                {item.contributions && item.contributions.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Key Outcomes & Contributions:
                    </h4>
                    <ul className="space-y-2">
                      {item.contributions.map((c, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Keywords Tags */}
                {item.keywords && item.keywords.length > 0 && (
                  <div className="pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Domain Keywords:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {item.keywords.map((kw) => (
                        <span key={kw} className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer link */}
              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  <span>Next: Get in Touch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
