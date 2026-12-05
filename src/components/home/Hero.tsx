import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { Icon } from '../../lib/ui';

export default function Hero({ start, hasAccount, go }: {
  start: () => void;
  hasAccount: boolean;
  go: (page: 'history' | 'login') => void;
}) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [isCompact, setIsCompact] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  const cueIsInView = useInView(cueRef);
  const [pageIsVisible, setPageIsVisible] = useState(true);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, bounce: 0 });
  const photoY = useTransform(smoothProgress, [0, 1], ['0%', isCompact ? '9%' : '18%']);
  const photoScale = useTransform(smoothProgress, [0, 1], [1, isCompact ? 1.03 : 1.06]);
  const overlayOpacity = useTransform(smoothProgress, [0, 1], [0, 0.45]);
  const headingY = useTransform(smoothProgress, [0, 1], ['0%', isCompact ? '-6%' : '-12%']);
  const headingOpacity = useTransform(smoothProgress, [0, 0.6, 1], [1, 1, 0]);
  const controlsOpacity = useTransform(smoothProgress, [0, 0.5, 1], [1, 0, 0]);
  const arrowIsActive = !shouldReduceMotion && cueIsInView && pageIsVisible;

  useEffect(() => {
    const breakpoint = window.matchMedia('(max-width: 767px)');
    const updateCompactMode = () => setIsCompact(breakpoint.matches);
    updateCompactMode();
    breakpoint.addEventListener('change', updateCompactMode);
    return () => breakpoint.removeEventListener('change', updateCompactMode);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setPageIsVisible(document.visibilityState === 'visible');
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  const scrollToSteps = () => {
    document.getElementById('cara-kerja')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return <>
    <div ref={heroRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[calc(100svh_-_var(--header-height))]" />
    <section className={`${shouldReduceMotion ? 'relative' : 'sticky top-[var(--header-height)]'} z-0 isolate flex h-[calc(100svh_-_var(--header-height))] w-full flex-col overflow-hidden bg-[#10281f]`}>
    <div className="absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-0" style={shouldReduceMotion ? undefined : { y: photoY, scale: photoScale }}>
        <motion.video
          src="/hero.mp4"          
          poster="/hero-pesisir.avif"
          autoPlay={!shouldReduceMotion}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover"
          initial={shouldReduceMotion ? false : { scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>
    </div>
    <div aria-hidden="true" className="absolute inset-0 bg-black/10 [background-image:linear-gradient(to_right,rgba(0,0,0,0.5)_0%,transparent_55%),linear-gradient(to_top,rgba(0,0,0,0.5)_0%,transparent_35%),linear-gradient(to_bottom,rgba(0,0,0,0.85)_0%,transparent_45%)]" />
    <motion.div aria-hidden="true" className="absolute inset-0 bg-black" style={{ opacity: shouldReduceMotion ? 0 : overlayOpacity }} />
    <div className="relative z-10 flex flex-1 flex-col px-[2.1vw] pt-[50px]">
      <motion.h1
        aria-label="SISTEM PAKAR"
        className="w-full max-w-none text-left font-display text-[clamp(3rem,6.2vw,8rem)] font-light uppercase leading-[0.9] tracking-[-0.02em] text-[#f8f8f1] [font-synthesis:none] [text-rendering:optimizeLegibility] md:whitespace-nowrap"
        style={shouldReduceMotion ? undefined : { y: headingY, opacity: headingOpacity }}
      >
        <motion.span
          className="block overflow-hidden md:inline-block md:align-bottom"
          initial={shouldReduceMotion ? false : { y: '100%', filter: 'blur(8px)' }}
          animate={{ y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.62, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block">SISTEM</span>
        </motion.span>{' '}
        <motion.span
          className="block overflow-hidden whitespace-nowrap md:inline-block md:align-bottom"
          initial={shouldReduceMotion ? false : { y: '100%', filter: 'blur(8px)' }}
          animate={{ y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.62, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block">PAKAR</span>
        </motion.span>
      </motion.h1>
      <motion.div className="absolute bottom-16 left-[2.1vw] right-[2.1vw] flex flex-col gap-6 md:bottom-12 md:left-[18%] md:right-auto lg:left-[31.5%]" style={{ opacity: shouldReduceMotion ? 1 : controlsOpacity }}>
        <motion.p
          className="max-w-[14ch] text-balance font-display text-[clamp(1.75rem,2.8vw,3.5rem)] font-light leading-none tracking-[-0.02em] text-[#f8f8f1]"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        ><span className="block whitespace-nowrap">Diagnosis lahan pertanian</span></motion.p>
        <div className="flex w-full flex-col gap-[10px] md:w-auto md:flex-row">
          <motion.button
            type="button"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#234e3c] px-5 text-[13px] font-medium text-[#f8f8f1] transition-colors duration-200 hover:bg-[#2f604b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f8f1] md:h-[60px] md:min-h-0 md:w-[clamp(200px,17.4vw,250px)]"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.88, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => start()}
          >Mulai Konsultasi</motion.button>
          <motion.button
            type="button"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 border border-dashed border-[#f8f8f1]/80 bg-transparent px-5 text-[13px] font-medium text-[#f8f8f1] transition-colors duration-200 hover:border-[#f8f8f1] hover:bg-[#f8f8f1]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f8f1] md:h-[60px] md:min-h-0 md:w-[clamp(200px,17.4vw,250px)]"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.96, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => go(hasAccount ? 'history' : 'login')}
          >Lihat Hasil</motion.button>
        </div>
      </motion.div>
      <motion.button
        ref={cueRef}
        type="button"
        className="absolute bottom-0 right-[2.1vw] inline-flex min-h-12 w-fit items-center gap-3 text-sm text-[#f8f8f1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f8f1]"
        style={{ opacity: shouldReduceMotion ? 1 : controlsOpacity }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        onClick={scrollToSteps}
      >
        <span>Gulir untuk menjelajah</span>
        <motion.svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={arrowIsActive ? { y: [0, 4, 0] } : { y: 0 }}
          transition={arrowIsActive ? { duration: 1.4, delay: 1.48, repeat: Infinity, ease: 'easeInOut' } : undefined}
        ><path d="M12 4v16m-7-7 7 7 7-7" /></motion.svg>
      </motion.button>
    </div>
    </section>
  </>;
}
