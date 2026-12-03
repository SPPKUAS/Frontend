import { useEffect, useState } from 'react';
import type { MotionValue } from 'motion/react';
import { motion, useTransform } from 'motion/react';
import { cx, Photo } from '../../lib/ui';

export default function Banner({ progress, shouldReduceMotion, active, onEnter }: {
  progress: MotionValue<number>;
  shouldReduceMotion: boolean;
  active: boolean;
  onEnter: () => void;
}) {
  const [playEntrance, setPlayEntrance] = useState(active && !shouldReduceMotion);
  useEffect(() => {
    if (!active) setPlayEntrance(false);
  }, [active]);
  const photoScale = useTransform(progress, [0, 1], [1, 1.06]);
  const overlayOpacity = useTransform(progress, [0, 1], [0, 0.45]);
  const contentY = useTransform(progress, [0, 1], ['0%', '-12%']);
  const contentOpacity = useTransform(progress, [0, 0.6, 1], [1, 1, 0]);
  const entranceActive = playEntrance && active && !shouldReduceMotion;
  const ease = [0.22, 1, 0.36, 1] as const;

  return <section aria-label="Pengantar masuk" className={cx(`${shouldReduceMotion ? 'relative' : 'sticky top-[var(--header-height)]'} z-0 isolate flex h-[calc(100svh_-_var(--header-height)_-_72px)] items-center justify-center overflow-hidden px-6 text-center`, !active && 'hidden')}>
    <motion.div
      className="absolute inset-0 -z-20"
      style={shouldReduceMotion ? undefined : { scale: photoScale }}
    >
      <motion.div
        className="h-full w-full"
        initial={entranceActive ? { scale: 1.14 } : false}
        animate={{ scale: 1 }}
        transition={entranceActive ? { duration: 1.6, ease } : undefined}
      >
        <Photo src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=85" alt="Foto placeholder lanskap alam dengan cahaya matahari lembut" className="h-full w-full object-cover" />
      </motion.div>
    </motion.div>
    <div className="absolute inset-0 -z-10 bg-[#153a29]/65" />
    <motion.div aria-hidden="true" className="absolute inset-0 bg-black" style={{ opacity: shouldReduceMotion ? 0 : overlayOpacity }} />
    <motion.div
      aria-hidden="true"
      className="absolute inset-0 bg-black"
      initial={entranceActive ? { opacity: 0.55 } : false}
      animate={{ opacity: 0 }}
      transition={entranceActive ? { duration: 1.2, ease } : undefined}
    />
    <motion.div className="relative z-10 px-4" style={shouldReduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}>
      <h1 aria-label="Kenali Lahanmu" className="font-display text-[clamp(2.25rem,4.6vw,5.5rem)] font-light uppercase leading-[0.95] tracking-[-0.04em] text-[#f8f8f1]">
        <span aria-hidden="true" className="block overflow-hidden">
          <motion.span className="block" initial={entranceActive ? { y: '100%' } : false} animate={{ y: 0 }} transition={entranceActive ? { duration: 0.9, delay: 0.15, ease } : undefined}>KENALI</motion.span>
        </span>
        <span aria-hidden="true" className="block overflow-hidden">
          <motion.span className="block" initial={entranceActive ? { y: '100%' } : false} animate={{ y: 0 }} transition={entranceActive ? { duration: 0.9, delay: 0.27, ease } : undefined}>LAHANMU</motion.span>
        </span>
      </h1>
      <motion.p
        className="mt-5 text-base font-sans text-[#f8f8f1]"
        initial={entranceActive ? { opacity: 0, y: 16 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={entranceActive ? { duration: 0.7, delay: 0.7, ease } : undefined}
      ></motion.p>
    </motion.div>
    <motion.button
      type="button"
      onClick={onEnter}
      className="absolute bottom-4 left-1/2 z-10 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 whitespace-nowrap text-sm text-[#f8f8f1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f8f1]"
      initial={entranceActive ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={entranceActive ? { duration: 0.5, delay: 1.3, ease } : undefined}
    >
      Gulir untuk masuk
      <motion.svg
        aria-hidden="true"
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={entranceActive ? { y: [0, 6, 0] } : { y: 0 }}
        transition={entranceActive ? { duration: 1.6, delay: 1.8, repeat: Infinity, ease: 'easeInOut' } : undefined}
      ><path d="M12 4v16m-7-7 7 7 7-7" /></motion.svg>
    </motion.button>
  </section>;
}
