import { Fragment, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

function Word({
  word,
  index,
  count,
  progress,
  reducedMotion,
}: {
  word: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const opacity = useTransform(progress, [index / count, (index + 1) / count], [0.18, 1]);
  return <motion.span aria-hidden="true" style={{ opacity: reducedMotion ? 1 : opacity }}>{word}</motion.span>;
}

export default function WordsReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.35'],
  });
  const words = text.split(/\s+/);

  return <p ref={ref} aria-label={text} className={className}>
    {words.map((word, index) => <Fragment key={`${index}-${word}`}>
      <Word word={word} index={index} count={words.length} progress={scrollYProgress} reducedMotion={shouldReduceMotion} />
      {index < words.length - 1 ? ' ' : null}
    </Fragment>)}
  </p>;
}
