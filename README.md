# OpenJob RESTful API V1

OpenJob merupakan RESTful API untuk aplikasi internal rekrutmen calon karyawan. API ini menyediakan pengelolaan data pengguna, perusahaan, kategori pekerjaan, lowongan, lamaran, bookmark, serta autentikasi pengguna.

Aplikasi dibangun menggunakan **Node.js (LTS v22)**, **Express.js**, dan **PostgreSQL**. Validasi request menggunakan Joi, sedangkan autentikasi menggunakan JSON Web Token (JWT).

## Fitur

- Registrasi pengguna dan melihat detail pengguna.
- Login, refresh token, dan logout.
- Pengelolaan data perusahaan dan kategori pekerjaan.
- Pengelolaan lowongan pekerjaan.
- Pencarian lowongan berdasarkan judul dan nama perusahaan.
- Pengelolaan lamaran pekerjaan.
- Pengelolaan bookmark lowongan.
- Melihat profil pengguna, daftar lamaran, dan bookmark milik pengguna.
- Validasi request menggunakan Joi dan penanganan error melalui middleware.
- Pengelolaan struktur database menggunakan migration.

## Teknologi

- Node.js
- Express.js
- PostgreSQL
- JSON Web Token (JWT)
- Joi
- bcryptjs
- node-pg-migrate

## Persyaratan

Pastikan perangkat telah memiliki:

- Node.js LTS v22
- npm
- PostgreSQL yang sedang berjalan
- Postman (untuk menjalankan pengujian API)

## Konfigurasi dan Menjalankan API

1. Masuk ke direktori `openjob-api-v1`.
2. Install dependency:

   ```bash
   npm install
   ```

3. Salin file `.env.example` menjadi `.env`, kemudian sesuaikan konfigurasi database dan secret key JWT.

   ```env
   HOST=localhost
   PORT=3000

   PGUSER=postgres
   PGPASSWORD=postgres
   PGDATABASE=openjob
   PGHOST=localhost
   PGPORT=5432

   ACCESS_TOKEN_KEY=isi-dengan-secret-access-token
   REFRESH_TOKEN_KEY=isi-dengan-secret-refresh-token
   ```

4. Buat database PostgreSQL dengan nama sesuai nilai `PGDATABASE` (contoh: `openjob`).
5. Jalankan migration untuk membuat tabel:

   ```bash
   npm run migrate:up
   ```

6. Jalankan server dalam mode development:

   ```bash
   npm run start:dev
   ```

   Atau jalankan server biasa:

   ```bash
   npm start
   ```

Secara default, API berjalan pada `http://localhost:3000`.

## Struktur Proyek

```text
openjob-api-v1/
├── migrations/       # Migration database
├── src/
│   ├── config/       # Konfigurasi aplikasi
│   ├── controllers/  # Pengelolaan request dan response
│   ├── db/           # Koneksi database
│   ├── exceptions/   # Custom error
│   ├── middlewares/  # Authentication, validation, dan error handler
│   ├── routes/       # Definisi endpoint
│   ├── services/     # Proses dan query database
│   ├── utils/        # Helper dan pengelolaan token
│   ├── validators/   # Skema validasi Joi
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
├── ERD-Openjob-versi-1.png
├── [271] OpenJob API Test V1.postman_collection   # Collection Postman
├── OpenJob API.postman_environment                # Environment Postman
└── README.md
```

## Pengujian API dengan Postman

repo ini juga berisi Postman Collection dan Postman Environment untuk menguji endpoint API versi 1.

1. Buka Postman.
2. Import file `[271] OpenJob API Test V1.postman_collection.json`.
3. Import file `OpenJob API.postman_environment.json`.
4. Pilih environment **OpenJob API**.
5. Pastikan server API sudah berjalan pada port yang sesuai dengan variabel `port` (default `3000`).
6. Jalankan request dalam collection sesuai urutannya agar request setup dapat menyiapkan data yang dibutuhkan oleh pengujian berikutnya.

Pengujian mencakup:

- Users
- Companies
- Categories
- Jobs dan pencarian lowongan
- Applications
- Bookmarks
- Authentications
- Profile (opsional)

Collection juga mencakup pengujian request berhasil, payload tidak valid, ID tidak valid, serta endpoint yang membutuhkan autentikasi.

**Catatan:** Beberapa request menggunakan data yang dibuat oleh request sebelumnya. Jika ingin mengulang pengujian dari kondisi awal, reset database dengan:

```bash
npm run migrate:down
npm run migrate:up
```

Request pembuatan user dengan email `john@example.com` memerlukan email tersebut belum terdaftar. Karena itu, reset database diperlukan apabila data pengujian sebelumnya masih tersimpan.

## Endpoint

Endpoint API menggunakan base URL:

```text
http://localhost:3000
```

Kelompok endpoint utama:

| Fitur | Endpoint |
|---|---|
| Users | `/users` |
| Authentications | `/authentications` |
| Companies | `/companies` |
| Categories | `/categories` |
| Jobs | `/jobs` |
| Applications | `/applications` |
| Bookmarks | `/bookmarks` |
| Profile | `/profile` |

Untuk detail method, parameter, payload, dan skenario pengujian, gunakan Postman Collection yang tersedia.
