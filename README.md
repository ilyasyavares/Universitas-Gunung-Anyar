# Universitas Gunung Anyar (UGA)

Website statis untuk tugas mata kuliah Literasi Digital. Universitas Gunung Anyar adalah unit fiktif; seluruh konten dibuat untuk keperluan pembelajaran.

## Teknologi

- HTML5, CSS, dan JavaScript murni (tanpa build tool)
- Tailwind CSS via CDN (`cdn.tailwindcss.com`), konfigurasi tema bersama di `tailwind-config.js`
- Gaya dasar, font, dan animasi scroll di `home.css`; interaksi bersama di `home.js`

## Halaman

| File | Isi |
|---|---|
| `index.html` | Beranda |
| `fakultas.html` | Fakultas dan program studi |
| `fasilitas.html` | Daftar 12 fasilitas utama |
| `detail-fasilitas.html` | Detail per fasilitas (`?f=<slug>`, data di `detail-fasilitas.js`) |
| `berita.html` | Berita dengan pencarian dan filter kategori |
| `berita-detail.html` | Detail berita (`?id=<slug>`) |
| `pmb.html` | Penerimaan mahasiswa baru dan formulir pendaftaran (`pmb.js`) |
| `profil.html` | Profil, struktur organisasi, lokasi, dan kontak |
| `kunjungan-kampus.html` | Informasi kunjungan kampus |
| `formulir-kunjungan.html` | Formulir pengajuan kunjungan (`kunjungan.js`) |
| `kredit-foto.html` | Sumber dan lisensi setiap foto |

## Aset

- Semua gambar ada di satu folder: `images/`.
- Sumber tiap foto tercatat di `kredit-foto.html`.

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal dari folder ini:

```powershell
python -m http.server 8000
```

lalu buka `http://localhost:8000`.

## Catatan

Belum ada backend atau database. Formulir (kunjungan, PMB, kontak, newsletter) baru berjalan di sisi tampilan, belum mengirim atau menyimpan data.
