import React from 'react';
import { DeveloperPosterHero } from '../components/DeveloperPosterHero';
import { ContactSection } from '../components/ContactSection';

interface HomePageProps {
  onOpenResumeModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenResumeModal }) => {
  return (
    <div id="home-page-container" className="pt-6 sm:pt-8 pb-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Single Profile Details Hero Card */}
        <DeveloperPosterHero onOpenResumeModal={onOpenResumeModal} />
      </div>

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
};
