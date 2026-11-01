# Kopi Banua - Landing Page UMKM

Tugas 1 Pemrograman Web 1 - S1 Sistem Informasi FTI UNISKA MAB
 
- **Nama**: Naila Aprilia
- **NPM**: 2510020106
- **Program Studi**: Sistem Informasi
- **Kelas**: Reguler Siang Banjarmasin (3A)
- **Kampus**: Universitas Islam Kalimantan Muhammad Arsyad Al Banjari (UNISKA MAB)
- **Mata Kuliah**: Pemrograman Web 1
- **Tautan**: https://naila-aprilia.github.io/kopi-banua-banjarmasin/

## Deskripsi
Landing page untuk UMKM kedai kopi **Kopi Banua**, kopi robusta asli Banjarmasin yang disangrai setiap pagi. 
Halaman ini menampilkan profil usaha, daftar menu dan harga, jam buka, galeri, form pemesanan, dan lokasi kedai. 
Pengunjung bisa melihat menu, memfilter dan mencari menu, lalu memesan langsung lewat form di halaman yang sama.
 
## Teknologi
- HTML5 semantik
- CSS3 (Flexbox & Grid)
- JavaScript (vanilla, tanpa library)
- Font Inter dan Poppins dari Google Fonts

## Fitur

**Tampilan dan navigasi**
1. Navigasi lengket di bagian atas, dengan menu hamburger pada layar ponsel
2. Tata letak responsif untuk ponsel, tablet, dan desktop
3. Mode gelap, pilihan pengunjung tersimpan di peramban
4. Aksesibilitas dasar: tautan lompat ke isi utama, fokus papan ketik terlihat, dan setiap isian form punya label

**Menu**
5. Kartu menu dibuat otomatis oleh JavaScript dari data di `js/data.js`
6. Filter kategori (Kopi, Non-Kopi, Camilan), kotak pencarian, dan urutan harga
7. Tombol "Pesan menu ini" langsung memilih menu tersebut pada form pemesanan

**Pemesanan**
8. Validasi form dengan JavaScript: nama, nomor WhatsApp (diawali 08, 10 sampai 13 digit), menu, dan jumlah
9. Perkiraan total harga muncul otomatis saat menu dan jumlah dipilih
10. Pesanan tersimpan di peramban dan tampil pada tabel "Pesanan Saya", dengan tombol hapus per pesanan dan "Kosongkan Semua"

**Informasi usaha**
11. Tentang kami, jam buka, paket hemat, galeri foto dan video, testimoni, dan promo
12. Kontak (WhatsApp, surel, telepon), peta lokasi Google Maps, dan tombol WhatsApp mengambang

## Struktur Berkas
```
kopi-banua/
├── index.html        # halaman utama
├── css/
│   └── style.css     # seluruh gaya tampilan
├── js/
│   ├── data.js       # data menu dan fungsi bantu
│   └── script.js     # menu, hamburger, mode gelap, form, dan tabel pesanan
├── img/              # logo, ikon, foto menu, foto galeri, dan video
├── dokumentasi/      # tangkapan layar 360px, 768px, dan 1440px
└── README.md
```
## Catatan
- Daftar menu dan harga ada di `js/data.js`. Untuk mengubah menu, edit berkas itu
  dan letakkan gambarnya di folder `img/`.
- Pesanan **tidak dikirim ke server**. Data hanya tersimpan di `localStorage`
  peramban yang dipakai, jadi tidak muncul di perangkat lain.