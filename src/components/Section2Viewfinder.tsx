import React, { useEffect, useRef, useState } from 'react';
import { useScroll } from 'motion/react';
import { VIEWFINDER_HERO_SRC } from '../data/mediaCatalog';
import { ResilientImage } from './ResilientImage';
import { HorizontalRuler } from './ViewportRulers';

export const Section2Viewfinder: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sharpLayerRef = useRef<HTMLDivElement>(null);
  const bracketBoxRef = useRef<HTMLDivElement>(null);
  const crosshairRef = useRef<HTMLDivElement>(null);

  const targetPosRef = useRef({ x: 0.5, y: 0.5 });
  const currentPosRef = useRef({ x: 0.5, y: 0.5 });
  const smoothScrollRef = useRef(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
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

    const tick = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;

      const rawScroll = scrollYProgress.get();
      // Expand smoothly to full screen by 78% scroll through section
      const expandProgress = Math.min(1, Math.max(0, rawScroll / 0.78));
      const easedExpand = 1 - Math.pow(1 - expandProgress, 3);
      smoothScrollRef.current += (easedExpand - smoothScrollRef.current) * 0.16;

      const lerpSpeed = prefersReducedMotion ? 1 : 0.12;
      currentPosRef.current.x +=
        (targetPosRef.current.x - currentPosRef.current.x) * lerpSpeed;
      currentPosRef.current.y +=
        (targetPosRef.current.y - currentPosRef.current.y) * lerpSpeed;

      const baseW = isMobile ? Math.min(250, vw * 0.68) : Math.min(390, vw * 0.34);
      const baseH = isMobile ? 175 : Math.min(265, vh * 0.36);

      const p = smoothScrollRef.current;
      const boxW = baseW + (vw - baseW) * p;
      const boxH = baseH + (vh - baseH) * p;

      // Interpolate center toward viewport center as box expands to 100vw x 100vh
      const cursorCenterX =
        currentPosRef.current.x * vw * (1 - p) + (vw / 2) * p;
      const cursorCenterY =
        currentPosRef.current.y * vh * (1 - p) + (vh / 2) * p;

      const halfW = boxW / 2;
      const halfH = boxH / 2;

      const clampedCenterX = Math.max(halfW, Math.min(vw - halfW, cursorCenterX));
      const clampedCenterY = Math.max(halfH, Math.min(vh - halfH, cursorCenterY));

      const left = clampedCenterX - halfW;
      const top = clampedCenterY - halfH;
      const right = vw - (clampedCenterX + halfW);
      const bottom = vh - (clampedCenterY + halfH);

      if (sharpLayerRef.current) {
        const radius = Math.max(0, 6 * (1 - p));
        sharpLayerRef.current.style.clipPath = `inset(${top.toFixed(1)}px ${right.toFixed(
          1
        )}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round ${radius.toFixed(1)}px)`;
      }

      if (bracketBoxRef.current) {
        bracketBoxRef.current.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(
          1
        )}px, 0)`;
        bracketBoxRef.current.style.width = `${boxW.toFixed(1)}px`;
        bracketBoxRef.current.style.height = `${boxH.toFixed(1)}px`;
        bracketBoxRef.current.style.opacity = `${Math.max(0, 1 - p * 1.15).toFixed(3)}`;
      }

      if (crosshairRef.current) {
        crosshairRef.current.style.opacity = `${Math.max(0, 1 - p * 1.4).toFixed(3)}`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, scrollYProgress]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetPosRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
  };

  return (
    <section
      id="portfolio"
      ref={containerRef}
      aria-label="Interactive Camera Viewfinder"
      className="relative w-full h-[220vh] bg-black"
    >
      <div
        onPointerMove={handlePointerMove}
        className="sticky top-0 w-full h-screen overflow-hidden bg-black touch-pan-y select-none"
      >
        {/* Background Blurred Layer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
        >
          <ResilientImage
            src={VIEWFINDER_HERO_SRC}
            alt="Blurred background frame"
            fallbackGradient="linear-gradient(145deg, #1b1510 0%, #050505 100%)"
            loading="eager"
            className="w-full h-full object-cover scale-[1.06]"
            style={{
              filter: 'blur(18px) brightness(0.45)',
            }}
          />
        </div>

        {/* Sharp Cursor-Clipped Viewfinder Layer */}
        <div
          ref={sharpLayerRef}
          className="absolute inset-0 will-change-[clip-path]"
          style={{
            clipPath: 'inset(30% 35% 30% 35% round 6px)',
          }}
        >
          <ResilientImage
            src={VIEWFINDER_HERO_SRC}
            alt="Editorial couple standing in warm golden dusk light under a brutalist concrete arcade"
            fallbackTitle="Where Love Becomes Art."
            fallbackGradient="linear-gradient(145deg, #241b12 0%, #070605 100%)"
            loading="eager"
            className="w-full h-full object-cover"
          />
          {/* Subtle readability scrim at center */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/55"
          />
        </div>

        {/* Outer Viewport Corner L-Brackets */}
        <div
          aria-hidden="true"
          className="absolute inset-5 sm:inset-8 pointer-events-none z-20"
        >
          <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-white/45" />
          <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-white/45" />
          <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-white/45" />
          <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-white/45" />
        </div>

        {/* Interactive Viewfinder Frame Brackets + Crosshair */}
        <div
          ref={bracketBoxRef}
          aria-hidden="true"
          className="absolute top-0 left-0 pointer-events-none z-20 will-change-transform"
        >
          <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-white" />
          <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-white" />
          <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-white" />
          <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-white" />

          <div
            ref={crosshairRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center"
          >
            <span className="absolute w-3.5 h-[1.5px] bg-white/90" />
            <span className="absolute h-3.5 w-[1.5px] bg-white/90" />
          </div>
        </div>

        {/* Camera HUD Telemetry Overlay */}
        <div className="relative z-30 w-full h-full pointer-events-none flex flex-col justify-between p-7 sm:p-11 md:px-16">
          <div className="h-10" />

          {/* Middle Row: Left ISO, Center Copy, Right AWB */}
          <div className="relative flex items-center justify-center w-full">
            <span className="hidden sm:block absolute left-0 hud-text text-[11px] text-white/70">
              ISO 100
            </span>

            <div className="max-w-3xl mx-auto text-center px-4">
              <p className="hud-text text-[11px] sm:text-xs text-white/80 uppercase mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                PHOTOGRAPHER &amp; VIDEOGRAPHER
              </p>
              <h2 className="text-[clamp(2.4rem,6vw,5.25rem)] font-semibold text-white display-heading drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)]">
                Where Love Becomes Art.
              </h2>
            </div>

            <span className="hidden sm:flex items-center gap-2 absolute right-0 hud-text text-[11px] text-white/70">
              AWB <span className="inline-block w-1.5 h-1.5 rounded-full bg-white/85" />
            </span>
          </div>

          {/* Bottom HUD Row & Horizontal Ruler */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between hud-text text-[11px] text-white/75">
              <span>1/100&nbsp;&nbsp;&nbsp;F2.8</span>
              <span className="sm:hidden">ISO 100 · AWB</span>
            </div>
            <HorizontalRuler />
          </div>
        </div>
      </div>
    </section>
  );
};
