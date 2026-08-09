// File: data/db.js
// Sesuai FR-18: Menggunakan array in-memory untuk menyimpan data

let products = [
    { id: 1, nama: "Beras Pandan Wangi 5kg", kategori: "Sembako", harga: 65000, stok: 20 },
    { id: 2, nama: "Minyak Goreng Sania 2L", kategori: "Sembako", harga: 34000, stok: 15 },
    { id: 3, nama: "Gula Pasir Gulaku 1kg", kategori: "Bumbu", harga: 16000, stok: 30 }
];

let admins = [
    { username: "admin", password: "password123" } // Akun admin default
];

module.exports = { products, admins };