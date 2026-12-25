# Rolis Motion | Laporan pengujian

PASS pada Chrome lokal melalui Playwright. Pengujian mencakup WebGL dengan SwiftShader dan mode tanpa WebGL. Pengujian tidak mengukur FPS, Lighthouse atau Core Web Vitals. Belum ada pengujian perangkat fisik atau browser lain.

## 1. Pemeriksaan wajib

- R-02 PASS. Teks situs bebas tanda pisah panjang.
- R-03 PASS. Lebar dokumen sama dengan viewport di 320, 375, 390, 768, 1024, 1280 dan 1440 piksel. Target aktif minimal 44 piksel.
- R-17 PASS. Penghitung 01 sampai 03 mengikuti tiga geometri nyata.
- R-18 PASS. Tidak ada testimoni.
- R-23 PASS. Potret dan gambar karya memakai aset lama. Teks nama dan motif putar menjadi identitas visual dalam lingkup desain yang didelegasikan.
- R-24 PASS. Semua tautan bagian mengarah ke ID yang ada.
- R-25 PASS. Teks utama #191917 dan sekunder #504f4c serta #666560 di atas #f8f7f3 melampaui 4.5 banding 1. Teks galeri #c2c1bd di atas #191917. Jingga hanya aksen.
- R-26 PASS. Hasil setiap kontrol dicatat di bawah.
- R-27 PASS. Isi statis, tanpa permintaan data. PNG terlihat sebelum renderer siap dan menggantikan WebGL jika tidak tersedia.
- R-28 PASS. Tanpa FAQ.
- R-32 PASS. Tab dan Enter membuka pintasan. Enter membuka dialog, Escape menutup dan mengembalikan fokus ke proyek. Garis fokus 3 piksel.
- R-33 PASS. Kode sumber langsung dan build esbuild tanpa skrip penambal.
- R-34 PASS. Satu palet tetap, tanpa tombol tema.
- R-35 PASS. npm run build sukses. Uji akhir tanpa error konsol.
- R-36 PASS. Tanpa klaim skor atau hasil bisnis.
- R-37 PASS. Arahan portofolio penuh gerak dan tiga tingkat desain ditetapkan sebelum implementasi.
- R-38 PASS. Sumber proyek dan kontak tercatat di README.
- R-39 PASS. HTML lang en, judul, landmark, satu H1, tombol asli, nama aksesibel dan pointer. Reduced motion memulai halaman dalam keadaan diam.
- R-40 PASS. Dimensi gambar ditetapkan, gambar utama prioritas tinggi, skrip lokal defer.

### Rekaman interaksi

- Skip to content membuka #main dengan keyboard.
- Rolis Liu membuka #top.
- Work dan Scroll to work masing-masing membuka #work.
- About membuka #about.
- Let’s talk membuka #contact.
- Ruang Jiwa membuka dialog pertama. Tombol silang menutupnya.
- JagoGitar membuka dialog kedua. Escape menutupnya.
- Back to the sculptures dan Back to top masing-masing membuka #top.
- Next sculpture menghasilkan 02, 03, lalu 01. Previous sculpture mengembalikan 02 ke 01.
- Motion on dan Motion off mengubah status. Dua screenshot berjarak 400 ms identik setelah jeda.
- Klik email menghasilkan mailto:rolisliu0@gmail.com.
- Klik GitHub menghasilkan https://github.com/rolis1.
- Klik LinkedIn menghasilkan https://www.linkedin.com/in/rolis-liu/.
- Tiga klik eksternal dicegat untuk memeriksa tujuan. Tidak ada email terkirim atau pemeriksaan kepemilikan akun.

## 2. Fungsi visual

- R-01 PASS. Gradasi lokal menggambarkan bayangan dan material jingga.
- R-04 PASS. Gelombang mengikuti keadaan animasi.
- R-06 PASS. DM Sans variabel merapatkan judul sambil menjaga teks isi terbaca.
- R-07 PASS. Bidang polos memberi ruang gerak.
- R-08 PASS. Panah menerangkan arah gulir, pemilihan, dan pembukaan.
- R-09 PASS. Tanpa lencana status.
- R-10 PASS. Tidak ada lapisan kaca.
- R-12 PASS. Bayangan membedakan objek dan bidang pratinjau.
- R-13 PASS. Tanpa efek pendar antarmuka.
- R-14 PASS. Lebar karya mengikuti proporsi sumber.
- R-19 PASS. Gerak masuk judul, putaran objek, respons penunjuk dan bukaan galeri dibedakan menurut peran.
- R-22 PASS. Geometri parametrik menjadi demonstrasi interaksi langsung.

## 3. Karakter

- PASS. ENERGY 3 / RHYTHM 3 / MOTION 3.
- PASS. Judul besar, komposisi asimetris, objek real-time.
- PASS. Fokus berpindah dari bentuk ke karya, profil dan email.
- PASS. Ruang kosong mengakomodasi rotasi.
- PASS. Jingga menjadi aksen tunggal.
- PASS. Titik jingga berulang pada judul.
- PASS. Arah desain diumumkan sebelum pembuatan.

## 4. Konsistensi

- C-1 PASS. Alasan desain tercatat di DESIGN.md.
- C-2 PASS. Kontrol lolos uji interaksi.
- C-3 PASS. Setiap bagian memuat identitas, bukti karya atau jalur kontak.
- C-4 PASS. Tata letak sempit, keyboard, WebGL nonaktif dan gerak terbatas diuji.
- C-5 PASS. Proyek berasal dari portofolio sebelumnya.
- R-05 PASS. Komposisi pembuka, galeri, biografi dan kontak berbeda.
- R-11 PASS. Kontrol arah bulat, gambar bersudut siku.
- R-15 PASS. Scroll to work menyebut tujuan.
- R-16 PASS. Teks menjelaskan aktivitas dan medium.
- R-20 PASS. Siluet beralur dan motif radial mengikat identitas.
- R-21 PASS. Palet studio tetap menyamakan tampilan render dan gambar cadangan.
- R-29 PASS. Gading, tinta, dan jingga.
- R-30 PASS. Kurva dan shader dirancang khusus.
- R-31 PASS. DESIGN.md mencatat alasan warna, spasi, huruf, gerak dan tata letak.

## Uji tambahan kursor
- R-19 PASS. Dua belas titik jingga mengikuti gerakan mouse. Selisih posisi kepala dan ekor terukur saat mouse bergerak. Lingkaran membesar pada tombol untuk menandai target.
- R-26 dan R-35 PASS. Hover pada Let’s talk mengaktifkan kelas over. Tombol Motion tetap dapat diklik dua arah dan Scroll to work mencapai #work.
- R-03 dan R-39 PASS. Jejak tersembunyi pada simulasi sentuhan 390 × 844, preferensi reduced motion dan Motion off. Lapisan dekoratif tidak menerima klik dan diabaikan pembaca layar.

## Klik mouse
- R-19 PASS. Satu riak dan sepuluh partikel menandai titik tekan dengan transform dan opacity. Maksimal empat efek aktif teramati saat 12 klik cepat, lalu nol setelah 700 ms.
- R-26 dan R-35 PASS. Efek memakai pointer-events none. Klik pemilih bentuk menampilkan 02. Uji Chrome dengan WebGL tidak mencatat kesalahan JavaScript.
- R-39 PASS. Klik ketika Motion off dan reduced motion tidak membuat partikel. Efek khusus klik kiri mouse dan tersembunyi dari pembaca layar.
