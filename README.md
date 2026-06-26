# Restaurant Menu Management Dashboard

<p align="center">

![React](https://img.shields.io/badge/React-Frontend-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-green?logo=node.js)
![Express](https://img.shields.io/badge/Express-Backend-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![Socket.IO](https://img.shields.io/badge/Socket.IO-Real--Time-black?logo=socketdotio)
![Status](https://img.shields.io/badge/Status-Completed-success)

</p>

A full-stack real-time restaurant menu management dashboard built using React, Node.js, Express.js, MongoDB Atlas, Mongoose, and Socket.IO.

The application allows administrators to view dishes, publish or unpublish them, and receive real-time dashboard updates whenever dish data changes in the backend.

---

## Preview

A responsive dashboard for managing restaurant menu items with live synchronization between the database, backend API, and frontend interface.

---

## Features

- View all dishes from the database
- Publish and unpublish dishes
- Persist dish status in MongoDB Atlas
- Real-time updates using Socket.IO
- MongoDB Change Streams integration
- RESTful API with Express.js
- Responsive dashboard UI
- Clean frontend and backend separation

---

## Tech Stack

| Layer | Technologies |
|------|--------------|
| Frontend | React, Vite, Axios, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Real-Time | Socket.IO, MongoDB Change Streams |

---

## Architecture

```text
React Dashboard
      |
      | Axios API Calls
      v
Express.js REST API
      |
      v
MongoDB Atlas
      |
      | Change Streams
      v
Socket.IO Server
      |
      v
Connected React Clients
```

---

## Project Structure

```text
dish-dashboard/
│
├── backend/
│   ├── data/
│   │   └── dishes.json
│   ├── models/
│   │   └── Dish.js
│   ├── routes/
│   │   └── dishRoutes.js
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api.js
│   │   ├── socket.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Install dependencies.

```bash
npm install
```

Create a `.env` file inside the `backend` folder.

```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5001
```

Seed the database.

```bash
npm run seed
```

Start the backend server.

```bash
npm start
```

Backend server runs on:

```text
http://localhost:5001
```

---

## Frontend Setup

Open another terminal and navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Create a `.env` file inside the `frontend` folder.

```env
VITE_API_URL=http://localhost:5001/api/dishes
VITE_SOCKET_URL=http://localhost:5001
```

Start the frontend development server.

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dishes` | Fetch all dishes |
| PATCH | `/api/dishes/:id/toggle` | Toggle publish status of a dish |

---

## Real-Time Update Flow

When a dish is updated directly from the database or through the API:

```text
Dish Update
    |
    v
MongoDB Change Stream Detects Change
    |
    v
Server Emits dishesUpdated Event
    |
    v
React Dashboard Receives Latest Data
    |
    v
UI Updates Without Refresh
```

---

## Dashboard Screenshot

Add your dashboard screenshot inside an `images` folder:

```text
images/dashboard.png
```

Then uncomment and use this line:

```md
<!-- ![Dashboard Screenshot](images/dashboard.png) -->
```

---

## Future Improvements

- Authentication and admin roles
- Search and filter dishes
- Category management
- Image upload support
- Pagination for larger menus
- Dashboard analytics

---

## Author

**Shagun Vishnoi**

B.Tech Student  
Artificial Intelligence and Full Stack Development

GitHub: `https://github.com/YOUR_USERNAME`  
LinkedIn: `https://linkedin.com/in/YOUR_PROFILE`