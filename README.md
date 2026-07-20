# 💰 FinanceFlow - Personal Finance Management System

A modern full-stack Personal Finance Management System that helps users efficiently manage their income, expenses, budgets, and financial reports through an intuitive dashboard. The application provides secure authentication, insightful analytics, budget tracking, and report generation to help users monitor and improve their financial health.

---

## 📖 Overview

FinanceFlow is designed to simplify personal financial management by allowing users to:

- Track income and expenses
- Organize transactions by category
- Monitor monthly budgets
- Visualize spending trends through charts
- Generate monthly financial reports
- Export reports to PDF and Excel
- Securely access data using JWT authentication

The application follows a modern full-stack architecture with Angular for the frontend and Node.js, Express, and MongoDB for the backend.

---

# ✨ Features

## 🔐 Authentication

- User Registration
- Secure Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Login & Logout
- Route Guards
- Profile Management

---

## 💰 Transaction Management

- Add Transactions
- Edit Transactions
- Delete Transactions
- Income & Expense Tracking
- Category Selection
- Payment Method
- Transaction Description
- Date Selection
- Search Transactions
- Filter by Category
- Filter by Type
- Sort Transactions

---

## 📊 Dashboard

- Total Income
- Total Expenses
- Current Balance
- Recent Transactions
- Financial Summary Cards

---

## 💵 Budget Management

- Create Monthly Budget
- Update Budget
- Track Spending
- Budget Progress
- Remaining Budget Calculation

---

## 📈 Analytics

Interactive charts displaying:

- Expense by Category
- Income vs Expense
- Spending Distribution

Built using **Chart.js**.

---

## 📄 Reports

Generate Monthly Reports including:

- Total Income
- Total Expenses
- Savings
- Transaction Summary

Export reports as:

- 📄 PDF
- 📊 Excel

---

## 🎨 User Interface

- Angular Material Design
- Responsive Layout
- Modern Dashboard
- Professional Forms
- Clean Navigation
- Mobile Friendly

---

# 🛠️ Tech Stack

## Frontend

- Angular 21
- Angular Material
- TypeScript
- HTML5
- CSS3
- Reactive Forms
- HttpClient
- Chart.js
- jsPDF
- jsPDF AutoTable
- xlsx
- FileSaver.js

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- REST API

---

## Database

- MongoDB Atlas / MongoDB

---

# 📂 Project Structure

```
FinanceFlow
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── app.js
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── app
│   │   │   ├── core
│   │   │   ├── features
│   │   │   ├── pages
│   │   │   └── shared
│   │   └── environments
│   └── angular.json
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/nithishnk10/FinanceFlow-Personal-Finance-Management-System.git
```

---

## Backend Setup

```bash
cd FinanceFlow/backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd ../frontend
npm install
ng serve
```

Frontend runs on:

```
http://localhost:4200
```

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register User |
| POST | `/api/auth/login` | Login User |

---

## Dashboard

| Method | Endpoint |
|---------|----------|
| GET | `/api/dashboard` |

---

## Transactions

| Method | Endpoint |
|---------|----------|
| GET | `/api/transactions` |
| POST | `/api/transactions` |
| PUT | `/api/transactions/:id` |
| DELETE | `/api/transactions/:id` |

---

## Budget

| Method | Endpoint |
|---------|----------|
| GET | `/api/budget` |
| POST | `/api/budget` |

---

## Analytics

| Method | Endpoint |
|---------|----------|
| GET | `/api/analytics` |

---

## Reports

| Method | Endpoint |
|---------|----------|
| GET | `/api/report` |

---

# 🔒 Security Features

- JWT Authentication
- Password Hashing (bcrypt)
- Protected Backend Routes
- Route Guards
- Token-based Authorization
- Secure Password Storage

---

# 📸 Screenshots

Add screenshots of the following pages:

- Login
- Register
- Dashboard
- Transactions
- Add Transaction
- Budget
- Analytics
- Monthly Report

Example:

```
screenshots/
    login.png
    dashboard.png
    transactions.png
    analytics.png
```

---

# 🚀 Future Enhancements

- Excel Import
- Recurring Transactions
- Savings Goals
- Expense Notifications
- Email Reports
- Currency Conversion
- Dark Mode
- Multi-language Support
- AI Expense Categorization
- AI Financial Insights

---

# 👨‍💻 Author

**S Nithish Kumar**

- GitHub: https://github.com/nithishnk10
- LinkedIn: https://www.linkedin.com/in/nithishkumar-ns/

---
