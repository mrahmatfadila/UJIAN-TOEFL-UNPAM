// ==================== APLIKASI MENU UTAMA ====================
const app = {
    // Inisialisasi aplikasi
    init() {
        console.log('TOEFL Application - Main Menu Initialized');
        this.setupEventListeners();
    },

    // Setup event listeners
    setupEventListeners() {
        // Event listeners akan ditambahkan jika diperlukan
    },

    // Navigasi ke section Listening
    startListening() {
        this.hideMainMenu();
        window.location.href = 'listening.html';
    },

    // Navigasi ke section Structure
    startStructure() {
        this.hideMainMenu();
        window.location.href = 'structure.html';
    },

    // Navigasi ke section Reading
    startReading() {
        this.hideMainMenu();
        window.location.href = 'reading.html';
    },

    // Sembunyikan menu utama (untuk single page app)
    hideMainMenu() {
        const mainMenu = document.getElementById('mainMenu');
        if (mainMenu) {
            mainMenu.style.display = 'none';
        }
    },

    // Tampilkan menu utama
    showMainMenu() {
        const mainMenu = document.getElementById('mainMenu');
        if (mainMenu) {
            mainMenu.style.display = 'block';
        }
    }
};

// ==================== INISIALISASI ====================
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// Export untuk digunakan di HTML
window.app = app;