# Ecommerce Platform - Complete Documentation

## Project Overview

A full-stack ecommerce platform with modern React frontend and Node.js backend, featuring role-based access control for customers, sellers, and administrators.

### Key Features

✅ **User Authentication**
- Registration with role selection
- Secure JWT-based login
- Password hashing with bcrypt
- Token-based API authentication

✅ **Customer Features**
- Browse products with search and filtering
- Advanced product filtering by category and price
- Shopping cart management
- Order placement and tracking
- User profile management

✅ **Seller Features**
- Dedicated seller dashboard
- Add/edit/delete products
- Inventory management
- View product analytics
- Sales tracking

✅ **Admin Features**
- Central admin dashboard
- User management with role assignment
- Product catalog management
- Order tracking and management
- System statistics and analytics

✅ **Modern UI/UX**
- Responsive design (mobile-first)
- Smooth animations and transitions
- Loading skeletons for better UX
- Toast notifications
- Error boundaries for crash prevention

---

## Technology Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 19.2.4 | UI framework |
| React Router v7 | Client-side routing |
| Tailwind CSS 4 | Utility-first styling |
| Axios 1.15.0 | HTTP client |
| Lucide React 1.8.0 | Icon library |
| React Hot Toast 2.6.0 | Notifications |
| Vite 4.x | Build tool |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | JavaScript runtime |
| Express.js | Web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| Bcryptjs | Password hashing |
| Express Validator | Input validation |
| CORS | Cross-origin requests |

---

## Project Structure

### Frontend

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation with auth
│   │   ├── ProductCard.jsx         # Product display
│   │   ├── LoadingSpinner.jsx      # Loading indicator
│   │   ├── ProductCardSkeleton.jsx # Skeleton loader
│   │   └── ErrorBoundary.jsx       # Error handling
│   ├── pages/
│   │   ├── Home.jsx                # Hero + featured
│   │   ├── Shop.jsx                # Product browsing
│   │   ├── Cart.jsx                # Shopping cart
│   │   ├── Login.jsx               # Authentication
│   │   ├── Register.jsx            # User signup
│   │   ├── AdminDashboard.jsx      # Admin overview
│   │   ├── AdminProducts.jsx       # Product management
│   │   ├── AdminOrders.jsx         # Order management
│   │   ├── AdminUsers.jsx          # User management
│   │   └── SellerDashboard.jsx     # Seller portal
│   ├── context/
│   │   ├── AuthContext.jsx         # Auth state
│   │   └── AdminContext.jsx        # Admin state
│   ├── hooks/
│   │   ├── useAuth.js              # Auth hook
│   │   ├── useFetch.js             # Data fetching
│   │   └── useCart.js              # Cart management
│   ├── utils/
│   │   ├── api.js                  # API client
│   │   └── config.js               # Constants
│   ├── App.jsx                     # Root component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── package.json
└── vite.config.js
```

### Backend

```
backend/
├── config/
│   └── database.js                 # MongoDB setup
├── middleware/
│   └── auth.js                     # JWT & roles
├── models/
│   ├── User.js                     # User schema
│   ├── Product.js                  # Product schema
│   ├── Cart.js                     # Cart schema
│   └── Order.js                    # Order schema
├── routes/
│   ├── auth.js                     # Auth endpoints
│   ├── products.js                 # Product endpoints
│   ├── cart.js                     # Cart endpoints
│   ├── orders.js                   # Order endpoints
│   ├── users.js                    # User endpoints
│   └── admin.js                    # Admin endpoints
├── .env                            # Environment variables
├── .env.example                    # Example env file
├── .gitignore                      # Git ignore rules
├── server.js                       # Entry point
├── package.json                    # Dependencies
├── README.md                       # Backend docs
└── SETUP_GUIDE.md                  # Setup instructions
```

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer {token}
```

### Endpoints Summary

| Method | Endpoint | Auth | Role | Purpose |
|--------|----------|------|------|---------|
| POST | /auth/register | ❌ | - | Register user |
| POST | /auth/login | ❌ | - | Login user |
| GET | /auth/me | ✅ | - | Get current user |
| GET | /products | ❌ | - | List products |
| GET | /products/:id | ❌ | - | Get product |
| POST | /products | ✅ | Seller | Create product |
| PUT | /products/:id | ✅ | Seller | Update product |
| DELETE | /products/:id | ✅ | Seller | Delete product |
| GET | /cart | ✅ | - | Get cart |
| POST | /cart/add | ✅ | - | Add to cart |
| POST | /cart/remove | ✅ | - | Remove from cart |
| POST | /cart/update-quantity | ✅ | - | Update quantity |
| GET | /orders | ✅ | - | Get orders |
| POST | /orders/checkout | ✅ | - | Place order |
| GET | /admin/users | ✅ | Admin | List users |
| GET | /admin/products | ✅ | Admin | List products |
| GET | /admin/orders | ✅ | Admin | List orders |
| PUT | /admin/orders/:id | ✅ | Admin | Update order |
| PUT | /admin/users/:id/role | ✅ | Admin | Change role |
| GET | /admin/stats | ✅ | Admin | Dashboard stats |

