# 🛍️ Ecommerce Platform

A complete, production-ready ecommerce platform with role-based access control, built with modern technologies.

## 🎯 Features

### For Customers
- 🛒 Browse and search products
- 📦 Advanced filtering by category and price
- 💳 Shopping cart management
- 🛒 Checkout and order placement
- 📋 Order history and tracking
- 👤 User profile management

### For Sellers
- 📊 Dedicated seller dashboard
- ➕ Add/edit/delete products
- 📦 Inventory management
- 📈 Product analytics
- 🏪 Manage own store

### For Admins
- 📈 Comprehensive dashboard
- 👥 User management with role assignment
- 📦 Complete product catalog management
- 📋 Order tracking and management
- 📊 System statistics and analytics

### Technical Features
- 🔐 Secure JWT authentication
- 🔒 Password hashing with bcrypt
- 🎨 Modern, responsive UI design
- 📱 Mobile-first approach
- ⚡ Performance optimized
- 🛡️ Error boundaries
- 📥 Loading states
- 🔔 Toast notifications

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

#### Using Setup Script (Windows)
```bash
# Navigate to project root
cd Ecommerce
# Run setup
setup.bat
```

#### Using Setup Script (Mac/Linux)
```bash
# Navigate to project root
cd Ecommerce
# Make script executable
chmod +x setup.sh
# Run setup
./setup.sh
```

#### Manual Setup

**Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

### Access
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Quick reference for common tasks
- **[COMPLETE_DOCUMENTATION.md](./COMPLETE_DOCUMENTATION.md)** - Full project documentation
- **[INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)** - Frontend-Backend integration guide
- **[backend/SETUP_GUIDE.md](./backend/SETUP_GUIDE.md)** - Detailed backend setup
- **[backend/README.md](./backend/README.md)** - Backend API documentation

## 🏗️ Project Structure

```
Ecommerce/
├── frontend/                    # React frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/              # Page components
│   │   ├── context/            # Global state
│   │   ├── hooks/              # Custom hooks
│   │   ├── utils/              # Utilities
│   │   └── App.jsx             # Root component
│   └── package.json
├── backend/                     # Node.js backend
│   ├── config/                 # Configuration
│   ├── middleware/             # Middleware
│   ├── models/                 # Database models
│   ├── routes/                 # API routes
│   ├── server.js               # Entry point
│   └── package.json
├── QUICK_START.md              # Quick reference
├── COMPLETE_DOCUMENTATION.md   # Full docs
├── INTEGRATION_GUIDE.md        # Integration guide
├── setup.sh                    # Mac/Linux setup
└── setup.bat                   # Windows setup
```

## 🛠️ Technology Stack

### Frontend
- **React** 19.2.4 - UI framework
- **React Router** v7 - Client-side routing
- **Tailwind CSS** 4 - Utility-first CSS
- **Axios** 1.15.0 - HTTP client
- **Lucide React** 1.8.0 - Icon library
- **Vite** 4 - Build tool

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing

## 📖 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product
- `POST /api/products` - Create product (seller)
- `PUT /api/products/:id` - Update product (seller)
- `DELETE /api/products/:id` - Delete product (seller)

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add to cart
- `POST /api/cart/update-quantity` - Update quantity
- `POST /api/cart/remove` - Remove from cart

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders/checkout` - Place order

### Admin
- `GET /api/admin/users` - List users
- `GET /api/admin/products` - List products
- `GET /api/admin/orders` - List orders
- `GET /api/admin/stats` - Dashboard stats

See [backend/README.md](./backend/README.md) for complete API documentation.

## 👥 User Roles

| Role | Permissions |
|------|-------------|
| **Customer** | Browse products, cart, orders, profile |
| **Seller** | All customer + manage own products |
| **Admin** | All seller + manage all products, users, orders |

## 🔐 Authentication

- JWT-based authentication
- Secure password hashing with bcrypt
- Token stored in localStorage
- Protected API endpoints with role verification
- Token expiry: 7 days (configurable)

## 🎨 UI Components

- Navigation with user menu
- Product cards with images
- Product search and filtering
- Shopping cart with quantity controls
- Order forms with validation
- Admin dashboards
- Loading spinners
- Error boundaries
- Toast notifications

## 📊 Database Models

- **User** - User accounts with roles
- **Product** - Product catalog
- **Cart** - Shopping carts
- **Order** - Customer orders

## 🚢 Deployment

### Frontend (Vercel)
1. Push to GitHub
2. Import in Vercel
3. Set environment variables
4. Deploy automatically

### Backend (Heroku)
1. Create Heroku app
2. Set environment variables
3. Deploy with Git push
4. Configure MongoDB Atlas

## 🐛 Troubleshooting

### Backend Won't Connect
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity

### CORS Error
- Check CORS_ORIGIN in backend .env
- Ensure frontend URL is whitelisted

### Token Issues
- Clear localStorage and re-login
- Check JWT_SECRET configuration
- Verify token expiry settings

See [QUICK_START.md](./QUICK_START.md) for more troubleshooting tips.

## 🧪 Testing

### Create Test Account
1. Visit http://localhost:5173/register
2. Fill registration form
3. Select role (customer/seller/admin)
4. Login with credentials

### Test Flows

**Customer Flow**
1. Login as customer
2. Browse products
3. Add to cart
4. Checkout

**Seller Flow**
1. Login as seller
2. Access seller dashboard
3. Add products
4. Manage inventory

**Admin Flow**
1. Login as admin
2. Access admin dashboard
3. Manage users, products, orders
4. View analytics

## 📝 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend
API base URL configured in `src/utils/api.js`

## 🔄 Development Workflow

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev

# Access at http://localhost:5173
```

## 📦 Build for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 📧 Support

For issues or questions:
1. Check documentation files
2. Review browser console errors
3. Check backend terminal logs
4. Create an issue on GitHub

## 🎉 Getting Started

1. **Clone/Download** the project
2. **Run setup script** (setup.sh or setup.bat)
3. **Configure .env** in backend folder
4. **Start backend** with `npm run dev`
5. **Start frontend** with `npm run dev`
6. **Visit** http://localhost:5173
7. **Register** a test account
8. **Start exploring!**

## 📈 Next Steps

- [ ] Setup MongoDB (local or Atlas)
- [ ] Configure environment variables
- [ ] Start frontend and backend
- [ ] Create test accounts
- [ ] Test shopping flow
- [ ] Customize styling
- [ ] Add payment integration
- [ ] Deploy to production

## 🎓 Learn More

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)

---

**Built with ❤️ for modern ecommerce**

Last Updated: 2024
