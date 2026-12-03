import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react';

const revealEase = [0.22, 1, 0.36, 1] as const;
export const revealViewport = { once: false, amount: 0.3, margin: '0px 0px -10% 0px' } as const;

function fadeVariants(heading: boolean, delay: number, reducedMotion: boolean): Variants {
  return {
    hidden: {
      opacity: reducedMotion ? 1 : 0,
      y: reducedMotion ? 0 : 28,
      ...(heading ? { filter: reducedMotion ? 'blur(0px)' : 'blur(8px)' } : {}),
      transition: { duration: reducedMotion ? 0 : 0.1, ease: revealEase },
    },
    visible: {
      opacity: 1,
      y: 0,
      ...(heading ? { filter: 'blur(0px)' } : {}),
      transition: { duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : delay, ease: revealEase },
    },
  };
}

export default function Reveal({
  children,
  className,
  delay = 0,
  heading = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  heading?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, revealViewport);
  const shouldReduceMotion = useReducedMotion() ?? false;

  return <motion.div
    ref={ref}
    className={className}
    initial={shouldReduceMotion ? false : 'hidden'}
    animate={shouldReduceMotion || isInView ? 'visible' : 'hidden'}
    variants={fadeVariants(heading, delay, shouldReduceMotion)}
  >{children}</motion.div>;
}

export function RevealGroup({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, revealViewport);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const variants: Variants = {
    hidden: { transition: { staggerChildren: 0 } },
    visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
  };

  return <motion.div
    ref={ref}
    className={className}
    initial={shouldReduceMotion ? false : 'hidden'}
    animate={shouldReduceMotion || isInView ? 'visible' : 'hidden'}
    variants={variants}
  >{children}</motion.div>;
}

export function RevealItem({
  children,
  className,
  heading = false,
}: {
  children: ReactNode;
  className?: string;
  heading?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  return <motion.div className={className} variants={fadeVariants(heading, 0, shouldReduceMotion)}>{children}</motion.div>;
}

export function RevealDivider({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, revealViewport);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const variants: Variants = {
    hidden: { scaleX: 0, transition: { duration: 0.1, ease: revealEase } },
    visible: { scaleX: 1, transition: { duration: shouldReduceMotion ? 0 : 0.9, ease: revealEase } },
  };

  return <motion.span
    ref={ref}
    aria-hidden="true"
    className={className}
    style={{ transformOrigin: 'left' }}
    initial={shouldReduceMotion ? false : 'hidden'}
    animate={shouldReduceMotion || isInView ? 'visible' : 'hidden'}
    variants={variants}
  />;
}
