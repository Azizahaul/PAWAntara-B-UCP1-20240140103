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

// File: app.js (Tambahkan di bawah middleware JSON)

// ==========================================
// SETUP SESSION & AUTH MIDDLEWARE
// ==========================================
app.use(session({
    secret: 'kunci-rahasia-toko',
    resave: false,
    saveUninitialized: false
}));

// Middleware pelindung halaman & API khusus admin (FR-12)
const requireLogin = (req, res, next) => {
    if (req.session.userId) {
        next(); // Lolos, silakan masuk
    } else {
        if (req.originalUrl.startsWith('/api/')) {
            res.status(401).json({ status: 'error', message: 'Harus login dulu!' });
        } else {
            res.redirect('/login');
        }
    }
};

// ==========================================
// ROUTE HALAMAN & API AUTH (FR-10, FR-11, FR-13)
// ==========================================
app.get('/login', (req, res) => {
    if (req.session.userId) return res.redirect('/dashboard');
    res.render('login'); // Pastikan kamu pakai ejs
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    // Validasi kosong
    if (!username || !password) {
        return res.status(400).json({ status: 'error', message: 'Isi username dan password!' });
    }

    // Cek kecocokan di database
    const admin = db.admins.find(a => a.username === username && a.password === password);
    
    if (admin) {
        req.session.userId = admin.username; // Buat sesi
        res.json({ status: 'success', message: 'Login berhasil!' });
    } else {
        res.status(401).json({ status: 'error', message: 'Username atau password salah!' });
    }
});

app.post('/api/logout', (req, res) => {
    req.session.destroy(() => {
        res.json({ status: 'success', message: 'Berhasil logout' });
    });
});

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

// File: app.js (Tambahkan sebelum app.listen)

// ==========================================
// ENDPOINT CRUD PRODUK (FR-09, FR-15)
// ==========================================

// 1. GET Semua Produk (Bisa diakses publik tanpa login)
app.get('/api/products', (req, res) => {
    res.json({ status: 'success', data: db.products });
});

// 2. POST Tambah Produk Baru (Wajib Login)
app.post('/api/products', requireLogin, (req, res) => {
    const { nama, kategori, harga, stok } = req.body;
    
    if (!nama || !kategori || !harga || !stok) {
        return res.status(400).json({ status: 'error', message: 'Data produk tidak lengkap!' });
    }

    const newProduct = {
        id: db.products.length > 0 ? Math.max(...db.products.map(p => p.id)) + 1 : 1, // Auto-increment ID
        nama,
        kategori,
        harga: Number(harga),
        stok: Number(stok)
    };
    
    db.products.push(newProduct);
    res.json({ status: 'success', message: 'Produk berhasil ditambahkan', data: newProduct });
});

// 3. PUT Update Produk (Wajib Login)
app.put('/api/products/:id', requireLogin, (req, res) => {
    const id = parseInt(req.params.id);
    const { nama, kategori, harga, stok } = req.body;
    
    const index = db.products.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
    }
    
    // Update data produk di array
    db.products[index] = { 
        ...db.products[index], 
        nama: nama || db.products[index].nama, 
        kategori: kategori || db.products[index].kategori, 
        harga: harga !== undefined ? Number(harga) : db.products[index].harga, 
        stok: stok !== undefined ? Number(stok) : db.products[index].stok 
    };
    
    res.json({ status: 'success', message: 'Produk berhasil diubah', data: db.products[index] });
});

// 4. DELETE Hapus Produk (Wajib Login)
app.delete('/api/products/:id', requireLogin, (req, res) => {
    const id = parseInt(req.params.id);
    const index = db.products.findIndex(p => p.id === id);
    
    if (index === -1) {
        return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
    }
    
    db.products.splice(index, 1);
    res.json({ status: 'success', message: 'Produk berhasil dihapus' });
});

// File: app.js (Tambahkan di bawah CRUD Produk)

// ==========================================
// ENDPOINT CHAT AI DUMMY (FR-14)
// ==========================================
app.post('/api/chat', (req, res) => {
    // Ubah pesan jadi huruf kecil agar mudah dicocokkan (Keyword Matching)
    const pesan = req.body.pesan ? req.body.pesan.toLowerCase() : "";
    
    // Validasi input kosong (FR-17 versi backend)
    if (!pesan) {
        return res.status(400).json({ status: 'error', message: 'Pesan tidak boleh kosong' });
    }

    let balasan = "Maaf, Ibu Aries sedang menata stok. Silakan tanya tentang jam buka, ongkir, pembayaran, atau stok barang ya!";

    // Logika balasan if-else sesuai soal
    if (pesan.includes('jam') || pesan.includes('buka') || pesan.includes('tutup')) {
        balasan = "Toko Ariesta buka setiap hari mulai pukul 07.00 sampai 21.00 WIB.";
    } else if (pesan.includes('ongkir') || pesan.includes('antar') || pesan.includes('kirim')) {
        balasan = "Gratis ongkir untuk jarak di bawah 3km dari toko ya kak!";
    } else if (pesan.includes('bayar') || pesan.includes('pembayaran') || pesan.includes('qris')) {
        balasan = "Kami melayani pembayaran secara tunai, transfer bank, dan QRIS.";
    } else if (pesan.includes('stok') || pesan.includes('ada') || pesan.includes('habis')) {
        balasan = "Stok selalu di-update. Silakan langsung cek ke halaman Produk di website ini.";
    }

    // Response selalu konsisten format JSON
    res.json({ status: 'success', data: { reply: balasan } });
});


// Jalankan Server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});