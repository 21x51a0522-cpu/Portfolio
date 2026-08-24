import React, { useState } from 'react';
import { FileText, Download, X, Printer, Check } from 'lucide-react';
import {
  PERSONAL_INFO,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  ACHIEVEMENTS_DATA
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePrintOrSavePdf = () => {
    const printContent = document.getElementById('printable-resume-area');
    if (!printContent) return;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${PERSONAL_INFO.name} - Resume</title>
            <style>
              body { font-family: 'Helvetica Neue', Arial, sans-serif; line-height: 1.5; color: #1a202c; padding: 24px; max-width: 800px; margin: auto; }
              h1 { font-size: 22px; text-align: center; margin-bottom: 4px; text-transform: uppercase; }
              .subtitle { text-align: center; font-size: 13px; color: #4a5568; margin-bottom: 16px; }
              .section-title { font-size: 13px; font-weight: bold; border-bottom: 1.5px solid #2d3748; padding-bottom: 3px; margin-top: 14px; margin-bottom: 6px; text-transform: uppercase; }
              .item-header { display: flex; justify-content: space-between; font-weight: bold; font-size: 12.5px; }
              .item-sub { font-size: 12px; color: #4a5568; margin-bottom: 4px; }
              ul { margin: 4px 0 8px 18px; padding: 0; font-size: 12px; }
              li { margin-bottom: 2px; }
            </style>
          </head>
          <body>
            ${printContent.innerHTML}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 300);
    } else {
      triggerTextDownload();
    }
  };

  const triggerTextDownload = () => {
    const resumeText = `
${PERSONAL_INFO.name.toUpperCase()}
${PERSONAL_INFO.title}
Location: ${PERSONAL_INFO.location} | Phone: ${PERSONAL_INFO.phone} | Email: ${PERSONAL_INFO.email}
LinkedIn: ${PERSONAL_INFO.linkedin}
GitHub: ${PERSONAL_INFO.github}

PROFESSIONAL SUMMARY
${PERSONAL_INFO.intro}

EDUCATION
${EDUCATION_DATA.degree}
${EDUCATION_DATA.institution} | Year: ${EDUCATION_DATA.year} | Score: ${EDUCATION_DATA.score}

EXPERIENCE
${EXPERIENCE_DATA[0].role} – ${EXPERIENCE_DATA[0].company} (${EXPERIENCE_DATA[0].period})
${EXPERIENCE_DATA[0].description}
Technologies: ${EXPERIENCE_DATA[0].technologies.join(', ')}

TECHNICAL SKILLS
- Programming: Java, JavaScript, SQL
- Frontend: HTML5, CSS3, Bootstrap, React
- Backend: Java, Spring Boot, REST APIs
- Database: MySQL
- APIs & Integration: Salesforce REST API, OAuth 2.0
- Tools: GitHub, VS Code, Postman, Maven
- Concepts: OOP, CRUD

PROJECTS
1. Salesforce Data Manager
   Category: Full Stack | Salesforce Integration
   Tech Stack: React, Spring Boot, REST APIs, Salesforce REST API, OAuth 2.0
   Live: https://salesforce-phi.vercel.app/
   Frontend GitHub: https://github.com/21x51a0522-cpu/salesforce.git
   Backend GitHub: https://github.com/21x51a0522-cpu/cloudvandana-salesforce-backend.git

2. Raghu AI – Personal AI Agent
   Category: AI | Full Stack
   Tech Stack: Java, Spring Boot, REST APIs, AI API Integration, React
   Frontend GitHub: https://github.com/21x51a0522-cpu/raghu-ai.git
   Backend GitHub: https://github.com/21x51a0522-cpu/Raghu-Ai-agent.git

ACHIEVEMENTS
Conference Presentation: ${ACHIEVEMENTS_DATA[0].conference} (${ACHIEVEMENTS_DATA[0].indexInfo})
Paper: "${ACHIEVEMENTS_DATA[0].paperTitle}" (${ACHIEVEMENTS_DATA[0].year})
    `.trim();

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Resume_${PERSONAL_INFO.name.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        id="resume-modal-dialog"
        className="bg-white w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-indigo-600" />
            <span className="font-bold text-slate-900 text-sm sm:text-base">
              Resume – {PERSONAL_INFO.name}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="modal-print-btn"
              onClick={handlePrintOrSavePdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition-colors shadow-2xs"
              title="Print or Save PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>

            <button
              id="modal-download-btn"
              onClick={triggerTextDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors shadow-2xs"
            >
              {downloadSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </>
              )}
            </button>

            <button
              id="modal-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors ml-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Standard ATS Document */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-white font-sans text-slate-900">
          <div id="printable-resume-area" className="max-w-3xl mx-auto space-y-6 text-xs sm:text-sm">
            
            {/* Header */}
            <div className="text-center border-b border-slate-300 pb-4">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-wide uppercase">
                {PERSONAL_INFO.name}
              </h1>
              <div className="text-xs text-slate-600 mt-1 flex flex-wrap justify-center items-center gap-x-3 gap-y-1">
                <span>{PERSONAL_INFO.location}</span>
                <span>•</span>
                <span>{PERSONAL_INFO.phone}</span>
                <span>•</span>
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <div className="text-xs text-indigo-600 font-medium mt-1 flex flex-wrap justify-center items-center gap-x-4">
                <span>linkedin.com/in/devarasettyraghuvardhanreddy</span>
                <span>github.com/21x51a0522-cpu</span>
              </div>
            </div>

            {/* Career Objective */}
            <div>
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                Career Objective
              </h2>
              <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                {PERSONAL_INFO.intro}
              </p>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                Education
              </h2>
              <div className="flex flex-col sm:flex-row justify-between font-bold text-slate-900">
                <span>{EDUCATION_DATA.degree}</span>
                <span>{EDUCATION_DATA.institution} | {EDUCATION_DATA.year}</span>
              </div>
              <div className="text-xs text-slate-600 font-semibold mt-0.5">
                {EDUCATION_DATA.score}
              </div>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                Experience
              </h2>
              {EXPERIENCE_DATA.map((exp, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex flex-col sm:flex-row justify-between font-bold text-slate-900">
                    <span>{exp.role} | {exp.company}</span>
                    <span className="text-slate-600 font-medium text-xs">{exp.period}</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed text-xs">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Technical Skills (NO Python, NO TypeScript) */}
            <div>
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-4 text-xs text-slate-800">
                <div><span className="font-bold">Programming:</span> Java, JavaScript, SQL</div>
                <div><span className="font-bold">Frontend:</span> HTML5, CSS3, Bootstrap, React</div>
                <div><span className="font-bold">Backend:</span> Java, Spring Boot, REST APIs</div>
                <div><span className="font-bold">Database:</span> MySQL</div>
                <div><span className="font-bold">APIs & Integration:</span> Salesforce REST API, OAuth 2.0</div>
                <div><span className="font-bold">Tools:</span> GitHub, VS Code, Postman, Maven</div>
                <div className="sm:col-span-2"><span className="font-bold">Concepts:</span> OOP, CRUD</div>
              </div>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                Projects
              </h2>
              <div className="space-y-4">
                {/* Salesforce */}
                <div>
                  <div className="font-bold text-slate-900 flex justify-between">
                    <span>Salesforce Data Manager</span>
                    <span className="text-xs text-slate-500 font-normal">Full Stack</span>
                  </div>
                  <div className="text-[11px] text-slate-600 font-semibold mb-1">
                    Tech Stack: React, Spring Boot, REST APIs, Salesforce REST API, OAuth 2.0
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-700 space-y-0.5">
                    <li>Full-stack web application connecting with Salesforce records through CRUD operations and OAuth 2.0.</li>
                    <li>Integrated React frontend with Spring Boot backend to manage Accounts, Opportunities, Leads, Contacts, and Cases.</li>
                  </ul>
                </div>

                {/* Raghu AI */}
                <div>
                  <div className="font-bold text-slate-900 flex justify-between">
                    <span>Raghu AI – Personal AI Agent</span>
                    <span className="text-xs text-slate-500 font-normal">AI | Full Stack</span>
                  </div>
                  <div className="text-[11px] text-slate-600 font-semibold mb-1">
                    Tech Stack: Java, Spring Boot, REST APIs, AI API Integration, React
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-700 space-y-0.5">
                    <li>Personal AI agent built using Java and Spring Boot providing AI-powered analysis and intelligent utilities.</li>
                    <li>Features resume analysis, job description analysis, skill extraction, and contextual query processing.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                Achievements
              </h2>
              <div className="text-xs text-slate-800">
                <p className="font-bold">Paper Presentation – {ACHIEVEMENTS_DATA[0].conference} ({ACHIEVEMENTS_DATA[0].indexInfo})</p>
                <p className="italic text-slate-700">Title: &ldquo;{ACHIEVEMENTS_DATA[0].paperTitle}&rdquo;</p>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
