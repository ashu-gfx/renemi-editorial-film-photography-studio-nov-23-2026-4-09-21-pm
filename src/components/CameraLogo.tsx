import React from 'react';

interface CameraLogoProps {
  className?: string;
}

export const CameraLogo: React.FC<CameraLogoProps> = ({ className = 'w-5 h-5' }) => {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="3.5"
        width="25"
        height="15"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M9 3.5L10.6 1.5H17.4L19 3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="11" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="14" cy="11" r="1.4" fill="currentColor" />
      <circle cx="22.2" cy="7.2" r="1" fill="currentColor" />
    </svg>
  );
};
