import React, { useEffect, useRef, useState } from 'react';
import { useScroll } from 'motion/react';
import { MediaItem, SPIRAL_CARDS } from '../data/mediaCatalog';
import { ResilientImage } from './ResilientImage';

interface Section1SpiralHeroProps {
  onSelectMedia: (item: MediaItem) => void;
  onScrollToPortfolio: () => void;
}

export const Section1SpiralHero: React.FC<Section1SpiralHeroProps> = ({
  onSelectMedia,
  onScrollToPortfolio,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const autoAngleRef = useRef(0);
  const smoothScrollRef = useRef(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateSpiral = () => {
      const targetScroll = scrollYProgress.get();
      smoothScrollRef.current += (targetScroll - smoothScrollRef.current) * 0.1;

      if (!prefersReducedMotion) {
        autoAngleRef.current += 0.14;
      }

      const vw = window.innerWidth;
      const isMobile = vw < 768;
      const radius = isMobile ? 195 : Math.min(440, vw * 0.31);
      const scrollRotation = prefersReducedMotion ? 0 : smoothScrollRef.current * 240;
      const baseTiltX = prefersReducedMotion ? -3 : -5 + smoothScrollRef.current * 12;
      const yStep = isMobile ? 36 : 52;
      const total = SPIRAL_CARDS.length;

      if (stageRef.current) {
        stageRef.current.style.transform = `rotateX(${baseTiltX.toFixed(2)}deg)`;
      }

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const cardAngle = i * (360 / 10) + autoAngleRef.current + scrollRotation;
        const rad = (cardAngle * Math.PI) / 180;
        const depth = Math.cos(rad); // -1 (back) to 1 (front)

        // Helical vertical progression that gently unwinds on scroll
        const unwindFactor = 1 + smoothScrollRef.current * 0.45;
        const yOffset = (i - (total - 1) / 2) * yStep * unwindFactor;

        el.style.transform = `translate3d(-50%, -50%, 0) rotateY(${cardAngle.toFixed(
          2
        )}deg) translate3d(0px, ${yOffset.toFixed(1)}px, ${radius.toFixed(1)}px)`;

        // Front cards are crisp; rear cards recede smoothly into the dark void
        const opacity = 0.28 + ((depth + 1) / 2) * 0.72;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round((depth + 1) * 50));
      }

      rafId = requestAnimationFrame(updateSpiral);
    };

    rafId = requestAnimationFrame(updateSpiral);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, scrollYProgress]);

  return (
    <section
      id="home"
      ref={containerRef}
      aria-label="3D Editorial Spiral Showcase"
      className="relative w-full h-[165vh] bg-black"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-black">
        {/* Subtle radial depth vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.92) 72%, #000000 100%)',
          }}
        />

        {/* 3D Perspective Spiral Stage */}
        <div className="perspective-stage relative w-full h-full flex items-center justify-center">
          <div
            ref={stageRef}
            className="preserve-3d relative w-full h-full flex items-center justify-center"
          >
            {SPIRAL_CARDS.map((card, index) => (
              <button
                key={card.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                type="button"
                onClick={() => onSelectMedia(card)}
                aria-label={`View ${card.title}`}
                className="group absolute top-1/2 left-1/2 w-[155px] h-[215px] sm:w-[210px] sm:h-[285px] md:w-[235px] md:h-[315px] rounded-[16px] overflow-hidden border border-white/15 bg-[#0a0a0a] shadow-[0_24px_60px_rgba(0,0,0,0.85)] cursor-pointer focus-visible:outline-2 focus-visible:outline-white will-change-transform"
              >
                <ResilientImage
                  src={card.src}
                  alt={card.title}
                  fallbackTitle={card.title}
                  fallbackGradient={card.fallbackGradient}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-left">
                  <p className="text-xs font-medium text-white truncate">
                    {card.title}
                  </p>
                  <p className="text-[11px] text-white/60 truncate">
                    {card.client}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Studio Descriptor & Scroll Affordance */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-center pointer-events-auto">
          <p className="hud-text text-[11px] text-white/60 uppercase">
            Renemi Studio · Motion &amp; Still
          </p>
          <button
            type="button"
            onClick={onScrollToPortfolio}
            className="px-4 py-1.5 rounded-full text-xs text-white/75 hover:text-white border border-white/15 bg-black/50 backdrop-blur-md transition-colors duration-200 cursor-pointer"
          >
            Enter Viewfinder
          </button>
        </div>
      </div>
    </section>
  );
};
