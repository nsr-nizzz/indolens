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
   Mendukung Login (`/masuk`), Registrasi (`/daftar`), Profil Akun (`/akun`), dan Wishlist Destinasi Favorit (`/favorit`). Autentikasi menggunakan JWT, sedangkan password pengguna di-hash menggunakan bcrypt. Data akun dan wishlist disimpan di PostgreSQL melalui Backend 2 dan Prisma, sehingga dapat diakses kembali setelah pengguna login ulang. Token autentikasi disimpan di `localStorage`.

## Tech Stack

| Bagian | Teknologi |
|---|---|
| Frontend | React, TypeScript, Vite |
| Information Retrieval | Boolean Retrieval, TF-IDF, VSM, Cosine Similarity |
| Backend | Node.js, Express, TypeScript |
| ORM | Prisma |
| Database | PostgreSQL |
| Authentication | JWT dan bcrypt |
| Frontend & Backend Hosting | Vercel |
| Database Hosting | Supabase |

## Project Structure

```text
indolens/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
│
├── data/
│   └── dataset_train.jsonl
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── ir/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Menjalankan Proyek

### 1. Prasyarat

Pastikan perangkat sudah memiliki:
- Node.js dan npm.
- Git.
- Akun Supabase untuk database PostgreSQL.

### 2. Clone Repository

```bash
git clone YOUR_REPOSITORY_URL
cd indolens
```

### 3. Menjalankan Backend 2

Masuk ke folder backend:

```bash
cd backend
npm install
```

Buat file `.env` berdasarkan `.env.example`, kemudian isi konfigurasi database dan autentikasi.

Jalankan migration database:

```bash
npx prisma migrate deploy
```

Generate Prisma Client:

```bash
npx prisma generate
```

Jalankan backend:

```bash
npm run dev
```

Backend berjalan secara lokal pada:

```text
http://localhost:5000
```

### 4. Menjalankan Frontend

Buka terminal baru dan masuk ke folder frontend:

```bash
cd frontend
npm install
```

Buat file `.env`:

```env
VITE_API_URL=http://localhost:5000
```

Jalankan pengujian:

```bash
npm test
```

Build frontend:

```bash
npm run build
```

Jalankan aplikasi:

```bash
npm run dev
```

Frontend berjalan secara lokal pada:

```text
http://localhost:5173
```

## Backend API Endpoints

Backend 2 menyediakan endpoint untuk autentikasi, profil pengguna, dan pengelolaan wishlist.

| Method | Endpoint | Deskripsi |
|---|---|---|
| POST | `/api/auth/register` | Registrasi pengguna baru |
| POST | `/api/auth/login` | Login pengguna |
| GET | `/api/users/me` | Mengambil profil pengguna |
| PUT | `/api/users/me` | Memperbarui profil pengguna |
| GET | `/api/favorites` | Mengambil daftar wishlist |
| POST | `/api/favorites` | Menambahkan destinasi ke wishlist |
| DELETE | `/api/favorites/:destinationId` | Menghapus destinasi dari wishlist |
| GET | `/health` | Memeriksa status backend |

Endpoint yang membutuhkan autentikasi menggunakan JWT melalui HTTP Authorization Header:

```text
Authorization: Bearer YOUR_TOKEN
```

## Environment Variables

Environment variables digunakan untuk mengatur koneksi antara frontend, backend, dan database.

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000
```

Untuk production, ganti dengan URL Backend 2 yang sudah di-deploy.

### Backend (`backend/.env`)

```env
PORT=5000
NODE_ENV=development

DATABASE_URL=YOUR_DATABASE_URL
DIRECT_URL=YOUR_DIRECT_DATABASE_URL

JWT_SECRET=YOUR_JWT_SECRET
JWT_EXPIRES_IN=1d

FRONTEND_URL=http://localhost:5173
```

Keterangan:
- `DATABASE_URL`: URL koneksi PostgreSQL untuk aplikasi.
- `DIRECT_URL`: URL koneksi langsung PostgreSQL untuk kebutuhan migration Prisma.
- `JWT_SECRET`: Secret untuk menandatangani token JWT.
- `JWT_EXPIRES_IN`: Masa berlaku token JWT.
- `FRONTEND_URL`: URL frontend yang diizinkan mengakses backend.

**Catatan keamanan:** Jangan mengunggah file `.env` yang berisi credential atau secret ke GitHub. Gunakan `.env.example` sebagai template konfigurasi.

## Testing

Pengujian dilakukan untuk memastikan seluruh fitur berjalan dengan baik, meliputi:

- Registrasi dan login pengguna.
- Validasi autentikasi JWT.
- Pengambilan dan pembaruan profil.
- Penambahan dan penghapusan wishlist.
- Penyimpanan data pengguna ke PostgreSQL.
- Pencarian destinasi menggunakan sistem Information Retrieval.
- Pengujian preprocessing dan evaluasi retrieval.
- Build frontend dan backend.

---

**Indolens — Indonesian Tourism Information Retrieval Platform**