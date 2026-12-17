# MAHESA MULTICO — Corporate Sourcing Website

Website satu halaman untuk memperkenalkan MAHESA MULTICO sebagai **Trading Company with Integrated Sourcing Management**, berdasarkan dokumen konsep desain dan konten MAHESA MULTICO.

## Konsep dan section

1. Home / Hero
2. About Us
3. Our Products
4. Our Services
5. How We Work
6. Partnership Opportunities
7. Contact Us

Arah visual: Modern Corporate × Indonesian Heritage. Palet utama menggunakan Warm Ivory, Natural Beige, Terracotta, Charcoal, dan Olive. Website menggunakan navigasi sticky, responsive layout, scroll reveal, transisi hover, serta indikator progress scroll.

## Menjalankan frontend (Ubuntu/Linux)

```bash
cd frontend
npm install
npm start
```

Buka alamat lokal yang ditampilkan Parcel (umumnya `http://localhost:1234`).

Build production:

```bash
npm run build
```

Hasil build tersedia di `frontend/dist/`.

## Sebelum website dipublikasikan

- Ganti foto ilustrasi dari Unsplash dengan foto produk, pengrajin, workshop, atau aktivitas MAHESA/mitra yang benar-benar dimiliki atau telah mendapat izin. Foto saat ini hanya ilustrasi tata letak, bukan bukti jaringan atau kemampuan perusahaan.
- Di `frontend/src/Landing.jsx`, cari `const businessEmail = "";` lalu isi dengan alamat email bisnis MAHESA yang sudah diverifikasi. Form inquiry akan membuka aplikasi email pengunjung setelah alamat tersebut diisi. Saat masih kosong, form hanya menampilkan pemberitahuan konfigurasi.
- Lengkapi email dan nomor WhatsApp resmi setelah datanya tersedia. Website tidak menampilkan nomor atau alamat email rekaan.
- Pastikan semua deskripsi layanan sesuai kemampuan operasional aktual. Layanan produksi, ekspor, dan logistik ditulis sebagai koordinasi/fasilitasi dengan mitra terkait, bukan klaim memiliki fasilitas sendiri.

## Backend

Folder `backend/` dipertahankan dari source project. Perubahan pada paket ini difokuskan pada tampilan dan struktur konten frontend; backend dan skema database tidak diubah.

Salin `backend/.env.example` menjadi `backend/.env`, lalu isi kredensial MySQL sendiri sebelum menjalankan backend. Jangan publikasikan file `.env`.
