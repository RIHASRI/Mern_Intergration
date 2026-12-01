
# MERN E-Commerce Website

A full-stack e-commerce web application built using the MERN stack, integrating a React frontend with a Node.js and Express backend and MongoDB database.

## Tech Stack
- **Frontend:** React.js, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Tools:** Git, GitHub, Vercel

## Features
- Interactive e-commerce frontend
- Product listing and management
- Add new products with descriptions, prices, and images
- REST API integration between frontend and backend
- MongoDB database connectivity

## Project Structure
```text
Mern_Intergration/
├── MERN_FRONTEND_ESWAR_PROTECTED_ROUTE/
│   └── React frontend
└── eswar-backend/
    ├── config/
    ├── models/
    ├── routes/
    └── index.js
```

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/RIHASRI/Mern_Intergration.git
cd Mern_Intergration
```

### 2. Setup Backend
```bash
cd eswar-backend
npm install
```

Create a `.env` file inside `eswar-backend`:
```env
MONGO_URL=your_mongodb_connection_string
PORT=5000
```

Start the backend:
```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:
```bash
cd Mern_Intergration/MERN_FRONTEND_ESWAR_PROTECTED_ROUTE
npm install
npm run dev
```

## Run Locally
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Live Demo
https://mern-intergration-smoky.vercel.app/

## Author
**Rihasri J S**

GitHub: https://github.com/RIHASRI
