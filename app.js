// app.js
const express = require('express');
const app = express();
const port = 3000;

// File: app.js (Tambahkan bagian ini di atas)
const express = require('express');
const app = express();
const port = 3000;
const session = require('express-session'); // Untuk fitur login nanti

// Panggil "database" array kita
const db = require('./data/db');

// ==========================================
// CUSTOM LOGGING MIDDLEWARE (FR-08)
// ==========================================
app.use((req, res, next) => {
    const time = new Date().toLocaleTimeString('id-ID');
    console.log(`[${time}] Request masuk: ${req.method} ${req.url}`);
    next();
});

// Middleware bawaan untuk baca JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import Data Dummy
const products = require('./data/products');

// Set View Engine ke EJS
app.set('view engine', 'ejs');

// Set folder public untuk static files (CSS/JS)
app.use(express.static('public'));

// --- ROUTES UNTUK HALAMAN (EJS) ---

// 1. Halaman Beranda
app.get('/', (req, res) => {
    // Kirim 3 produk pertama untuk preview
    const previewProducts = products.slice(0, 3);
    res.render('index', { title: 'Beranda - Toko Ariesta', products: previewProducts });
});

// 2. Halaman Daftar Produk (Dengan Fitur Filter/Search)
app.get('/produk', (req, res) => {
    const { search, kategori } = req.query;
    let filteredProducts = products;

    if (search) {
        filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (kategori && kategori !== 'semua') {
        filteredProducts = filteredProducts.filter(p => p.category.toLowerCase() === kategori.toLowerCase());
    }

    res.render('produk', { title: 'Daftar Produk', products: filteredProducts });
});

// 3. Halaman Detail Produk
app.get('/produk/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    
    // Jika produk tidak ditemukan, kirim object null agar bisa di-handle di EJS
    res.render('detail', { title: 'Detail Produk', product: product || null });
});

// 4. Halaman Tanya AI
app.get('/tanya-ai', (req, res) => {
    res.render('tanya-ai', { title: 'Tanya AI' });
});

// --- REST API ENDPOINTS ---

// 5. Endpoint GET /api/products
app.get('/api/products', (req, res) => {
    res.json({
        status: "success",
        data: products
    });
});

// Jalankan Server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});