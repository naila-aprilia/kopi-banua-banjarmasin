
/* ========================================================================
   KOPI BANUA - js/script.js

   Nama          : Naila Aprilia
   NPM           : 2510020106
   Program Studi : Sistem Informasi
   Kelas         : Reguler Siang Banjarmasin (3A)
   Universitas   : Universitas Islam Kalimantan Muhammad Arsyad
                   Al Banjari (UNISKA MAB)
   Mata Kuliah   : Pemrograman Web 1
   
   ------------------------------------------------------------------------
   Dipanggil SETELAH js/data.js, sehingga variabel dan fungsi berikut
   sudah tersedia:
   produk, formatRupiah, hitungSubtotal, cariProduk, ambilPesanan,
   dan amankanTeks.
   ======================================================================== */


/* =========================================================================
   1. MERENDER KARTU MENU DARI ARRAY (Pertemuan 10)
   ========================================================================= */

const wadah = document.querySelector(".grid-menu");
const pesanMenuKosong = document.querySelector(".menu-kosong");

function tampilkanProduk(daftar) {
    // Kosongkan wadah agar kartu tidak menumpuk saat filter digunakan.
    wadah.innerHTML = "";

    daftar.forEach(function (p) {
        // Amankan teks produk sebelum dimasukkan ke dalam innerHTML.
        const nama = amankanTeks(p.nama);

        wadah.innerHTML += `
            <article class="kartu-menu">
                <img src="${amankanTeks(p.gambar)}" alt="${nama}" width="800" height="600" loading="lazy">
                <p class="kelas-kategori">${amankanTeks(p.kategori)}</p>
                <h3>${nama}</h3>
                <p>${amankanTeks(p.deskripsi)}</p>
                <p class="harga">${formatRupiah(p.harga)}</p>
                <a class="tombol tombol-utama" href="#pesan" data-id="${p.id}">Pesan menu ini</a>
            </article>`;
    });

    pesanMenuKosong.hidden = daftar.length > 0;
}

/* =========================================================================
   2. FILTER KATEGORI, PENCARIAN, DAN PENGURUTAN (Pertemuan 10 + tugas BT)
   ========================================================================= */

const tombolFilter = document.querySelectorAll(".filter button");
const kotakCari = document.querySelector("#cari-menu");
const pilihUrutan = document.querySelector("#urutan");

// Menyimpan keadaan filter, pencarian, dan pengurutan saat ini.
const keadaan = {
    kategori: "semua",
    kata: "",
    urutan: "bawaan"
};

function terapkanTampilan() {
    let hasil = produk;

    // Menyaring produk berdasarkan kategori yang dipilih.
    if (keadaan.kategori !== "semua") {
        hasil = hasil.filter((p) => p.kategori === keadaan.kategori);
    }

    // Menyaring produk berdasarkan kata kunci pencarian.
    if (keadaan.kata !== "") {
        hasil = hasil.filter((p) => p.nama.toLowerCase().includes(keadaan.kata));
    }

    // Mengurutkan harga tanpa mengubah array produk asli.
    if (keadaan.urutan === "termurah") {
        hasil = hasil.slice().sort((a, b) => a.harga - b.harga);
    } else if (keadaan.urutan === "termahal") {
        hasil = hasil.slice().sort((a, b) => b.harga - a.harga);
    }

    tampilkanProduk(hasil);
}

// Mengatur tombol filter kategori.
tombolFilter.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        keadaan.kategori = tombol.dataset.kategori;

        // Menandai tombol kategori yang sedang aktif.
        tombolFilter.forEach(function (t) {
            const aktif = t === tombol;
            t.classList.toggle("aktif", aktif);
            t.setAttribute("aria-pressed", aktif);
        });

        terapkanTampilan();
    });
});

// Menjalankan pencarian ketika pengguna mengetik.
kotakCari.addEventListener("input", function () {
    keadaan.kata = kotakCari.value.trim().toLowerCase();
    terapkanTampilan();
});

// Mengatur urutan produk berdasarkan harga.
pilihUrutan.addEventListener("change", function () {
    keadaan.urutan = pilihUrutan.value;
    terapkanTampilan();
});

// Menampilkan seluruh produk saat halaman pertama kali dibuka.
terapkanTampilan();

/* =========================================================================
   3. MENU HAMBURGER (Pertemuan 10)
   ========================================================================= */

const tombolMenu = document.querySelector(".tombol-menu");
const daftarNav = document.querySelector("nav ul");

function aturMenu(terbuka) {
    daftarNav.classList.toggle("tampil", terbuka);
    tombolMenu.setAttribute("aria-expanded", terbuka);
}

