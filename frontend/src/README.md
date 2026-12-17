# MAHESA MULTICO Landing Page Refactor

Refactor komponen tanpa mengubah class CSS, copywriting, endpoint API, atau alur inquiry.

## Cara memasang
1. Backup `frontend/src/Landing.jsx` dan folder `frontend/src/components` jika sudah ada.
2. Salin isi folder `mahesa-landing-refactor` ke `frontend/src/`.
3. Pastikan file utama berada di `frontend/src/Landing.jsx`.
4. Pertahankan stylesheet lama (`src/assets/styles/index.css`) karena semua class CSS tetap dipakai.
5. Jalankan frontend dan uji menu mobile, data produk/layanan/proses/partnership, serta pengiriman inquiry.

## Struktur
- `Landing.jsx`: komposisi halaman dan observer scroll.
- `components/layout`: Header dan Footer.
- `components/sections`: komponen tiap section.
- `hooks`: pengambilan data CMS dan form inquiry.
- `utils`: helper URL gambar dan partnership.

Endpoint yang dipertahankan:
- GET `/api/public/products`
- GET `/api/public/services`
- GET `/api/public/process_steps`
- GET `/api/public/partnerships`
- POST `/api/public/inquiries`

Catatan: API base URL masih `http://localhost:5000/api`, sama seperti file sumber. Jika project memakai konfigurasi environment, sesuaikan URL di kedua hook dan helper gambar.
