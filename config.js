/* RumaCare — konfigurasi publik frontend. Tidak menyimpan rahasia atau kredensial admin. */
window.RUMACARE_CONFIG = Object.freeze({
  // Setelah deploy Apps Script sebagai Web app, isi URL /exec di bawah.
  // Contoh: https://script.google.com/macros/s/DEPLOYMENT_ID/exec
  API_URL: 'https://script.google.com/macros/s/AKfycbyRrWZIaDBhpl86YrJfJlzUkopJTm7m6_AnH689ZlVncMxcCxWE0j9o4r5phsjVQNxfaQ/exec',
  API_TIMEOUT_MS: 25000,
  CATALOG_CACHE_MS: 300000,
  LOCALE: 'id-ID',
  TIME_ZONE: 'Asia/Jakarta',
  CONTACT: Object.freeze({
    email: '', // isi hanya alamat resmi yang aktif
    whatsapp: '', // format internasional: 628xxxxxxxxxx, tanpa +
    instagram: '', // URL HTTPS resmi
    facebook: '',
    tiktok: ''
  }),
  // Konfigurasi browser Firebase untuk pengembangan selanjutnya; TIDAK diinisialisasi.
  // Jangan menaruh Firebase Admin SDK, private key, atau service-account JSON di file ini.
  FIREBASE: Object.freeze({
    enabled: false,
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
    databaseURL: ''
  }),
  DEBUG_PERFORMANCE: false
});