// Membuka atau menutup menu navigasi.
tombolMenu.addEventListener("click", function () {
    aturMenu(!daftarNav.classList.contains("tampil"));
});

// Menutup menu setelah salah satu tautan navigasi diklik.
daftarNav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") aturMenu(false);
});

// Menutup menu menggunakan tombol Escape.
document.addEventListener("keyup", function (e) {
    if (e.key === "Escape") aturMenu(false);
});

/* =========================================================================
   4. MODE GELAP DAN PENYIMPANAN DI localStorage (Pertemuan 10 dan 11)
   ========================================================================= */

const tombolTema = document.querySelector(".tombol-tema");
const KUNCI_TEMA = "temaKopiBanua";

function terapkanTema(gelap) {
    document.body.classList.toggle("gelap", gelap);
    tombolTema.setAttribute("aria-pressed", gelap);
    tombolTema.querySelector("[aria-hidden]").innerHTML = gelap ? "&#9728;" : "&#9790;";
}

// Mengubah tema dan menyimpan pilihan pengguna.
tombolTema.addEventListener("click", function () {
    const gelap = !document.body.classList.contains("gelap");

    terapkanTema(gelap);
    localStorage.setItem(KUNCI_TEMA, gelap ? "gelap" : "terang");
});

// Menerapkan tema yang sebelumnya tersimpan.
terapkanTema(localStorage.getItem(KUNCI_TEMA) === "gelap");

/* =========================================================================
   5. FORM PEMESANAN: PILIHAN MENU DAN PERKIRAAN TOTAL (Pertemuan 10 dan 11)
   ========================================================================= */

const form = document.querySelector("#form-pesan");
const pilihMenu = document.querySelector("#pilih-menu");
const kotakGalat = document.querySelector("#pesan-galat");
const kotakSukses = document.querySelector("#pesan-sukses");
const perkiraanTotal = document.querySelector("#perkiraan-total");

// Validasi form ditangani oleh JavaScript.
form.noValidate = true;

// Mengisi pilihan menu berdasarkan data produk.
produk.forEach(function (p) {
    const opsi = document.createElement("option");
    opsi.value = p.id;
    opsi.textContent = p.nama + " - " + formatRupiah(p.harga);
    pilihMenu.appendChild(opsi);
});

function hitungPerkiraan() {
    const p = cariProduk(Number(pilihMenu.value));
    const jumlah = Number(form.jumlah.value);
    const total = p && jumlah > 0 ? hitungSubtotal(p.harga, jumlah) : 0;

    perkiraanTotal.textContent = formatRupiah(total);
}

// Memperbarui perkiraan total ketika isian form berubah.
form.addEventListener("input", hitungPerkiraan);

// Tombol "Pesan menu ini" langsung memilih menu pada form.
// Menggunakan event delegation agar seluruh kartu ditangani oleh satu event.
wadah.addEventListener("click", function (e) {
    const tautan = e.target.closest("[data-id]");

    if (!tautan) return;

    pilihMenu.value = tautan.dataset.id;
    hitungPerkiraan();
});

/* =========================================================================
   6. VALIDASI FORM (Pertemuan 11)
   ========================================================================= */

function tandaiIsian(isian, salah) {
    if (salah) {
        isian.setAttribute("aria-invalid", "true");
    } else {
        isian.removeAttribute("aria-invalid");
    }
}

function tampilkanGalat(galat) {
    kotakGalat.innerHTML =
        "<p><strong>Periksa kembali isian berikut:</strong></p>" +
        "<ul><li>" + galat.join("</li><li>") + "</li></ul>";

    kotakGalat.focus();
}

// Memeriksa seluruh isian ketika form dikirim.
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const galat = [];
    kotakSukses.hidden = true;

    const nama = form.nama.value.trim();
    const wa = form.wa.value.trim();
    const idMenu = form.menu.value;
    const jumlah = Number(form.jumlah.value);
    const catatan = form.catatan.value.trim();

    // Memeriksa kesesuaian setiap isian dengan ketentuan form.
    const namaSalah = nama.length < 3;
    const waSalah = !/^08[0-9]{8,11}$/.test(wa);
    const menuSalah = idMenu === "";
    const jumlahSalah = !Number.isInteger(jumlah) || jumlah < 1 || jumlah > 20;

    if (namaSalah) galat.push("Nama minimal 3 huruf.");
    if (waSalah) galat.push("Nomor WhatsApp harus diawali 08 dan terdiri atas 10 sampai 13 digit.");
    if (menuSalah) galat.push("Pilih salah satu menu.");
    if (jumlahSalah) galat.push("Jumlah harus bilangan bulat antara 1 sampai 20.");
    if (catatan.length > 200) galat.push("Catatan maksimal 200 karakter.");

    // Memberikan penanda pada isian yang tidak sesuai.
    tandaiIsian(form.nama, namaSalah);
    tandaiIsian(form.wa, waSalah);
    tandaiIsian(form.menu, menuSalah);
    tandaiIsian(form.jumlah, jumlahSalah);

    // Menghentikan proses apabila masih terdapat kesalahan.
    if (galat.length > 0) {
        tampilkanGalat(galat);
        return;
    }

    kotakGalat.innerHTML = "";
    simpanPesanan(nama, wa, idMenu, jumlah, form.cara.value, catatan);
});

