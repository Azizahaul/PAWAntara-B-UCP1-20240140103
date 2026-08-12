const express = require('express');
const session = require('express-session');
const app = express();
const port = 3000;

// Import Data Dummy
const db = require('./data/db');

// ==========================================
// MIDDLEWARE UTAMA & LOGGING (FR-08)
// ==========================================
app.use((req, res, next) => {
    const time = new Date().toLocaleTimeString('id-ID');
    console.log(`[${time}] Request masuk: ${req.method} ${req.url}`);
    next();
});

// Middleware Body Parser & Static Files
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Set View Engine Ke EJS
app.set('view engine', 'ejs');

// Setup Session
app.use(session({
    secret: 'kunci-rahasia-toko',
    resave: false,
    saveUninitialized: false
}));

// Pass status login user ke seluruh template EJS (Views)
app.use((req, res, next) => {
    res.locals.user = req.session ? req.session.userId : null;
    next();
});

// ==========================================
// AUTH MIDDLEWARE (Akses Login & Status 401)
// ==========================================
const requireLogin = (req, res, next) => {
    if (req.session.userId) {
        next(); // Lolos
    } else {
        if (req.originalUrl.startsWith('/api/')) {
            // Sesuai Kontrak: Response Error 401 jika belum login
            res.status(401).json({ 
                status: 'error', 
                message: 'Unauthorized, silakan login terlebih dahulu' 
            });
        } else {
            res.redirect('/login');
        }
    }
};

// ==========================================
// ROUTE HALAMAN (EJS VIEWS)
// ==========================================

// 1. Halaman Beranda
app.get('/', (req, res) => {
    const previewProducts = db.products.slice(0, 3);
    res.render('index', { title: 'Beranda - Toko Ariesta', products: previewProducts });
});

// 2. Halaman Daftar Produk
app.get('/produk', (req, res) => {
    const { search, kategori } = req.query;
    let filteredProducts = db.products;

    if (search) {
        filteredProducts = filteredProducts.filter(p => p.nama.toLowerCase().includes(search.toLowerCase()));
    }
    if (kategori && kategori !== 'semua') {
        filteredProducts = filteredProducts.filter(p => p.kategori.toLowerCase() === kategori.toLowerCase());
    }

    res.render('produk', { title: 'Daftar Produk', products: filteredProducts });
});

// 3. Halaman Detail Produk
app.get('/produk/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = db.products.find(p => p.id === productId);
    res.render('detail', { title: 'Detail Produk', product: product || null });
});

// 4. Halaman Tanya AI
app.get('/tanya-ai', (req, res) => {
    res.render('tanya-ai', { title: 'Tanya AI' });
});

// 5. Halaman Login
app.get('/login', (req, res) => {
    if (req.session.userId) return res.redirect('/dashboard');
    res.render('login', { title: 'Login Admin' });
});

// 6. Halaman Dashboard (Wajib Login)
app.get('/dashboard', requireLogin, (req, res) => {
    res.render('dashboard', { title: 'Dashboard' });
});

// ==========================================
// REST API ENDPOINTS (SESUAI KONTRAK)
// ==========================================

// 1. POST /api/login (Publik)
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ status: 'error', message: 'Username dan password wajib diisi!' });
    }

    const admin = db.admins.find(a => a.username === username && a.password === password);
    
    if (admin) {
        req.session.userId = admin.username;
        res.json({ status: 'success', message: 'Login berhasil' });
    } else {
        res.status(401).json({ status: 'error', message: 'Username atau password salah!' });
    }
});

// 2. POST /api/logout (Wajib Login)
app.post('/api/logout', requireLogin, (req, res) => {
    req.session.destroy(() => {
        res.json({ status: 'success', message: 'Logout berhasil' });
    });
});

// 3. GET /api/products (Publik - Ambil Semua Produk)
app.get('/api/products', (req, res) => {
    res.json({ status: 'success', data: db.products });
});

// 4. GET /api/products/:id (Publik - Ambil 1 Produk Spesifik)
app.get('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const product = db.products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
    }

    res.json({ status: 'success', data: product });
});

// 5. POST /api/products (Wajib Login - Tambah Produk)
app.post('/api/products', requireLogin, (req, res) => {
    const { nama, kategori, harga, stok, gambar } = req.body;
    
    // Validasi diperbarui: Link gambar sekarang WAJIB diisi
    if (!nama || !harga || !stok || !gambar) {
        return res.status(400).json({ 
            status: 'error', 
            message: 'Data produk tidak lengkap! Nama, harga, stok, dan link gambar wajib diisi.' 
        });
    }

    const newProduct = {
        id: db.products.length > 0 ? Math.max(...db.products.map(p => p.id)) + 1 : 1,
        nama,
        kategori: kategori || 'Umum',
        harga: Number(harga),
        stok: Number(stok),
        gambar: gambar // Menggunakan link gambar murni dari input
    };
    
    db.products.push(newProduct);
    res.json({ 
        status: 'success', 
        message: 'Produk ditambahkan', 
        data: newProduct 
    });
});

// 6. PUT /api/products/:id (Wajib Login - Update Produk)
app.put('/api/products/:id', requireLogin, (req, res) => {
    const id = parseInt(req.params.id);
    const { nama, kategori, harga, stok, gambar } = req.body;
    
    const index = db.products.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
    }
    
    db.products[index] = { 
        ...db.products[index], 
        nama: nama || db.products[index].nama, 
        kategori: kategori || db.products[index].kategori, 
        harga: harga !== undefined ? Number(harga) : db.products[index].harga, 
        stok: stok !== undefined ? Number(stok) : db.products[index].stok,
        gambar: gambar || db.products[index].gambar
    };
    
    res.json({ 
        status: 'success', 
        message: 'Produk diperbarui', 
        data: db.products[index] 
    });
});

// 7. DELETE /api/products/:id (Wajib Login - Hapus Produk)
app.delete('/api/products/:id', requireLogin, (req, res) => {
    const id = parseInt(req.params.id);
    const index = db.products.findIndex(p => p.id === id);
    
    if (index === -1) {
        return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
    }
    
    db.products.splice(index, 1);
    res.json({ status: 'success', message: 'Produk dihapus' });
});

// 8. POST /api/chat (Publik - Balasan Dummy AI)
app.post('/api/chat', (req, res) => {
    const pesan = req.body.pesan ? req.body.pesan.toLowerCase() : "";
    
    if (!pesan) {
        return res.status(400).json({ status: 'error', message: 'Pesan tidak boleh kosong' });
    }

    let balasan = "Toko kami buka setiap hari jam 07.00 - 20.00!";

    if (pesan.includes('jam') || pesan.includes('buka') || pesan.includes('tutup')) {
        balasan = "Toko kami buka setiap hari jam 07.00 - 20.00!";
    } else if (pesan.includes('ongkir') || pesan.includes('antar') || pesan.includes('kirim')) {
        balasan = "Gratis ongkir untuk pengiriman jarak maksimal 3km!";
    } else if (pesan.includes('bayar') || pesan.includes('pembayaran') || pesan.includes('qris')) {
        balasan = "Kami menerima pembayaran Tunai, Transfer, dan QRIS!";
    } else if (pesan.includes('stok') || pesan.includes('ada')) {
        balasan = "Stok selalu diperbarui. Silakan lihat daftar produk di halaman utama!";
    }

    res.json({ 
        status: 'success', 
        data: { reply: balasan } 
    });
});

// Jalankan Server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});