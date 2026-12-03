import { useState } from 'react';
import { cx, Icon } from '../../lib/ui';

export default function Newsletter() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  return (
    <section className="border-t border-[#d2dac9] px-6 py-20 lg:py-[120px]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 md:grid-cols-2 md:gap-20">
        <div>
          <p className="mb-5 text-sm tracking-[0.15em] text-[#5d7058]">kabar dari pesisir</p>
          <h2 className="font-serif text-4xl leading-tight">
            Tetap terhubung,<br />terus bertumbuh.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#626b5d]">
            Ruang untuk cerita tanah, pengetahuan, dan langkah kecil menuju pertanian yang lebih lestari.
          </p>
        </div>

        <form
          onSubmit={e => {
            e.preventDefault();
            const email = String(new FormData(e.currentTarget).get('newsletter-email'));
            try {
              localStorage.setItem(
                'pesisir-newsletter-demo',
                JSON.stringify({ email, date: new Date().toISOString() }),
              );
              setSuccess(true);
              setError('');
            } catch {
              setError('Penyimpanan browser tidak tersedia. Silakan coba lagi.');
            }
          }}
        >
          <label htmlFor="newsletter-email" className="mb-3 block text-sm font-medium">
            Alamat email
          </label>

          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#b8c4b0] bg-white/80 p-1.5 pl-4 focus-within:border-[#234e3c]">
            <input
              id="newsletter-email"
              name="newsletter-email"
              type="email"
              autoComplete="email"
              required
              placeholder="nama@email.com"
              onChange={() => setSuccess(false)}
              className={cx('w-full min-w-0 flex-1 border-0 bg-transparent px-0 py-1.5 text-sm shadow-none focus:outline-none focus:ring-0')}
            />
            <button
              type="submit"
              aria-label="Berlangganan"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#234e3c] text-[#f8f8f1] transition-colors duration-200 hover:bg-[#2f604b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234e3c]"
            >
              <Icon />
            </button>
          </div>
          {success && (
            <p role="status" className="mt-4 flex items-center gap-2 text-sm font-medium text-[#234e3c]">
              <Icon name="check" />Terima kasih! Minat Anda tersimpan secara lokal.
            </p>
          )}
          {error && (
            <p role="alert" className="mt-4 text-sm text-[#8a3535]">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}