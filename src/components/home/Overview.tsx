import { motion, useReducedMotion } from 'motion/react';

export default function Overview() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const revealInitial = shouldReduceMotion ? false : 'hidden';
  const revealTarget = shouldReduceMotion ? undefined : 'visible';
  const revealEase: [number, number, number, number] = [0.16, 1, 0.3, 1];
  const revealVariants = {
    hidden: { opacity: 0.35, y: 14, filter: 'blur(8px)', transition: { duration: 0.1 } },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.62, delay, ease: revealEase },
    }),
  };
  const revealViewport = { once: false, amount: 0.3, margin: '0px 0px -10% 0px' };

  return <section className="mx-auto max-w-[680px] px-6 py-[120px] text-center lg:py-40">
    <motion.h2 className="mb-8 text-sm tracking-[0.15em] text-[#5d7058]" initial={revealInitial} whileInView={revealTarget} variants={revealVariants} custom={0} viewport={revealViewport}>ringkasan sistem</motion.h2>
    <motion.p className="font-serif text-[27px] leading-relaxed md:text-[32px]" initial={revealInitial} whileInView={revealTarget} variants={revealVariants} custom={0.12} viewport={revealViewport}>Di balik pasir, angin, dan air laut, ada potensi yang layak dipahami. Kami membantu Anda mendengarkan cerita lahan sebelum mulai menanam.</motion.p>
    <motion.p className="mt-7 text-base leading-8 text-[#626b5d]" initial={revealInitial} whileInView={revealTarget} variants={revealVariants} custom={0.24} viewport={revealViewport}>SPPK Lahan Pesisir mempertemukan data kondisi lahan dengan pendekatan sistem pakar. Dari pengamatan lapangan hingga data laboratorium, setiap informasi menjadi bekal untuk mengenali kesesuaian lahan dan merencanakan langkah berikutnya. Prototipe ini bersifat edukatif, bukan pengganti penilaian agronom.</motion.p>
  </section>;
}
