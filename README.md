# User Manager

A MERN stack User Management app (MongoDB, Express, React, Node.js, Material UI).

## Prerequisites

- Node.js (v20+)
- MongoDB Atlas connection string (or local MongoDB)

## Setup

### 1. Backend

```bash
cd server
npm install
```

Create `server/.env` from `server/.env.example`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Seed sample users (optional):

```bash
npm run seed
```

Start the server:

```bash
npm run dev
```

The backend runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd client
npm install
```

Create `client/.env` from `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000
```

Start the client:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.
