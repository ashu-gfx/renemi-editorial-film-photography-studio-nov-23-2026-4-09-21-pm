import React, { useEffect, useMemo, useRef, useState } from 'react';
import Matter from 'matter-js';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { MEDIA_CATALOG, MediaItem } from '../data/mediaCatalog';
import { CameraLogo } from './CameraLogo';
import { ResilientImage } from './ResilientImage';

interface Section3PhysicsBubblesProps {
  onSelectMedia: (item: MediaItem) => void;
}

const STATEMENT_LINES = [
  ['Where', 'Moments'],
  ['Become'],
  ['Living', 'Frames.'],
];

interface ScrubWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reducedMotion: boolean;
}

const ScrubWord: React.FC<ScrubWordProps> = ({
  word,
  progress,
  range,
  reducedMotion,
}) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const y = useTransform(progress, range, [26, 0]);

  if (reducedMotion) {
    return <span className="inline-block mr-[0.26em]">{word}</span>;
  }

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block mr-[0.26em] will-change-transform"
    >
      {word}
    </motion.span>
  );
};

interface BubbleConfig {
  item: MediaItem;
  radius: number;
  homeAngle: number;
  homeRingFactor: number;
}

export const Section3PhysicsBubbles: React.FC<Section3PhysicsBubblesProps> = ({
  onSelectMedia,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bubbleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bodiesRef = useRef<Matter.Body[]>([]);
  const dragStateRef = useRef<{
    index: number;
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    vx: number;
    vy: number;
    movedDist: number;
  } | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onMq = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('resize', check);
      mq.removeEventListener('change', onMq);
    };
  }, []);

  const bubbles: BubbleConfig[] = useMemo(() => {
    const count = isMobile ? 6 : 10;
    const baseRadii = isMobile
      ? [34, 40, 32, 38, 34, 36]
      : [48, 58, 44, 62, 50, 56, 46, 54, 42, 60];
    return MEDIA_CATALOG.slice(0, count).map((item, idx) => ({
      item,
      radius: baseRadii[idx % baseRadii.length],
      homeAngle: (idx / count) * Math.PI * 2 - Math.PI / 2,
      homeRingFactor: idx % 2 === 0 ? 0.36 : 0.43,
    }));
  }, [isMobile]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const getBounds = () => ({
      width: stage.clientWidth || window.innerWidth,
      height: stage.clientHeight || window.innerHeight,
    });

    const { width, height } = getBounds();
    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0, scale: 0 },
    });

    // Invisible walls & center text collider
    const wallThickness = 80;
    const centerRadius = Math.min(width, height) * (isMobile ? 0.21 : 0.23);

    let walls: Matter.Body[] = [];
    const buildStaticColliders = (w: number, h: number) => {
      const cR = Math.min(w, h) * (w < 768 ? 0.21 : 0.23);
      return [
        Matter.Bodies.rectangle(w / 2, -wallThickness / 2, w + 200, wallThickness, {
          isStatic: true,
          restitution: 0.85,
        }),
        Matter.Bodies.rectangle(w / 2, h + wallThickness / 2, w + 200, wallThickness, {
          isStatic: true,
          restitution: 0.85,
        }),
        Matter.Bodies.rectangle(-wallThickness / 2, h / 2, wallThickness, h + 200, {
          isStatic: true,
          restitution: 0.85,
        }),
        Matter.Bodies.rectangle(w + wallThickness / 2, h / 2, wallThickness, h + 200, {
          isStatic: true,
          restitution: 0.85,
        }),
        Matter.Bodies.circle(w / 2, h / 2, cR, {
          isStatic: true,
          restitution: 0.9,
        }),
      ];
    };

    walls = buildStaticColliders(width, height);
    Matter.Composite.add(engine.world, walls);

    // Bubble bodies positioned around the text ring
    const bodies = bubbles.map((b) => {
      const rx = Math.max(centerRadius + b.radius + 32, width * b.homeRingFactor);
      const ry = Math.max(centerRadius + b.radius + 24, height * b.homeRingFactor);
      const x = Math.max(
        b.radius + 16,
        Math.min(width - b.radius - 16, width / 2 + Math.cos(b.homeAngle) * rx)
      );
      const y = Math.max(
        b.radius + 16,
        Math.min(height - b.radius - 16, height / 2 + Math.sin(b.homeAngle) * ry)
      );

      return Matter.Bodies.circle(x, y, b.radius, {
        restitution: 0.84,
        friction: 0.02,
        frictionAir: 0.022,
        density: 0.002,
      });
    });

    bodiesRef.current = bodies;
    Matter.Composite.add(engine.world, bodies);

    const handleResize = () => {
      const next = getBounds();
      Matter.Composite.remove(engine.world, walls);
      walls = buildStaticColliders(next.width, next.height);
      Matter.Composite.add(engine.world, walls);
    };
    window.addEventListener('resize', handleResize);

    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      const body = bodiesRef.current[drag.index];
      const stageRect = stageRef.current?.getBoundingClientRect();
      if (!body || !stageRect) return;

      const x = e.clientX - stageRect.left;
      const y = e.clientY - stageRect.top;
      const dx = x - drag.lastX;
      const dy = y - drag.lastY;

      drag.movedDist += Math.hypot(dx, dy);
      drag.vx = dx * 0.65;
      drag.vy = dy * 0.65;
      drag.lastX = x;
      drag.lastY = y;

      const r = bubbles[drag.index].radius;
      const clampedX = Math.max(r, Math.min(stageRect.width - r, x));
      const clampedY = Math.max(r, Math.min(stageRect.height - r, y));

      Matter.Body.setPosition(body, { x: clampedX, y: clampedY });
      Matter.Body.setVelocity(body, { x: 0, y: 0 });
    };

    const handlePointerUp = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      const body = bodiesRef.current[drag.index];
      if (body) {
        if (drag.movedDist < 6) {
          onSelectMedia(bubbles[drag.index].item);
        } else {
          Matter.Body.setVelocity(body, {
            x: Math.max(-22, Math.min(22, drag.vx)),
            y: Math.max(-22, Math.min(22, drag.vy)),
          });
        }
      }
      dragStateRef.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    let rafId = 0;
    let t = 0;

    const step = () => {
      t += 0.016;
      const bounds = getBounds();

      for (let i = 0; i < bodies.length; i++) {
        const body = bodies[i];
        const cfg = bubbles[i];
        if (dragStateRef.current?.index === i) continue;

        if (!prefersReducedMotion) {
          const rx = Math.max(160, bounds.width * cfg.homeRingFactor);
          const ry = Math.max(150, bounds.height * cfg.homeRingFactor);
          const targetX =
            bounds.width / 2 +
            Math.cos(cfg.homeAngle + Math.sin(t * 0.4 + i) * 0.14) * rx;
          const targetY =
            bounds.height / 2 +
            Math.sin(cfg.homeAngle + Math.cos(t * 0.35 + i) * 0.14) * ry;

          Matter.Body.applyForce(body, body.position, {
            x: (targetX - body.position.x) * 0.000018,
            y: (targetY - body.position.y) * 0.000018,
          });
        }
      }

      Matter.Engine.update(engine, 16.666);

      for (let i = 0; i < bodies.length; i++) {
        const el = bubbleRefs.current[i];
        const body = bodies[i];
        const r = bubbles[i].radius;
        if (el) {
          el.style.transform = `translate3d(${(body.position.x - r).toFixed(1)}px, ${(
            body.position.y - r
          ).toFixed(1)}px, 0)`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      Matter.Engine.clear(engine);
    };
  }, [bubbles, isMobile, onSelectMedia, prefersReducedMotion]);

  const handleBubblePointerDown = (
    index: number,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    e.preventDefault();
    const stageRect = stageRef.current?.getBoundingClientRect();
    if (!stageRect) return;
    const x = e.clientX - stageRect.left;
    const y = e.clientY - stageRect.top;

    dragStateRef.current = {
      index,
      pointerId: e.pointerId,
      startX: x,
      startY: y,
      lastX: x,
      lastY: y,
      vx: 0,
      vy: 0,
      movedDist: 0,
    };
  };

  let wordCounter = 0;
  const totalWords = STATEMENT_LINES.reduce((sum, line) => sum + line.length, 0);

  return (
    <section
      id="about"
      ref={containerRef}
      aria-label="Agency Philosophy and Interactive Photo Bubbles"
      className="relative w-full h-[200vh] bg-black"
    >
      <div
        ref={stageRef}
        className="sticky top-0 w-full h-screen overflow-hidden bg-black flex flex-col items-center justify-center"
      >
        {/* Centered Scrubbed Typography */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pointer-events-none select-none">
          <h2 className="text-[clamp(2.6rem,7.2vw,6.25rem)] font-semibold text-white display-heading">
            {STATEMENT_LINES.map((line, lineIdx) => (
              <span key={lineIdx} className="block">
                {line.map((word) => {
                  const start = (wordCounter / totalWords) * 0.55 + 0.08;
                  const end = Math.min(0.95, start + 0.25);
                  wordCounter += 1;
                  return (
                    <ScrubWord
                      key={`${lineIdx}-${word}`}
                      word={word}
                      progress={scrollYProgress}
                      range={[start, end]}
                      reducedMotion={prefersReducedMotion}
                    />
                  );
                })}
              </span>
            ))}
          </h2>
          <p className="mt-5 hud-text text-[11px] text-white/45 uppercase">
            Drag or flick any frame
          </p>
        </div>

        {/* Draggable 2D Physics Bubbles */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {bubbles.map((b, idx) => (
            <div
              key={b.item.id}
              ref={(el) => {
                bubbleRefs.current[idx] = el;
              }}
              onPointerDown={(e) => handleBubblePointerDown(idx, e)}
              role="button"
              tabIndex={0}
              aria-label={`Drag or inspect ${b.item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectMedia(b.item);
                }
              }}
              style={{
                width: `${b.radius * 2}px`,
                height: `${b.radius * 2}px`,
              }}
              className="pointer-events-auto absolute top-0 left-0 rounded-full overflow-hidden border border-white/20 bg-[#0d0d0d] shadow-[0_14px_38px_rgba(0,0,0,0.85)] cursor-grab active:cursor-grabbing touch-none select-none will-change-transform hover:border-white/50 transition-[border-color] duration-200 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ResilientImage
                src={b.item.src}
                alt={b.item.title}
                fallbackTitle={b.item.title}
                fallbackGradient={b.item.fallbackGradient}
                draggable={false}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>
          ))}
        </div>

        {/* Bottom Centered Camera/Controller Accent */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 text-white/80 pointer-events-none">
          <CameraLogo className="w-6 h-5" />
        </div>
      </div>
    </section>
  );
};
