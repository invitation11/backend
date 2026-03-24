const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "data", "submissions.json");

// ─── Middleware ───────────────────────────────────────────────────────────────

// Allow requests from ANY website (CORS)
app.use(cors());

// Parse JSON bodies  { "name": "John" }
app.use(express.json());

// Parse HTML form bodies  name=John&email=john@example.com
app.use(express.urlencoded({ extended: true }));

// ─── Helper: read/write JSON "database" ──────────────────────────────────────

function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) return [];
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
}

// ─── Ensure data/ folder exists ──────────────────────────────────────────────

if (!fs.existsSync(path.join(__dirname, "data"))) {
  fs.mkdirSync(path.join(__dirname, "data"));
}

// ─── Routes ──────────────────────────────────────────────────────────────────

// Health check
app.get("/", (req, res) => {
  res.json({
    status: "running",
    message: "Form Collector API is live 🚀",
    endpoints: {
      submitForm: "POST /submit-form",
      getAllSubmissions: "GET /submissions",
    },
  });
});

// POST /submit-form  ← paste this URL into your HTML form's action=""
app.post("/submit-form", (req, res) => {
  const { name, email, phone, message } = req.body;

  // ── Validation: check for empty fields ──────────────────────────────────
  const errors = [];
  if (!name || name.trim() === "")    errors.push("Name is required.");
  if (!email || email.trim() === "")  errors.push("Email is required.");
  if (!phone || phone.trim() === "")  errors.push("Phone is required.");
  if (!message || message.trim() === "") errors.push("Message is required.");

  // Basic email format check
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.push("Email format is invalid.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  // ── Build the record ─────────────────────────────────────────────────────
  const newEntry = {
    id: Date.now().toString(),          // simple unique ID
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    message: message.trim(),
    submittedAt: new Date().toISOString(), // e.g. "2024-06-15T10:30:00.000Z"
  };

  // ── Save to JSON file ────────────────────────────────────────────────────
  const allData = readDB();
  allData.push(newEntry);
  writeDB(allData);

  // ── Respond ──────────────────────────────────────────────────────────────
  return res.status(201).json({
    success: true,
    message: "Form submitted successfully! ✅",
    data: newEntry,
  });
});

// GET /submissions  ← view all stored submissions
app.get("/submissions", (req, res) => {
  const allData = readDB();
  res.json({
    success: true,
    total: allData.length,
    submissions: allData,
  });
});

// ─── Start Server ─────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
