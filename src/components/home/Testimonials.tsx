import { useState } from 'react';
import { cx, Icon, secondary } from '../../lib/ui';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const quotes = [
    { text: 'Sebelum memilih tanaman, saya ingin lebih dulu memahami tanah yang saya rawat. Alur seperti ini membantu saya tahu apa yang perlu ditanyakan.', name: 'Ibu Ratna', role: 'Persona petani pesisir · testimoni ilustratif' },
    { text: 'Melihat faktor pembatas membuat rencana perbaikan terasa lebih terarah. Saya bisa menyiapkan data sebelum berdiskusi dengan penyuluh.', name: 'Bapak Damar', role: 'Persona pengelola lahan · testimoni ilustratif' },
    { text: 'Pilihan mode lapangan memberi titik awal yang sederhana, sementara data laboratorium tetap menjadi langkah penting untuk memahami lahan lebih jauh.', name: 'Ibu Laras', role: 'Persona pendamping pertanian · testimoni ilustratif' },
  ];
  return <section aria-roledescription="karusel" aria-label="Cerita ilustratif pengguna" className="mx-auto max-w-[920px] px-6 py-[120px] text-center lg:py-40">
    <span aria-hidden="true" className="block h-20 font-serif text-[140px] leading-none text-[#6b805b]">“</span>
    <div aria-live="polite" aria-atomic="true" className="mt-7">
      <blockquote key={index} className="font-serif text-3xl leading-relaxed md:min-h-[240px] md:text-4xl md:leading-relaxed motion-safe:animate-[rise_300ms_ease-out]">{quotes[index].text}</blockquote>
      <p className="mt-8 text-base font-medium">{quotes[index].name}</p><p className="mt-2 text-xs leading-6 text-[#626b5d]">{quotes[index].role}</p>
    </div>
    <div className="mt-8 flex items-center justify-center gap-6">
      <button aria-label="Testimoni sebelumnya" className={cx(secondary, 'h-12 w-12 px-0')} onClick={() => setIndex(i => (i + quotes.length - 1) % quotes.length)}><Icon className="rotate-180" /></button>
      <span className="text-xs tabular-nums text-[#626b5d]">{index + 1} / {quotes.length}</span>
      <button aria-label="Testimoni berikutnya" className={cx(secondary, 'h-12 w-12 px-0')} onClick={() => setIndex(i => (i + 1) % quotes.length)}><Icon /></button>
    </div>
  </section>;
}
