# Rolis Motion

Buka index.html di Chrome, Edge, Firefox, atau Safari. Seluruh aset disimpan lokal. Folder yang dibutuhkan untuk hosting statis hanya assets, bersama index.html, style.css dan main.js di direktori induknya.

## Penyuntingan

- index.html memuat nama, foto, kontak, judul proyek dan tautan.
- main.js mengatur teks dialog, pergantian bentuk, pintasan gerak, dan animasi saat menggulir.
- style.css mengatur tata letak, warna dan transisi.
- scene.js berisi kurva parametrik, pencahayaan dan material Three.js. Setelah mengubahnya, jalankan npm ci lalu npm run build di folder ini. Hasilnya masuk ke assets/scene.min.js. Tiga PNG form adalah render statis untuk perangkat tanpa WebGL. Jika geometri diganti, perbarui render statisnya juga.
- DM Sans dan Three.js disertakan bersama lisensi di assets.

## Sumber isi

Nama, potret, email, tautan akun dan pratinjau proyek berasal dari Portfolio-new/myportfolio. Salinan berbahasa Inggris diperbarui untuk menonjolkan interaksi dan desain antarmuka. Periksa kembali alamat kontak sebelum publikasi. Situs belum diunggah ke hosting.

