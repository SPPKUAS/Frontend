# SPPK Lahan Pesisir (frontend)

React 19 + Vite + Tailwind CSS v4 + TypeScript. Frontend sistem pakar kesesuaian lahan pesisir.

## Menjalankan

```
npm install      # atau: pnpm install
npm run dev      # http://localhost:5173 (sesuai CORS backend NestJS)
npm run build
```

## Struktur

- `src/main.tsx` - entrypoint React, mengimpor `src/index.css`
- `src/App.tsx` - seluruh aplikasi (halaman home, auth, konsultasi, hasil, riwayat, admin)
- `src/index.css` - impor Tailwind v4, font, dan keyframes global
- `index.html` - shell Vite
- `vite.config.ts` - plugin React + Tailwind, alias `@` -> `src`

## Styling

Tailwind CSS v4 lewat `@tailwindcss/vite`; tanpa tailwind.config atau PostCSS config. Gaya global elemen (reset, default `body`, heading, `button`, `input`) ditaruh di `@layer base` agar utility class tetap menang.
