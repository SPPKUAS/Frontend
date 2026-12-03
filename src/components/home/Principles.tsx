import { Icon } from '../../lib/ui';

export default function Principles() {
  return <section id="fitur" className="mx-auto max-w-[1232px] scroll-mt-[var(--header-height)] px-6 pb-[120px] lg:pb-40">
    <div className="border-t border-[#ccd5c4] pt-12"><p className="mb-12 text-center text-sm tracking-[0.15em] text-[#5d7058]">prinsip sistem</p><div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
      {[
        ['shield', 'Berbasis Aturan Pakar', 'Kondisi lahan ditelusuri melalui aturan yang terstruktur dan dapat dijelaskan.'],
        ['chart', 'Certainty Factor', 'Nilai keyakinan menyertai hasil agar rekomendasi dibaca dengan konteks.'],
        ['flask', 'Dua Mode Inferensi', 'Mulai dari data lapangan, atau lengkapi dengan pengukuran laboratorium.'],
        ['clock', 'Riwayat Tersimpan', 'Tinjau kembali konsultasi dan pelajari perubahan melalui simulasi lokal.'],
      ].map(([icon, title, desc]) => <div key={title}><Icon name={icon} className="mb-6 h-8 w-8 text-[#496345]" /><h3 className="font-serif text-2xl">{title}</h3><p className="mt-4 text-sm leading-7 text-[#626b5d]">{desc}</p></div>)}
    </div></div>
  </section>;
}
