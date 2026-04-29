# Expense Tracker — MERN Stack Project

**Author:** Gia Bach Vo  
**Course:** CT70A9140 Software Development Skills: Full-Stack  
**University:** LUT University

## About

A personal expense tracker built with the MERN stack (MongoDB, Express, React, Node.js). Users can add, view, filter, and delete expenses, and see spending summaries broken down by category.

## Features

- Add expenses with description, amount, category, and date
- View all expenses sorted by date (newest first)
- Filter expenses by category
- Dashboard with total spending and category breakdown
- Delete expenses
- RESTful API with full CRUD operations
- MongoDB aggregation for spending summaries

## Tech Stack

- **Frontend:** React 18, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM

## Prerequisites

Before running this project, make sure you have installed:

- [Node.js](https://nodejs.org/) (v16 or later)
- [MongoDB](https://www.mongodb.com/) (local installation or MongoDB Atlas account)
- [Git](https://git-scm.com/)

## How to Run

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd mern-expense-tracker
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder (use `.env.example` as reference):

```
MONGO_URI=mongodb://localhost:27017/expensetracker
PORT=5000
```

If using MongoDB Atlas, replace the URI with your connection string.

Start the backend server:

```bash
npm run dev
```

The API will run on `http://localhost:5000`.

### 3. Set up the frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The React app will open at `http://localhost:3000`.

### 4. Use the application

- Navigate to `http://localhost:3000` in your browser
- Click "+ Add Expense" to add a new expense
- View your expenses and spending summary on the Dashboard
- Use the category filter buttons to filter expenses
- Click the trash icon to delete an expense

## Project Structure

```
mern-expense-tracker/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   └── expenseController.js # Request handlers (CRUD + summary)
│   ├── middleware/
│   │   └── errorMiddleware.js   # Custom error handler
│   ├── models/
│   │   └── expenseModel.js      # Mongoose schema
│   ├── routes/
│   │   └── expenseRoutes.js     # API route definitions
│   ├── server.js                # Express server entry point
│   ├── .env.example             # Environment variables template
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js        # Navigation header
│   │   │   └── ExpenseItem.js   # Single expense display
│   │   ├── pages/
│   │   │   ├── Dashboard.js     # Main page with list & summary
│   │   │   └── AddExpense.js    # Expense creation form
│   │   ├── App.js               # Root component with routing
│   │   ├── App.css              # Application styles
│   │   └── index.js             # React entry point
│   └── package.json
├── Coursework/                  # Tutorial exercise files go here
├── LearningDiary.md             # Learning diary
├── video-link.txt               # Link to project demo video
├── README.md                    # This file
└── .gitignore
```

## API Endpoints

| Method | Endpoint              | Description                    |
|--------|-----------------------|--------------------------------|
| GET    | /api/expenses         | Get all expenses               |
| POST   | /api/expenses         | Create a new expense           |
| PUT    | /api/expenses/:id     | Update an expense              |
| DELETE | /api/expenses/:id     | Delete an expense              |
| GET    | /api/expenses/summary | Get category spending summary  |
