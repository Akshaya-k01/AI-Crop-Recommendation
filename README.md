# 🌾 Smart Farming Assistant — Split Project

A full-stack AI Crop Recommendation app, cleanly split into a **Frontend** and **Backend**.

---

## 📁 Project Structure

```
split_project/
├── frontend/
│   ├── index.html          ← Main UI (HTML only)
│   ├── css/
│   │   └── styles.css      ← All styling
│   └── js/
│       └── app.js          ← UI logic + fetch() calls to backend API
│
└── backend/
    ├── server.js           ← Express server entry point
    ├── package.json        ← Node.js dependencies
    ├── routes/             ← API route handlers
    └── data/               ← In-memory data (crops, soil, pests, market, KB)
```

---

## ⚙️ Prerequisites

- **Node.js** v16 or higher → https://nodejs.org
- A modern browser (Chrome recommended for Voice Assistant)

---

## 🚀 How to Run

### Step 1 — Start the Backend

```bash
cd backend
npm install
npm start
```

You should see:
```
🌾 Smart Farming Backend running at http://localhost:3001
   Health check: http://localhost:3001/api/health
```

> **Dev mode** (auto-restarts on file change):
> ```bash
> npm run dev
> ```

---

### Step 2 — Open the Frontend

**Option A — Serve with a local server (recommended):**

```bash
cd frontend
python -m http.server 5500
# Then open: http://localhost:5500
```

Or use the **Live Server** extension in VS Code.

**Option B — Direct file (quick test):**

Open `frontend/index.html` directly in your browser.
> ⚠️ Use the **"Try Demo"** button on the login screen — it bypasses the backend entirely.

---

## 🔑 Login Options

| Method | When to use |
|--------|-------------|
| Enter any email + password (min 6 chars) | Works always — falls back to offline if backend is down |
| Click **"Try Demo"** button | Instant access — no email/password needed |
| Register new account | Creates account on backend if running, or offline otherwise |

> All navigation works regardless of whether the backend is running.

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register a new farmer |
| POST | `/api/users/login` | Login |
| POST | `/api/crops/recommend` | Get crop recommendations |
| POST | `/api/crops/yield` | Predict crop yield |
| POST | `/api/crops/profit` | Calculate profitability |
| GET  | `/api/crops/rotation/:crop` | Get rotation suggestions |
| POST | `/api/soil/health` | Analyse soil health |
| POST | `/api/soil/fertilizer` | Get fertilizer schedule |
| GET  | `/api/pests/detect?crop=Rice` | Detect pests for a crop |
| GET  | `/api/pests/pesticide/:disease` | Get pesticide recommendation |
| GET  | `/api/market/prices` | Get APMC market prices |
| GET  | `/api/market/predict/:crop` | Predict future price |
| POST | `/api/chat/message` | Ask the AI chatbot |
| GET  | `/api/health` | Backend health check |

---

## 🌐 Changing the Backend Port

If port `3001` is taken, edit `backend/server.js`:
```js
const PORT = process.env.PORT || 3001;  // ← change 3001 to any free port
```

Then update `frontend/js/app.js` line 10:
```js
var API = 'http://localhost:3001/api';  // ← match the port you chose
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Charts | Chart.js 4.4 |
| Backend | Node.js + Express.js |
| Data | In-memory (upgradeable to MongoDB/PostgreSQL) |

---

## 💡 Features

- 🌾 **Crop Recommendation** — matches 17 crops to your soil/weather conditions
- 📊 **Yield Prediction** — estimates yield based on NPK + weather
- 💰 **Profit Prediction** — calculates ROI with MSP reference
- 🔄 **Crop Rotation** — suggests next season crops
- 🧪 **Soil Health** — scores NPK + pH + organic carbon
- 🌱 **Fertilizer Schedule** — stage-wise Urea/DAP/MOP plan
- 🐛 **Pest Detection** — identifies diseases from crop type
- 💊 **Pesticide Recommendation** — chemical + biological options
- 📈 **Market Prices** — APMC prices with trend
- 🤖 **AI Chatbot** — knowledge base Q&A
- 🎤 **Voice Assistant** — speech-to-text (Chrome only)
- 🌐 **Multilingual** — English, Telugu, Hindi

---

## 📞 Support

Kisan Call Centre: **1800-180-1551** (free, 24/7)
