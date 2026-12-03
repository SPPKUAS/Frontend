import React, { useState } from 'react';

export const cx = (...v: (string | false | undefined)[]) => v.filter(Boolean).join(' ');
export const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#648873] focus-visible:ring-offset-4 disabled:cursor-wait disabled:opacity-60';
export const primary = `${button} bg-[#234e3c] text-white hover:bg-[#173c2c]`;
export const secondary = `${button} border border-[#c9cec2] bg-transparent text-[#234e3c] hover:bg-[#e7ebdf]`;
export const input = 'min-h-12 w-full rounded-xl border border-[#d8dbd0] bg-white px-4 py-3 text-sm text-[#253c31] outline-none transition focus:border-[#42694d] focus:ring-2 focus:ring-[#42694d]/20';

export function Icon({ name = 'arrow', className = '' }: { name?: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />, leaf: <><path d="M20 4C9 2 2 8 5 16c8 5 16-2 15-12Z" /><path d="m4 21 11-12M8 17v-5m3 2h5" /></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />, close: <path d="m6 6 12 12M6 18 18 6" />, check: <path d="m5 12 4 4L19 6" />, plus: <path d="M12 5v14M5 12h14" />,
    pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
    flask: <><path d="M9 3h6m-5 0v7L4 20h16l-6-10V3M7 15h10" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" /></>,
    chart: <><path d="M4 4v16h17M8 15v-4m5 4V7m5 8v-6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>,
    search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></>,
    edit: <><path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14v6Z" /></>,
    trash: <><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" /></>,
    down: <path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" />,
    shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" /><path d="m8 12 3 3 5-6" /></>,
  };
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cx('h-5 w-5 shrink-0', className)} aria-hidden="true">{paths[name] || paths.leaf}</svg>;
}

export function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <svg className={className} viewBox="0 0 600 500" role="img" aria-label={alt}><rect width="600" height="500" fill="#d9e1cf" /><circle cx="450" cy="100" r="55" fill="#f2e5bd" /><path d="M0 330Q170 130 360 290T650 200V500H0" fill="#729170" /><path d="M0 420Q220 200 600 350v150H0" fill="#345d42" /></svg> : <img src={src} alt={alt} onError={() => setFailed(true)} className={className} />;
}
