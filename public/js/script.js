// Tunggu sampai seluruh elemen HTML di halaman selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Logika Toggle Menu Hamburger (Mobile)
    // ==========================================
    const btn = document.getElementById('hamburger-btn');
    const menu = document.getElementById('mobile-menu');

    // Pastikan tombol dan menu ada di halaman sebelum menambahkan event
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }

    // ==========================================
    // 2. Logika Pencegah Error Form Chat (Sprint 1)
    // ==========================================
    const chatForm = document.getElementById('chat-form');
    
    // Pengecekan 'if' ini sangat penting! 
    // Karena form chat HANYA ada di halaman /tanya-ai, 
    // kita harus memastikan script tidak error saat dibuka di halaman Beranda/Produk
    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Mencegah form mengirim POST request (yang bikin error)
            
            // Tampilkan pesan pop-up sementara
            alert('Fitur balasan AI sedang dibangun dan akan berfungsi penuh pada Sprint 2!');
            
            // Kosongkan kolom input setelah tombol dikirim
            document.getElementById('chat-input').value = '';
        });
    }
});