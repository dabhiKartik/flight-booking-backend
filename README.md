#  Flight Booking Backend API

A scalable **Flight Booking Backend** built with **Node.js, Express, MongoDB, and Mongoose**, following a clean **Service–Repository architecture**.

## Tech Stack
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt
- Nodemailer
- MongoDB Transactions
- Express Rate Limit

## Run Project
```bash
npm install
npm run dev
```

## Environment Variables
Create a `.env` file:

## Sample .env
PORT=
MONGO_URI=
SALT_ROUNDS=
JWT_SECRET=
JWT_EXPIRY=
NODE_EMAIL=
NODE_PASS=

## Architecture
Controller → Service → Repository → Model

## Features
- Flight search with filters
- Booking with seat locking
- Payment confirmation
- Email notifications
- JWT auth & role-based access


