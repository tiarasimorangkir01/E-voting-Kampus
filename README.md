# E-Voting Kampus API

**Final Project Study Club Backend Basic, KSM Veterantech UPNVJ 2026**

## Deskripsi Singkat

REST API untuk sistem pemilihan ketua organisasi kampus secara elektronik. Admin mengelola data kandidat dan daftar pemilih tetap, pemilih memberikan suara, dan hasil pemilihan direkap otomatis. Sistem menjamin **satu pemilih hanya dapat memilih satu kali** dan hanya pemilih terdaftar yang boleh memilih.

## Teknologi dan Dependencies

- Node.js dan Express.js (server dan routing)
- MongoDB (database) dengan Mongoose (ODM)
- dotenv (konfigurasi environment)
- nodemon (dev dependency, restart otomatis)
- Postman (pengujian API)

## Struktur Folder

```text
evoting-api/
├── config/db.js              # koneksi MongoDB
├── models/                   # skema data (Candidate, Voter, Vote)
├── controllers/              # logika tiap endpoint
├── routes/                   # definisi URL dan HTTP method
├── utils/handleError.js      # penanganan error umum
├── index.js                  # entry point server
└── package.json
```

## Instalasi dan Menjalankan Server

1. Pastikan Node.js dan MongoDB sudah terpasang dan MongoDB sedang berjalan.
2. Clone repository lalu masuk ke foldernya:
   ```
   git clone <https://github.com/tiarasimorangkir01/E-voting-Kampus>
   cd evoting-api
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Salin `.env.example` menjadi `.env`, lalu sesuaikan isinya:
   ```
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/evoting_kampus
   ```
5. Jalankan server:
   ```
   npm start
   ```
   atau mode development: `npm run dev`
6. Server berjalan di `http://localhost:5000`.

## Daftar Endpoint API

| Method | Endpoint | Fungsi | Status Code |
|---|---|---|---|
| GET | `/api/candidates` | Menampilkan semua kandidat. Query: `?search=`, `?sortBy=name`, `?order=desc` | 200, 500 |
| GET | `/api/candidates/:id` | Menampilkan satu kandidat | 200, 400, 404 |
| POST | `/api/candidates` | Menambah kandidat (`number`, `name`, `vision`, `mission`) | 201, 400, 409 |
| PUT | `/api/candidates/:id` | Memperbarui kandidat | 200, 400, 404 |
| DELETE | `/api/candidates/:id` | Menghapus kandidat (ditolak jika sudah punya suara) | 200, 400, 404 |
| POST | `/api/voters` | Mendaftarkan pemilih tetap (`nim`, `name`) | 201, 400, 409 |
| GET | `/api/voters` | Menampilkan pemilih. Query: `?hasVoted=true/false`, `?search=` | 200 |
| POST | `/api/votes` | Memberikan suara (`nim`, `candidateId`) | 201, 400, 404 |
| GET | `/api/votes/results` | Rekap hasil pemilihan dan persentase | 200 |

## Aturan Validasi

- Nomor urut kandidat dan NIM pemilih harus unik.
- Pemilih harus terdaftar sebelum memilih.
- Satu pemilih hanya dapat memilih sekali.
- Kandidat yang sudah memiliki suara tidak dapat dihapus.
- Format ID yang tidak valid ditolak dengan status 400.

## Format Data

**Candidate:** `number`, `name`, `vision`, `mission`
**Voter:** `nim`, `name`, `hasVoted`
**Vote:** `voter` (referensi ke Voter), `candidate` (referensi ke Candidate)
