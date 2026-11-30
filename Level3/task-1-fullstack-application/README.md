# Full-Stack Web Application (Codveda Internship — Level 3, Task 1)

A complete full-stack MERN application combining a React frontend, Node.js/Express API, MongoDB database, and JWT authentication. Both the client and server are configured and deployed live.

**Live Demo:** <paste-your-live-url-here>

## What it does
- Full user signup, login, and role-based access control
- Full CRUD functionality backed by MongoDB
- Optimized database queries and clean client-side state updates
- Deployed frontend and backend working together in production

## Built with
- **Frontend:** React
- **Backend:** Node.js, Express
- **Database:** MongoDB & Mongoose
- **Auth:** JWT & bcrypt

## How to run it locally
1. Clone this repo:
   ```bash
   git clone <your-repo-link>
   cd <project-folder>
   ```
2. Set up the backend:
   ```bash
   cd backend
   npm install
   ```
   Add a `.env` file inside `backend/` with `PORT`, `MONGO_URI`, and `JWT_SECRET`, then run `npm start`.
3. Set up the frontend (in a new terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
