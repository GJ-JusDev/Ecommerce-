# Quick Reference Guide

## Starting the Application

### Terminal 1: Backend
```bash
cd backend
npm install  # First time only
npm run dev
```

Expected: `✅ MongoDB connected` and `🚀 Server running on http://localhost:5000`

### Terminal 2: Frontend
```bash
cd frontend
npm install  # First time only
npm run dev
```

Expected: `➜ Local: http://localhost:5173/`

### Access the App
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

---

## Test Accounts

### Create Your Own
1. Visit http://localhost:5173/register
2. Fill form with:
   - Name: Your Name
   - Email: your@email.com
   - Password: Password123
   - Role: customer (or seller)
3. Click Register
4. Login at http://localhost:5173/login

### Test Credentials

**Customer Account**
- Email: customer@test.com
- Password: Test123456
- Role: customer

**Seller Account**
- Email: seller@test.com
- Password: Test123456
- Role: seller

**Admin Account**
- Email: admin@test.com
- Password: Test123456
- Role: admin

> Note: Create these accounts through `/register` page first

---

## Key Routes

### Customer
- `/` - Home page
- `/shop` - Browse products
- `/cart` - Shopping cart
- `/login` - Login
- `/register` - Sign up

### Seller (After Login)
- `/seller` - Dashboard
- Add/manage products

### Admin (After Login)
- `/admin` - Dashboard
- `/admin/products` - Manage products
- `/admin/orders` - Manage orders
- `/admin/users` - Manage users

---

## Common Tasks

### Add a Product (as Seller)
1. Login with seller account
2. Click "Seller" badge in navbar
3. Click "List Product"
4. Fill form:
   - Name: Premium T-Shirt
   - Price: 29.99
   - Category: T-shirt
   - Stock: 50
   - Image URL: https://images.unsplash.com/photo-1521572163474-6864f9cf17ab
   - Description: High quality cotton shirt
5. Click "List Product"

### Buy a Product (as Customer)
1. Login as customer
2. Go to Shop (`/shop`)
3. Click on product
4. Click "Add to Cart"
5. Go to Cart (`/cart`)
6. Review order
7. Click "Checkout"

### Manage Products (as Admin)
1. Login as admin
2. Click "Admin" badge
3. Go to "Admin Products"
4. View/delete products
5. Add new products

### Update User Role (as Admin)
1. Login as admin
2. Click "Admin" badge
3. Go to "Admin Users"
4. Click role dropdown
5. Select new role (customer/seller/admin)

---

## API Quick Calls

### Register User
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

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Response includes `token` - save this for authenticated requests.

### Get Products
```bash
curl http://localhost:5000/api/products
```

### Get Products with Filter
```bash
# By category
curl "http://localhost:5000/api/products?category=T-shirt"

# With search
curl "http://localhost:5000/api/products?search=shirt"

# Sorted by price
curl "http://localhost:5000/api/products?sort=price-low"
```

### Create Product (requires token)
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Cool Shirt",
    "description": "Amazing shirt",
    "price": 29.99,
    "category": "T-shirt",
    "image_url": "https://example.com/image.jpg",
    "stock": 50,
    "is_hot": true
  }'
```

### Add to Cart (requires token)
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "PRODUCT_ID_HERE",
    "quantity": 2
  }'
```

### Get Cart (requires token)
```bash
curl http://localhost:5000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Checkout (requires token)
```bash
curl -X POST http://localhost:5000/api/orders/checkout \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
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

## Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_key_change_in_production
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (no .env needed)
- API base URL is hardcoded in `src/utils/api.js`
- Change if needed: `const API_BASE_URL = 'http://localhost:5000/api';`

---

## Useful Links

- **Frontend Home**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health
- **MongoDB (local)**: mongodb://localhost:27017
- **MongoDB Compass**: Download at mongodb.com/products/compass

---

## File Locations

### Important Frontend Files
- `src/utils/api.js` - API client configuration
- `src/context/AuthContext.jsx` - Auth state
- `src/pages/AdminDashboard.jsx` - Admin panel
- `src/pages/SellerDashboard.jsx` - Seller panel
- `App.jsx` - Route definitions

### Important Backend Files
- `server.js` - Express server
- `routes/auth.js` - Authentication endpoints
- `routes/products.js` - Product endpoints
- `routes/admin.js` - Admin endpoints
- `models/User.js` - User database schema

---

## Troubleshooting

### Backend Won't Start
```bash
# Check if port 5000 is in use
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env
PORT=5001

# Verify MongoDB is running
mongod --version
```

### Frontend Won't Connect to Backend
- Ensure backend is running on port 5000
- Check CORS_ORIGIN in backend .env
- Verify api.js API_BASE_URL is correct

### MongoDB Connection Error
- Install MongoDB: https://docs.mongodb.com/manual/installation/
- Start MongoDB: `mongod`
- Verify connection: `mongodb://localhost:27017`

### Token Issues
- Clear localStorage: DevTools → Application → LocalStorage → Clear All
- Re-login with fresh token
- Check token expiry in server logs

### Port Already in Use (Mac/Linux)
```bash
# Find process on port 5000
lsof -ti:5000

# Kill process
kill -9 PID_NUMBER

# Or use different port
PORT=5001 npm run dev
```

### Port Already in Use (Windows)
```bash
# Find process on port 5000
netstat -ano | findstr :5000

# Kill process
taskkill /PID PID_NUMBER /F

# Or use different port
set PORT=5001 && npm run dev
```

---

## Development Tips

### Hot Reload
- Both frontend and backend support auto-reload on file changes
- Saves and refreshes automatically

### Console Debugging
- Frontend: Open DevTools (F12) → Console
- Backend: Check terminal output

### Network Monitoring
- Frontend DevTools → Network tab
- View all API requests and responses

### Database Inspection
- Use MongoDB Compass (GUI)
- Or `mongo` command line

### Testing API Endpoints
- Use cURL (command line)
- Use Postman (GUI) - Recommended
- Use VS Code REST Client extension

---

## Performance Tips

- Use Chrome DevTools Performance tab
- Check Network tab for slow API calls
- Use Lighthouse for audits
- Monitor database queries in production

---

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Set CORS_ORIGIN to production domain
- [ ] Enable database authentication
- [ ] Use MongoDB Atlas (managed database)
- [ ] Set NODE_ENV=production
- [ ] Remove debug logs
- [ ] Enable HTTPS only cookies
- [ ] Set up rate limiting
- [ ] Add input validation

---

## Next Steps After Setup

1. ✅ Start backend
2. ✅ Start frontend
3. Create test accounts
4. Add test products (as seller)
5. Test shopping flow (as customer)
6. Test admin features (as admin)
7. Review code and customize
8. Deploy to production

---

## Common Ports

| Service | Port | URL |
|---------|------|-----|
| Frontend (Vite) | 5173 | http://localhost:5173 |
| Backend (Node) | 5000 | http://localhost:5000 |
| MongoDB | 27017 | mongodb://localhost:27017 |

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Open DevTools | F12 or Ctrl+Shift+I |
| Reload Page | Ctrl+R or F5 |
| Clear Cache | Ctrl+Shift+Delete |
| Format JSON | In DevTools → Response → Click {} |
| Search Files | Ctrl+P (VS Code) |

---

## Support Resources

- **Frontend**: React docs at react.dev
- **Backend**: Express docs at expressjs.com
- **Database**: MongoDB docs at docs.mongodb.com
- **Icons**: Lucide icons at lucide.dev
- **Styling**: Tailwind docs at tailwindcss.com

---

Generated for the Ecommerce Platform Project
