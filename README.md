# ProductHub — Sistem Manajemen Produk

Aplikasi Manajemen Produk modern yang dibangun menggunakan **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, dan dukungan **PWA**. Seluruh data aplikasi menggunakan [DummyJSON API](https://dummyjson.com).

## Fitur Utama

- 🔐 **Autentikasi** — Login via DummyJSON API dengan penyimpanan token lokal
- 🏠 **Dasbor** — Statistik produk, daftar produk terbaru, aksi cepat
- 📦 **CRUD Lengkap** — Tambah, Baca, Edit, Hapus data produk
- 🔍 **Pencarian & Pagination** — Cari produk secara real-time dengan hasil halaman terurut
- 🖼️ **Unggah & Pratinjau Gambar** — Pratinjau gambar produk saat ditambahkan (klien saja)
- 📱 **Berbasis PWA** — Progressive Web App yang bisa diinstal dengan dukungan caching offline dasar
- 🎨 **Desain UI Modern (Dark)** — Tema gelap yang elegan dengan efek kaca dan animasi halus
- 📐 **Desain Responsif** — Optimal untuk desktop, tablet, maupun perangkat seluler
- 🇮🇩 **Terjemahan Bahasa Indonesia** — UI sepenuhnya dalam bahasa Indonesia beserta konversi harga Rupiah (Rp)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Bahasa Asing**: TypeScript
- **Styling**: Tailwind CSS v4
- **API**: DummyJSON (https://dummyjson.com)
- **State Management**: React Context API
- **PWA**: Custom Service Worker + Web App Manifest

## Memulai Project

### Prasyarat

- Node.js versi 18 ke atas
- npm

### Instalasi

```bash
# Clone repository ini
git clone <repository-url>
cd product-management

# Instal seluruh dependensi
npm install

# Jalankan server pengembangan
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### Kredensial Demo

| Nama Pengguna | Kata Sandi   |
|---------------|--------------|
| emilys        | emilyspass   |

## Struktur Folder

```
src/
├── app/
│   ├── login/page.tsx          # Halaman login
│   ├── dashboard/page.tsx      # Dasbor dengan statistik
│   ├── products/
│   │   ├── page.tsx            # Daftar produk (pencarian, pagination, hapus)
│   │   ├── add/page.tsx        # Tambah produk baru
│   │   └── [id]/edit/page.tsx  # Edit produk yang sudah ada
│   ├── layout.tsx              # Layout utama (AuthProvider, PWA)
│   ├── page.tsx                # Redirect halaman utama → /login
│   └── globals.css             # Style CSS global
├── components/
│   ├── ProtectedRoute.tsx      # Komponen pelindung rute autentikasi
│   ├── Sidebar.tsx             # Navigasi panel samping
│   └── ServiceWorkerRegistrar.tsx
├── context/
│   └── AuthContext.tsx         # Context/provider autentikasi
└── lib/
    ├── api.ts                  # Layanan API (auth + produk)
    └── utils.ts                # Variabel pembantu seperti konversi Rupiah & label
```

## Daftar Endpoint API

| Aksi             | Metode | Endpoint              |
|------------------|--------|-----------------------|
| Login            | POST   | /auth/login           |
| Ambil Profil     | GET    | /auth/me              |
| Daftar Produk    | GET    | /products             |
| Cari Produk      | GET    | /products/search      |
| Detail Produk    | GET    | /products/:id         |
| Tambah Produk    | POST   | /products/add         |
| Perbarui Produk  | PUT    | /products/:id         |
| Hapus Produk     | DELETE | /products/:id         |

## Build untuk Produksi

```bash
npm run build
npm start
```
