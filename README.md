# 🛒 Toko Sembako Ariesta - PAW Antara UCP 1

 Informasi Mahasiswa
* Nama: Azizah Aulia R Hamid
* NIM: 20240140103
* kelas : B 
---

 Deskripsi Singkat Project
**Toko Sembako Ariesta** adalah aplikasi berbasis web yang dirancang untuk mempermudah penjualan dan pengelolaan bahan pokok (sembako). Aplikasi ini dilengkapi dengan antarmuka pengguna (UI) interaktif, fitur asisten obrolan otomatis **AriestaBot (Tanya AI)**, serta layanan **REST API Backend** untuk manajemen data produk (CRUD) dan autentikasi admin.

---Cara Menjalankan Project Secara Lokal

1. **Clone Repository**
   ```bash
   git clone [https://github.com/Azizahaul/PAWAntara-B-UCP1-20240140103.git](https://github.com/Azizahaul/PAWAntara-B-UCP1-20240140103.git)
   cd PAWAntara-B-UCP1-20240140103
Install DependensiBash
---
npm install
---
Jalankan Server DevelopmentBash
---
npm run dev
---
Server akan berjalan secara lokal di http://localhost:3000.
---
Username: admin
---
Password: password123
---
## 📡 Daftar Endpoint REST API

| Method | Endpoint | Deskripsi | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Mengambil daftar seluruh produk sembako | Public |
| `GET` | `/api/products/:id` | Mengambil detail 1 produk berdasarkan ID | Public |
| `POST` | `/api/chat` | Mengirim pertanyaan ke AI dummy (*AriestaBot*) | Public |
| `POST` | `/api/login` | Autentikasi / login akun admin | Public |
| `POST` | `/api/products` | Menambahkan produk sembako baru | Admin |
| `PUT` | `/api/products/:id` | Memperbarui data produk berdasarkan ID | Admin |
| `DELETE` | `/api/products/:id` | Menghapus data produk berdasarkan ID | Admin |
| `POST` | `/api/logout` | Keluar / logout dari sesi admin | Admin |

1.Halaman Beranda (/)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 201032" src="https://github.com/user-attachments/assets/d4522ca7-bdd6-4111-b3aa-16d3e1b26588" />
2.Halaman Katalog Produk (/produk)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 201046" src="https://github.com/user-attachments/assets/4189bd06-f283-40a3-b7b1-c14c67950965" />
3.Halaman Tanya AI (/tanya-ai)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 201109" src="https://github.com/user-attachments/assets/d02190cb-38fa-40e3-870b-72af9af88d66" />
4.Login admin
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-12 235322" src="https://github.com/user-attachments/assets/57b1c8bf-fbbc-4f41-aeac-e5b893abd633" />


B. Pengujian REST API (Postman)
1.GET /api/products (Ambil Semua Produk)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 195205" src="https://github.com/user-attachments/assets/486f4505-c1cc-42d8-8302-cdc4f1702337" />
2.GET /api/products/:id (Ambil Detail 1 Produk)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 195231" src="https://github.com/user-attachments/assets/965044e1-221c-4d91-83d4-c49cfff5e49f" />
3.POST /api/chat (Tanya AI Dummy)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 195312" src="https://github.com/user-attachments/assets/b6957499-f503-4cc4-a2b5-ab5aa6b38760" />
4.POST /api/login (Autentikasi Admin)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 195341" src="https://github.com/user-attachments/assets/3ed71fa3-d815-4719-82f9-3ef197cfa4bf" />
5.POST /api/products (Tambah Produk Baru)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 195412" src="https://github.com/user-attachments/assets/26698a3f-f0d2-4362-b160-6dd4dd3d9d18" />
6.PUT /api/products/:id (Perbarui Data Produk)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 195439" src="https://github.com/user-attachments/assets/fa552519-f0d6-4b30-8e8e-81e3a23ac851" />
7.DELETE /api/products/:id (Hapus Produk)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 195504" src="https://github.com/user-attachments/assets/ca876fad-befc-4d2d-a6d9-ff25679ce798" />
8.POST /api/logout (Logout Admin)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 195526" src="https://github.com/user-attachments/assets/7ce79cd3-e620-4ab6-8471-983e7362516e" />
9.DELETE /api/products/1 (Uji Keamanan /401 authorized)
<img width="1920" height="1200" alt="Cuplikan layar 2026-08-09 195708" src="https://github.com/user-attachments/assets/9c5dbc28-ba93-4113-8304-0eee46276141" />



