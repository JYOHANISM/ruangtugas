# RuangTugas

RuangTugas adalah aplikasi manajemen tugas mahasiswa yang dibangun ulang dari aplikasi PHP/XAMPP menjadi aplikasi Next.js modern, responsif, dan siap Vercel. Autentikasi, PostgreSQL, serta pembatasan data per pengguna ditangani Supabase.

## Fitur

- Registrasi, login, logout, lupa/ganti password, persistensi sesi, dan proteksi halaman
- Dashboard statistik, deadline dekat, progres, dan tugas terbaru
- CRUD tugas, pencarian, filter status, urutan deadline, dan tandai selesai
- Validasi Zod, konfirmasi hapus, empty/loading/error/404 state
- Row Level Security: pengguna hanya dapat mengakses tugas miliknya
- Tampilan responsif dengan identitas merah gelap, hitam, putih, dan abu-abu

## Teknologi

Next.js 16 App Router, React, TypeScript, Tailwind CSS 4, Supabase Auth/PostgreSQL, `@supabase/ssr`, Zod, Lucide React, dan Sonner.

## Struktur

```text
app/                 Halaman, layout, Server Actions, state global
components/          Komponen antarmuka dan formulir reusable
lib/supabase/        Browser/server Supabase client
lib/                 Tipe, validasi, dan utilitas
supabase/schema.sql  Tabel, index, trigger, RLS, dan policies
proxy.ts             Refresh session cookie Supabase
```

## Menjalankan secara lokal

Persyaratan: Node.js 20.9+ dan npm, Git, serta project Supabase.

```bash
git clone https://github.com/JYOHANISM/Manajemen-Tugas-Mahasiswa.git
cd Manajemen-Tugas-Mahasiswa
npm install
cp .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`.

## Menghubungkan Supabase

1. Buat project di [Supabase](https://supabase.com/dashboard).
2. Buka SQL Editor, salin dan jalankan seluruh isi `supabase/schema.sql`.
3. Di Project Settings → API, salin Project URL dan anon/public key.
4. Isi `.env.local` (file ini diabaikan Git):

```env
NEXT_PUBLIC_SUPABASE_URL=https://PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

5. Di Authentication → URL Configuration, atur Site URL lokal ke `http://localhost:3000` dan tambahkan `http://localhost:3000/auth/callback` ke Redirect URLs. Bila email confirmation aktif, pengguna perlu membuka email konfirmasi sebelum login.

Password hanya dikelola Supabase Auth dan tidak pernah masuk tabel `tasks`.

## Pemeriksaan dan build

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## Deploy ke Vercel

1. Import repository GitHub melalui Vercel dan pilih framework Next.js.
2. Tambahkan `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, dan `NEXT_PUBLIC_SITE_URL` di Project Settings → Environment Variables. Isi `NEXT_PUBLIC_SITE_URL` untuk Production dengan domain Vercel lengkap, misalnya `https://ruangtugas.vercel.app`, tanpa slash di akhir.
3. Deploy. Tambahkan domain Vercel ke Supabase Authentication → URL Configuration dan izinkan `https://DOMAIN-ANDA.vercel.app/auth/callback` pada Redirect URLs agar pemulihan password bekerja.

Tidak diperlukan XAMPP, Apache, PHP, MySQL lokal, filesystem persisten, atau konfigurasi Vercel khusus.

## Troubleshooting

- **Invalid API key / URL:** pastikan nama variable persis sama dan restart development server.
- **Email belum bisa login:** periksa inbox/spam atau pengaturan Confirm email di Supabase Auth.
- **`tasks` tidak ditemukan / permission denied:** jalankan ulang `supabase/schema.sql` dan pastikan pengguna sudah login.
- **Sesi tidak tersimpan:** pastikan `proxy.ts` tersedia dan URL Supabase benar.
- **Tautan reset kembali ke URL yang salah:** tambahkan URL callback lokal dan Vercel ke Redirect URLs pada Supabase Auth.
- **Build gagal karena versi Node:** gunakan Node.js 20.9 atau lebih baru.
- **Data tidak muncul:** RLS memang hanya memperlihatkan baris dengan `user_id = auth.uid()`.

## Keamanan

Validasi aplikasi dilakukan dengan Zod dan constraint database. Seluruh operasi memakai session pengguna; RLS SELECT/INSERT/UPDATE/DELETE menjadi batas otorisasi utama. Credential asli tidak boleh di-commit—hanya `.env.example` kosong yang disediakan.
