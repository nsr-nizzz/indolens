# Indolens — Indonesian Tourism Information Retrieval Platform

Indolens adalah aplikasi web **Information Retrieval (IR)** untuk pencarian destinasi wisata Indonesia berbasis dataset **`LorthGyu/indonesian-tourism`** (146 destinasi, 37 provinsi, 7 kategori wisata).

## Pemenuhan Ketentuan Proyek

1. **Menerima Query & Menghasilkan Dokumen Pencarian**  
   Mendukung pencarian dari Beranda (`/`) maupun halaman Pencarian (`/pencarian`) pada seluruh 146 dokumen dataset.
2. **Preprocessing Bahasa Indonesia (Dapat Dijelaskan & Diuji)**  
   Pipeline 5 tahap di [`src/ir/preprocessing.ts`](frontend/src/ir/preprocessing.ts):
   - *Case Folding*
   - *Cleaning* (penghapusan URL, angka, dan tanda baca)
   - *Tokenisasi*
   - *Stopword Removal*
   - *Stemming* bahasa Indonesia berbasis aturan (Nazief–Adriani style + proteksi kata dasar pariwisata)  
   Inspektor preprocessing tersedia langsung di halaman Pencarian (`/pencarian`) dan simulator interaktif di halaman Tentang (`/tentang`).
3. **Boolean Retrieval & Vector Space Model (VSM)**  
   Diimplementasikan pada [`src/ir/engine.ts`](frontend/src/ir/engine.ts):
   - **Boolean Retrieval**: mendukung *visual keyword builder* (`AND`, `OR`, `NOT`), ekspresi query Boolean langsung dengan tanda kurung (contoh: `candi AND (yogyakarta OR tengah) NOT laut`), serta filter terstruktur (`type`, `province`, `best_time`, `ticket_range`, `popularity`).
   - **Vector Space Model (VSM)**: pembobotan `TF-IDF` (`IDF(t) = log10((N + 1) / df(t))`) dan ranking menggunakan `Cosine Similarity`.
4. **Transparansi Perhitungan TF-IDF & Cosine Similarity**  
   Setiap hasil VSM menyediakan tombol **Lihat Perhitungan TF-IDF** yang menampilkan tabel `TF(q)`, `TF(d)`, `df(t)`, `IDF(t)`, `W(q)`, `W(d)`, `Dot Product`, panjang vektor `||q||` dan `||d||`, hingga hasil akhir Cosine Similarity.
5. **Ranking & Top-k Sesuai Perhitungan**  
   Pilihan `Top 3`, `Top 5`, `Top 10`, `Top 20`, atau `Semua` memotong hasil secara ketat sesuai urutan descending `Cosine Similarity`, dilengkapi tabel ringkasan Top-k.
6. **Evaluasi Retrieval yang Dapat Diverifikasi**  
   Tersedia di halaman [`/evaluasi`](frontend/src/pages/EvaluationPage.tsx) menggunakan 10 query uji terkurasi beserta Ground Truth di [`src/ir/evaluation.ts`](frontend/src/ir/evaluation.ts): menampilkan **Precision@k**, **Recall@k**, **F1-Score@k**, **MAP**, **MRR**, **Confusion Matrix (`TP/FP/FN/TN`)**, daftar dokumen TP/FP/FN, serta simulator evaluasi query kustom.
7. **Autentikasi & Wishlist Destinasi Favorit**  
   Mendukung Login (`/masuk`, termasuk 1-klik Akun Demo `demo@indolens.id`), Registrasi (`/daftar`), Profil Akun (`/akun`), dan Wishlist Destinasi Favorit (`/favorit`) tersimpan di `localStorage`.

## Menjalankan Proyek

```bash
cd frontend
npm install
npm test
npm run build
npm run dev
```
