# Backend Setup Guide

## Prerequisites

- Node.js 16 or higher
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies

```bash
cd backend
npm install
```

This will install all required packages:

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variables
- **nodemon**: Development auto-reload (dev only)

### 2. Environment Configuration

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/canteen-hub
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
```

**For MongoDB Atlas:**

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/canteen-hub
```

### 3. Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### 4. Verify Server is Running

```bash
curl http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "Server is running"
}
```

## API Endpoints

### Authentication

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me            (protected)
```

### Menu Management

```
GET    /api/menu
GET    /api/menu/:id
POST   /api/menu               (admin only)
PUT    /api/menu/:id           (admin only)
DELETE /api/menu/:id           (admin only)
PATCH  /api/menu/:id/toggle    (admin only)
```

### Orders

```
POST   /api/orders             (protected)
GET    /api/orders             (protected)
GET    /api/orders/:id         (protected)
PUT    /api/orders/:id/status  (admin only)
GET    /api/orders/admin/stats (admin only)
```

### Coupons

```
POST   /api/coupons/verify
GET    /api/coupons/user/my-coupons  (protected)
GET    /api/coupons                  (admin only)
POST   /api/coupons/mark-used        (admin only)
```

### Offers

```
GET    /api/offers/active
POST   /api/offers/validate
POST   /api/offers            (admin only)
GET    /api/offers            (admin only)
PUT    /api/offers/:id        (admin only)
DELETE /api/offers/:id        (admin only)
```

## Testing Endpoints with cURL

### Register User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Menu

```bash
curl http://localhost:5000/api/menu
```

## Database Models

### User

- name: String
- email: String (unique)
- password: String (hashed)
- role: String (user/admin)
- createdAt, updatedAt: Date

### Menu Item

- item_name: String
- price: Number
- availability: Boolean
- description: String
- category: String
- createdAt, updatedAt: Date

### Order

- user_id: Reference to User
- items: Array
- total_price: Number
- time_slot: String
- discount_code: String
- discount_amount: Number
- final_price: Number
- status: String
- created_at: Date

### Coupon

- order_id: Reference to Order
- coupon_code: String (unique)
- status: String (Active/Used/Expired)
- expiry: Date
- verified_by: Reference to User
- verified_at: Date

### Offer

- code: String (unique)
- discount_type: String (percentage/flat)
- value: Number
- description: String
- expiry: Date
- max_uses: Number
- used_count: Number
- is_active: Boolean

## Middleware

### Authentication Middleware

Verifies JWT token from Authorization header:

```
Authorization: Bearer <token>
```

### Authorization Middleware

Checks user role for admin-only endpoints

### Error Handler

Centralized error handling with proper HTTP status codes

## Project Structure

```
backend/
├── src/
│   ├── models/          (Database schemas)
│   ├── controllers/      (Business logic)
│   ├── routes/          (API endpoints)
│   ├── middleware/      (Auth, error handling)
│   ├── services/        (Utilities)
│   └── server.js        (Express app entry)
├── config/
│   └── db.js            (MongoDB connection)
├── package.json
├── .env
├── .env.example
└── .gitignore
```

## Key Features

JWT-based authentication
Role-based access control (user/admin)
Request validation
Error handling
CORS enabled
Automatic coupon expiry
Discount code validation
Dashboard analytics

## Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running locally: `mongod`
- Or update MONGODB_URI with correct connection string
- Check database credentials for MongoDB Atlas

### Port Already in Use

```bash
# Change PORT in .env or kill existing process
# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### JWT Token Errors

- Ensure JWT_SECRET is set in .env
- Token format should be: `Bearer <token>`
- Check token expiry (30 days)

## Extending the Backend

### Adding New Routes

1. Create controller in `src/controllers/`
2. Create routes in `src/routes/`
3. Mount routes in `src/server.js`

### Adding New Models

1. Create schema in `src/models/`
2. Export mongoose model
3. Use in controllers

### Adding Middleware

1. Create in `src/middleware/`
2. Use in routes: `router.get('/path', middleware, controller)`

## Performance Tips

- Use database indexes for frequent queries
- Implement caching for menu items
- Optimize MongoDB queries with lean()
- Use pagination for large datasets
- Monitor API response times

## Security Considerations

- Never commit `.env` file
- Use strong JWT_SECRET in production
- Implement rate limiting
- Validate all inputs
- Use HTTPS in production
- Keep dependencies updated

## Running in Production

```bash
NODE_ENV=production npm start
```

With process manager (PM2):

```bash
pm2 start src/server.js --name canteen-backend
```

## Monitoring & Logging

Consider adding:

- Winston or Pino for logging
- Morgan for request logging
- Sentry for error tracking
- PM2 monitoring

## Support

Refer to main README.md for more information about the full-stack application.
