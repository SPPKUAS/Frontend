import { photos } from '../../lib/home-data';
import { cx, Photo } from '../../lib/ui';
import ImageReveal from '../motion/ImageReveal';
import Reveal from '../motion/Reveal';

export default function Commodities() {
  return <section id="tanaman" className="mx-auto max-w-[1232px] scroll-mt-[var(--header-height)] px-6 py-[120px] lg:py-40">
    <Reveal className="mx-auto mb-20 max-w-xl text-center"><p className="mb-5 text-sm tracking-[0.15em] text-[#5d7058]">komoditas rekomendasi</p><h2 className="font-serif text-4xl leading-tight lg:text-5xl">Temukan tempat terbaik<br />untuk setiap akar.</h2><p className="mt-6 text-base leading-8 text-[#626b5d]">Pesisir menyimpan beragam kemungkinan. Inilah beberapa pilihan ilustratif yang dapat dikenali lebih jauh sesuai kondisi tanah dan air Anda.</p></Reveal>
    <div className="space-y-[120px]">
      {[
        ['Padi toleran salin', 'Pilihan varietas yang tepat membuka peluang di lahan dengan paparan garam. Ketersediaan air tawar dan pengelolaan salinitas tetap menjadi perhatian utama.', photos.rice, 'pangan pesisir'],
        ['Buah naga', 'Karakter lahan berpasir dan drainase yang baik dapat menjadi awal yang menjanjikan. Lengkapi dengan bahan organik, penyangga, dan pengaturan air yang terukur.', photos.dragon, 'buah tropis'],
        ['Bawang merah & mentimun', 'Dua komoditas hortikultura untuk dipertimbangkan pada lahan yang dikelola dengan cermat. Bedengan, mulsa, dan pasokan air membantu menjaga ruang tumbuhnya.', 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1000&q=80', 'hortikultura'],
        ['Kacang hijau', 'Pilihan untuk diversifikasi tanaman dengan kebutuhan pengelolaan yang tetap perlu disesuaikan. Perhatikan drainase serta kelembapan tanah pada fase awal pertumbuhan.', 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=1000&q=80', 'kacang-kacangan'],
        ['Tanaman pelindung', 'Tumbuh bukan hanya tentang hasil panen. Barisan vegetasi pelindung membantu meredam angin dan menciptakan lingkungan yang lebih bersahabat bagi tanaman utama.', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80', 'penjaga ekosistem'],
      ].map(([name, desc, src, category], i) => <article key={name} className="grid items-center gap-9 md:grid-cols-2 md:gap-14 lg:gap-24">
        <ImageReveal className={cx('h-[300px] w-full rounded-2xl md:h-[400px] lg:h-[450px]', i % 2 === 1 && 'md:order-2')} direction={i % 2 === 0 ? 'left' : 'right'}>
          <Photo src={src} alt={`Foto placeholder untuk ${name}`} className="h-full w-full object-cover" />
        </ImageReveal>
        <Reveal className={cx('min-w-0 md:py-8', i % 2 === 1 && 'md:order-1')}><p className="mb-5 text-xs tracking-[0.15em] text-[#5d7058]">{category}</p><h3 className="font-serif text-4xl leading-tight lg:text-5xl">{name}</h3><p className="mt-6 max-w-md text-base leading-8 text-[#626b5d]">{desc}</p><span className="mt-8 block h-px w-16 bg-[#96a489]" /></Reveal>
      </article>)}
    </div>
  </section>;
}
