import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { MediaItem } from '../data/mediaCatalog';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  item: MediaItem | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl flex flex-col gap-5"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            <h2 className="text-lg sm:text-xl font-semibold text-white tracking-tight truncate">
              {item.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              {item.client} <span aria-hidden="true">·</span> {item.category}{' '}
              <span aria-hidden="true">·</span> {item.year}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative w-full max-h-[72vh] rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/10 flex items-center justify-center">
          <ResilientImage
            src={item.src}
            alt={item.title}
            fallbackTitle={item.title}
            fallbackGradient={item.fallbackGradient}
            className="w-full h-full max-h-[72vh] object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1 border-t border-white/10 hud-text text-[11px] text-white/60 uppercase">
          <span>{item.exif.camera}</span>
          <span>{item.exif.lens}</span>
          <span>
            ISO {item.exif.iso} <span aria-hidden="true">·</span> {item.exif.shutter}{' '}
            <span aria-hidden="true">·</span> {item.exif.aperture}
          </span>
        </div>
      </div>
    </div>
  );
};
