# 🛕 PavitraYatra - India Temple Heritage & Pilgrimage Portal

**PavitraYatra** is a web portal designed for discovering, exploring, and planning journeys to sacred temples and pilgrimage circuits across India. It features detailed temple information, interactive route exploration, divine circuit guides, and administrative management capabilities.

---

## ✨ Features

- **🛕 Temple Heritage Explorer**: Search and filter temples by state, deity, architectural style, historical era, and popularity.
- **🗺️ Interactive Pilgrimage Circuits**: Explore curated spiritual circuits (e.g., Char Dham, Jyotirlinga Yatra, Shakti Peethas, Chola Temples) complete with day-wise itineraries, route maps, and travel tips.
- **📍 Interactive Maps**: Visual mapping of sacred locations across India.
- **🔐 Admin Management Portal**: Secure administrative portal to add, update, manage, and monitor temple data and spiritual circuits.
- **⚡ Real-time Data Sync**: Instant updates with no-cache API headers ensuring real-time portal updates.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React (Vite)
- **Styling**: Modern CSS with custom design tokens, glassmorphism UI, and smooth animations
- **Icons**: Lucide React (`lucide-react`)

### Backend
- **Runtime**: Node.js & Express.js
- **Data Persistence**: JSON Database Store (`temples.db.json`)
- **Authentication**: JWT (JSON Web Tokens)
- **CORS & Environment**: CORS middleware & `dotenv`

---

## 📁 Repository Structure

```text
PavitraYatra/
├── backend/
│   ├── config/          # Database connection & file storage configurations
│   ├── controllers/     # Express controllers (temple, circuit, admin logic)
│   ├── data/            # JSON dataset (temples, circuits)
│   ├── middleware/      # Authentication & request validation middleware
│   ├── routes/          # Express route definitions (/api/temples, /api/circuits, /api/admin)
│   ├── package.json
│   └── server.js        # Express API server entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, Footer, Temple Cards, Interactive Map, Hero Search
│   │   ├── context/     # Auth Context & State Management
│   │   ├── pages/       # Home, Explore, Circuits, Temple Detail, Admin pages
│   │   ├── styles/      # Application stylesheets
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── vercel.json          # Deployment configuration for Vercel
└── README.md
```

---

## 🚀 Getting Started & Local Setup

### Prerequisites
- **Node.js** (v18.x or higher)
- **npm** (v9.x or higher)

### 1. Clone the Repository
```bash
git clone https://github.com/saideepak-18/PavitraYatra.git
cd PavitraYatra
```

### 2. Set Up & Start Backend
Open a terminal window and navigate to the backend directory:
```bash
cd backend
npm install
npm run dev
```
The API server will start at: `http://localhost:5050`
- API Health Check: `http://localhost:5050/api/health`

### 3. Set Up & Start Frontend
Open a second terminal window and navigate to the frontend directory:
```bash
cd frontend
npm install
npm run dev
```
The React Vite development server will start at: `http://localhost:5173` (or the URL shown in terminal).

---

## 🔌 API Endpoints Summary

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API status & database stats |
| `GET` | `/api/temples` | Fetch list of temples (supports search/filter query parameters) |
| `GET` | `/api/temples/:id` | Fetch specific temple details |
| `GET` | `/api/circuits` | Fetch all pilgrimage circuits |
| `GET` | `/api/circuits/:id` | Fetch details for a specific pilgrimage circuit |
| `POST` | `/api/admin/login` | Admin authentication (returns JWT token) |
| `POST` | `/api/admin/temples` | Add a new temple (Requires Admin Bearer Token) |
| `PUT` | `/api/admin/temples/:id` | Update existing temple (Requires Admin Bearer Token) |
| `DELETE` | `/api/admin/temples/:id` | Delete temple (Requires Admin Bearer Token) |

---

## ☁️ Deployment

This project is configured for seamless deployment on **Vercel** via `vercel.json`:
- **Backend API**: Deployed as Node.js serverless function (`/api/*` routes)
- **Frontend App**: Deployed as a static build targetting Vite's `dist/` directory

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
