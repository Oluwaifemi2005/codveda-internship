# Real-Time Communication with WebSockets (Codveda Internship — Level 3, Task 2)

Added real-time, two-way communication to my full-stack app using Socket.io so users receive live notifications and instant updates without refreshing the page.

## What it does
- Sets up a persistent WebSocket connection between the Express server and React frontend
- Handles real-time events in both directions (client to server and server to client)
- Sends targeted, user-specific notifications and instant message updates
- Cleans up socket listeners properly to avoid duplicate events or memory leaks

## Built with
- Node.js & Express
- Socket.io & `socket.io-client`
- React

## How to run it locally
1. Clone this repo:
   ```bash
   git clone <your-repo-link>
   cd <project-folder>
   ```
2. Install and start the backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Install and start the frontend (in a second terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open two browser tabs to test real-time updates across active sessions.
