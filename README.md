# Rolis Motion

Buka index.html di Chrome, Edge, Firefox, atau Safari. Seluruh aset disimpan lokal. Folder yang dibutuhkan untuk hosting statis hanya assets, bersama index.html, style.css dan main.js di direktori induknya.

## Penyuntingan

- index.html memuat nama, foto, kontak, judul proyek dan tautan.
- Setiap artikel memiliki `data-slug` unik, judul, ringkasan, gambar, dan templat studi kasus. Teks utama berbahasa Inggris. Atribut `data-id`, `data-id-label`, dan `data-id-alt` menyimpan terjemahan bahasa Indonesia.
- main.js mengatur bahasa, tema, galeri, tautan proyek, pergantian bentuk, gerak, dan ekspor Playground.
- style.css mengatur tata letak, warna dan transisi.
- scene.js berisi kurva parametrik, pencahayaan dan material Three.js. Setelah mengubahnya, jalankan npm ci lalu npm run build di folder ini. Hasilnya masuk ke assets/scene.min.js. Tiga PNG form adalah render statis untuk perangkat tanpa WebGL. Jika geometri diganti, perbarui render statisnya juga.
- DM Sans dan Three.js disertakan bersama lisensi di assets.

## Cara mencoba

- Buka `index.html#work/cafe-pos`, `index.html#work/ruang-jiwa`, atau `index.html#work/my-journal`. Klik gambar untuk memperbesar. Tombol panah kiri dan kanan berpindah proyek. Escape menutup detail.
- Pada objek 3D, geser atau gunakan tombol panah. Home mengembalikan sudut. Jika WebGL tidak tersedia, dua tombol arah tetap bisa mengganti gambar statis.
- Di Playground, pilih pola dan atur intensitasnya. Geser pada kanvas atau gunakan tombol panah saat kanvas mendapat fokus. Putar untuk mengatur kecepatan. Mode Huruf menerima teks hingga 16 karakter. Jeda dan pilih Unduh PNG untuk menyimpan bingkai.
- Tombol gerak halaman menghentikan animasi. Putar di sini hanya menjalankan Playground. Pilihan tema dan bahasa disimpan bila browser mengizinkan.

## Sumber isi

Nama, potret, email, dan tautan akun berasal dari portofolio sebelumnya. Pratinjau menggunakan `assets/cafe-pos.webp`, `assets/project-1.png` dan `assets/my-journal.webp`. Riwayat pengalaman dan pendidikan berasal dari konten situs. Uji lokal dan batas verifikasi tercatat di QA.md.

