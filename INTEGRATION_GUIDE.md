# Frontend Integration Guide

## API Integration Setup

The frontend is configured to communicate with the backend API at `http://localhost:5000/api`.

### Key Integration Files

#### 1. API Client (`src/utils/api.js`)
Centralized HTTP client with:
- Automatic token injection
- Request/response interceptors
- Error handling
- All API endpoints

#### 2. Auth Context (`src/context/AuthContext.jsx`)
Global auth state with:
- User authentication state
- Cart state
- Loading/error states
- Auth methods (login, register, logout)

#### 3. Admin Context (`src/context/AdminContext.jsx`)
Admin-specific state with:
- Products, orders, users data
- Dashboard statistics
- Fetch methods for each resource

### How to Use the API

#### Making API Calls

```javascript
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function MyComponent() {
  const { user, cart } = useContext(AuthContext);
  
  // user object contains: { id, name, email, role }
  // cart is an array of items in the cart
}
```

#### Using Hooks

```javascript
import useAuth from '../hooks/useAuth';
import useFetch from '../hooks/useFetch';

export default function MyComponent() {
  const auth = useAuth(); // Access auth context
  const { data, loading, error } = useFetch('/products');
}
```

### Authentication Flow

1. **Register**
   - User fills registration form
   - POST request to `/api/auth/register`
   - User account created with role
   - Redirected to login

2. **Login**
   - User enters email/password
   - POST request to `/api/auth/login`
   - JWT token returned
   - Token stored in localStorage
   - User redirected to home

3. **Authenticated Requests**
   - Token automatically added to headers
   - `Authorization: Bearer {token}`
   - Requests include user data

4. **Logout**
   - Token removed from localStorage
   - User state cleared
   - Redirect to home

### Role-Based Access

#### Customer Routes
- `/` - Home
- `/shop` - Product browsing
- `/cart` - Shopping cart
- `/api/orders` - View orders

#### Seller Routes
- `/seller` - Seller dashboard
- `/api/products` - Add/edit/delete products
- Manage own product inventory

#### Admin Routes
- `/admin` - Admin dashboard
- `/admin/products` - Manage all products
- `/admin/orders` - Manage all orders
- `/admin/users` - Manage users and roles

### Frontend Page Structure

#### Home (`src/pages/Home.jsx`)
- Hero section with CTA
- Featured products grid
- Categories section
- Newsletter signup

#### Shop (`src/pages/Shop.jsx`)
- Product search
- Category filtering
- Price sorting
- Product listing
- Loading skeletons

#### Cart (`src/pages/Cart.jsx`)
- Cart items display
- Quantity controls
- Tax/shipping calculation
- Checkout button
- Order summary

#### Login/Register (`src/pages/Login.jsx`, `Register.jsx`)
- Form validation
- Error messages
- Password strength meter
- Social login ready

#### Admin Dashboard (`src/pages/AdminDashboard.jsx`)
- Statistics cards
- Quick management links
- Role verification

#### Admin Products (`src/pages/AdminProducts.jsx`)
- Product table
- Add new product form
- Delete products
- Search functionality

#### Admin Orders (`src/pages/AdminOrders.jsx`)
- Order table
- Status management
- Order details modal
- Payment status tracking

#### Admin Users (`src/pages/AdminUsers.jsx`)
- User table
- Role assignment
- User status display

#### Seller Dashboard (`src/pages/SellerDashboard.jsx`)
- Seller's products
- Add product form
- Delete products
- Stock management

### Component Hierarchy

```
App
├── ErrorBoundary
├── AuthProvider
│   └── AdminProvider
│       └── Router
│           ├── Navbar
│           └── Routes (Page Components)
│               ├── Home
│               ├── Shop
│               ├── Cart
│               ├── Login/Register
│               ├── AdminDashboard
│               ├── AdminProducts
│               ├── AdminOrders
│               ├── AdminUsers
│               └── SellerDashboard
```

### Custom Hooks

#### `useAuth()`
```javascript
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
```

Usage:
```javascript
const { user, login, logout } = useAuth();
```

#### `useFetch(url)`
```javascript
const { data, loading, error, refetch } = useFetch('/products');
```

Features:
- Automatic data fetching
- Loading state
- Error handling
- Manual refetch function

#### `useCart()`
```javascript
const { 
  addToCart, 
  removeFromCart, 
  updateQuantity,
  getTotalPrice 
} = useCart();
```

### Error Handling

**Global Error Boundary**
- Catches React component errors
- Displays fallback UI
- Refresh button to recover

**API Error Handling**
- 401: Unauthorized (token invalid)
- 403: Forbidden (insufficient permissions)
- 404: Not found
- 500: Server error

**Toast Notifications**
- Success messages
- Error messages
- Info notifications
- Auto-dismiss

### State Management

**AuthContext**
```javascript
{
  user: { id, name, email, role },
  cart: [{ productId, quantity, ... }],
  loading: boolean,
  authError: string
}
```

**AdminContext**
```javascript
{
  products: [],
  orders: [],
  users: [],
  stats: { totalUsers, totalOrders, ... },
  loading: boolean
}
```

### Styling

- **Tailwind CSS** for utility classes
- **Lucide React** for icons
- **Custom animations** in `index.css`
- **Responsive design** with mobile-first approach

### Testing API Integration

1. Start backend: `npm run dev` in `/backend`
2. Start frontend: `npm run dev` in `/frontend`
3. Register test user at `/register`
4. Login with test account
5. Test cart functionality
6. Test checkout (without payment)
7. For admin: Login with admin account and access `/admin`

### Debugging Tips

1. Check browser console for errors
2. Check Network tab in DevTools
3. Verify backend is running on port 5000
4. Check token in localStorage
5. Verify CORS settings match frontend URL

### Performance Optimization

- **Lazy Loading**: Components loaded on demand
- **Memoization**: Expensive calculations cached
- **Skeleton Loaders**: Better perceived performance
- **Error Boundaries**: Prevent full app crashes
- **Debounced Search**: Reduce API calls

---

## Running the Full Stack

### Terminal 1 - Backend
```bash
cd backend
npm install
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```

### Access Points
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

### Test Accounts

Create your own at `/register` or use test credentials:
- Email: test@example.com
- Password: Test123!

### Common Issues

**CORS Error**
- Ensure backend CORS_ORIGIN includes frontend URL
- Check browser console for specific error

**Token Not Working**
- Clear localStorage and re-login
- Check token expiry in `.env`

**Products Not Loading**
- Verify backend is running
- Check MongoDB connection
- Review Network tab in DevTools

---

## Production Checklist

- [ ] Remove console.log statements
- [ ] Set NODE_ENV=production
- [ ] Use secure JWT_SECRET
- [ ] Enable HTTPS
- [ ] Set up payment processing
- [ ] Add email notifications
- [ ] Enable database backups
- [ ] Set up error logging
- [ ] Configure CDN for images
- [ ] Add rate limiting
