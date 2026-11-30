# User Authentication & Authorization (Codveda Internship — Level 2, Task 2)

Backend authentication system built with Node.js, Express, and JWT. It handles user registration and login, hashes passwords before saving them, and restricts access to protected routes based on user roles.

## What it does
- **User Signup & Login:** Registers new users and issues a JSON Web Token (JWT) on login
- **Password Hashing:** Uses `bcrypt` so raw passwords are never stored in the database
- **Route Protection:** Middleware verifies incoming tokens before allowing access to private endpoints
- **Role-Based Access:** Restricts certain routes based on user roles (e.g., admin vs. regular user)

## Built with
- Node.js & Express
- JSON Web Tokens (`jsonwebtoken`)
- `bcrypt`

## How to run it locally
1. Clone this repo:
   ```bash
   git clone <your-repo-link>
   cd <project-folder>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root folder and add your variables:
   ```env
   PORT=5000
   MONGO_URI=your_database_connection_string
   JWT_SECRET=your_secret_key
   ```
4. Start the server:
   ```bash
   npm start
   ```
