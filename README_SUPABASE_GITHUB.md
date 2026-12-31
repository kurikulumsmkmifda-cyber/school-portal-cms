# School Portal CMS v1.0 Fix — Supabase + GitHub Pages
1. Buat project di Supabase & jalankan `supabase/schema_postgresql.sql` (31 tabel + RLS).
2. Buat bucket `public-media` (public) dan `ppdb-documents` (private, Signed URL).
3. Isi `js/config.js` dengan `SUPABASE_URL` dan `SUPABASE_ANON_KEY`.
4. Push ke GitHub & aktifkan GitHub Pages (root atau subfolder).
