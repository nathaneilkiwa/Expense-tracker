Expense Tracker

A modern full-stack expense management application that helps users track their spending, categorize transactions, and view financial summaries in real time.

This project demonstrates full-stack development using React, Node.js, Express, and MongoDB, along with a clean dashboard UI built with Tailwind CSS.

<img width="878" height="928" alt="Screenshot 2026-03-16 182504" src="https://github.com/user-attachments/assets/02c32599-6fc1-4afb-b614-0dda7f545f02" />
<img width="863" height="752" alt="Screenshot 2026-03-16 182526" src="https://github.com/user-attachments/assets/44c4eb9b-1e11-4006-9755-303821083569" />


Features

Add new expenses with title, category, amount, and date

Edit and delete existing expenses

Filter expenses by category

Monthly spending summary

Total spending overview

Currency formatting in South African Rand (ZAR)

Responsive modern dashboard UI

Loading and error states for better user experience

Screenshots
Dashboard Overview

Shows total spending, monthly spending, and recent transactions.

Add Expense Form

Users can quickly add expenses with category and date selection.

Category Filtering

Expenses can be filtered by categories like Food, Transport, and Shopping.

Expense List

Displays transactions with edit and delete functionality.

Financial Summary

Automatic calculations for total spending and monthly spending.

Tech Stack
Frontend

React

Vite

Tailwind CSS

Axios

Backend

Node.js

Express.js

MongoDB

Mongoose

Deployment

Vercel (Frontend)

Render (Backend)

MongoDB Atlas (Database)


Clone the repository:

git clone https://github.com/nathanielkiwa/expense-tracker.git

Navigate to the project:

cd expense-tracker
Backend Setup
cd backend
npm install

Create a .env file:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Start the backend server:

npm run dev
Frontend Setup
cd frontend
npm install
npm run dev

The app will run at:

http://localhost:5173
API Endpoints
Get All Expenses
GET /api/expenses
Create Expense
POST /api/expenses
Update Expense
PUT /api/expenses/:id
Delete Expense
DELETE /api/expenses/:id
What I Learned

Building a full-stack application using the MERN stack

Designing RESTful APIs

Managing application state with React hooks

Optimizing performance using useMemo and useCallback

Creating reusable UI components

Deploying full-stack apps to cloud platforms

Future Improvements

Expense analytics charts

Search functionality

User authentication

Budget tracking

Dark mode support

Author

Your Name

Nathaniel Kiwa 
