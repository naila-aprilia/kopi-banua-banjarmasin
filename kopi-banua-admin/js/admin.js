
/* ========================================================================
   KOPI BANUA ADMIN - js/admin.js

   Identitas:
   Nama          : Naila Aprilia
   NPM           : 2510020106
   Program Studi : Sistem Informasi
   Kelas         : Reguler Siang Banjarmasin (3A)
   Universitas   : Universitas Islam Kalimantan Muhammad Arsyad
                   Al Banjari (UNISKA MAB)
   Mata Kuliah   : Pemrograman Web 1

------------------------------------------------------------------------
   Satu berkas untuk dua halaman. Setiap bagian hanya berjalan
   bila elemen miliknya ada di halaman yang sedang dibuka.

   Bagian 1-3 : Tabel dan Data (Pertemuan 11)
   Bagian 4-5 : Modal dan Toast (Pertemuan 12)
   Bagian 6   : Form Produk (Pertemuan 13)
======================================================================== */


/* ============================================================
   1. FUNGSI BANTU (PERTEMUAN 11)
   ============================================================ */

const KUNCI = "pesananKopiBanua";

function ambilPesanan() {
    return JSON.parse(localStorage.getItem(KUNCI)) || [];
}

function simpanPesanan(data) {
    localStorage.setItem(KUNCI, JSON.stringify(data));
}

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

// Warna badge Bootstrap untuk setiap status pesanan
const warnaStatus = {
    "Baru": "warning",
    "Diproses": "info",
    "Selesai": "success"
};


/* ============================================================
   2. KARTU STATISTIK (PERTEMUAN 11)
   ============================================================ */

function isiStatistik() {
    const semua = ambilPesanan();
    let pendapatan = 0;
    let baru = 0;
    const pelanggan = [];

    semua.forEach(function(p) {
        pendapatan = pendapatan + p.total;

        if (p.status === "Baru") {
            baru = baru + 1;
        }

        if (!pelanggan.includes(p.wa)) {
            pelanggan.push(p.wa);
        }
    });

    document.querySelector("#stat-pesanan").textContent = semua.length;

    document.querySelector("#stat-baru").textContent = baru;

    document.querySelector("#stat-pendapatan").textContent =
        formatRupiah(pendapatan);

    document.querySelector("#stat-pelanggan").textContent =
        pelanggan.length;
}


/* ============================================================
   3. TABEL PESANAN (PERTEMUAN 11)
   ============================================================ */

const isiTabel = document.querySelector("#isi-tabel");

function isiTabelPesanan() {
    const kataKunci = document.querySelector("#cari-pelanggan")
        .value.trim().toLowerCase();

    const statusDipilih = document.querySelector("#filter-status").value;

    const semua = ambilPesanan().reverse().filter(function(p) {
        const nama = String(p.nama || "").toLowerCase();
        const wa = String(p.wa || "").toLowerCase();

        const cocokPencarian =
            nama.includes(kataKunci) || wa.includes(kataKunci);

        const cocokStatus =
            statusDipilih === "semua" || p.status === statusDipilih;

        return cocokPencarian && cocokStatus;
    });

    isiTabel.innerHTML = "";

    if (semua.length === 0) {
        const baris = document.createElement("tr");
        const kolom = document.createElement("td");

        kolom.colSpan = 6;
        kolom.className = "text-center text-secondary py-4";
        kolom.textContent = "Belum ada pesanan.";

        baris.appendChild(kolom);
        isiTabel.appendChild(baris);
    }

    semua.forEach(function(p) {
        const baris = document.createElement("tr");

        const kolomNama = document.createElement("td");
        kolomNama.className = "fw-semibold text-nowrap";
        kolomNama.textContent = p.nama;

        const kolomMenu = document.createElement("td");
        kolomMenu.textContent = p.menu;

        const kolomJumlah = document.createElement("td");
        kolomJumlah.className = "text-end";
        kolomJumlah.textContent = p.jumlah;

        const kolomTotal = document.createElement("td");
        kolomTotal.className = "text-end text-nowrap";
        kolomTotal.textContent = formatRupiah(p.total);

        const kolomStatus = document.createElement("td");
        const badge = document.createElement("span");

        badge.className = "badge text-bg-" +
            (warnaStatus[p.status] || "secondary");
        badge.textContent = p.status;

        kolomStatus.appendChild(badge);

        const kolomAksi = document.createElement("td");
        kolomAksi.className = "text-end";

        const grup = document.createElement("div");
        grup.className = "btn-group btn-group-sm";

        // Tombol Detail
        const tombolDetail = document.createElement("button");
        tombolDetail.type = "button";
        tombolDetail.className = "btn btn-outline-info";
        tombolDetail.textContent = "Detail";
        tombolDetail.dataset.aksi = "detail";
        tombolDetail.dataset.id = p.id;

        grup.appendChild(tombolDetail);

        // Tombol Proses, Selesai, dan Hapus
        ["Diproses", "Selesai", "hapus"].forEach(function(aksi) {
            const tombol = document.createElement("button");

            tombol.type = "button";
            tombol.dataset.aksi = aksi;
            tombol.dataset.id = p.id;

            if (aksi === "Diproses") {
                tombol.className = "btn btn-outline-primary";
                tombol.textContent = "Proses";
            } else if (aksi === "Selesai") {
                tombol.className = "btn btn-outline-success";
                tombol.textContent = "Selesai";
            } else {
                tombol.className = "btn btn-outline-danger";
                tombol.textContent = "Hapus";
            }

            grup.appendChild(tombol);
        });

        kolomAksi.appendChild(grup);

        baris.append(
            kolomNama,
            kolomMenu,
            kolomJumlah,
            kolomTotal,
            kolomStatus,
            kolomAksi
        );

        isiTabel.appendChild(baris);
    });

    document.querySelector("#jumlah-pesanan").textContent =
        semua.length + " Pesanan";
}


