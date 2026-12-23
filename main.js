// ===== BAGIAN 1: PENCARIAN DAN FILTER =====

// Ambil elemen yang dibutuhkan dari HTML
const kotakCari = document.getElementById("cari");
const tombolKategori = document.querySelectorAll(".tombol-kategori");
const tombolReset = document.getElementById("reset");
const semuaKartu = document.querySelectorAll(".kartu");
const pesanKosong = document.getElementById("pesan-kosong");

// Menyimpan kategori yang sedang dipilih
let kategoriAktif = "Semua";

// Fungsi untuk menampilkan atau menyembunyikan kartu
function tampilkanKartu() {
  const kataKunci = kotakCari.value.toLowerCase().trim();
  let jumlahTampil = 0;

  semuaKartu.forEach(function (kartu) {
    const teksKartu = kartu.textContent.toLowerCase();

    // Kartu cocok kalau kategorinya sesuai DAN kata kuncinya ada di teks kartu
    const cocokKategori = kategoriAktif === "Semua" || kartu.dataset.kategori === kategoriAktif;
    const cocokKata = teksKartu.includes(kataKunci);

    if (cocokKategori && cocokKata) {
      kartu.classList.remove("hidden");
      jumlahTampil++;
    } else {
      kartu.classList.add("hidden");
    }
  });

  // Kalau tidak ada kartu yang cocok, tampilkan pesan
  if (jumlahTampil === 0) {
    pesanKosong.classList.remove("hidden");
  } else {
    pesanKosong.classList.add("hidden");
  }
}

// Mengubah tampilan tombol kategori yang aktif
function setTombolAktif(kategori) {
  tombolKategori.forEach(function (tombol) {
    const aktif = tombol.dataset.kategori === kategori;
    tombol.classList.toggle("aktif", aktif);
    tombol.setAttribute("aria-pressed", aktif);
  });
}

// Saat mengetik di kolom pencarian
kotakCari.addEventListener("input", tampilkanKartu);

// Saat tombol kategori diklik
tombolKategori.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    kategoriAktif = tombol.dataset.kategori;
    setTombolAktif(kategoriAktif);
    tampilkanKartu();
  });
});

// Saat tombol reset diklik
tombolReset.addEventListener("click", function () {
  kotakCari.value = "";
  kategoriAktif = "Semua";
  setTombolAktif("Semua");
  tampilkanKartu();
});


// ===== BAGIAN 2: VALIDASI FORMULIR =====

const form = document.getElementById("form-minat");
const pesanSukses = document.getElementById("pesan-sukses");

// Menampilkan pesan error di bawah kolom
function tampilkanError(idKolom, pesan) {
  document.getElementById("error-" + idKolom).textContent = pesan;
  document.getElementById(idKolom).classList.add("salah");
}

// Menghapus pesan error
function hapusError(idKolom) {
  document.getElementById("error-" + idKolom).textContent = "";
  document.getElementById(idKolom).classList.remove("salah");
}

// Saat formulir dikirim
form.addEventListener("submit", function (event) {
  event.preventDefault(); // supaya halaman tidak reload

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const topik = document.getElementById("topik").value;
  const pesan = document.getElementById("pesan").value.trim();

  let semuaBenar = true;
  let kolomPertamaSalah = null;

  // Cek nama
  if (nama.length < 3) {
    tampilkanError("nama", "Nama minimal 3 karakter.");
    semuaBenar = false;
    kolomPertamaSalah = kolomPertamaSalah || "nama";
  } else {
    hapusError("nama");
  }

  // Cek email
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!polaEmail.test(email)) {
    tampilkanError("email", "Format email belum benar. Contoh: nama@email.com");
    semuaBenar = false;
    kolomPertamaSalah = kolomPertamaSalah || "email";
  } else {
    hapusError("email");
  }

  // Cek topik
  if (topik === "") {
    tampilkanError("topik", "Silakan pilih topik.");
    semuaBenar = false;
    kolomPertamaSalah = kolomPertamaSalah || "topik";
  } else {
    hapusError("topik");
  }

  // Cek pesan
  if (pesan.length < 10) {
    tampilkanError("pesan", "Pesan minimal 10 karakter.");
    semuaBenar = false;
    kolomPertamaSalah = kolomPertamaSalah || "pesan";
  } else {
    hapusError("pesan");
  }

  if (semuaBenar) {
    // Data valid: tampilkan pesan berhasil (tidak dikirim ke server)
    pesanSukses.textContent = "Terima kasih, " + nama + "! Minatmu untuk topik " + topik.toLowerCase() + " sudah kami catat.";
    pesanSukses.classList.remove("hidden");
    form.reset();
  } else {
    // Data belum valid: sembunyikan pesan berhasil dan fokus ke kolom yang salah
    pesanSukses.classList.add("hidden");
    document.getElementById(kolomPertamaSalah).focus();
  }
});

// Hapus pesan error saat pengguna mulai memperbaiki isi kolom
["nama", "email", "topik", "pesan"].forEach(function (idKolom) {
  document.getElementById(idKolom).addEventListener("input", function () {
    hapusError(idKolom);
  });
});
