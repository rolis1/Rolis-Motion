# Rolis Motion | Hasil pengujian

**PASS** untuk pengujian lokal Chromium 161 dengan Playwright. Pengujian memakai berkas lokal, WebGL melalui SwiftShader, dan mode tanpa WebGL. Cakupan tidak termasuk perangkat fisik, Firefox, Safari, kepemilikan akun eksternal, Lighthouse, FPS, atau Core Web Vitals.

## 1. Pemeriksaan wajib

- R-02 PASS. Pemeriksaan teks HTML dan JavaScript tidak menemukan tanda pisah panjang.
- R-03 PASS. Tidak ada luapan horizontal pada 320, 360, 375, 390, 480, 640, 720, 735, 768, 800, 820, 844, 900, 1024, 1280, 1366, 1440 dan 1920 piksel. Target interaktif halaman berukuran minimal 44 × 44 piksel.
- R-17 PASS. Nomor objek sesuai tiga bentuk. Angka kontrol berasal dari nilai input.
- R-18 PASS. Tidak terdapat testimoni.
- R-23 PASS. Foto, motif radial, objek 3D, ikon teknologi dan pratinjau menggunakan materi proyek. Pola keempat memvisualisasikan kurva yang sudah ada.
- R-24 PASS. Semua tautan bagian mengarah ke ID yang tersedia.
- R-25 PASS. Rasio kontras teks utama dan sekunder terhadap latar terang sebesar 16,42 dan 7,64. Pada tema gelap nilainya 15,97 dan 9,78. Teks sekunder galeri paling rendah 9,77. Panah gelap di atas jingga paling rendah 5,56.
- R-26 PASS. Rekaman kontrol tersedia di bawah.
- R-27 PASS. Data proyek bersifat statis. Gambar yang gagal dimuat menampilkan keterangan, masukan kosong memakai kata bawaan, dan ekspor memiliki status proses serta pesan kegagalan. Simulasi kegagalan ekspor mengaktifkan kembali tombol.
- R-28 PASS. Halaman tidak memuat FAQ.
- R-32 PASS. Tab dan Enter mencapai konten, Enter membuka detail, Escape mengembalikan fokus ke proyek, dan fokus terlihat melalui garis luar.
- R-33 PASS. Perubahan ditulis langsung pada HTML, JS, dan CSS. esbuild hanya membundel sumber Three.js.
- R-34 PASS. Kedua tema diuji pada kedua bahasa. Pilihan tema dan bahasa bertahan setelah muat ulang.
- R-35 PASS. Build esbuild cocok dengan bundel situs. Pengujian interaksi selesai tanpa galat JavaScript atau konsol.
- R-36 PASS. Tidak ada skor performa atau hasil bisnis tambahan.
- R-37 PASS. Arah editorial dan tiga tingkat desain mengikuti DESIGN.md.
- R-38 PASS. Nama proyek cocok dengan artikel dan gambar sumber. Teks Ruang Jiwa merujuk foto meditasi pada pratinjau.
- R-39 PASS. Bahasa dokumen berganti EN/ID. Satu H1, landmark, tombol asli, label input, alt gambar, dan fokus tersedia. Preferensi pengurangan gerak memulai halaman dalam keadaan diam.
- R-40 PASS. Gambar utama memiliki dimensi dan prioritas tinggi. Gambar galeri dimuat saat dibutuhkan. Ikon dan kanvas memiliki ruang tetap. Skrip eksternal lokal memakai defer.

### Hasil interaksi

| Kontrol | Hasil |
| --- | --- |
| Lewati ke konten, nama di header | Tab dan Enter menuju #main. Nama menuju #top. |
| Karya, Lihat karya, Eksperimen, Tentang, Kontak | Membuka #work, #work, #play, #about, dan #contact. |
| EN dan ID | Judul, kontrol, label gambar dan teks studi kasus berganti bahasa. |
| Sakelar tema | Memilih terang dan gelap, termasuk saat animasi aktif. |
| Objek sebelumnya dan berikutnya | Penghitung berputar 01, 02, 03, 01 dan kembali ke 03. PNG berganti ketika WebGL tidak tersedia. |
| Objek 3D | Klik, geser, empat panah dan Home diuji. Simulasi hilangnya konteks menampilkan PNG dan tetap memungkinkan pemilihan objek. |
| Gerak halaman dan jeda teknologi | Status gerak berubah dua arah. Jeda lokal menghentikan dan melanjutkan daftar. Saat gerak halaman mati semua teknologi tersedia sebagai daftar statis. |
| Kisi dan daftar | Susunan dan status pilihan berubah. Proyek dapat dibuka dari kedua tampilan. |
| Café POS, Ruang Jiwa, My Journal | Masing-masing membuka judul, isi dan gambar sesuai slug. Klik gambar memperbesar dan memperkecil. |
| Proyek sebelumnya, berikutnya dan panah keyboard | Judul dan alamat berpindah dua arah, termasuk dari ujung daftar. |
| Silang, Escape, klik di luar, Back | Menutup dialog. Forward membuka lagi. Muat ulang #work/ruang-jiwa menampilkan Ruang Jiwa. |
| Simulasi gambar rusak | Keterangan pengganti tampil. Berpindah ke proyek berikutnya memulihkan pratinjau. |
| Gelombang, Orbit, Huruf, Simpul | Empat gambar berbeda dirender. Hanya Huruf yang menampilkan kolom teks. |
| Teks, posisi, intensitas, kecepatan | Masukan Rolis Liu tampil di kanvas. Geser, klik dan tombol panah mengubah posisi. Intensitas mencapai 100% dan kecepatan 1,25×. |
| Putar di sini, Jeda, Atur ulang | Animasi lokal berjalan saat gerak halaman tetap mati. Jeda menonaktifkan kecepatan. Reset mengembalikan 55%, 1×, posisi tengah, dan teks bawaan. |
| Unduh PNG | Empat unduhan pada desktop dan empat pada emulasi ponsel berhasil dibuka sebagai PNG berisi gambar dengan latar buram penuh. |
| Pengalaman dan pendidikan | Tautan menuju #experience. Ketiga rincian bisa dibuka dan ditutup dengan klik dan Enter. |
| Salin email | Chromium lokal menyeleksi alamat saat akses clipboard ditolak. Simulasi Clipboard API menerima alamat yang sesuai. Penulisan ke clipboard sistem tidak diuji. |
| Email, Instagram, LinkedIn, GitHub | Klik dicegat saat pengujian. Tujuannya rolisliu0@gmail.com, instagram.com/rolis_liu/, linkedin.com/in/rolis-liu/, dan github.com/rolis1. Tidak ada pesan dikirim. |
| Ke atas | Kembali ke #top. |