// Pencarian pelanggan dan filter status
const pencarianPelanggan = document.querySelector("#cari-pelanggan");
const filterStatus = document.querySelector("#filter-status");

if (pencarianPelanggan) {
    pencarianPelanggan.addEventListener(
        "input",
        isiTabelPesanan
    );
}

if (filterStatus) {
    filterStatus.addEventListener(
        "change",
        isiTabelPesanan
    );
}


// Memuat dashboard
function muatDashboard() {
    isiStatistik();
    isiTabelPesanan();
    isiProgress();
}

if (isiTabel) {
    muatDashboard();
}


/* ============================================================
   4. TOAST NOTIFIKASI (PERTEMUAN 12)
   ============================================================ */

// Menampilkan pemberitahuan setelah admin melakukan tindakan
function tampilkanToast(pesan) {

    // Mengambil elemen Toast dari HTML
    const elemenToast = document.querySelector("#toastNotifikasi");

    // Mengambil tempat untuk menampilkan pesan
    const isiToast = document.querySelector("#isi-toast");

    // Memasukkan pesan ke dalam Toast
    isiToast.textContent = pesan;

    // Membuat objek Toast dari Bootstrap
    const toast = new bootstrap.Toast(elemenToast, {
        delay: 5000
    });

    // Menampilkan Toast
    toast.show();
}


/* ============================================================
   5. TOMBOL PROSES, SELESAI, DAN HAPUS (PERTEMUAN 12)
   ============================================================ */

// Menyimpan ID pesanan yang akan dihapus
let idPesananDihapus = null;

// Memeriksa apakah halaman memiliki tabel pesanan
if (isiTabel) {

    // Mengambil elemen Modal konfirmasi hapus
    const elemenModalHapus = document.querySelector("#modalHapus");

    // Membuat objek Modal Bootstrap
    const modalHapus = new bootstrap.Modal(elemenModalHapus);

    // Mengambil tombol konfirmasi hapus
    const tombolKonfirmasiHapus =
        document.querySelector("#btn-konfirmasi-hapus");

    // Event Delegation pada tabel pesanan
    isiTabel.addEventListener("click", function(event) {

        // Memastikan yang diklik adalah tombol tindakan
        const tombol = event.target.closest("button[data-aksi]");

        // Jika bukan tombol tindakan, hentikan proses
        if (!tombol) {
            return;
        }

        // Mengambil jenis tindakan dan ID pesanan
        const aksi = tombol.dataset.aksi;
        const id = tombol.dataset.id;

        // Mengambil seluruh data pesanan
        const semua = ambilPesanan();

        // Mencari pesanan berdasarkan ID
        const pesanan = semua.find(function(p) {
            return String(p.id) === String(id);
        });

        // Jika pesanan tidak ditemukan
        if (!pesanan) {
            return;
        }

        // Jika tombol Detail diklik
        if (aksi === "detail") {

            document.querySelector("#detail-nama").textContent =
                pesanan.nama || "-";

            document.querySelector("#detail-wa").textContent =
                pesanan.wa || "-";

            document.querySelector("#detail-menu").textContent =
                pesanan.menu || "-";

            document.querySelector("#detail-jumlah").textContent =
                pesanan.jumlah || "-";

            document.querySelector("#detail-total").textContent =
                formatRupiah(pesanan.total || 0);

            document.querySelector("#detail-cara").textContent =
                pesanan.cara || "-";

            document.querySelector("#detail-catatan").textContent =
                pesanan.catatan || "-";

            const modalDetail = new bootstrap.Modal(
                document.querySelector("#modalDetail")
            );

            modalDetail.show();

        }

        // Jika tombol Proses atau Selesai diklik
        else if (aksi === "Diproses" || aksi === "Selesai") {

            pesanan.status = aksi;

            simpanPesanan(semua);

            muatDashboard();

            tampilkanToast(
                "Status pesanan berhasil diubah menjadi " + aksi + "."
            );

        }

        // Jika tombol Hapus diklik
        else if (aksi === "hapus") {

            idPesananDihapus = id;

            document.querySelector("#nama-pesanan-hapus").textContent =
                pesanan.nama;

            modalHapus.show();

        }
    });


    // Menangani tombol Ya, Hapus
    tombolKonfirmasiHapus.addEventListener("click", function() {

        // Mengambil kembali seluruh data pesanan
        const semua = ambilPesanan();

        // Menghapus pesanan berdasarkan ID
        const dataBaru = semua.filter(function(p) {
            return String(p.id) !== String(idPesananDihapus);
        });

        // Menyimpan data terbaru
        simpanPesanan(dataBaru);

        // Menutup Modal
        modalHapus.hide();

        // Mengosongkan ID pesanan yang dipilih
        idPesananDihapus = null;

        // Memperbarui statistik dan tabel
        muatDashboard();

        // Menampilkan notifikasi
        tampilkanToast("Pesanan berhasil dihapus.");
    });
}


