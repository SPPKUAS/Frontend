import { photos } from '../../lib/home-data';
import { cx, Icon, Photo, primary } from '../../lib/ui';

type ClosingCtaProps = {
  start: () => void;
  hasAccount: boolean;
  go: (page: 'history' | 'login') => void;
};

export default function ClosingCta({ start, hasAccount, go }: ClosingCtaProps) {
  return <section className="mx-auto max-w-[1232px] px-6 pb-[120px] lg:pb-40">
    <div className="border-t border-[#ccd5c4] pt-[120px] text-center"><p className="mb-6 text-sm tracking-[0.15em] text-[#5d7058]">satu langkah untuk potensi yang lebih besar</p><h2 className="font-serif text-5xl leading-tight tracking-tight lg:text-7xl">Mulai diagnosa lahanmu</h2><p className="mx-auto mb-8 mt-6 max-w-lg text-base leading-8 text-[#626b5d]">Luangkan waktu untuk memahami tanah yang Anda rawat. Keputusan berikutnya dimulai dari sini.</p><button className={cx(primary, 'min-h-14 px-8')} onClick={() => start()}>Mulai Konsultasi<Icon /></button></div>
    <div className="mt-20 grid gap-9 md:grid-cols-2">
      <button className="group min-w-0 text-left" onClick={() => go(hasAccount ? 'history' : 'login')}><Photo src={photos.hero} alt="Foto placeholder hamparan lahan untuk riwayat konsultasi" className="h-64 w-full rounded-2xl object-cover md:h-80" /><span className="mt-6 flex min-h-11 items-center justify-between border-b border-[#ccd5c4] pb-5 font-serif text-3xl">Lihat Riwayat<Icon className="h-6 w-6 transition-transform group-hover:translate-x-1" /></span></button>
      <a href="#tanaman" className="group min-w-0"><Photo src={photos.rice} alt="Foto placeholder tanaman untuk daftar komoditas" className="h-64 w-full rounded-2xl object-cover md:h-80" /><span className="mt-6 flex min-h-11 items-center justify-between border-b border-[#ccd5c4] pb-5 font-serif text-3xl">Daftar Tanaman<Icon className="h-6 w-6 transition-transform group-hover:translate-x-1" /></span></a>
    </div>
  </section>;
}