/* =========================================================================
   7. MENYIMPAN PESANAN KE localStorage (Pertemuan 11)
   ========================================================================= */

function simpanPesanan(nama, wa, idMenu, jumlah, cara, catatan) {
    const p = cariProduk(Number(idMenu));

    const baru = {
        id: Date.now(), // Angka milidetik sebagai ID unik.
        nama: nama,
        wa: wa,
        menu: p.nama,
        jumlah: jumlah,
        total: hitungSubtotal(p.harga, jumlah),
        waktu: new Date().toISOString(),
        status: "Baru", // Status dapat diubah melalui dashboard admin.
        cara: cara,
        catatan: catatan
    };

    const semua = ambilPesanan();
    semua.push(baru);
    simpanSemuaPesanan(semua);

    // Mengosongkan form setelah pesanan berhasil disimpan.
    form.reset();
    hitungPerkiraan();

    // Menampilkan pemberitahuan bahwa pesanan berhasil disimpan.
    kotakSukses.textContent = "Terima kasih, " + nama + "! Pesanan " + p.nama +
        " sebanyak " + jumlah + " tersimpan. Total " + formatRupiah(baru.total) + ".";
    kotakSukses.hidden = false;

    tampilkanPesanan();
}

/* =========================================================================
   8. MENAMPILKAN DAN MENGHAPUS PESANAN (Pertemuan 11)
   ========================================================================= */

const tbody = document.querySelector("#tabel-pesanan tbody");

const sel = {
    total: document.querySelector("#total-semua"),
    jumlah: document.querySelector("#jumlah-pesanan"),
    kosong: document.querySelector(".tabel-kosong"),
    tombolKosongkan: document.querySelector("#kosongkan")
};

// Mengubah format waktu agar mudah dibaca.
function formatWaktu(iso) {
    return new Date(iso).toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function tampilkanPesanan() {
    // Mengurutkan pesanan terbaru agar tampil di bagian atas.
    const semua = ambilPesanan().sort((a, b) => b.id - a.id);
    tbody.innerHTML = "";

    semua.forEach(function (p) {
        const status = p.status || "Baru";

        tbody.innerHTML += `
            <tr>
                <td>${formatWaktu(p.waktu)}</td>
                <td>${amankanTeks(p.nama)}</td>
                <td>${amankanTeks(p.menu)}</td>
                <td class="angka">${p.jumlah}</td>
                <td class="angka">${formatRupiah(p.total)}</td>
                <td><span class="status">${amankanTeks(status)}</span></td>
                <td><button type="button" class="tombol-hapus" data-id="${p.id}">Hapus</button></td>
            </tr>`;
    });

    // Menghitung total keseluruhan dan jumlah pesanan.
    const totalSemua = semua.reduce((jumlah, p) => jumlah + p.total, 0);

    sel.total.textContent = formatRupiah(totalSemua);
    sel.jumlah.textContent = semua.length + " pesanan";
    sel.kosong.hidden = semua.length > 0;
}

// Menghapus pesanan menggunakan event delegation.
tbody.addEventListener("click", function (e) {
    if (!e.target.classList.contains("tombol-hapus")) return;

    const id = Number(e.target.dataset.id);
    const sisa = ambilPesanan().filter((p) => p.id !== id);

    simpanSemuaPesanan(sisa);
    tampilkanPesanan();
});

// Menghapus seluruh pesanan setelah pengguna memberikan konfirmasi.
sel.tombolKosongkan.addEventListener("click", function () {
    if (confirm("Hapus seluruh pesanan yang tersimpan di peramban ini?")) {
        localStorage.removeItem(KUNCI_PESANAN);
        tampilkanPesanan();
    }
});

// Menampilkan pesanan yang tersimpan saat halaman dibuka.
tampilkanPesanan();

/* =========================================================================
   9. TAHUN HAK CIPTA OTOMATIS
   ========================================================================= */

// Mengambil tahun berjalan untuk ditampilkan pada footer.
document.querySelector("#tahun").textContent = new Date().getFullYear();