/* ============================================================
   6. DATA PRODUK (PERTEMUAN 13)
   ============================================================ */

// Kunci penyimpanan produk di localStorage
const KUNCI_PRODUK = "produkKopiBanua";

// Warna badge Bootstrap untuk setiap kategori
const warnaKategori = {
    "Kopi": "primary",
    "Non-Kopi": "info",
    "Camilan": "warning"
};


// Data produk awal
const produkAwal = [
    {
        id: 1,
        nama: "Kopi Susu Gula Aren",
        kategori: "Kopi",
        harga: 18000,
        gambar: "img/kopi-susu.jpg",
        deskripsi: "Espresso robusta, susu segar, dan gula aren Kandangan."
    },
    {
        id: 2,
        nama: "Americano Panas",
        kategori: "Kopi",
        harga: 15000,
        gambar: "img/americano-panas.jpg",
        deskripsi: "Espresso ganda dengan air panas. Pahit bersih tanpa gula."
    },
    {
        id: 3,
        nama: "Kopi Tubruk Banua",
        kategori: "Kopi",
        harga: 12000,
        gambar: "img/kopi-tubruk-banua.jpg",
        deskripsi: "Robusta Pengaron diseduh tubruk, disajikan dengan gula terpisah."
    },
    {
        id: 4,
        nama: "Cappuccino",
        kategori: "Kopi",
        harga: 20000,
        gambar: "img/cappuccino.jpg",
        deskripsi: "Espresso dengan busa susu tebal dan taburan bubuk kakao."
    },
    {
        id: 5,
        nama: "Es Kopi Pandan",
        kategori: "Kopi",
        harga: 20000,
        gambar: "img/es-kopi-pandan.jpg",
        deskripsi: "Kopi susu dingin dengan sirup pandan wangi buatan sendiri."
    },
    {
        id: 6,
        nama: "Teh Tarik",
        kategori: "Non-Kopi",
        harga: 14000,
        gambar: "img/teh-tarik.jpg",
        deskripsi: "Teh susu khas yang ditarik hingga berbusa lembut."
    },
    {
        id: 7,
        nama: "Cokelat Panas",
        kategori: "Non-Kopi",
        harga: 17000,
        gambar: "img/coklat-panas.jpg",
        deskripsi: "Cokelat pekat dengan susu segar, manis yang pas."
    },
    {
        id: 8,
        nama: "Es Jeruk Peras",
        kategori: "Non-Kopi",
        harga: 12000,
        gambar: "img/es-jeruk-peras.jpg",
        deskripsi: "Jeruk peras segar tanpa pemanis buatan."
    },
    {
        id: 9,
        nama: "Teh Serai Madu",
        kategori: "Non-Kopi",
        harga: 15000,
        gambar: "img/teh-serai-madu.jpg",
        deskripsi: "Teh hangat dengan serai dan madu hutan Kalimantan."
    },
    {
        id: 10,
        nama: "Roti Bakar Srikaya",
        kategori: "Camilan",
        harga: 16000,
        gambar: "img/roti-bakar-srikaya.jpg",
        deskripsi: "Roti bakar isi srikaya buatan sendiri."
    },
    {
        id: 11,
        nama: "Pisang Goreng Keju",
        kategori: "Camilan",
        harga: 15000,
        gambar: "img/pisang-goreng-keju.jpg",
        deskripsi: "Pisang kepok goreng renyah dengan parutan keju."
    },
    {
        id: 12,
        nama: "Wadai Bingka Kentang",
        kategori: "Camilan",
        harga: 10000,
        gambar: "img/wadai-bingka-kentang.jpg",
        deskripsi: "Kue tradisional Banjar yang lembut dan harum."
    }
];


