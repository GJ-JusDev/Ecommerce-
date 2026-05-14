# Ecommerce Platform - Full Stack Setup Guide

## Overview
This is a complete ecommerce platform with:
- **Frontend**: Modern React application with role-based UI
- **Backend**: Node.js/Express API with MongoDB
- **Roles**: Customer, Seller, Admin with specific permissions

---

## Backend Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (v4.4+) - Can use local MongoDB or MongoDB Atlas

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

Expected dependencies:
- express (Web framework)
- mongoose (MongoDB ODM)
- dotenv (Environment variables)
- cors (Cross-origin support)
- jsonwebtoken (JWT auth)
- bcryptjs (Password hashing)
- express-validator (Form validation)
- multer (File upload)
- nodemon (Dev auto-reload)

### Step 2: Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/ecommerce
MONGODB_ATLAS_URI=your_mongodb_atlas_url

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:5173

# File Upload
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
```

### Step 3: Start MongoDB

#### Local MongoDB:
```bash
mongod
```

#### MongoDB Atlas (Cloud):
1. Create account at mongodb.com
2. Create a cluster
3. Get connection string
4. Add to `.env` as `MONGODB_ATLAS_URI`

### Step 4: Start Backend Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Expected output:
```
✅ MongoDB connected
🚀 Server running on http://localhost:5000
```

---

## Frontend Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Step 1: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 2: Configure API Base URL

Edit `src/utils/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### Step 3: Start Development Server

```bash
npm run dev
```

Expected output:
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

---

## API Endpoints Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "customer" // or "seller"
}
```

Response:
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer {token}
```

---

### Product Endpoints

#### Get All Products
```http
GET /api/products
GET /api/products?category=T-shirt
GET /api/products?search=keyword
GET /api/products?sort=price-low
```

#### Get Single Product
```http
GET /api/products/{productId}
```

#### Create Product (Seller/Admin only)
```http
POST /api/products
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Cool T-Shirt",
  "description": "High quality cotton t-shirt",
  "price": 29.99,
  "category": "T-shirt",
  "image_url": "https://example.com/image.jpg",
  "stock": 100,
  "is_hot": true
}
```

#### Update Product
```http
PUT /api/products/{productId}
Authorization: Bearer {token}

{
  "price": 24.99,
  "stock": 50
}
```

#### Delete Product
```http
DELETE /api/products/{productId}
Authorization: Bearer {token}
```

---

### Cart Endpoints

#### Get Cart
```http
GET /api/cart
Authorization: Bearer {token}
```

#### Add to Cart
```http
POST /api/cart/add
Authorization: Bearer {token}

{
  "productId": "product_id",
  "quantity": 2
}
```

#### Update Quantity
```http
POST /api/cart/update-quantity
Authorization: Bearer {token}

{
  "productId": "product_id",
  "quantity": 5
}
```

#### Remove from Cart
```http
POST /api/cart/remove
Authorization: Bearer {token}

{
  "productId": "product_id"
}
```

---

### Order Endpoints

#### Get User Orders
```http
GET /api/orders
Authorization: Bearer {token}
```

#### Create Order (Checkout)
```http
POST /api/orders/checkout
Authorization: Bearer {token}

{
  "shippingAddress": {
    "fullName": "John Doe",
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "phone": "+1234567890"
  }
}
```

---

### Admin Endpoints (Admin only)

#### Get All Users
```http
GET /api/admin/users
Authorization: Bearer {admin_token}
```

#### Get All Products
```http
GET /api/admin/products
Authorization: Bearer {admin_token}
```

#### Get All Orders
```http
GET /api/admin/orders
Authorization: Bearer {admin_token}
```

#### Update Order Status
```http
PUT /api/admin/orders/{orderId}
Authorization: Bearer {admin_token}

{
  "status": "shipped",
  "paymentStatus": "paid"
}
```

#### Update User Role
```http
PUT /api/admin/users/{userId}/role
Authorization: Bearer {admin_token}

{
  "role": "seller"
}
```

#### Get Dashboard Stats
```http
GET /api/admin/stats
Authorization: Bearer {admin_token}
```

---

## Testing the API

### Using cURL

Register a user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "customer"
  }'
```

Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Get products:
```bash
curl http://localhost:5000/api/products
```

---

## Deployment

### Backend Deployment (Heroku)

1. Create Heroku account
2. Install Heroku CLI
3. Login: `heroku login`
4. Create app: `heroku create your-app-name`
5. Set environment variables: `heroku config:set JWT_SECRET=your_secret`
6. Deploy: `git push heroku main`

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Set environment variables in Vercel dashboard
4. Vercel auto-deploys on push

---

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI is correct
- For Atlas, ensure IP is whitelisted

### CORS Error
- Check CORS_ORIGIN matches frontend URL
- Ensure backend is allowing credentials

### JWT Token Expired
- Token expires after 7 days by default
- User must login again to get new token
- Implement refresh token for better UX

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

---

## File Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── middleware/
│   └── auth.js              # JWT & role verification
├── models/
│   ├── User.js              # User schema
│   ├── Product.js           # Product schema
│   ├── Cart.js              # Cart schema
│   └── Order.js             # Order schema
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── products.js          # Product routes
│   ├── cart.js              # Cart routes
│   ├── orders.js            # Order routes
│   ├── users.js             # User profile routes
│   └── admin.js             # Admin routes
├── .env                     # Environment variables
├── .env.example             # Example env file
├── server.js                # Entry point
└── package.json             # Dependencies

frontend/
├── src/
│   ├── components/
│   │   └── *.jsx            # React components
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── Cart.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminProducts.jsx
│   │   ├── AdminOrders.jsx
│   │   ├── AdminUsers.jsx
│   │   └── SellerDashboard.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── AdminContext.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useFetch.js
│   │   └── useCart.js
│   ├── utils/
│   │   ├── api.js           # API client
│   │   └── config.js        # Constants
│   ├── App.jsx              # Root component
│   └── main.jsx             # Entry point
└── package.json
```

---

## Quick Start Commands

```bash
# Start everything
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev

# Access:
# Frontend: http://localhost:5173
# Backend: http://localhost:5000
# API Docs: http://localhost:5000/api/health
```

---

## Next Steps

1. ✅ Setup backend and database
2. ✅ Setup frontend
3. Start creating products
4. Test checkout flow
5. Deploy to production
6. Add payment integration (Stripe/PayPal)
7. Add email notifications
8. Add product reviews system
