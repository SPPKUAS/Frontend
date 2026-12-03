import WordsReveal from '../motion/WordsReveal';
import { RevealDivider, RevealGroup, RevealItem } from '../motion/Reveal';

export default function Steps() {
  return <section id="cara-kerja" className="mx-auto max-w-[1120px] scroll-mt-[var(--header-height)] px-6" aria-label="Tiga langkah konsultasi">
    {[
      ['1', 'Mulai dari mengenal lahan.', 'Ceritakan identitas lahan, jaraknya dari pantai, tekstur tanah, dan sumber air yang tersedia. Hal-hal yang Anda amati sehari-hari menjadi titik awal yang berarti.', 'Lengkapi dengan cara pengelolaan serta hasil laboratorium bila ada. Tanpa data lab, konsultasi tetap dapat dimulai melalui estimasi lapangan.'],
      ['2', 'Beri ruang untuk memahami.', 'Sistem menelusuri kondisi yang Anda masukkan melalui aturan ilustratif. Faktor yang mendukung maupun membatasi pertumbuhan ditampilkan agar lebih mudah dipahami.', 'Pendekatan Certainty Factor menyertakan nilai keyakinan hasil. Angka ini merupakan bagian dari simulasi, bukan jaminan hasil panen atau pengganti uji tanah.'],
      ['3', 'Temukan arah untuk bertumbuh.', 'Kenali tingkat kesesuaian, pilihan komoditas, dan tindakan perbaikan yang dapat dibicarakan bersama penyuluh. Rekomendasi menjadi awal percakapan, bukan keputusan yang terburu-buru.', 'Simpan perjalanan lahan Anda, lalu coba simulasi perbaikan. Bandingkan hasilnya untuk memahami bagaimana perubahan pengelolaan dapat memengaruhi potensi lahan.'],
    ].map(([n, title, p1, p2]) => <article key={n} className="relative border-t border-transparent py-16 lg:py-20">
      <RevealDivider className="absolute inset-x-0 top-0 block h-px bg-[#ccd5c4]" />
      <RevealGroup className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
        <RevealItem className="flex items-center gap-6 self-start"><span className="font-serif text-[112px] leading-none tracking-tight text-[#57704e] lg:text-[144px]">{n}</span><span className="text-sm tracking-[0.12em]">Langkah</span></RevealItem>
        <RevealItem className="min-w-0"><h2 className="mb-6 font-serif text-4xl leading-tight lg:text-5xl">{title}</h2><WordsReveal className="text-base leading-8 text-[#626b5d]" text={p1} /><WordsReveal className="mt-5 text-base leading-8 text-[#626b5d]" text={p2} /></RevealItem>
      </RevealGroup>
    </article>)}
  </section>;
}