// Fungsi mengambil dan melengkapi data produk
function ambilProduk() {

    let dataTersimpan;

    // Membaca data produk dari localStorage
    try {
        dataTersimpan = JSON.parse(
            localStorage.getItem(KUNCI_PRODUK)
        );
    } catch (error) {
        dataTersimpan = null;
    }

    // Jika data belum berbentuk array, gunakan array kosong
    if (!Array.isArray(dataTersimpan)) {
        dataTersimpan = [];
    }

    // Memeriksa apakah data sudah pernah diperbaiki
    const sudahMigrasi = localStorage.getItem(
        "produkKopiBanuaMigrasiV2"
    );

    if (sudahMigrasi === "ya") {
        return dataTersimpan;
    }

    // Melengkapi produk yang sudah tersimpan
    const dataLengkap = dataTersimpan.map(function(p) {

        const produkDefault = produkAwal.find(function(item) {
            return item.id === p.id || item.nama === p.nama;
        });

        let gambarTambahan = "";
        let deskripsiTambahan = "";

        // Melengkapi produk Dimsum
        if (p.nama === "Dimsum Goreng Lumer") {
            gambarTambahan = "img/dimsum-keju.jpeg";
            deskripsiTambahan =
                "Dimsum goreng dengan isian keju yang gurih dan lezat.";
        }

        // Melengkapi produk Basreng
        if (p.nama === "Basreng Chili Oil") {
            gambarTambahan = "img/basreng-chili-oil.jpeg";
            deskripsiTambahan =
                "Basreng renyah dengan bumbu chili oil yang pedas dan gurih.";
        }

        return {
            ...(produkDefault || {}),
            ...p,
            gambar: p.gambar || gambarTambahan ||
                (produkDefault ? produkDefault.gambar : ""),
            deskripsi: p.deskripsi || deskripsiTambahan ||
                (produkDefault ? produkDefault.deskripsi : "")
        };
    });

    // Menambahkan 12 produk bawaan yang belum tersimpan
    produkAwal.forEach(function(p) {

        const sudahAda = dataLengkap.some(function(item) {
            return item.id === p.id || item.nama === p.nama;
        });

        if (!sudahAda) {
            dataLengkap.push(p);
        }
    });

    // Menyimpan seluruh produk yang sudah dilengkapi
    simpanProduk(dataLengkap);

    // Menandai bahwa perbaikan sudah dilakukan
    localStorage.setItem("produkKopiBanuaMigrasiV2", "ya");

    return dataLengkap;
}


// Fungsi menyimpan data produk
function simpanProduk(daftar) {
    localStorage.setItem(KUNCI_PRODUK, JSON.stringify(daftar));
}


/* ============================================================
   7. MENAMPILKAN DAFTAR PRODUK (PERTEMUAN 13)
   ============================================================ */

// Mengambil elemen tabel produk
const isiProduk = document.querySelector("#isi-produk");

// Fungsi untuk menampilkan produk
function tampilkanProduk() {
    const semua = ambilProduk();

    isiProduk.innerHTML = "";

    semua.forEach(function(p, urutan) {
        const baris = document.createElement("tr");

        const kolomNama = document.createElement("td");
        kolomNama.className = "fw-semibold";
        kolomNama.textContent = p.nama;

        const kolomKategori = document.createElement("td");
        const badge = document.createElement("span");

        badge.className = "badge text-bg-" +
            (warnaKategori[p.kategori] || "secondary");
        badge.textContent = p.kategori;

        kolomKategori.appendChild(badge);

        const kolomHarga = document.createElement("td");
        kolomHarga.className = "text-end text-nowrap";
        kolomHarga.textContent = formatRupiah(p.harga);

        const kolomAksi = document.createElement("td");
        kolomAksi.className = "text-end";

        const tombolHapus = document.createElement("button");
        tombolHapus.type = "button";
        tombolHapus.className = "btn btn-outline-danger btn-sm";
        tombolHapus.dataset.urutan = urutan;
        tombolHapus.textContent = "Hapus";

        kolomAksi.appendChild(tombolHapus);

        baris.append(
            kolomNama,
            kolomKategori,
            kolomHarga,
            kolomAksi
        );

        isiProduk.appendChild(baris);
    });

    document.querySelector("#jumlah-produk").textContent =
        semua.length + " Produk";
}


