# 🌾 AI Crop Recommendation

An AI-powered **Smart Farming Assistant** that helps farmers make better agricultural decisions through crop recommendation, yield and profit estimation, soil health analysis, pest management, market insights, and an AI-powered farming assistant.

The application is built as a full-stack web project with a separate **Frontend** and **Backend**, providing a clean and scalable structure.

---

## 🚀 Key Features

### 🌱 Crop Recommendation

Recommends suitable crops based on soil and environmental conditions, covering **17 different crops**.

### 📊 Yield Prediction

Estimates expected crop yield using NPK values and weather-related parameters.

### 💰 Profit Prediction

Calculates estimated profitability and ROI using crop information and MSP references.

### 🔄 Crop Rotation

Provides crop rotation suggestions to support better planning for the next growing season.

### 🧪 Soil Health Analysis

Analyzes important soil parameters including:

* Nitrogen (N)
* Phosphorus (P)
* Potassium (K)
* pH
* Organic Carbon

### 🌱 Fertilizer Schedule

Provides a stage-wise fertilizer plan using:

* Urea
* DAP
* MOP

### 🐛 Pest Detection

Identifies potential pests or diseases based on the selected crop.

### 💊 Pesticide Recommendations

Provides chemical and biological pesticide options for identified crop diseases.

### 📈 Market Insights

Displays APMC market prices and provides price trend predictions.

### 🤖 AI Farming Assistant

Provides farming-related question answering through an integrated AI chatbot and knowledge base.

### 🎤 Voice Assistant

Supports speech-to-text interaction using browser-based voice recognition.

> Voice Assistant functionality is optimized for Chrome.

### 🌐 Multilingual Support

Supports:

* English
* Telugu
* Hindi

---

## 🏗️ Application Architecture

```text
┌──────────────────────────┐
│        Frontend          │
│                          │
│ HTML5 + CSS3 + JavaScript│
└────────────┬─────────────┘
             │
             │ REST API
             ▼
┌──────────────────────────┐
│         Backend          │
│                          │
│     Node.js + Express    │
└────────────┬─────────────┘
             │
     ┌───────┴────────┐
     ▼                ▼
 API Routes       Data Layer
     │
     ├── Crops
     ├── Soil
     ├── Pests
     ├── Market
     ├── Chat
     └── Users
```

---

## 📁 Project Structure

```text
AI-Crop-Recommendation/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── app.js
│
└── backend/
    ├── server.js
    ├── package.json
    ├── routes/
    └── data/
```

### Frontend

The frontend provides the user interface and communicates with the backend using REST APIs.

### Backend

The backend is built with Node.js and Express.js and provides API endpoints for authentication, crop recommendation, soil analysis, pest management, market information, and the farming assistant.

---

## 🛠️ Tech Stack

| Category    | Technologies            |
| ----------- | ----------------------- |
| Frontend    | HTML5, CSS3, JavaScript |
| Backend     | Node.js, Express.js     |
| Charts      | Chart.js 4.4            |
| APIs        | REST APIs               |
| Data        | In-memory data          |
| Development | Git, GitHub, VS Code    |

---

## 🔗 API Endpoints

| Method | Endpoint                        | Description                   |
| ------ | ------------------------------- | ----------------------------- |
| POST   | `/api/users/register`           | Register a new farmer         |
| POST   | `/api/users/login`              | Login                         |
| POST   | `/api/crops/recommend`          | Get crop recommendations      |
| POST   | `/api/crops/yield`              | Predict crop yield            |
| POST   | `/api/crops/profit`             | Calculate profitability       |
| GET    | `/api/crops/rotation/:crop`     | Get crop rotation suggestions |
| POST   | `/api/soil/health`              | Analyze soil health           |
| POST   | `/api/soil/fertilizer`          | Get fertilizer schedule       |
| GET    | `/api/pests/detect?crop=Rice`   | Detect pests for a crop       |
| GET    | `/api/pests/pesticide/:disease` | Get pesticide recommendations |
| GET    | `/api/market/prices`            | Get APMC market prices        |
| GET    | `/api/market/predict/:crop`     | Predict future prices         |
| POST   | `/api/chat/message`             | Ask the AI farming assistant  |
| GET    | `/api/health`                   | Backend health check          |

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

* [Node.js](https://nodejs.org/) v16 or higher
* Python 3.x
* Modern web browser
* Git

---

### 1. Clone the Repository

```bash
git clone https://github.com/Akshaya-k01/AI-Crop-Recommendation.git
```

```bash
cd AI-Crop-Recommendation
```

---

### 2. Start the Backend

```bash
cd backend
npm install
npm start
```

The backend will run at:

```text
http://localhost:3001
```

Health check:

```text
http://localhost:3001/api/health
```

### Development Mode

For automatic server restarts:

```bash
npm run dev
```

---

### 3. Start the Frontend

Open a new terminal:

```bash
cd frontend
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

You can also use the **Live Server** extension in VS Code.

---

## 🔑 Login Options

The application supports multiple login options:

| Method           | Description                                         |
| ---------------- | --------------------------------------------------- |
| Email + Password | Login using an email and password                   |
| Try Demo         | Quickly access the application without registration |
| Register         | Create a new farmer account                         |

The application also provides offline fallback functionality for supported navigation and demo flows.

---



## 🎥 Demo



https://github.com/user-attachments/assets/fa7473e5-1d2f-4b2a-be91-12247f1e58ea



## 🌟 Why This Project?

Farmers often need to consider multiple factors before making agricultural decisions.

This project brings several farming assistance features into one platform, including:

**Crop Selection → Soil Analysis → Crop Planning → Pest Management → Market Insights → Profit Estimation**

The goal is to provide an accessible digital farming assistant through a single web application.

---

## 🔮 Future Improvements

* Connect the application to real-time weather APIs
* Integrate live agricultural market data
* Improve crop and yield prediction models
* Add more regional languages
* Add farmer-specific profiles and history
* Migrate from in-memory data to MongoDB/PostgreSQL
* Deploy the complete application online
* Improve mobile responsiveness
* Add real-time notifications

---

## 👩‍💻 Developer

### Akshaya Keshampet

**IT Graduate | Aspiring Software Developer | AI/ML & Full-Stack Development | Python • React • Flask **

Interested in building practical software applications using **Python, JavaScript, AI/ML, and web technologies**.

🔗 **GitHub:** https://github.com/Akshaya-k01

🔗 **LinkedIn:** https://www.linkedin.com/in/keshampet-akshaya01/

---

## 📄 License

This project is created for educational and development purposes.
