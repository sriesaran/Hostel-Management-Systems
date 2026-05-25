# HostelHub — Smart Hostel Management System

A full-stack web application for managing hostel operations with separate Admin and Student roles.

## Tech Stack

- **Frontend**: React.js + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcryptjs

## Project Structure

```
root/
├── client/          # React frontend
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       └── pages/
│           ├── admin/
│           └── student/
├── server/          # Express backend
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js >= 16
- MongoDB running locally (or a MongoDB Atlas URI)

### 1. Backend Setup

```bash
cd server
npm install
```

Edit `server/.env` if needed (default uses `mongodb://localhost:27017/hostelhub`).

```bash
# Seed sample data
node seed.js

# Start server
npm run dev
```

Server runs on **http://localhost:5000**

### 2. Frontend Setup

```bash
cd client
npm install
npm start
```

Frontend runs on **http://localhost:3000** and proxies API calls to port 5000.

## Demo Credentials

| Role    | Email                    | Password    |
|---------|--------------------------|-------------|
| Admin   | admin@hostelhub.com      | admin123    |
| Student | alice@student.com        | student123  |
| Student | bob@student.com          | student123  |

## Features

### Admin
- Dashboard with stats (students, rooms, fees, complaints)
- Add/edit/delete students, toggle fee status
- Create/manage rooms, view occupancy
- Allocate rooms to students
- View and respond to complaints
- Post/edit/delete notices

### Student
- Dashboard with room, fee, and complaint summary
- View fee payment status
- Raise and track complaints
- View hostel notices