/* ============================================================
   8. VALIDASI DAN SIMPAN PRODUK (PERTEMUAN 13)
   ============================================================ */

// Memeriksa apakah halaman memiliki tabel produk
if (isiProduk) {

    // Mengambil elemen form produk
    const formProduk = document.querySelector("#form-produk");

    // Fungsi untuk menampilkan Toast pemberitahuan
    function beriTahu(pesan) {

        const toast = document.querySelector("#toastInfo");
        const isiPesan = document.querySelector("#toastPesan");

        isiPesan.textContent = pesan;

        const notifikasi = new bootstrap.Toast(toast);
        notifikasi.show();
    }

    // Menangani proses pengiriman form
    formProduk.addEventListener("submit", function(e) {

        // Mencegah halaman dimuat ulang
        e.preventDefault();

        // Memeriksa validitas form
        if (!formProduk.checkValidity()) {

            // Menampilkan pesan validasi Bootstrap
            formProduk.classList.add("was-validated");

            return;
        }

        // Mengambil seluruh data produk
        const semua = ambilProduk();

        // Menambahkan produk baru
        const produkBaru = {

            id: Date.now(),

            nama: document.querySelector("#nama-produk").value.trim(),

            kategori: document.querySelector("#kategori-produk").value,

            harga: Number(document.querySelector("#harga-produk").value),

            deskripsi: document.querySelector("#deskripsi-produk").value.trim(),

            gambar: "img/" + document.querySelector("#gambar-produk").value

        };

        semua.push(produkBaru);

        // Menyimpan produk ke localStorage
        simpanProduk(semua);

        // Mengosongkan form
        formProduk.reset();

        // Menghapus tampilan validasi
        formProduk.classList.remove("was-validated");

        // Memperbarui tabel produk
        tampilkanProduk();

        // Menampilkan pemberitahuan
        beriTahu("Produk berhasil disimpan.");

    });


    // Menangani tombol hapus produk
    isiProduk.addEventListener("click", function(e) {

        // Memastikan tombol Hapus yang diklik
        if (e.target.dataset.urutan === undefined) return;

        // Meminta konfirmasi penghapusan
        if (confirm("Hapus produk ini?")) {

            // Mengambil seluruh data produk
            const semua = ambilProduk();

            // Menghapus produk berdasarkan urutan
            semua.splice(Number(e.target.dataset.urutan), 1);

            // Menyimpan perubahan
            simpanProduk(semua);

            // Memperbarui tabel produk
            tampilkanProduk();

            // Menampilkan pemberitahuan
            beriTahu("Produk berhasil dihapus.");

        }

    });


    // Menampilkan produk saat halaman pertama kali dibuka
    tampilkanProduk();

}


/* ============================================================
   9. MODE GELAP (PERTEMUAN 14)
   ============================================================ */

const tombolTema = document.querySelector("#tombolTema");

function terapkanTema(tema) {
    document.documentElement.setAttribute("data-bs-theme", tema);

    tombolTema.textContent =
        tema === "dark" ? "Mode Terang" : "Mode Gelap";
}

terapkanTema(localStorage.getItem("temaAdmin") || "light");

tombolTema.addEventListener("click", function() {
    const sekarang =
        document.documentElement.getAttribute("data-bs-theme");

    const baru = sekarang === "dark" ? "light" : "dark";

    localStorage.setItem("temaAdmin", baru);
    terapkanTema(baru);
});


/* ============================================================
   10. PROGRESS KOMPOSISI STATUS PESANAN (PERTEMUAN 14)
   ============================================================ */

function isiProgress() {
    const semua = ambilPesanan();

    ["Baru", "Diproses", "Selesai"].forEach(function(status) {

        const jumlah = semua.filter(function(p) {
            return p.status === status;
        }).length;

        const persen = semua.length > 0
            ? Math.round((jumlah / semua.length) * 100)
            : 0;

        const wadah = document.querySelector("#progress-" + status);

        if (!wadah) return;

        wadah.style.width = persen + "%";
        wadah.setAttribute("aria-valuenow", persen);

        wadah.querySelector(".progress-bar").textContent =
            persen > 0 ? persen + "%" : "";
    });
}