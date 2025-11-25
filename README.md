# Mini Fleet Monitor for Virtual Robots

A web application for managing virtual robots in a mini fleet. Users can register, log in, and add robots with real-time location updates on an interactive map.

---

## Features

- User registration and login
- Add robots with name and optional latitude/longitude
- Real-time robot positions using WebSocket
- Map display using OpenLayers
- Robots tied to specific users
- Responsive frontend

---

## Tech Stack

- **Frontend:** React, Vite, OpenLayers
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **Cache & Pub/Sub:** Redis
- **Authentication:** JWT
- **Containerization:** Docker & Docker Compose

---

## Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd Mini_Fleet_Monitor

2. **Configure environment variables / Umgebungsvariablen konfigurieren**
Copy .env.example to .env.docker and configure:

DATABASE_URL=postgresql://pguser:pgpass@db:5432/fleetdb
REDIS_URL=redis://redis:6379
JWT_SECRET=supersecret123
PORT=4000
VITE_API_URL=http://localhost:4000

3. Start services with Docker Compose / Dienste mit Docker Compose starten

docker-compose up --build

4. Access the frontend / Frontend aufrufen
Open your browser at: http://localhost:5173

![Login Page](screenshots/login.png)
![Dashboard with Robots](screenshots/dashboard.png)
![Karte](screenshots/karte.png)