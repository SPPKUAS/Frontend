import { useState } from 'react';
import { Icon } from '../../lib/ui';

type FooterProps = {
  isHome: boolean;
  notify: (text: string) => void;
};

export default function Footer({ isHome, notify }: FooterProps) {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        'pesisir-newsletter-demo',
        JSON.stringify({ email, date: new Date().toISOString() }),
      );
      setSuccess(true);
      setError('');
      setEmail('');
    } catch {
      setError('Penyimpanan browser tidak tersedia. Silakan coba lagi.');
    }
  };

  const sitemapItems = [
    ['Beranda', '#home-top'],
    ['Cara Kerja', '#cara-kerja'],
    ['Daftar Tanaman', '#tanaman'],
    ['Persiapan Konsultasi', '#persiapan'],
    ['Kontak & Info', '#kontak'],
  ] as const;

  return isHome ? (
    <footer className="bg-[#183321] px-6 pb-8 pt-14 text-[#eae6d7]">
      <div className="mx-auto max-w-[1184px]">
        <div className="grid gap-12 border-t border-[#eae6d7]/15 pt-12 pb-16 md:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_1.35fr] lg:gap-16">
          {/* Kolom 1: Newsletter / Updates */}
          <div>
            <p className="mb-4 text-xs tracking-wide text-[#a7b8a9]">Updates</p>
            <h2 className="font-serif text-3xl leading-[1.15] text-[#eae6d7] sm:text-4xl">
              Tetap terhubung,<br />terus bertumbuh.
            </h2>

            <form onSubmit={handleSubscribe} className="mt-7 max-w-[420px]">
              <div className="flex items-center justify-between gap-2 rounded-md border border-[#eae6d7]/20 bg-[#253e2d] p-1.5 pl-4 focus-within:border-[#eae6d7]/45">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    setSuccess(false);
                  }}
                  placeholder="Masukan alamat email"
                  aria-label="Alamat email newsletter"
                  className="w-full min-w-0 flex-1 bg-transparent text-sm text-[#eae6d7] placeholder:text-[#eae6d7]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Berlangganan"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#eae6d7] text-[#183321] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eae6d7]"
                >
                  <Icon />
                </button>
              </div>
              {success && (
                <p role="status" className="mt-3 text-xs text-[#cfe3d3]">
                  Terima kasih! Email demo tersimpan di browser ini.
                </p>
              )}
              {error && (
                <p role="alert" className="mt-3 text-xs text-[#f29b9b]">
                  {error}
                </p>
              )}
            </form>
          </div>

          {/* Kolom 2: Kontak, Sosial, Additionals */}
          <div id="kontak" className="space-y-8">
            <div>
              <h2 className="mb-2 text-xs text-[#a7b8a9]">Kontak</h2>
              <a
                className="inline-block text-sm text-[#eae6d7] hover:underline focus-visible:outline-2"
                href="mailto:halo@lahanpesisir.example"
              >
                halo@lahanpesisir.example
              </a>
            </div>

            <div>
              <h2 className="mb-2 text-xs text-[#a7b8a9]">Sosial</h2>
              <div className="flex flex-col items-start gap-1.5">
                {['Instagram', 'LinkedIn'].map(s => (
                  <button
                    key={s}
                    type="button"
                    className="py-1 text-sm text-[#eae6d7] hover:underline focus-visible:outline-2"
                    onClick={() => notify(`${s}: kanal sosial belum tersedia pada prototipe.`)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-2 text-xs text-[#a7b8a9]">Additionals</h2>
              <div className="flex flex-col items-start gap-1.5 text-sm text-[#eae6d7]">
                <button
                  type="button"
                  className="py-1 text-left hover:underline focus-visible:outline-2"
                  onClick={() => notify('Lahan Pesisir · Prototipe Sistem Pakar')}
                >
                  Lahan Pesisir
                </button>
                <button
                  type="button"
                  className="py-1 text-left hover:underline focus-visible:outline-2"
                  onClick={() => notify('SPPK Kesesuaian Lahan Pesisir')}
                >
                  SPPK Pesisir
                </button>
              </div>
            </div>
          </div>

          {/* Kolom 3: Sitemap bernomor dengan garis pembatas */}
          <nav aria-label="Sitemap beranda">
            <h2 className="mb-4 text-xs text-[#a7b8a9]">Sitemap</h2>
            <div className="divide-y divide-[#eae6d7]/15 border-b border-[#eae6d7]/15">
              {sitemapItems.map(([label, href], i) => (
                <a
                  key={href}
                  href={href}
                  className="flex items-center gap-6 py-4 text-base text-[#eae6d7] transition-opacity hover:opacity-80 focus-visible:outline-2"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#eae6d7]/20 text-xs text-[#a7b8a9]">
                    {i + 1}
                  </span>
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </nav>
        </div>

        {/* Baris bawah */}
        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-[#a7b8a9] md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} SPPK Lahan Pesisir · Prototipe edukatif</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              className="py-1 hover:text-[#eae6d7] focus-visible:outline-2"
              onClick={() =>
                notify(
                  'Privacy: data akun dan konsultasi disimpan lokal di browser; tidak dikirim ke server aplikasi.',
                )
              }
            >
              Privacy
            </button>
            <button
              type="button"
              className="py-1 hover:text-[#eae6d7] focus-visible:outline-2"
              onClick={() =>
                notify(
                  'Cookie: prototipe tidak memasang cookie aplikasi. Preferensi dan data memakai penyimpanan lokal browser.',
                )
              }
            >
              Cookie
            </button>
            <a
              href="#home-top"
              className="inline-flex items-center gap-2 py-1 text-[#eae6d7] hover:underline focus-visible:outline-2"
            >
              Kembali ke atas<span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  ) : (
    <footer className="border-t border-[#dce1d3] px-6 py-9">
      <div className="mx-auto flex max-w-[1184px] flex-col justify-between gap-5 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <Icon name="leaf" />
          <span className="font-serif text-xl">Lahan Pesisir</span>
          <span className="ml-2 text-xs text-[#65705f]">Tumbuh bersama alam.</span>
        </div>
        <p className="text-xs leading-6 text-[#65705f]">
          © {new Date().getFullYear()} SPPK Lahan Pesisir · Prototipe edukatif
        </p>
        <button
          type="button"
          className="min-h-11 text-xs text-[#54664c]"
          onClick={() =>
            notify('Privasi demo: seluruh akun dan konsultasi disimpan hanya di browser Anda.')
          }
        >
          Privasi & penyimpanan lokal ↗
        </button>
      </div>
    </footer>
  );
}