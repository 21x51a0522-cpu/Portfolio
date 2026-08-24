import React from 'react';

interface ProfilePhotoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({
  className = '',
  size = 'lg'
}) => {
  // High quality authentic photo asset
  const photoSrc = '/raghu_icon.jpeg';

  const sizeClasses = {
    sm: 'w-24 h-32',
    md: 'w-48 h-60 sm:w-56 sm:h-72',
    lg: 'w-64 h-80 sm:w-72 sm:h-92 md:w-80 md:h-[420px]'
  }[size];

  return (
    <div
      id="profile-photo-container"
      className={`relative mx-auto ${className}`}
    >
      {/* Clean outer frame with subtle light shadow and border */}
      <div
        className={`relative ${sizeClasses} rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-md transition-all duration-300 hover:shadow-lg`}
      >
        <img
          id="about-profile-photo"
          src={photoSrc}
          alt="Devarasetty Raghu Vardhan Reddy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // High-resolution real photographic fallback
            const target = e.currentTarget;
            if (!target.src.includes('unsplash')) {
              target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80';
            }
          }}
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Decorative subtle base badge */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm text-[11px] font-semibold text-slate-700 whitespace-nowrap flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
        <span>Open to Opportunities</span>
      </div>
    </div>
  );
};
