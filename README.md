# PT SportZone - Web Aplikasi Simulasi Sistem Penjualan

## Security Operation Center (SOC) Simulation

Aplikasi web sederhana untuk simulasi sistem penjualan PT SportZone. Dibangun dengan Node.js + Express untuk keperluan simulasi Security Operation Center.

---

## 📋 Fitur Utama

✅ **Register Page**

- Form pendaftaran user (username & password)
- Validasi password confirmation
- Data disimpan di in-memory storage

✅ **Login Page**

- Validasi username & password
- Session management
- Redirect ke halaman home setelah login berhasil

✅ **Home Page (Toko)**

- Menampilkan 6 produk olahraga
- Sepatu, Jersey, Celana, Kaos Kaki, Tas, Sarung Tangan
- Fitur untuk memilih jumlah dan membeli produk

✅ **Payment Page**

- Form pembayaran dengan informasi:
  - Nama penerima
  - Alamat pengiriman
  - Metode pembayaran (Transfer Bank, E-Wallet, Kartu Kredit, COD)
- Preview ringkasan pesanan

✅ **Confirmation Page**

- Tampilan sukses dengan detail transaksi
- ID transaksi unik
- Timestamp transaksi

✅ **Comprehensive Logging**

- Server-side logging untuk setiap aktivitas
- Login attempts (sukses/gagal)
- Registrasi user baru
- Akses halaman
- Transaksi pembayaran

---

## 🗂️ Struktur Folder

```
web-soc/
├── server.js                 # Main application server
├── package.json              # Dependencies
│
├── views/                    # EJS Templates
│   ├── register.ejs         # Halaman registrasi
│   ├── login.ejs            # Halaman login
│   ├── home.ejs             # Halaman toko/produk
│   ├── payment.ejs          # Halaman pembayaran
│   ├── payment-success.ejs  # Halaman konfirmasi sukses
│   └── 404.ejs              # Halaman error
│
├── public/                   # Static files
│   ├── css/
│   │   └── style.css        # Styling aplikasi
│   └── js/
│       └── main.js          # Client-side JavaScript
│
└── routes/                   # (Optional) Untuk ekspansi future
    ├── auth.js
    └── products.js
```

---

## 🚀 Cara Menjalankan

### Prerequisites

- Node.js (versi 12 atau lebih tinggi)
- npm (biasanya sudah terinstall bersama Node.js)

### Instalasi & Setup

1. **Buka terminal/Command Prompt di folder project**

   ```
   cd "d:\Kuliah\Semester 4\Security Operation Center\ETS\web SOC"
   ```

2. **Install dependencies**

   ```
   npm install
   ```

   Ini akan menginstall:
   - express (framework web)
   - body-parser (parsing form data)
   - ejs (template engine)
   - express-session (session management)

3. **Jalankan server**

   ```
   npm start
   ```

   atau

   ```
   node server.js
   ```

4. **Buka browser dan akses aplikasi**
   ```
   http://localhost:3000
   ```

---

## 📝 Demo Account untuk Testing

Untuk testing mudah, gunakan akun demo:

- **Username**: demo
- **Password**: 123456

Anda juga bisa membuat akun baru melalui halaman registrasi.

---

## 🔍 Logging & Monitoring (SOC Simulation)

Aplikasi ini mencatat semua aktivitas penting di console untuk simulasi SOC:

### Jenis Log yang Dihasilkan:

**1. Register Activity**

```
[DD/MM/YYYY, HH:MM:SS] [REGISTER_SUCCESS] User baru terdaftar: username
[DD/MM/YYYY, HH:MM:SS] [REGISTER_FAILED] Username sudah terdaftar
[DD/MM/YYYY, HH:MM:SS] [REGISTER_FAILED] Password tidak cocok untuk user: username
```

**2. Login Activity**

```
[DD/MM/YYYY, HH:MM:SS] [LOGIN_SUCCESS] User berhasil login: username
[DD/MM/YYYY, HH:MM:SS] [LOGIN_FAILED] Username atau password salah untuk user: username
[DD/MM/YYYY, HH:MM:SS] [LOGOUT] User logout: username
```

**3. Home Page Access**

```
[DD/MM/YYYY, HH:MM:SS] [HOME_ACCESS] User mengakses home: username
```

**4. Payment Activity**

```
[DD/MM/YYYY, HH:MM:SS] [PAYMENT_PAGE_ACCESS] User username mengakses payment - Produk: nama_produk, Qty: jumlah
[DD/MM/YYYY, HH:MM:SS] [PAYMENT_SUCCESS] Transaksi berhasil - User: username, Produk: nama_produk, Total: Rp..., Metode: metode_pembayaran, ID: TRX-xxx
[DD/MM/YYYY, HH:MM:SS] [PAYMENT_FAILED] User username - Form tidak lengkap
```

