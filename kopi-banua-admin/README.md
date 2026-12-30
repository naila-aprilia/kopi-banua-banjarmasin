# Kopi Banua - Dashboard Admin UMKM

Tugas 2 Pemrograman Web 1 - S1 Sistem Informasi FTI UNISKA MAB

- **Nama**: Naila Aprilia
- **NPM**: 2510020106
- **Program Studi**: Sistem Informasi
- **Kelas**: Reguler Siang Banjarmasin (3A)
- **Kampus**: Universitas Islam Kalimantan Muhammad Arsyad Al Banjari (UNISKA MAB)
- **Mata Kuliah**: Pemrograman Web 1
- **Nama UMKM**: Kopi
- **Tautan**: https://naila-aprilia.github.io/kopi-banua-banjarmasin/

## Deskripsi

Dashboard Admin Kopi Banua merupakan halaman pengelolaan untuk UMKM kedai kopi Kopi Banua. Dashboard ini dibuat sebagai lanjutan dari proyek Landing Page Tugas 1.

Halaman admin digunakan untuk melihat dan mengelola data pesanan pelanggan serta daftar produk. Data pesanan dan produk dikelola menggunakan localStorage sehingga perubahan data dapat tersimpan di peramban.

## Teknologi

- HTML5
- JavaScript (vanilla)
- Bootstrap 5.3
- localStorage

## Fitur

**Dashboard**
1. Menampilkan ringkasan statistik pesanan dan produk.
2. Menampilkan daftar pesanan pelanggan dalam tabel.
3. Menampilkan status pesanan menggunakan badge.
4. Mengubah status pesanan pelanggan.
5. Menghapus pesanan melalui modal konfirmasi.
6. Menampilkan notifikasi menggunakan Bootstrap Toast.
7. Menampilkan progress berdasarkan status pesanan.

**Pencarian dan pengelolaan pesanan**
8. Mencari pesanan berdasarkan nama atau nomor WhatsApp pelanggan.
9. Memfilter pesanan berdasarkan status.
10. Menyimpan perubahan data pesanan menggunakan localStorage.

**Kelola Produk**
11. Menampilkan daftar produk.
12. Menambahkan produk melalui formulir.
13. Memvalidasi isian formulir sebelum produk disimpan.
14. Menampilkan kategori produk menggunakan badge.
15. Menghapus produk dari daftar.

**Tampilan dan navigasi**
16. Navbar responsif dengan navigasi antara dashboard dan halaman produk.
17. Mode gelap dan terang menggunakan Bootstrap data-bs-theme.
18. Pilihan tema tersimpan sehingga tetap digunakan ketika berpindah halaman.
19. Footer berisi identitas tugas dan mahasiswa.

## Kunci localStorage

- **Data pesanan**: `pesananKopiBanua`
- **Data produk**: `produkKopiBanua`
- **Tema admin**: `temaAdmin`

Kunci data pesanan digunakan bersama dengan Landing Page Kopi Banua agar pesanan pelanggan dapat dibaca dan dikelola melalui Dashboard Admin.

## Struktur Berkas

```text
kopi-banua-admin/
├── index.html        # dashboard admin
├── produk.html       # halaman kelola produk
├── img/              # gambar pendukung
└── js/
    └── admin.js      # fungsi dashboard dan kelola produk
```

## Catatan

- Dashboard Admin merupakan bagian lanjutan dari Landing Page Kopi Banua pada Tugas 1.
- Data pesanan dan produk disimpan menggunakan localStorage pada peramban.
- Pengelolaan data dilakukan melalui halaman admin tanpa menggunakan database server.