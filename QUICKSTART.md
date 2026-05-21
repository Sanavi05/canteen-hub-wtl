# Quick Start Guide

Get the entire Canteen Hub system running in 5 minutes!

## Prerequisites

- Node.js 16+ installed
- MongoDB running locally OR MongoDB Atlas account
- npm installed

## Start Here

### Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Update .env file (if using MongoDB Atlas, update MONGODB_URI)
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/canteen-hub
# JWT_SECRET=your_secret_key
# NODE_ENV=development

# Start backend
npm run dev
```

Backend running on http://localhost:5000

### Step 2: Frontend Setup (2 minutes)

In a **new terminal**:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend
npm run dev
```

Frontend running on http://localhost:3000 (automatically opens in browser)

### Step 3: Access the Application (1 minute)

Open http://localhost:3000 in your browser

## Demo Login Credentials

Choose a role and login:

### User Account

- **Email:** user@example.com
- **Password:** password123

### Admin Account

- **Email:** admin@example.com
- **Password:** password123

## User Walkthrough

### As a Regular User

1. Register or Login
2. Go to **Menu** → Browse items
3. Click **Add to Cart** on items
4. View **Cart** → See total price
5. Apply discount code (optional)
6. Click **Proceed to Checkout**
7. Select **Time Slot** (e.g., 1:00-1:15 PM)
8. Click **Place Order**
9. Get **Unique Coupon ID**
10. View orders in **Order History**
11. See coupons in **My Coupons**

### As an Admin

1. Login with admin account
2. Go to **Admin Dashboard** → See analytics
3. **Menu Management** → Add/Edit/Delete items
4. **Order Management** → View and update orders
5. **Verify Coupons** → Enter coupon code to verify
6. **Offers Management** → Create discount codes

## Key Features to Try

### User Features

- Create account
- Browse 15+ menu items
- Add/remove from cart
- Apply discount codes (try: SAVE10, SAVE20)
- Checkout with time slot
- Get unique coupon
- View order history

### Admin Features

- View dashboard stats
- Add new menu items
- Toggle item availability
- Manage orders
- Verify coupons
- Create/manage offers
- Offline mode (toggle in coupon verification)

## Project Structure at a Glance

```
canteen-hub-wtl/
├── backend/              (Node.js + Express + MongoDB)
│   ├── src/
│   │   ├── models/       (Database schemas)
│   │   ├── controllers/  (API logic)
│   │   ├── routes/       (Endpoints)
│   │   └── server.js     (Main server)
│   └── package.json
│
├── frontend/             (React + Vite + Tailwind)
│   ├── src/
│   │   ├── components/   (UI components)
│   │   ├── pages/        (Page components)
│   │   ├── services/     (API calls)
│   │   ├── context/      (State management)
│   │   └── App.jsx       (Main app)
│   └── package.json
│
└── README.md            (Full documentation)
```

## API Endpoints Quick Reference

```
Authentication:
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

Menu:
GET    /api/menu
POST   /api/menu (admin)
PUT    /api/menu/:id (admin)
DELETE /api/menu/:id (admin)

Orders:
POST   /api/orders
GET    /api/orders
PUT    /api/orders/:id/status (admin)

Coupons:
POST   /api/coupons/verify
POST   /api/coupons/mark-used (admin)
GET    /api/coupons (admin)

Offers:
GET    /api/offers/active
POST   /api/offers (admin)
```

## Troubleshooting

| Problem             | Solution                                 |
| ------------------- | ---------------------------------------- |
| Backend won't start | Check MongoDB is running: `mongod`       |
| Port 5000 in use    | Change PORT in .env or kill process      |
| Frontend won't load | Check backend is running on :5000        |
| Login fails         | Verify credentials, check console errors |
| API 401 error       | Clear localStorage and login again       |

## Learn More

- **Backend Setup:** See [backend/SETUP.md](./backend/SETUP.md)
- **Frontend Setup:** See [frontend/SETUP.md](./frontend/SETUP.md)
- **Full Docs:** See [README.md](./README.md)

## Tips

- **Discount Codes to Test:**
  - `SAVE10` - 10% off
  - `SAVE20` - 20% off
  - `FLAT100` - ₹100 off

- **Test Time Slots:**
  - 12:00-12:30 (Lunch rush)
  - 1:00-1:15 (Mid lunch)

- **Admin Features:**
  - Try offline mode by toggling in coupon verification
  - Create custom offers with expiry dates
  - View real-time dashboard stats

## Next Steps

After setup:

1. **Explore the UI** - Try all pages and features
2. **Test Admin Panel** - Create items, manage orders
3. **Test User Flow** - Place an order, get coupon
4. **Review Code** - Files are well-organized and commented
5. **Customize** - Modify colors, add features, deploy!

## Development Commands

### Backend

```bash
cd backend
npm run dev      # Development with hot reload
npm start        # Production
npm test         # Run tests (if configured)
```

### Frontend

```bash
cd frontend
npm run dev      # Development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Production URLs

Once deployed:

- Frontend: https://your-domain.com
- Backend API: https://api.your-domain.com

## ❓ FAQ

**Q: Can I use it without MongoDB local setup?**
Yes! Update MONGODB_URI to MongoDB Atlas connection string in .env

**Q: How to change the port?**
Update PORT in backend/.env (default: 5000)

**Q: Can I add more menu items?**
Yes! Go to Admin → Menu Management → Add New Item

**Q: How to change theme colors?**
Update Tailwind config in frontend/tailwind.config.js

**Q: Is data persistent?**
Yes! All data is stored in MongoDB database

## You're All Set!

Start using Canteen Hub:

1. Open http://localhost:3000
2. Register or login
3. Start exploring!

## Support

- Check README.md for detailed documentation
- Review individual SETUP.md files
- Read code comments for implementation details
- Check browser console for error messages

Happy coding!
