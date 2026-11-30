# Simple REST API (Codveda Internship — Level 1, Task 2)

A basic REST API built with Node.js and Express. It handles Create, Read, Update, and Delete (CRUD) operations and returns proper HTTP status codes and JSON responses.

## What it does
- **GET** all items or a single item by ID
- **POST** a new item with basic input validation
- **PUT** to update an existing item
- **DELETE** an item by ID
- Handles missing fields and invalid IDs with clear error messages (`400` and `404`)

## Built with
- Node.js
- Express.js
- Tested using Postman / Thunder Client

## How to run it locally
1. Clone this repo:
   ```bash
   git clone <your-repo-link>
   cd <project-folder>
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
The API runs on `http://localhost:5000`.
