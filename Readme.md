# NovaLog

> Brighter thoughts, organized. A high-performance, full-stack note-taking platform designed to eliminate friction from digital documentation.

NovaLog bridges the gap between instantaneous idea capture and powerful, structured knowledge management. Built with a decoupled architecture, it leverages **Next.js** for a modern, fluid user interface and **Express.js** for an enterprise-hardened backend API.

---

## ✨ Features

- ⚡ **Blazing-Fast Capture:** A clean, distraction-free aesthetic engineered for rapid thought logging.
- **Production-Grade Security:** Hardened with security middlewares (`helmet`, `cors`, rate-limiting) and stateless JWT sessions.
- **Flexible Organization:** Designed to manage thousands of deeply nested notes without performance degradation.
- **Optimized Delivery:** Next.js Server-Side Rendering (SSR) ensures near-instantaneous page loads.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js (React)
- **Styling:** Tailwind CSS / CSS Modules
- **State Management:** Zustand / React Context

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Validation:** Zod / Joi
- **Security:** Helmet, CORS, Express Rate Limit
- **Logger:** Winston & Morgan

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v20+ recommended)
- npm / pnpm / yarn

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd novalog
   ```

2. **Set up the Backend:**
   ```bash
   cd backend
   npm install
   # Create a .env file and configure your PORT and JWT_SECRET
   npm run dev
   ```

3. **Set up the Frontend:**
   ```bash
   cd ../frontend
   npm install
   # Create a .env.local file and point NEXT_PUBLIC_API_URL to your backend
   npm run dev
   ```

---

## 📁 Project Structure

```text
novalog/
├── backend/            # Express.js API Layer
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/ # Security, logging, and validation
│   │   ├── routes/
│   │   └── app.js
│   └── package.json
└── frontend/           # Next.js Application
    ├── src/
    │   ├── app/        # App Router pages
    │   ├── components/ # Reusable UI components
    │   └── styles/
    └── package.json
```

---

## 🔒 License

Distributed under the MIT License. See `LICENSE` for more information.
