# LEGASI

Legal, Waris, Teknologi.

Prototipe interaktif fasilitator penyelesaian waris untuk presentasi dan pengujian konsep.

## Status

- Data nama, aset, ahli waris, Notaris, Advokat, dan mediator adalah contoh fiktif.
- Belum ada backend, akun, basis data, pembayaran, pengiriman permintaan kepada profesional, atau integrasi instansi.
- Data masukan dan berkas pilihan diproses di browser. Kasus hanya tersimpan di localStorage perangkat pengguna bila pengguna menekan Simpan Kasus atau menyalakan simpan otomatis, tanpa berkas lampiran dan tanpa kata sandi. Jangan masukkan data asli sebelum pengelola, kontak, retensi, dan keamanan produksi ditetapkan.
- Mini Lawyer memakai mesin hukum lokal secara bawaan. Pertanyaan hanya dikirim ke model AI eksternal gratis bila pengguna menyalakan izin AI eksternal di halaman Mini Lawyer.
- Kalkulator memakai aturan terbatas KHI dan KUHPerdata dan bukan ketetapan hukum. Mini Lawyer hybrid dengan mesin hukum lokal sebagai pengaman fakta dan cadangan.

## Modul yang dapat dicoba

1. Rekapitulasi aset per kategori dan cabang perkawinan, ahli waris berdasarkan jenis kelamin dan status, lampiran berkas sesi, serta pratinjau berkas.
2. Kalkulator KHI untuk pasangan, anak kandung, ayah, ibu, biaya jenazah, utang, wasiat, dan wasiat wajibah anak angkat dalam skenario terbatas.
3. Kalkulator BW untuk pasangan hidup terlama, anak kandung, batas perkawinan berikutnya, dan legitieme portie dalam skenario terbatas.
4. Vault ringkasan salinan wasiat terenkripsi lokal AES-GCM dengan kata sandi pengguna, hash SHA-256, unduhan arsip vault PDF terenkripsi, impor kembali, dan dekripsi. Vault juga memuat dummy Akta Wasiat Notariil dan Wasiat Olografis yang dapat dilihat, diunduh sebagai PDF, atau diisi otomatis ke formulir enkripsi.
5. Simulasi mediasi lokal dengan kamera dan mikrofon perangkat, catatan poin, serta unduhan draf kesepakatan PDF.
6. Formulir permintaan konsultasi dan persetujuan kolektif yang tersimpan di sesi browser.
7. Panduan tur, laporan data sesi PDF dan unduhan dokumen PDF bertemplate LEGASI, dan penghapusan data sesi.
8. Panel kecil Persiapan Mediasi di dalam tools Mediasi, berisi ringkasan kelengkapan, checklist dokumen, notifikasi sesi, timeline aktivitas, serta simpan, muat, ekspor, dan impor kasus lokal sebagai pendukung mediasi, bukan tools tersendiri.
9. Estimasi biaya penyelesaian yang dapat diubah, glosarium dan pertanyaan umum yang dapat dicari, serta roadmap pengembangan dan investor.
10. Enam video edukasi terpisah di homepage dengan voice over narasi natural, tersimpan di folder videos repositori.
11. Pusat Kebijakan bergaya korporat pada folder `kebijakan`, berisi Kebijakan Pengguna, Kebijakan Privasi, Syarat Layanan, Kebijakan Platform, Keamanan Data, Transparansi Kalkulator, serta Pengaduan dan Hak Data. Seluruhnya draf prototipe versi 0.1 dan belum berlaku untuk produksi.

## Batas hukum dan teknis

- Hukum adat dan status anak di luar perkawinan sengaja belum dihitung. Keduanya adalah pengembangan tahap lanjut yang membutuhkan riset, validasi hukum, dan investasi, dan ditampilkan sebagai roadmap investor di homepage. Saudara pewaris, ahli waris pengganti, penghalang waris, hibah, perjanjian perkawinan terperinci, dan pembagian aset fisik juga belum dimodelkan.
- Nomor dokumen dan berkas yang dipilih belum membuktikan keaslian. Pemeriksaan dokumen asli dan instansi penerbit tetap diperlukan.
- Direktori profesional adalah ilustrasi, bukan mitra resmi.
- Draf kesepakatan luar pengadilan bukan Akta Perdamaian dan tidak mempunyai kekuatan eksekutorial.
- Vault hanya menyimpan ringkasan salinan. Dokumen asli akta Notaris tetap berada dalam protokol Notaris.
- Tidak ada integrasi Dukcapil, BPN, pengadilan, PSrE, tanda tangan elektronik tersertifikasi.

## Menjalankan lokal

Buka `index.html` melalui server statis lokal agar Web Crypto dan izin kamera bekerja pada konteks aman, misalnya:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.
