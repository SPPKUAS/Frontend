import { Icon } from '../../lib/ui';

export default function Details() {
  return <section id="persiapan" className="scroll-mt-[var(--header-height)] bg-[##dfd7c9] px-6 py-[120px] lg:py-32">
    <div className="mx-auto max-w-[1120px]"><p className="mb-12 text-sm tracking-[0.15em] text-[#5d7058]">yang perlu disiapkan</p><div className="grid gap-14 md:grid-cols-2 md:gap-20 lg:gap-32">
      <div><h2 className="mb-8 font-serif text-3xl lg:text-4xl">Detail Konsultasi</h2><dl>{[['Mode', 'Lab + Lapangan / Lapangan saja'], ['Output', 'Kesesuaian, faktor pembatas, dan rekomendasi'], ['Lokasi', 'Lahan pertanian pesisir Indonesia']].map(([term, value]) => <div key={term} className="grid grid-cols-[70px_1fr] gap-5 border-b border-[#cad4bf] py-5 text-sm leading-7"><dt className="font-medium">{term}</dt><dd className="text-[#5e6c56]">{value}</dd></div>)}</dl></div>
      <div><h2 className="mb-8 font-serif text-3xl lg:text-4xl">Data yang disiapkan</h2><ul className="space-y-4">{['Jarak lahan dari garis pantai', 'Tekstur atau karakter tanah', 'Sumber air tawar yang tersedia', 'Topografi dan kondisi permukaan', 'Data laboratorium, bila ada'].map(t => <li key={t} className="flex items-center gap-3 text-sm leading-7 text-[#53664c]"><Icon name="check" className="h-5 w-5" />{t}</li>)}</ul><p className="mt-7 text-sm leading-7 text-[#626b5d]">Belum punya hasil uji tanah? Mulai dengan pengamatan lapangan yang Anda miliki.</p></div>
    </div></div>
  </section>;
}
