import React from 'react';

const VERTICAL_TICKS = Array.from({ length: 33 }, (_, i) => i);
const HORIZONTAL_TICKS = Array.from({ length: 49 }, (_, i) => i);

export const ViewportRulers: React.FC = () => {
  const centerIndex = 16;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40 hidden sm:flex justify-between items-center px-3 md:px-4"
    >
      {/* Left vertical ruler */}
      <div className="flex flex-col items-start justify-between h-[52vh] opacity-80">
        {VERTICAL_TICKS.map((idx) => {
          const isCenter = idx === centerIndex;
          const isMajor = idx % 4 === 0;
          return (
            <span
              key={`l-${idx}`}
              className="block transition-none"
              style={{
                height: isCenter ? '2px' : '1px',
                width: isCenter ? '20px' : isMajor ? '11px' : '6px',
                backgroundColor: isCenter
                  ? '#FF2A2A'
                  : isMajor
                    ? 'rgba(255, 255, 255, 0.45)'
                    : 'rgba(255, 255, 255, 0.22)',
              }}
            />
          );
        })}
      </div>

      {/* Right vertical ruler */}
      <div className="flex flex-col items-end justify-between h-[52vh] opacity-80">
        {VERTICAL_TICKS.map((idx) => {
          const isCenter = idx === centerIndex;
          const isMajor = idx % 4 === 0;
          return (
            <span
              key={`r-${idx}`}
              className="block transition-none"
              style={{
                height: isCenter ? '2px' : '1px',
                width: isCenter ? '20px' : isMajor ? '11px' : '6px',
                backgroundColor: isCenter
                  ? '#FF2A2A'
                  : isMajor
                    ? 'rgba(255, 255, 255, 0.45)'
                    : 'rgba(255, 255, 255, 0.22)',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

interface HorizontalRulerProps {
  className?: string;
}

export const HorizontalRuler: React.FC<HorizontalRulerProps> = ({ className = '' }) => {
  const centerIndex = 24;

  return (
    <div
      aria-hidden="true"
      className={`w-full max-w-[680px] mx-auto flex items-end justify-between px-4 pointer-events-none select-none ${className}`}
    >
      {HORIZONTAL_TICKS.map((idx) => {
        const isCenter = idx === centerIndex;
        const isMajor = idx % 4 === 0;
        return (
          <span
            key={`h-${idx}`}
            className="block"
            style={{
              width: isCenter ? '2px' : '1px',
              height: isCenter ? '18px' : isMajor ? '10px' : '5px',
              backgroundColor: isCenter
                ? '#FF2A2A'
                : isMajor
                  ? 'rgba(255, 255, 255, 0.55)'
                  : 'rgba(255, 255, 255, 0.25)',
            }}
          />
        );
      })}
    </div>
  );
};
