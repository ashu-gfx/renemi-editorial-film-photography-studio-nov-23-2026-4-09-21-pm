import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, MotionValue } from 'motion/react';
import { MEDIA_CATALOG, MediaItem } from '../data/mediaCatalog';
import { ResilientImage } from './ResilientImage';

interface Section4ScatterGalleryProps {
  onSelectMedia: (item: MediaItem) => void;
}

interface ScatterSlot {
  item: MediaItem;
  leftPx: number;
  topPct: number;
  widthClass: string;
  aspectClass: string;
  zIndex: number;
  parallaxFactor: number;
}

const SCATTER_SLOTS: ScatterSlot[] = [
  {
    item: MEDIA_CATALOG[0],
    leftPx: 80,
    topPct: 16,
    widthClass: 'w-[220px] sm:w-[290px]',
    aspectClass: 'aspect-[3/4]',
    zIndex: 20,
    parallaxFactor: -90,
  },
  {
    item: MEDIA_CATALOG[1],
    leftPx: 330,
    topPct: 48,
    widthClass: 'w-[250px] sm:w-[340px]',
    aspectClass: 'aspect-[4/3]',
    zIndex: 10,
    parallaxFactor: 110,
  },
  {
    item: MEDIA_CATALOG[2],
    leftPx: 640,
    topPct: 14,
    widthClass: 'w-[200px] sm:w-[260px]',
    aspectClass: 'aspect-[3/4]',
    zIndex: 30,
    parallaxFactor: -150,
  },
  {
    item: MEDIA_CATALOG[3],
    leftPx: 890,
    topPct: 42,
    widthClass: 'w-[280px] sm:w-[390px]',
    aspectClass: 'aspect-[4/3]',
    zIndex: 15,
    parallaxFactor: 80,
  },
  {
    item: MEDIA_CATALOG[4],
    leftPx: 1240,
    topPct: 18,
    widthClass: 'w-[215px] sm:w-[275px]',
    aspectClass: 'aspect-[3/4]',
    zIndex: 25,
    parallaxFactor: -120,
  },
  {
    item: MEDIA_CATALOG[5],
    leftPx: 1510,
    topPct: 50,
    widthClass: 'w-[260px] sm:w-[360px]',
    aspectClass: 'aspect-[16/10]',
    zIndex: 12,
    parallaxFactor: 140,
  },
  {
    item: MEDIA_CATALOG[6],
    leftPx: 1840,
    topPct: 15,
    widthClass: 'w-[220px] sm:w-[280px]',
    aspectClass: 'aspect-[3/4]',
    zIndex: 28,
    parallaxFactor: -100,
  },
  {
    item: MEDIA_CATALOG[7],
    leftPx: 2120,
    topPct: 45,
    widthClass: 'w-[260px] sm:w-[350px]',
    aspectClass: 'aspect-[4/3]',
    zIndex: 18,
    parallaxFactor: 95,
  },
  {
    item: MEDIA_CATALOG[8],
    leftPx: 2450,
    topPct: 20,
    widthClass: 'w-[280px] sm:w-[400px]',
    aspectClass: 'aspect-[16/9]',
    zIndex: 22,
    parallaxFactor: -110,
  },
  {
    item: MEDIA_CATALOG[9],
    leftPx: 2810,
    topPct: 46,
    widthClass: 'w-[260px] sm:w-[360px]',
    aspectClass: 'aspect-[16/9]',
    zIndex: 16,
    parallaxFactor: 70,
  },
];

interface ScatterCardProps {
  slot: ScatterSlot;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  isMobile: boolean;
  onSelect: (item: MediaItem) => void;
}

const ScatterCard: React.FC<ScatterCardProps> = ({
  slot,
  progress,
  reducedMotion,
  isMobile,
  onSelect,
}) => {
  const parallaxX = useTransform(
    progress,
    [0, 1],
    [0, reducedMotion ? 0 : slot.parallaxFactor]
  );

  const scaledLeft = isMobile ? slot.leftPx * 0.72 : slot.leftPx;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(slot.item)}
      aria-label={`Inspect ${slot.item.title}`}
      style={{
        left: `${scaledLeft}px`,
        top: `${slot.topPct}%`,
        zIndex: slot.zIndex,
        x: parallaxX,
      }}
      className={`group absolute ${slot.widthClass} ${slot.aspectClass} rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a] shadow-[0_24px_65px_rgba(0,0,0,0.9)] cursor-pointer text-left will-change-transform focus-visible:outline-2 focus-visible:outline-white`}
    >
      <ResilientImage
        src={slot.item.src}
        alt={slot.item.title}
        fallbackTitle={slot.item.title}
        fallbackGradient={slot.item.fallbackGradient}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <p className="text-xs font-medium text-white truncate">{slot.item.title}</p>
        <p className="text-[11px] text-white/60 truncate">
          {slot.item.category} <span aria-hidden="true">·</span> {slot.item.year}
        </p>
      </div>
    </motion.button>
  );
};

export const Section4ScatterGallery: React.FC<Section4ScatterGalleryProps> = ({
  onSelectMedia,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [vw, setVw] = useState(1440);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateWidth = () => setVw(window.innerWidth);
    updateWidth();
    window.addEventListener('resize', updateWidth);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onMq = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onMq);

    return () => {
      window.removeEventListener('resize', updateWidth);
      mq.removeEventListener('change', onMq);
    };
  }, []);

  const isMobile = vw < 768;
  const trackWidth = isMobile ? 2400 : 3340;
  const maxTranslate = Math.max(0, trackWidth - vw + (isMobile ? 40 : 120));

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  return (
    <section
      id="services"
      ref={containerRef}
      aria-label="Sideways Scatter Production Archive"
      className="relative w-full h-[255vh] bg-black"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black flex items-center">
        {/* Quiet Editorial Section Kicker */}
        <div className="absolute top-20 sm:top-24 left-6 sm:left-14 z-40 pointer-events-none">
          <p className="hud-text text-[11px] text-white/55 uppercase mb-1.5">
            Selected Works · Direction &amp; Cinematography
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white display-heading">
            Motion Archive
          </h2>
        </div>

        {/* Horizontal Parallax Scatter Track */}
        <motion.div
          style={{ x: trackX, width: `${trackWidth}px` }}
          className="relative h-[78vh] shrink-0 will-change-transform"
        >
          {SCATTER_SLOTS.map((slot) => (
            <ScatterCard
              key={slot.item.id}
              slot={slot}
              progress={smoothProgress}
              reducedMotion={prefersReducedMotion}
              isMobile={isMobile}
              onSelect={onSelectMedia}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
