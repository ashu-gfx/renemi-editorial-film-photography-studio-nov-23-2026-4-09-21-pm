import React from 'react';
import { CameraLogo } from './CameraLogo';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenContact }) => {
  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-24px)]">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center gap-2 sm:gap-4 px-2.5 sm:px-3.5 py-1.5 rounded-full border border-white/14 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
        style={{
          backgroundColor: 'rgba(18, 18, 18, 0.75)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="Renemi Studio Home"
          className="flex items-center justify-center w-9 h-9 rounded-full text-white hover:bg-white/10 transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-white"
        >
          <CameraLogo className="w-5 h-4" />
        </button>

        <div className="flex items-center gap-1 sm:gap-1.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="px-2.5 sm:px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium text-white/75 hover:text-white hover:bg-white/10 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenContact}
          className="px-4 sm:px-5 py-2 rounded-full bg-white text-black text-xs sm:text-[13px] font-semibold hover:bg-white/90 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          Contact
        </button>
      </nav>
    </header>
  );
};
