const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const session = require("express-session");

const app = express();
const PORT = 3000;

// =====================
// MIDDLEWARE SETUP
// =====================
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Simple session middleware (in-memory)
app.use(
  session({
    secret: "pt-sportzone-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false, maxAge: 1000 * 60 * 60 }, // 1 hour
  }),
);

// =====================
// IN-MEMORY DATA STORAGE
// =====================
const users = [{ username: "demo", password: "123456" }]; // Store registered users
const transactions = []; // Store payment transactions

// Sample products
const products = [
  {
    id: 1,
    name: "Sepatu Lari Nike",
    price: 1500000,
    description: "Sepatu lari berkualitas tinggi untuk performa maksimal",
  },
  {
    id: 2,
    name: "Jersey Olahraga Adidas",
    price: 350000,
    description: "Jersey breathable dan nyaman untuk aktivitas olahraga",
  },
  {
    id: 3,
    name: "Celana Panjang Olahraga",
    price: 450000,
    description: "Celana panjang olahraga dengan material elastis",
  },
  {
    id: 4,
    name: "Kaos Kaki Olahraga",
    price: 85000,
    description: "Kaos kaki olahraga dengan bahan premium",
  },
  {
    id: 5,
    name: "Tas Olahraga Backpack",
    price: 750000,
    description: "Tas olahraga dengan kapasitas besar dan ergonomis",
  },
  {
    id: 6,
    name: "Sarung Tangan Olahraga",
    price: 250000,
    description: "Sarung tangan olahraga untuk perlindungan maksimal",
  },
];

// =====================
// LOGGER FUNCTION
// =====================
function logActivity(action, details) {
  const timestamp = new Date().toLocaleString("id-ID");
  console.log(`[${timestamp}] [${action}] ${details}`);
}

// =====================
// ROUTES - AUTHENTICATION
// =====================

// Register Page - GET
app.get("/register", (req, res) => {
  res.render("register");
});

// Register Process - POST
app.post("/register", (req, res) => {
  const { username, password, confirmPassword } = req.body;

  // Validation
  if (!username || !password || !confirmPassword) {
    logActivity("REGISTER_FAILED", `Pengisian form tidak lengkap`);
    return res.render("register", { error: "Semua field harus diisi!" });
  }

  if (password !== confirmPassword) {
    logActivity(
      "REGISTER_FAILED",
      `Password tidak cocok untuk user: ${username}`,
    );
    return res.render("register", { error: "Password tidak cocok!" });
  }

  if (users.find((u) => u.username === username)) {
    logActivity("REGISTER_FAILED", `Username ${username} sudah terdaftar`);
    return res.render("register", { error: "Username sudah terdaftar!" });
  }

  // Save user
  users.push({ username, password });
  logActivity("REGISTER_SUCCESS", `User baru terdaftar: ${username}`);

  res.render("register", { success: "Registrasi berhasil! Silahkan login." });
});

// Login Page - GET
app.get("/login", (req, res) => {
  res.render("login");
});

// Login Process - POST
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    logActivity("LOGIN_FAILED", `Pengisian form tidak lengkap`);
    return res.render("login", { error: "Username dan password harus diisi!" });
  }

  const user = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (!user) {
    logActivity(
      "LOGIN_FAILED",
      `Username atau password salah untuk user: ${username}`,
    );
    return res.render("login", { error: "Username atau password salah!" });
  }

  // Set session
  req.session.user = username;
  logActivity("LOGIN_SUCCESS", `User berhasil login: ${username}`);

  res.redirect("/home");
});

// Logout
app.get("/logout", (req, res) => {
  const username = req.session.user;
  if (username) {
    logActivity("LOGOUT", `User logout: ${username}`);
  }
  req.session.destroy();
  res.redirect("/login");
});

// =====================
// ROUTES - HOME & PRODUCTS
// =====================

// Home Page
app.get("/home", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/login");
  }

  logActivity("HOME_ACCESS", `User mengakses home: ${req.session.user}`);
  res.render("home", { user: req.session.user, products });
});

// =====================
// ROUTES - PAYMENT
// =====================

// Payment Page - GET
app.get("/payment", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/login");
  }

  const { productId, quantity } = req.query;
  const product = products.find((p) => p.id == productId);

  if (!product || !quantity) {
    return res.redirect("/home");
  }

  const totalPrice = product.price * quantity;

  logActivity(
    "PAYMENT_PAGE_ACCESS",
    `User ${req.session.user} mengakses payment - Produk: ${product.name}, Qty: ${quantity}`,
  );

  res.render("payment", {
    user: req.session.user,
    product,
    quantity,
    totalPrice,
  });
});

// Payment Process - POST
app.post("/payment", (req, res) => {
  if (!req.session.user) {
    return res.redirect("/login");
  }

  const { productId, quantity, name, address, paymentMethod } = req.body;
  const product = products.find((p) => p.id == productId);

  if (!product || !name || !address || !paymentMethod) {
    logActivity(
      "PAYMENT_FAILED",
      `User ${req.session.user} - Form tidak lengkap`,
    );
    return res.render("payment", {
      user: req.session.user,
      product,
      quantity,
      totalPrice: product.price * quantity,
      error: "Semua field harus diisi!",
    });
  }

  const totalPrice = product.price * quantity;
  const transaction = {
    transactionId: `TRX-${Date.now()}`,
    user: req.session.user,
    product: product.name,
    quantity: parseInt(quantity),
    totalPrice,
    name,
    address,
    paymentMethod,
    timestamp: new Date().toLocaleString("id-ID"),
  };

  transactions.push(transaction);
  logActivity(
    "PAYMENT_SUCCESS",
    `Transaksi berhasil - User: ${req.session.user}, Produk: ${product.name}, Total: Rp${totalPrice}, Metode: ${paymentMethod}, ID: ${transaction.transactionId}`,
  );

  res.render("payment-success", {
    user: req.session.user,
    transaction,
  });
});

// =====================
// ROUTES - DEFAULT
// =====================

// Root redirect
app.get("/", (req, res) => {
  if (req.session.user) {
    res.redirect("/home");
  } else {
    res.redirect("/login");
  }
});

// 404 Handler
app.use((req, res) => {
  res.status(404).render("404");
});

// =====================
// SERVER START
// =====================

app.listen(PORT, () => {
  console.log("");
  console.log("╔═══════════════════════════════════════════════════════════╗");
  console.log("║                 PT SPORTZONE - Web Application            ║");
  console.log("║                 Security Operation Center                ║");
  console.log("╠═══════════════════════════════════════════════════════════╣");
  console.log(
    `║ Server berjalan di: http://localhost:${PORT}                          ║`,
  );
  console.log("║ Silahkan buka browser dan akses aplikasi                 ║");
  console.log("╚═══════════════════════════════════════════════════════════╝");
  console.log("");
  logActivity("SERVER_START", "Server dimulai dengan sukses");
});
