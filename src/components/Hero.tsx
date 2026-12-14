import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import { CosmicLogoMark } from './Navbar';
import { StarfieldCanvas } from './StarfieldCanvas';
import { FrozenButton, FrozenCard } from './ui/frozen';

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const sublineRef = useRef<HTMLParagraphElement | null>(null);
  const ctaWrapRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);

  // Magnetic hover pull for desktop CTA button
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const smoothX = useSpring(btnX, { stiffness: 260, damping: 20, mass: 0.5 });
  const smoothY = useSpring(btnY, { stiffness: 260, damping: 20, mass: 0.5 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, scale: 0.88, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.65 }
      )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.11,
            ease: 'power4.out',
          },
          '-=0.3'
        )
        .fromTo(
          sublineRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.45'
        )
        .fromTo(
          ctaWrapRef.current,
          { opacity: 0, y: 16, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'back.out(1.4)' },
          '-=0.38'
        )
        .fromTo(
          scrollHintRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.25'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMagneticMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    btnX.set(Math.max(-9, Math.min(9, dx)));
    btnY.set(Math.max(-7, Math.min(7, dy)));
  };

  const resetMagnetic = () => {
    btnX.set(0);
    btnY.set(0);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-24 sm:px-8 sm:pt-28"
    >
      {/* Interactive HTML5 Canvas Starfield */}
      <StarfieldCanvas />

      {/* GPU-composited drifting aurora glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="aurora-orb-a absolute -top-28 left-1/2 h-[34rem] w-[34rem] -translate-x-[68%] rounded-full sm:h-[44rem] sm:w-[44rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(56, 189, 248, 0.05) 45%, transparent 72%)',
          }}
        />
        <div
          className="aurora-orb-b absolute -bottom-32 left-1/2 h-[32rem] w-[32rem] -translate-x-[25%] rounded-full sm:h-[42rem] sm:w-[42rem]"
          style={{
            background:
              'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, rgba(99, 102, 241, 0.06) 46%, transparent 72%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background: 'linear-gradient(to bottom, transparent, #04060d)',
          }}
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Step 1: Minimal glowing COSMIC wordmark badge in Frozen Glass */}
        <div ref={badgeRef} className="mb-7 sm:mb-8">
          <FrozenCard
            frost="medium"
            variant="pill"
            crystals={true}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 shadow-[0_0_32px_rgba(125,211,252,0.22)]"
          >
            <CosmicLogoMark className="relative z-10 h-4 w-4" />
            <span className="relative z-10 font-display text-xs font-semibold tracking-[0.28em] text-white">
              COSMIC
            </span>
          </FrozenCard>
        </div>

        {/* Step 2: Masked kinetic line-by-line headline */}
        <h1 className="font-display text-[2.45rem] font-bold leading-[1.04] tracking-tightest text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          <span className="block overflow-hidden py-0.5">
            <span ref={line1Ref} className="block will-change-transform">
              Cosmic&apos;s apps,
            </span>
          </span>
          <span className="block overflow-hidden py-0.5">
            <span
              ref={line2Ref}
              className="block bg-gradient-to-b from-white via-white to-sky-200/80 bg-clip-text text-transparent will-change-transform"
            >
              now yours.
            </span>
          </span>
        </h1>

        <p
          ref={sublineRef}
          className="mt-5 max-w-md text-base font-normal tracking-tight text-slate-300/85 sm:mt-6 sm:text-xl"
        >
          Fast, clean, built for every screen.
        </p>

        {/* Step 3: Rotating conic-gradient Frozen Glass CTA */}
        <div ref={ctaWrapRef} className="mt-9 sm:mt-11">
          <motion.div
            onPointerMove={handleMagneticMove}
            onPointerLeave={resetMagnetic}
            onPointerCancel={resetMagnetic}
            style={{ x: smoothX, y: smoothY }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="cosmic-conic-btn inline-flex rounded-full"
          >
            <FrozenButton
              frost="heavy"
              crystals={true}
              variant="pill"
              onClick={onGetStarted}
              className="group px-7 py-3.5 text-sm tracking-tight sm:px-8 sm:py-4 sm:text-base"
            >
              <span>Get Started</span>
              <ArrowDownRight className="h-4 w-4 text-sky-100 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-[18px] sm:w-[18px]" />
            </FrozenButton>
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom scroll indicator */}
      <div
        ref={scrollHintRef}
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:bottom-8"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-8 w-5 justify-center rounded-full border border-white/30 bg-sky-100/10 pt-1.5 backdrop-blur-md">
            <span className="scroll-indicator-dot h-1.5 w-1 rounded-full bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
