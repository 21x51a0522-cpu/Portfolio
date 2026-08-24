import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Award, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export const EducationPage: React.FC = () => {
  return (
    <div id="education-page" className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h1 id="education-page-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Education
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">
            Formal undergraduate academic qualification in Computer Science and Engineering.
          </p>
        </div>

        {/* Education Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 hover:border-slate-300 transition-all">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100">
            
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md mb-2">
                Undergraduate Degree
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {EDUCATION_DATA.degree}
              </h2>
              <p className="text-base text-slate-700 font-medium">
                {EDUCATION_DATA.institution}
              </p>
            </div>

            <div className="sm:text-right flex flex-col sm:items-end">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>Class of {EDUCATION_DATA.year}</span>
              </span>
              <span className="mt-2 text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {EDUCATION_DATA.score}
              </span>
            </div>

          </div>

          <div className="pt-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900">
              Core Academic Coursework & Foundations:
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <span className="font-semibold text-slate-900 block mb-0.5">Data Structures & Algorithms</span>
                <span className="text-xs">Object-oriented problem solving, time/space complexity analysis</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <span className="font-semibold text-slate-900 block mb-0.5">Database Management Systems</span>
                <span className="text-xs">Relational schema design, SQL querying, normalization</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <span className="font-semibold text-slate-900 block mb-0.5">Object-Oriented Programming</span>
                <span className="text-xs">Polymorphism, inheritance, encapsulation & abstraction in Java</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                <span className="font-semibold text-slate-900 block mb-0.5">Software Engineering Principles</span>
                <span className="text-xs">SDLC, modular design, RESTful service architecture</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
            <Link
              to="/experience"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              <span>Next: View Experience</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
