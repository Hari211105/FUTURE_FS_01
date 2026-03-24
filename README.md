# Task 1 - Personal Portfolio Website

Full-stack portfolio website with a responsive React frontend and Express backend API for contact messages.

## Tech Stack

- Frontend: React (Vite), CSS3, modern responsive layout with Flexbox/Grid
- Backend: Node.js, Express.js, MongoDB (Mongoose)
- Other: Helmet, CORS, rate limiting, dotenv

## Project Structure

- client/
  - src/
    - components/
    - App.jsx
    - main.jsx
    - index.css
  - index.html
  - package.json
- server/
  - controllers/
  - models/
  - routes/
  - server.js
  - package.json
  - .env.example

## Setup

### 1) Backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### 2) Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at: http://localhost:5173  
Backend runs at: http://localhost:5001

## Contact API

- POST /api/contact

Request body:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "message": "Hello, I would like to collaborate."
}
```

## Production Notes

- Use strong CORS origin restrictions in production
- Add real SMTP provider (e.g., SendGrid) if email delivery is needed
- Deploy MongoDB Atlas and update MONGO_URI
