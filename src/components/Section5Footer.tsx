import React from 'react';
import { FOOTER_HORIZON_SRC } from '../data/mediaCatalog';
import { ResilientImage } from './ResilientImage';
import { HorizontalRuler } from './ViewportRulers';

interface Section5FooterProps {
  onOpenContact: (department?: string) => void;
}

const POETIC_COLUMNS = [
  {
    align: 'text-left',
    lines: ['Slow Moments', 'Unspoken Feelings', 'Shared Silence', 'Calm Movement'],
  },
  {
    align: 'text-right',
    lines: ['How It Felt', 'Just For A Moment', 'Feeling Stayed'],
  },
  {
    align: 'text-left',
    lines: [
      'Before It Faded',
      'Exactly Like That',
      'Still Here',
      'Not Lost',
      'Remembered',
    ],
  },
  {
    align: 'text-right',
    lines: ['Fleeting Seconds', 'Warm Evenings', 'Almost Forgotten'],
  },
];

export const Section5Footer: React.FC<Section5FooterProps> = ({ onOpenContact }) => {
  return (
    <footer
      id="contact"
      className="relative w-full min-h-screen bg-black flex flex-col justify-end overflow-hidden"
    >
      {/* Full-bleed final editorial photograph */}
      <div aria-hidden="true" className="absolute inset-0">
        <ResilientImage
          src={FOOTER_HORIZON_SRC}
          alt="Dusk twilight over a volcanic lake and mountain silhouette"
          fallbackGradient="linear-gradient(180deg, #0b101b 0%, #1c1512 45%, #000000 100%)"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/25 to-black/75" />
      </div>

      {/* Spacer revealing upper half of final photograph */}
      <div className="relative z-10 h-[28vh] sm:h-[34vh] w-full pointer-events-none" />

      {/* Full-bleed dark frosted-glass footer panel */}
      <div
        className="relative z-20 w-full border-t border-white/12 px-6 sm:px-12 md:px-16 pt-12 sm:pt-16 pb-7"
        style={{
          background: 'rgba(0, 0, 0, 0.55)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
        }}
      >
        <div className="max-w-[1320px] mx-auto flex flex-col gap-12 sm:gap-16">
          {/* Top Display Heading */}
          <div>
            <h2 className="text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold text-white display-heading">
              Captured Forever.
            </h2>
          </div>

          {/* 4-Column Poetic Copy Grid (stacks to 2 columns on mobile) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
            {POETIC_COLUMNS.map((col, idx) => (
              <div
                key={idx}
                className={`flex flex-col gap-2 text-sm sm:text-[15px] text-white/65 leading-relaxed ${col.align}`}
              >
                {col.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>
            ))}
          </div>

          {/* Contact & Social Row */}
          <div className="pt-8 border-t border-white/12 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 text-xs sm:text-[13px] text-white/65">
            {/* Left Group */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
              <button
                type="button"
                onClick={() => onOpenContact('General')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                General inquiries:{' '}
                <span className="text-white">hello@renemi.com</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenContact('Partnerships')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Partnerships:{' '}
                <span className="text-white">partners@renemi.com</span>
              </button>
            </div>

            {/* Right Group */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-8">
              <button
                type="button"
                onClick={() => onOpenContact('Press')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Press: <span className="text-white">press@renemi.com</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenContact('Careers')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Careers: <span className="text-white">hr@renemi.com</span>
              </button>

              <div className="flex items-center gap-4 hud-text text-[11px] text-white">
                <a
                  href="#instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenContact('General');
                  }}
                  aria-label="Instagram"
                  className="hover:text-[#FF2A2A] transition-colors"
                >
                  IG
                </a>
                <a
                  href="#tiktok"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenContact('General');
                  }}
                  aria-label="TikTok"
                  className="hover:text-[#FF2A2A] transition-colors"
                >
                  TK
                </a>
                <a
                  href="#facebook"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenContact('General');
                  }}
                  aria-label="Facebook"
                  className="hover:text-[#FF2A2A] transition-colors"
                >
                  FB
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Horizontal Ruler with Red Center Tick */}
          <HorizontalRuler className="pt-2" />
        </div>
      </div>
    </footer>
  );
};