## 2. Fungsi visual

- R-01 PASS. Gradasi memberi volume pada objek dan membedakan siang dari malam pada sakelar tema.
- R-04 PASS. Kisi, garis daftar, ikon unduhan, dan tanda pembesaran mewakili aksi terkait.
- R-06 PASS. DM Sans variabel menyatukan judul rapat dan isi yang lebih renggang.
- R-07 PASS. Bidang polos menyisakan ruang bagi kurva beralur.
- R-08 PASS. Panah menunjukkan arah gulir, perpindahan proyek dan pembukaan detail.
- R-09 PASS. Indikator angka menandai posisi pilihan, tanpa lencana promosi.
- R-10 PASS. Tidak ada lapisan kaca kabur.
- R-12 PASS. Bayangan menandai jarak objek dari bidang dan membedakan gambar potret dari alasnya.
- R-13 PASS. Cahaya terbatas pada material, latar objek dan sakelar tema.
- R-14 PASS. Kisi membandingkan karya secara setara. Daftar mengutamakan judul. Dialog menampilkan rasio asli.
- R-19 PASS. Judul masuk dulu, objek berputar dan merespons gestur. Jejak mouse dibatasi pada objek dan kanvas. Jeda dan pengurangan gerak tersedia.
- R-22 PASS. Kurva simpul di pembuka menjadi materi eksperimen interaktif.

## 3. Karakter

- PASS. ENERGY 3 / RHYTHM 3 / MOTION 3 berasal dari arahan proyek.
- PASS. Judul besar, pembuka asimetris dan putaran tiga dimensi menerapkan arahan tersebut.
- PASS. Fokus beralih dari peran dan objek ke karya, kanvas, pengalaman dan email.
- PASS. Margin menyatukan header, judul, galeri dan kontak. Jarak antarkelompok memisahkan fungsi.
- PASS. Jingga menyoroti tindakan menuju karya dan pilihan pola.
- PASS. Simpul, alur dan titik judul muncul kembali pada eksperimen dan navigasi.
- PASS. Pembacaan arah desain diumumkan sebelum penyuntingan.

## 4. Konsistensi

- C-1 PASS. DESIGN.md mencatat tujuan warna, huruf, jarak, ikon dan gerak.
- C-2 PASS. Rekaman kontrol mencakup klik, keyboard dan sentuhan emulasi.
- C-3 PASS. Pembuka, karya, eksperimen, profil, pengalaman dan kontak memiliki isi khusus Rolis.
- C-4 PASS. Dua tema, dua bahasa, layar sempit, gerak terbatas dan kegagalan WebGL diuji.
- C-5 PASS. Gambar serta isi proyek berasal dari situs yang dikerjakan.
- R-05 PASS. Galeri, bidang interaktif, linimasa dan kontak memakai susunan berbeda.
- R-11 PASS. Tombol ikon berbentuk lingkaran, bingkai media bersudut lunak, dan pemilih pola memakai garis bawah.
- R-15 PASS. Lihat karya, Unduh PNG dan Salin email menyatakan hasil tindakan.
- R-16 PASS. Pengantar menyebut kasir kafe dan agenda kuliah.
- R-20 PASS. Motif simpul beralur hadir di dua bagian interaktif.
- R-21 PASS. Preferensi sistem menentukan tema awal, lalu pengguna dapat memilih sendiri.
- R-29 PASS. Gading, tinta dan aksen jingga dipakai konsisten di luar gambar karya.
- R-30 PASS. Identitas visual mengikuti geometri dan aset asli Rolis Motion.
- R-31 PASS. DESIGN.md dan DECISIONS.md menyimpan alasan dan konsekuensi keputusan utama.