**5. Server Events**

```
[DD/MM/YYYY, HH:MM:SS] [SERVER_START] Server dimulai dengan sukses
```

---

## 🔌 API Routes

### Authentication Routes

- `GET /` - Redirect ke login atau home
- `GET /register` - Tampilkan form registrasi
- `POST /register` - Proses registrasi user
- `GET /login` - Tampilkan form login
- `POST /login` - Proses login
- `GET /logout` - Logout user

### Main Routes

- `GET /home` - Halaman toko/produk
- `GET /payment` - Halaman pembayaran
- `POST /payment` - Proses pembayaran

---

## 📊 Data Structure

### User Data (In-Memory)

```javascript
[
  { username: "demo", password: "123456" },
  { username: "user1", password: "pass123" },
];
```

### Products

```javascript
[
  { id: 1, name: "Sepatu Lari Nike", price: 1500000, description: "..." },
  { id: 2, name: "Jersey Olahraga Adidas", price: 350000, description: "..." },
  // ... 6 produk total
];
```

### Transaction Record

```javascript
{
  transactionId: "TRX-1234567890",
  user: "username",
  product: "nama_produk",
  quantity: 2,
  totalPrice: 2000000,
  name: "Nama Penerima",
  address: "Alamat Lengkap",
  paymentMethod: "Transfer Bank",
  timestamp: "DD/MM/YYYY, HH:MM:SS"
}
```

---

## 🎨 UI/UX Features

- ✨ **Responsive Design** - Bekerja di desktop, tablet, dan mobile
- 🎯 **Clean Interface** - User-friendly dan mudah digunakan
- 📱 **Form Validation** - Validasi input di server-side
- 🔒 **Session Management** - User harus login untuk akses halaman tertentu
- 🎨 **Color Coding** - Alert untuk informasi, success, dan error

---

## 🛠️ Teknologi yang Digunakan

| Komponen | Teknologi                       |
| -------- | ------------------------------- |
| Backend  | Node.js + Express               |
| Template | EJS                             |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Storage  | In-Memory (Array/Object)        |
| Session  | express-session                 |

---

## ⚠️ Catatan Penting

1. **Data Volatile** - Semua data (user, transaksi) disimpan di memory, akan hilang saat server restart
2. **Single Server** - Aplikasi ini berjalan di single thread, tidak untuk production
3. **No Authentication Token** - Menggunakan session sederhana, bukan JWT
4. **No Database** - Menggunakan in-memory storage untuk simulasi
5. **For Learning Only** - Aplikasi ini dirancang untuk keperluan simulasi SOC, bukan production

---

## 🔐 Security Notes untuk SOC Simulation

Aplikasi ini sengaja menggunakan keamanan minimal untuk keperluan simulasi:

- Password disimpan plain text (JANGAN GUNAKAN DI PRODUCTION)
- Tidak ada encryption
- Logging sederhana tanpa enkripsi
- Session tidak dipersist

Ini memudahkan monitoring dan logging untuk SOC training.

---

## 📌 Troubleshooting

### Error: "Port 3000 already in use"

Port 3000 sudah digunakan. Ubah port di `server.js`:

```javascript
const PORT = 3001; // Ubah ke port lain
```

### Error: "Cannot find module 'express'"

Jalankan: `npm install`

### Halaman tidak bisa diakses setelah login

- Clear browser cookies/session
- Pastikan server masih running
- Cek console browser (F12)

### Tidak melihat log di console

- Pastikan terminal running server masih terbuka
- Coba refresh halaman
- Cek console browser untuk client-side logs

---

## 📞 Support & Contact

Untuk pertanyaan atau issue terkait simulasi ini, hubungi:

- **Email**: [your-email]
- **Dokumentasi**: Lihat folder ini

---

## 📄 License

Free to use for educational & training purposes

---

## 🎓 Untuk SOC Team

### Rekomendasi Monitoring:

1. **Monitor Console Output** - Lihat semua aktivitas user
2. **Track Transaction Pattern** - Identifikasi anomali pembayaran
3. **Monitor Login Attempts** - Deteksi brute force attempts
4. **Check Response Times** - Identifikasi performance issues
5. **Log Analysis** - Analisis pola akses user

### Log Analysis Tools Suggestion:

- ELK Stack (Elasticsearch, Logstash, Kibana)
- Splunk
- Graylog

---

**Happy Testing! 🚀**
