# Portofolio Umamah

Website portofolio pribadi milik **Umamah**, mahasiswi Teknologi Rekayasa Perangkat Lunak (Software Engineering Technology) di IDN Polytechnic. Website ini menampilkan profil, layanan, pengalaman, keahlian, *tech stack*, dan proyek-proyek yang pernah dibuat. Halamannya responsif, jadi nyaman dibuka di laptop maupun HP.

🔗 **Demo online:** https://ummh36-hash.github.io/portofolio/

![Tampilan portofolio](assets/images/profil/foto-berdiri.png)

## Fitur

- **Hero interaktif:** teks yang diketik otomatis, simbol kode melayang, dan folder warna-warni yang bisa di-drag.
- **Tentang Saya:** profil singkat, kampus, domisili, dan teknologi yang dikuasai.
- **Layanan:** Pengembangan Web, Desain UI/UX, serta Backend & API.
- **Pengalaman, Keahlian, Pendidikan, dan Tools** dalam bentuk timeline.
- **Tech Stack:** Frontend, Backend, Database, serta UI & Tools.
- **Proyek pilihan:** 9 proyek lengkap dengan screenshot, filter kategori (Web App, Game, Website), serta link ke kode dan demo.
- **Kontak:** Email, Instagram, GitHub, dan LinkedIn.
- **Animasi:** muncul saat di-scroll, efek miring 3D, tombol magnet, kursor custom, dan bar progres scroll.
- **Tampilan HP:** menu bawah ala aplikasi, kartu yang bisa digeser ke samping, dan tata letak yang lebih ringkas.

## Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Struktur halaman |
| CSS3 (Flexbox, Grid, Media Query, Animation) | Tampilan, tata letak responsif, dan animasi |
| JavaScript (ES6+) | Daftar proyek, filter, animasi scroll, dan menu bawah HP |
| React 18 (via CDN) | Komponen animasi interaktif (teks diketik, tilt 3D, drag folder, dll.) |
| Google Fonts | Font Anton, Alex Brush, Poppins, dan JetBrains Mono |
| GitHub Pages | Hosting website |

Website ini **tidak memerlukan instalasi** (tanpa `npm install`, tanpa build). React dimuat langsung dari CDN unpkg, dan kode komponennya sudah dikompilasi ke JavaScript biasa supaya ringan dibuka di HP.

## Struktur Folder

```
portofolio/
├── index.html                  # Halaman utama (struktur HTML)
├── README.md                   # Dokumentasi project
├── .gitignore
└── assets/
    ├── css/
    │   └── style.css           # Seluruh styling + tampilan responsif (HP & laptop)
    ├── js/
    │   ├── main.js             # Foto profil, menu bawah HP, animasi scroll, daftar proyek
    │   └── animasi.js          # Komponen React untuk animasi interaktif
    └── images/
        ├── favicon.svg         # Ikon tab browser
        ├── profil/             # Foto profil
        └── projects/           # Screenshot tiap proyek
```

## Cara Menjalankan

### 1. Buka langsung di browser (paling mudah)

1. Clone repository ini:
   ```bash
   git clone https://github.com/ummh36-hash/portofolio.git
   ```
2. Masuk ke folder project:
   ```bash
   cd portofolio
   ```
3. Buka file `index.html` dengan klik dua kali, atau klik kanan lalu **Open with → Chrome**.

> Perlu koneksi internet supaya font Google dan React dari CDN bisa dimuat.

### 2. Menggunakan Live Server (VS Code)

1. Buka folder project di **Visual Studio Code**.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
4. Website terbuka di `http://127.0.0.1:5500`.

### 3. Melihat tampilan HP di laptop

Buka website di Chrome, tekan **F12**, lalu klik ikon **Toggle device toolbar** (📱) dan pilih ukuran HP, misalnya iPhone 12 Pro.

## Cara Mengubah Isi

- **Daftar proyek:** edit array `PROJECTS` di [`assets/js/main.js`](assets/js/main.js). Simpan screenshot proyek di `assets/images/projects/`.
- **Foto profil:** ganti file di `assets/images/profil/`.
- **Warna tema:** ubah variabel CSS di bagian `:root` pada [`assets/css/style.css`](assets/css/style.css).

## Proyek yang Ditampilkan

| Proyek | Teknologi | Repository |
|---|---|---|
| Study Planner | HTML, CSS, JavaScript (PWA) | [study-planner](https://github.com/ummh36-hash/study-planner) |
| Cuanis | Laravel, Livewire | [cuanis](https://github.com/ummh36-hash/cuanis) |
| Booking Salon | Laravel | [bookingSalonUmam](https://github.com/ummh36-hash/bookingSalonUmam) |
| KIMI Finance | React, Express, SQLite | [dashboard-finance](https://github.com/ummh36-hash/dashboard-finance) |
| Game Edukasi PAUD | HTML, JavaScript | [Folder-Baru](https://github.com/ummh36-hash/Folder-Baru) |
| Kota Ilmu 3D | Three.js, JavaScript | [gameEdu](https://github.com/ummh36-hash/gameEdu) |
| Yayasan Jannatul Firdaus | HTML, CSS | [yayasan-jannatul-firdaus](https://github.com/ummh36-hash/yayasan-jannatul-firdaus) |
| Yayasan Salsabila | HTML, Tailwind CSS | [yayasan_salsabila](https://github.com/ummh36-hash/yayasan_salsabila) |
| GlowFit Landing | HTML, CSS | [GlowFit-Landing](https://github.com/ummh36-hash/GlowFit-Landing) |

## Pembuat

**Umamah**, Mahasiswi Software Engineering Technology, IDN Polytechnic

- Email: [ummh36@gmail.com](mailto:ummh36@gmail.com)
- GitHub: [@ummh36-hash](https://github.com/ummh36-hash)
- Instagram: [@ummh36](https://instagram.com/ummh36)
- LinkedIn: [umamah36](https://www.linkedin.com/in/umamah36/)
