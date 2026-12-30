# Catatan keputusan

## ADR 01. Situs statis mandiri

Tujuan utama adalah membuka hasil langsung di perangkat pengguna. HTML, CSS, JS dan bundel Three.js lokal dapat dibuka melalui file lokal. Hanya perubahan kode 3D yang memerlukan build. Tidak ada pengiriman data atau layanan backend.

## ADR 02. Gerak opsional

Gerakan adalah bagian dari demonstrasi frontend. Satu tombol mengendalikan gerakan berulang dan transisi. Preferensi sistem menentukan keadaan awal. Renderer memakai requestAnimationFrame, membatasi resolusi, dan berhenti ketika objek tidak terlihat. PNG lokal mempertahankan pilihan bentuk tanpa WebGL.

## ADR 03. Konten yang dapat ditelusuri

Tiga karya memakai gambar yang sudah ada. Dialog menggantikan tautan editor desain agar akses edit tidak dipublikasikan. Kontak memakai tautan akun dan email yang ditampilkan pada portofolio sebelumnya.

## ADR 04. Alamat studi kasus

Setiap artikel menyimpan slug yang unik. Fragmen `#work/slug` bisa dibuka langsung tanpa aturan server. Membuka proyek dari galeri menambah satu entri riwayat. Berpindah antarproyek memperbarui entri itu supaya Back cukup ditekan sekali. Bila pengunjung datang dari tautan langsung, tombol tutup menuju galeri.

## ADR 05. Kontrol gerak dan ekspor

Pengaturan bahasa, tema, dan gerak halaman disimpan di browser bila tersedia. Preferensi sistem untuk mengurangi gerak mengalahkan pengaturan aktif pada pemuatan awal. Tombol putar di Playground hanya menjalankan eksperimen yang sedang dilihat. Teks masukan tetap di memori halaman. Browser membuat PNG dari kanvas beserta warna latarnya tanpa mengirim data.

## Glosarium

Bentuk adalah salah satu dari tiga kurva tertutup dengan permukaan beralur. Gerak mencakup rotasi, respons terhadap penunjuk dan transisi gulir. Karya adalah proyek lama yang memiliki gambar sumber. Detail adalah dialog yang membuka gambar lengkap tanpa meninggalkan halaman.

Slug merupakan nama pendek proyek dalam alamat halaman. Eksperimen adalah salah satu dari empat pola kanvas. Intensitas mengubah bentuk pola, kecepatan mengatur laju waktu, dan posisi menggeser atau memutar pola. Ekspor menyimpan satu bingkai dalam format PNG.
