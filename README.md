# Digital Canteen Coupon Management System

A full-stack web application for managing canteen orders and coupon verification using React, Node.js/Express, and MongoDB.

## Features

### User Features

- User authentication (Register, Login)
- Browse menu items
- Shopping cart functionality
- Apply discount codes
- Checkout with time slot selection
- Unique coupon generation
- Order history
- View all coupons

### Admin Features

- Dashboard with analytics
- Menu management (Add, Edit, Delete)
- Order management and status updates
- Coupon verification (online and offline)
- Discount code management
- Offline mode with sync capability

## Tech Stack

- **Frontend**: React 18 + Vite + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **HTTP Client**: Axios

## 📁 Project Structure

```
canteen-hub-wtl/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Menu.js
│   │   │   ├── Order.js
│   │   │   ├── Coupon.js
│   │   │   └── Offer.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── menuController.js
│   │   │   ├── orderController.js
│   │   │   ├── couponController.js
│   │   │   └── offerController.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── menuRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   ├── couponRoutes.js
│   │   │   └── offerRoutes.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   └── server.js
│   ├── config/
│   │   └── db.js
│   ├── package.json
│   ├── .env
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── MenuItem.jsx
    │   │   ├── CartItem.jsx
    │   │   ├── DiscountCodeInput.jsx
    │   │   ├── StatusBadge.jsx
    │   │   ├── Loading.jsx
    │   │   ├── Error.jsx
    │   │   ├── Success.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Menu.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Checkout.jsx
    │   │   ├── OrderConfirmation.jsx
    │   │   ├── Orders.jsx
    │   │   ├── MyCoupons.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── AdminMenu.jsx
    │   │   ├── AdminOrders.jsx
    │   │   ├── AdminCouponVerification.jsx
    │   │   └── AdminOffers.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── CartContext.jsx
    │   ├── hooks/
    │   │   └── useAuth.js
    │   ├── utils/
    │   │   └── helpers.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js 16+
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file (or copy from `.env.example`):

```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/canteen-hub
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
```

4. Start the backend server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will open on `http://localhost:3000`

## API Documentation

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Menu

- `GET /api/menu` - Get all menu items
- `GET /api/menu/:id` - Get menu item by ID
- `POST /api/menu` - Create menu item (admin only)
- `PUT /api/menu/:id` - Update menu item (admin only)
- `DELETE /api/menu/:id` - Delete menu item (admin only)
- `PATCH /api/menu/:id/toggle` - Toggle item availability (admin only)

### Orders

- `POST /api/orders` - Create new order (user)
- `GET /api/orders` - Get user orders or all orders (admin)
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status (admin only)
- `GET /api/orders/admin/stats` - Get dashboard stats (admin only)

### Coupons

- `POST /api/coupons/verify` - Verify coupon
- `GET /api/coupons/user/my-coupons` - Get user's coupons
- `GET /api/coupons` - Get all coupons (admin only)
- `POST /api/coupons/mark-used` - Mark coupon as used (admin only)

### Offers

- `GET /api/offers/active` - Get active offers
- `POST /api/offers/validate` - Validate offer code
- `POST /api/offers` - Create offer (admin only)
- `GET /api/offers` - Get all offers (admin only)
- `PUT /api/offers/:id` - Update offer (admin only)
- `DELETE /api/offers/:id` - Delete offer (admin only)

## User Roles

### Regular User

- View menu
- Add/remove cart items
- Place orders
- View order history
- View coupons
- Apply discount codes

### Admin

- View dashboard with analytics
- Manage menu items
- Manage all orders
- Verify coupons (online/offline)
- Manage discount offers

## Authentication

The system uses JWT (JSON Web Tokens) for authentication:

- Tokens are stored in localStorage on the client
- Include token in Authorization header: `Bearer <token>`
- Tokens expire in 30 days
- Automatic redirect to login on token expiration

## Database Collections

### Users

```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  timestamps: Date
}
```

### Menu

```javascript
{
  item_name: String,
  price: Number,
  availability: Boolean,
  description: String,
  category: String (breakfast/lunch/snack/beverage/dessert),
  timestamps: Date
}
```

### Orders

```javascript
{
  user_id: ObjectId (ref: User),
  items: Array,
  total_price: Number,
  time_slot: String,
  discount_code: String,
  discount_amount: Number,
  final_price: Number,
  status: String (pending/confirmed/ready/completed/cancelled),
  created_at: Date
}
```

### Coupons

```javascript
{
  order_id: ObjectId (ref: Order),
  coupon_code: String (unique),
  status: String (Active/Used/Expired),
  expiry: Date,
  verified_by: ObjectId (ref: User),
  verified_at: Date,
  timestamps: Date
}
```

### Offers

```javascript
{
  code: String (unique),
  discount_type: String (percentage/flat),
  value: Number,
  description: String,
  expiry: Date,
  max_uses: Number,
  used_count: Number,
  is_active: Boolean,
  timestamps: Date
}
```

## Available Time Slots

- 12:00 - 12:30
- 12:30 - 1:00
- 1:00 - 1:15
- 1:15 - 1:30
- 1:30 - 1:45
- 1:45 - 2:00

## Demo Credentials

### Regular User

- Email: `user@example.com`
- Password: `password123`

### Admin User

- Email: `admin@example.com`
- Password: `password123`

## Offline Mode (Admin)

Admins can work offline:

1. Toggle "Offline Mode" in coupon verification page
2. Enter coupon codes locally
3. Codes are saved in localStorage
4. When online, click "Sync Now" to sync with server

## API Integration

The frontend uses Axios for API calls with:

- Automatic token injection in headers
- Base URL configuration
- Request/response interceptors
- Automatic redirect on 401 errors

## UI/UX Features

- Responsive design for mobile and desktop
- Tailwind CSS styling
- Status-based color coding
- Loading and error states
- Success notifications
- Form validation
- Protected routes

## Error Handling

- Centralized error handler middleware
- Validation errors
- Duplicate entry prevention
- Proper HTTP status codes
- User-friendly error messages

## Building for Production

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

## Security Features

- Passwords hashed with bcrypt
- JWT authentication
- Protected routes and endpoints
- Role-based access control
- Input validation and sanitization
- CORS enabled

## Deployment

### Backend Deployment (Heroku, Railway, etc.)

1. Set environment variables
2. Push to git repository
3. Deploy from platform

### Frontend Deployment (Vercel, Netlify, etc.)

1. Build: `npm run build`
2. Deploy dist folder
3. Configure API endpoint

## 📄 License

This project is open source and available under the MIT License.

## Author

Created as a full-stack web application project.

## Contributing

Feel free to fork, modify, and use this project for your learning purposes.

## Support

For issues or questions, please check the documentation or create an issue in the repository.
