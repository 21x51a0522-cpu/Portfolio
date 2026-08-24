/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

// Separate Page Views
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { EducationPage } from './pages/EducationPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ContactPage } from './pages/ContactPage';

// Scroll to top automatically on route transitions
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const openResumeModal = () => setIsResumeModalOpen(true);
  const closeResumeModal = () => setIsResumeModalOpen(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div id="portfolio-app-root" className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
        
        {/* Navigation Bar */}
        <Navbar onOpenResumeModal={openResumeModal} />

        {/* Multi-Page Routes */}
        <main className="grow">
          <Routes>
            {/* 1. Home Page - Profile Details in One Card */}
            <Route path="/" element={<HomePage onOpenResumeModal={openResumeModal} />} />

            {/* 2. About Page */}
            <Route path="/about" element={<AboutPage onOpenResumeModal={openResumeModal} />} />

            {/* 3. Education Page */}
            <Route path="/education" element={<EducationPage />} />

            {/* 4. Experience Page */}
            <Route path="/experience" element={<ExperiencePage />} />

            {/* 5. Skills Page */}
            <Route path="/skills" element={<SkillsPage />} />

            {/* 6. Projects Listing Page */}
            <Route path="/projects" element={<ProjectsPage />} />

            {/* 7. Dedicated Full-Screen Project Detail Page */}
            <Route path="/projects/:projectId" element={<ProjectDetailPage />} />

            {/* 8. Achievements Page */}
            <Route path="/achievements" element={<AchievementsPage />} />

            {/* 9. Contact Page */}
            <Route path="/contact" element={<ContactPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global ATS Resume Modal */}
        <ResumeModal isOpen={isResumeModalOpen} onClose={closeResumeModal} />

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
