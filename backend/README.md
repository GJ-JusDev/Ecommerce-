# Ecommerce Backend API

Modern RESTful API backend for an ecommerce platform with role-based access control.

## Features

✅ **Authentication**: JWT-based auth system
✅ **Role-Based Access**: Customer, Seller, Admin roles
✅ **Product Management**: CRUD operations for sellers/admins
✅ **Shopping Cart**: Full cart management
✅ **Orders**: Order placement and tracking
✅ **Admin Dashboard**: Statistics and management tools

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication
- **Bcrypt** - Password hashing

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure environment variables:
```
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

4. Start the server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (seller/admin)
- `PUT /api/products/:id` - Update product (seller/admin)
- `DELETE /api/products/:id` - Delete product (seller/admin)

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add to cart
- `POST /api/cart/remove` - Remove from cart
- `POST /api/cart/update-quantity` - Update quantity
- `POST /api/cart/clear` - Clear cart

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders/checkout` - Create order

### Users
- `GET /api/users/profile` - Get profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/change-password` - Change password

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/products` - Get all products
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id` - Update order
- `PUT /api/admin/users/:id/role` - Update user role
- `GET /api/admin/stats` - Dashboard stats

## User Roles

### Customer
- Browse products
- Add to cart
- Checkout and place orders
- View order history

### Seller
- Add/edit/delete own products
- View product sales
- Manage inventory

### Admin
- Full system access
- Manage all users
- Manage all products
- Manage all orders
- View analytics

## Database Models

### User
```javascript
{
  name, email, password, role, avatar,
  phone, address, isActive, createdAt
}
```

### Product
```javascript
{
  name, description, price, category,
  image_url, stock, is_hot, rating,
  seller, tags, createdAt
}
```

### Cart
```javascript
{
  user, items: [{ product, quantity, price }],
  total, createdAt
}
```

### Order
```javascript
{
  orderNumber, user, items, subtotal,
  tax, shipping, total, status,
  paymentStatus, shippingAddress, createdAt
}
```

## Development

### Start dev server:
```bash
npm run dev
```

### Start production server:
```bash
npm start
```

## Error Handling

All errors return JSON format:
```json
{
  "message": "Error description"
}
```

## Security

- Passwords are hashed with bcrypt
- JWT tokens for authentication
- Role-based authorization
- CORS enabled
- Input validation

## License

MIT
