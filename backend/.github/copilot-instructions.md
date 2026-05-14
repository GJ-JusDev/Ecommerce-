# Backend Project Setup Instructions

## Project: Ecommerce Platform Backend (Node.js + Express + MongoDB)

This is a modern RESTful API backend with role-based access control for an ecommerce platform supporting:
- **Customer Role**: Browse products, manage cart, place orders
- **Seller/Admin Role**: Add/edit/delete products, manage inventory, view orders
- **Admin Role**: User management, analytics, system settings

## Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Middleware**: CORS, Body Parser, Express Validator

## Project Structure
```
backend/
├── config/          # Configuration files
├── controllers/     # Business logic
├── middleware/      # Custom middleware (auth, validation)
├── models/          # MongoDB schemas
├── routes/          # API endpoints
├── utils/           # Helper functions
├── .env             # Environment variables
├── server.js        # Entry point
└── package.json     # Dependencies
```
