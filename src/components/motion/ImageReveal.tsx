import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { revealViewport } from './Reveal';

const revealEase = [0.22, 1, 0.36, 1] as const;

export default function ImageReveal({
  children,
  className,
  direction,
}: {
  children: ReactNode;
  className?: string;
  direction: 'left' | 'right';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, revealViewport);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const driftX = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'left' ? ['6%', '-6%'] : ['-6%', '6%'],
  );
  const duration = shouldReduceMotion ? 0 : isInView ? 0.9 : 0.1;

  return <motion.div
    ref={ref}
    className={`relative overflow-hidden ${className ?? ''}`}
    initial={shouldReduceMotion ? false : { clipPath: 'inset(10%)' }}
    animate={{ clipPath: shouldReduceMotion || isInView ? 'inset(0%)' : 'inset(10%)' }}
    transition={{ duration, ease: revealEase }}
  >
    <motion.div
      className="absolute -inset-[8%]"
      style={{ x: shouldReduceMotion ? 0 : driftX }}
      initial={shouldReduceMotion ? false : { scale: 1.15 }}
      animate={{ scale: shouldReduceMotion || isInView ? 1 : 1.15 }}
      transition={{ duration, ease: revealEase }}
    >{children}</motion.div>
  </motion.div>;
}
