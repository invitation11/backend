# 📬 Form Collector API

A beginner-friendly Node.js + Express backend that collects HTML form submissions
from **any** website and stores them in a local JSON file.

---

## 📁 Folder Structure

```
form-collector-api/
├── server.js           ← Main server (all logic lives here)
├── package.json        ← Project info & dependencies
├── render.yaml         ← One-click Render.com deploy config
├── .env.example        ← Environment variable template
├── .gitignore          ← Files Git should ignore
├── example-form.html   ← A ready-to-use HTML form for testing
└── data/
    └── submissions.json  ← Auto-created when first form is submitted
```

---

## ⚡ Quick Start (Run on Your Computer)

### Step 1 — Install Node.js
Download from https://nodejs.org  (choose the LTS version)

### Step 2 — Download / clone this project
Place all files in a folder called `form-collector-api`.

### Step 3 — Install dependencies
Open a terminal inside the folder and run:

```bash
npm install
```

### Step 4 — Start the server

```bash
npm start
```

You should see:
```
✅ Server is running on http://localhost:3000
```

### Step 5 — Test it
Open `example-form.html` in your browser, fill in the form, and click **Send Message**.

---

## 🌐 API Endpoints

| Method | URL | What it does |
|--------|-----|--------------|
| GET    | `/`                | Health check — confirms the server is alive |
| POST   | `/submit-form`     | Accepts form data and saves it              |
| GET    | `/submissions`     | Returns all saved submissions as JSON       |

### POST `/submit-form`

**Accepted fields:**

| Field   | Type   | Required |
|---------|--------|----------|
| name    | string | ✅ yes   |
| email   | string | ✅ yes   |
| phone   | string | ✅ yes   |
| message | string | ✅ yes   |

**Example HTML form (copy & paste into any website):**

```html
<form action="https://YOUR-APP-URL.onrender.com/submit-form" method="POST">
  <input  name="name"    placeholder="Your Name"    required />
  <input  name="email"   placeholder="Your Email"   required />
  <input  name="phone"   placeholder="Your Phone"   required />
  <textarea name="message" placeholder="Message"    required></textarea>
  <button type="submit">Submit</button>
</form>
```

**Success response (HTTP 201):**
```json
{
  "success": true,
  "message": "Form submitted successfully! ✅",
  "data": {
    "id": "1718443200000",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 98765 43210",
    "message": "Hello!",
    "submittedAt": "2024-06-15T10:00:00.000Z"
  }
}
```

**Validation error response (HTTP 400):**
```json
{
  "success": false,
  "errors": ["Name is required.", "Email format is invalid."]
}
```

---

## 🚀 Deploy on Render (Free Hosting)

Render gives you a **free** live URL like `https://your-app.onrender.com`.

### Step 1 — Push your code to GitHub
1. Go to https://github.com → create a **New Repository** (e.g. `form-collector-api`)
2. In your project folder, run:
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/form-collector-api.git
git push -u origin main
```

### Step 2 — Deploy on Render
1. Go to https://render.com → sign up (free)
2. Click **New → Web Service**
3. Connect your GitHub account and select your repository
4. Render will auto-detect settings from `render.yaml`
5. Click **Create Web Service**
6. Wait ~2 minutes — Render will give you a URL like:
   `https://form-collector-api.onrender.com`

### Step 3 — Update your HTML form
Replace `action="..."` in your HTML form with your live URL:

```html
<form action="https://form-collector-api.onrender.com/submit-form" method="POST">
```

> ⚠️ **Important for Render free tier:** The server "sleeps" after 15 minutes of
> inactivity. The first request after sleep takes ~30 seconds to wake up.
> This is normal on the free plan.

---

## 🚀 Deploy on Vercel (Alternative)

> ⚠️ Vercel is designed for serverless functions — file writes don't persist between
> requests. Use Render for file-based storage, or upgrade to MongoDB Atlas (free tier)
> if you want to use Vercel.

---

## 💡 Optional Upgrade — Use MongoDB Atlas (Free Cloud Database)

If you want data to persist on Vercel or across Render redeploys:

1. Create a free cluster at https://mongodb.com/atlas
2. Get your connection string (looks like `mongodb+srv://user:pass@cluster.mongodb.net/`)
3. Install mongoose: `npm install mongoose`
4. Replace the `readDB`/`writeDB` helpers in `server.js` with Mongoose models

---

## 🛠 Development Tips

- **Auto-restart on save:**  `npm run dev`  (uses nodemon)
- **View saved data:**  Open `http://localhost:3000/submissions` in your browser
- **Reset data:**  Delete `data/submissions.json` — it will be recreated on next submit
