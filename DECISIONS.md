# Catatan keputusan

## ADR 01. Situs statis mandiri

Tujuan utama adalah membuka hasil langsung di perangkat pengguna. HTML, CSS, JS dan bundel Three.js lokal dapat dibuka melalui file lokal. Hanya perubahan kode 3D yang memerlukan build. Tidak ada pengiriman data atau layanan backend.

## ADR 02. Gerak opsional

Gerakan adalah bagian dari demonstrasi frontend. Satu tombol mengendalikan gerakan berulang dan transisi. Preferensi sistem menentukan keadaan awal. Renderer memakai requestAnimationFrame, membatasi resolusi, dan berhenti ketika objek tidak terlihat. PNG lokal mempertahankan pilihan bentuk tanpa WebGL.

## ADR 03. Konten yang dapat ditelusuri

Dua karya memakai gambar yang sudah ada. Dialog menggantikan tautan editor desain agar akses edit tidak dipublikasikan. Kontak memakai tautan akun dan email yang ditampilkan pada portofolio sebelumnya.

## Glosarium

Bentuk adalah salah satu dari tiga kurva tertutup dengan permukaan beralur. Gerak mencakup rotasi, respons terhadap penunjuk dan transisi gulir. Karya adalah proyek lama yang memiliki gambar sumber. Detail adalah dialog yang membuka gambar lengkap tanpa meninggalkan halaman.
