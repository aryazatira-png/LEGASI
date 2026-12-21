# Mini Lawyer LEGASI dengan Cloudflare Workers AI

Chatbot LEGASI memakai arsitektur hybrid:

1. Mesin hukum lokal mendeteksi intent, dasar hukum, dan tools tujuan.
2. Cloudflare Workers AI menyusun jawaban konsultasi yang lebih natural.
3. Bila kuota gratis habis atau endpoint gagal, website otomatis kembali ke mesin hukum lokal.

## Cara mengaktifkan

1. Buat akun Cloudflare gratis.
2. Buat Worker baru.
3. Salin isi `legasi-ai-worker.js` ke Worker tersebut.
4. Tambahkan binding Workers AI dengan nama `AI`.
5. Deploy Worker.
6. Buka website LEGASI, klik Tanya LEGASI, klik ikon pengaturan, lalu masukkan alamat Worker dengan akhiran `/chat` atau alamat Worker yang menerima POST.
7. Simpan endpoint.

API token tidak dimasukkan ke website. Binding `AI` berada di Cloudflare Worker.

Model bawaan adalah `@cf/meta/llama-3.3-70b-instruct-fp8-fast`. Model dapat diganti melalui variable `AI_MODEL` pada Worker bila katalog Cloudflare berubah.

Paket Workers Free mempunyai alokasi Workers AI harian. Bila alokasi habis, chatbot LEGASI memakai mesin hukum lokal sebagai cadangan.