---

## User Roles & Permissions

### Customer
- Browse products
- Search and filter products
- Add/remove items from cart
- View cart
- Place orders
- View order history
- Update profile

### Seller
- All Customer permissions
- Add products
- Edit own products
- Delete own products
- Manage inventory
- View product analytics
- Access seller dashboard

### Admin
- All Seller permissions
- Edit all products
- Delete all products
- View all users
- Manage user roles
- View all orders
- Update order status
- Access admin dashboard
- View system statistics

---

## Database Models

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (customer|seller|admin),
  avatar: String,
  phone: String,
  address: { street, city, state, zipCode, country },
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Product Schema
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  image_url: String,
  stock: Number,
  is_hot: Boolean,
  rating: Number (0-5),
  reviews: Number,
  seller: ObjectId (User),
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Schema
```javascript
{
  user: ObjectId (User),
  items: [{
    product: ObjectId,
    quantity: Number,
    price: Number,
    name: String,
    image_url: String,
    category: String
  }],
  total: Number,
  createdAt: Date
}
```

### Order Schema
```javascript
{
  orderNumber: String (unique),
  user: ObjectId (User),
  items: [{ product, quantity, price, name }],
  subtotal: Number,
  tax: Number,
  shipping: Number,
  total: Number,
  status: String (pending|processing|shipped|delivered|cancelled),
  paymentStatus: String (unpaid|paid|refunded),
  shippingAddress: { fullName, street, city, state, zipCode, country, phone },
  notes: String,
  createdAt: Date
}
```

---

## Setup Instructions

### Quick Start

1. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your config
npm run dev
```

2. **Frontend Setup**
```bash
cd frontend
npm install
npm run dev
```

3. **Access**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Configuration

**Backend .env**
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

**Database**
- Local: Install MongoDB locally and run `mongod`
- Cloud: Use MongoDB Atlas (recommended)

---

## Authentication Flow

1. **User Registration**
   - User submits form with name, email, password, role
   - Backend validates input
   - Password hashed with bcrypt
   - User created in database
   - Redirect to login

2. **User Login**
   - User submits email and password
   - Backend verifies credentials
   - JWT token generated
   - Token sent to frontend
   - Token stored in localStorage

3. **Protected Requests**
   - Frontend includes token in headers
   - Backend verifies token validity
   - Backend checks user role
   - Request processed based on permissions

4. **Token Expiry**
   - Default expiry: 7 days
   - On expiry: User must login again
   - Token refresh can be implemented

---

## Usage Examples

### Register as Customer
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123",
    "role": "customer"
  }'
```

### Register as Seller
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Seller",
    "email": "jane@example.com",
    "password": "SecurePass123",
    "role": "seller"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

### Create Product (Seller)
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Premium T-Shirt",
    "description": "High quality cotton",
    "price": 29.99,
    "category": "T-shirt",
    "image_url": "https://example.com/image.jpg",
    "stock": 50,
    "is_hot": true
  }'
```

### Place Order (Customer)
```bash
curl -X POST http://localhost:5000/api/orders/checkout \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "shippingAddress": {
      "fullName": "John Doe",
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA",
      "phone": "+1234567890"
    }
  }'
```

---

## Deployment

### Backend (Heroku)
1. Create Heroku account
2. Install Heroku CLI
3. `heroku login`
4. `heroku create your-app-name`
5. `heroku config:set JWT_SECRET=your_secret`
6. `git push heroku main`

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Auto-deploys on push

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection fails | Ensure MongoDB is running, check URI |
| CORS error | Verify CORS_ORIGIN matches frontend URL |
| JWT invalid | Clear localStorage and re-login |
| Port already in use | Kill process: `lsof -ti:5000 \| xargs kill -9` |
| Token expired | User must login again |
| API 404 errors | Check backend is running on port 5000 |

---

## Security Features

✅ Password hashing with bcrypt
✅ JWT token-based authentication
✅ Role-based access control
✅ CORS enabled
✅ Input validation
✅ Error handling
✅ Secure HTTP headers
✅ Database indexing

---

## Performance Optimization

✅ Skeleton loaders for perceived performance
✅ Error boundaries for crash prevention
✅ Lazy loading components
✅ Memoization of expensive calculations
✅ Debounced search
✅ Database indexing
✅ API response caching

---

## Future Enhancements

- Payment integration (Stripe/PayPal)
- Email notifications
- Product reviews and ratings
- Wishlist feature
- Product recommendations
- Analytics dashboard
- Inventory alerts
- Multi-language support
- Dark mode
- Mobile app

---

## License

MIT

---

## Support

For issues or questions:
1. Check documentation
2. Review error messages
3. Check browser console
4. Review backend logs
5. Create GitHub issue

---

## Last Updated
Generated: $(date)
