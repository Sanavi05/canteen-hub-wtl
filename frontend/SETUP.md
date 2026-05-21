# Frontend Setup Guide

## Prerequisites

- Node.js 16 or higher
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies

```bash
cd frontend
npm install
```

This will install:

- **react**: UI library
- **react-dom**: React DOM rendering
- **react-router-dom**: Client-side routing
- **axios**: HTTP client
- **vite**: Fast build tool
- **tailwindcss**: Utility-first CSS
- **@vitejs/plugin-react**: Vite React support

### 2. Start Development Server

```bash
npm run dev
```

The application will open on `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

Output will be in `dist/` folder

### 4. Preview Production Build

```bash
npm run preview
```

## Environment Setup

The frontend uses environment variables for API configuration. Create `.env.local`:

```
VITE_API_URL=http://localhost:5000/api
```

**Note:** Vite requires `VITE_` prefix for client-side environment variables.

## Project Structure

```
frontend/
├── src/
│   ├── components/       (Reusable UI components)
│   ├── pages/           (Page components)
│   ├── services/        (API integration)
│   ├── context/         (Context API state)
│   ├── hooks/           (Custom hooks)
│   ├── utils/           (Helper functions)
│   ├── App.jsx          (Main app component)
│   ├── main.jsx         (Entry point)
│   └── index.css        (Global styles)
├── vite.config.js       (Vite configuration)
├── tailwind.config.js   (Tailwind CSS configuration)
├── postcss.config.js    (PostCSS configuration)
├── index.html           (HTML entry point)
└── package.json
```

## Components

### Header

Navigation and user menu

### MenuItem

Displays individual menu item with add to cart button

### CartItem

Shows item in cart with quantity controls

### DiscountCodeInput

Form to apply discount codes

### StatusBadge

Visual indicator for order/coupon status

### Loading

Loading spinner

### Error & Success

Alert notifications

### ProtectedRoute

Route wrapper for authentication

## Pages

### Public Pages

- **Home**: Landing page
- **Login**: User login
- **Register**: User registration

### User Pages

- **Menu**: Browse menu items
- **Cart**: Shopping cart
- **Checkout**: Order checkout
- **OrderConfirmation**: Order confirmation & coupon display
- **Orders**: Order history
- **MyCoupons**: View coupons

### Admin Pages

- **AdminDashboard**: Analytics and statistics
- **AdminMenu**: Menu management
- **AdminOrders**: Order management
- **AdminCouponVerification**: Coupon verification (online/offline)
- **AdminOffers**: Discount management

## Context API

### AuthContext

Manages user authentication state:

- `user`: Current user object
- `token`: JWT token
- `login()`: Login function
- `register()`: Registration function
- `logout()`: Logout function
- `isAuthenticated`: Boolean flag

### CartContext

Manages shopping cart state:

- `cart`: Array of cart items
- `addToCart()`: Add item to cart
- `removeFromCart()`: Remove item
- `updateQuantity()`: Update item quantity
- `getTotalPrice()`: Calculate total
- `discountCode`: Applied discount code
- `discountAmount`: Discount amount

## Custom Hooks

### useAuth

```javascript
const { user, login, logout, isAuthenticated } = useAuth();
```

### useCart

```javascript
const { cart, addToCart, removeFromCart, getTotalPrice } = useCart();
```

## API Integration

All API calls are in `src/services/api.js`:

```javascript
import { authAPI, menuAPI, ordersAPI } from "../services/api";

// Register
authAPI.register({ name, email, password });

// Login
authAPI.login({ email, password });

// Get Menu
menuAPI.getMenu();

// Create Order
ordersAPI.createOrder(orderData);
```

## Routing

Routes are configured in `App.jsx`:

```
/                    → Home (public)
/login               → Login (public)
/register            → Register (public)
/menu                → Menu (protected, user)
/cart                → Cart (protected, user)
/checkout            → Checkout (protected, user)
/order-confirmation  → Confirmation (protected, user)
/orders              → Order History (protected, user)
/coupons             → My Coupons (protected, user)
/admin/dashboard     → Dashboard (protected, admin)
/admin/menu          → Menu Management (protected, admin)
/admin/orders        → Order Management (protected, admin)
/admin/coupons       → Coupon Verification (protected, admin)
/admin/offers        → Offers Management (protected, admin)
```

## Styling

Tailwind CSS classes are used throughout:

```jsx
<div className="bg-primary text-white p-4 rounded-lg">Content</div>
```

### Utility Classes

- `.btn` - Button base
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.btn-danger` - Danger button
- `.btn-outline` - Outline button
- `.card` - Card container
- `.input` - Input field
- `.badge` - Badge label
- `.badge-success` / `.badge-danger` - Status badges

## Features Implementation

### Authentication Flow

1. User registers/logs in
2. JWT token stored in localStorage
3. Token automatically added to API requests
4. Protected routes redirect unauthorized users to login
5. Logout clears token and user data

### Shopping Cart

1. User adds items
2. Items stored in CartContext
3. Can modify quantities or remove items
4. Can apply discount codes
5. Checkout calculates final price

### Order Management

1. User places order with selected time slot
2. Backend creates order and coupon
3. Frontend shows confirmation with coupon code
4. User can view order history
5. Admin can update order status

### Coupon System

1. Coupon generated on order placement
2. User receives unique coupon code
3. Admin verifies coupon
4. Can work offline and sync later
5. Coupons expire after 7 days

### Discount Codes

1. User enters discount code at checkout
2. Frontend validates with backend
3. Discount amount calculated
4. Applied to final price
5. Admin can manage discount codes

## Offline Mode (Admin)

```javascript
// In AdminCouponVerification.jsx
const [offlineCoupons, setOfflineCoupons] = useState(
  JSON.parse(localStorage.getItem("offlineCoupons") || "[]"),
);

// Add coupon offline
function handleOfflineAdd(code) {
  const updated = [...offlineCoupons, { code, synced: false }];
  localStorage.setItem("offlineCoupons", JSON.stringify(updated));
}

// Sync when online
async function handleSyncOffline() {
  // Send all unsynced coupons to server
}
```

## Performance Optimization

- React fragments for reducing DOM nodes
- Lazy loading for pages (can be added)
- Memoization for components (can be added)
- Efficient re-renders with Context
- Axios request caching

## Debugging

### Console Errors

Check browser console (F12) for errors

### Network Requests

Open DevTools → Network tab to inspect API calls

### State Debugging

Use React DevTools extension

### Localstorage

View stored token and user in DevTools → Application → Local Storage

## Building & Deployment

### Build

```bash
npm run build
```

Creates optimized build in `dist/` folder

### Deployment Platforms

**Vercel:**

```bash
npm i -g vercel
vercel
```

**Netlify:**

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

**GitHub Pages:**
Update `vite.config.js` and deploy dist folder

## Troubleshooting

### Port 3000 Already in Use

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### API Connection Error

- Ensure backend is running on http://localhost:5000
- Check VITE_API_URL environment variable
- Verify CORS is enabled on backend

### Token Not Persisting

- Check localStorage in DevTools
- Verify JWT_SECRET is same on backend
- Check token expiry (30 days)

### Styling Not Applied

- Ensure Tailwind CSS is configured
- Rebuild CSS: `npm run dev`
- Check CSS import in `main.jsx`

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

## Performance Tips

- Use React DevTools Profiler
- Minimize API calls
- Cache menu data
- Optimize images
- Use code splitting

## Extending the Frontend

### Add New Page

1. Create file in `src/pages/`
2. Add route in `App.jsx`
3. Create navigation link

### Add New Component

1. Create file in `src/components/`
2. Import and use in pages
3. Add props for customization

### Add New API Integration

1. Add endpoints in `src/services/api.js`
2. Use in components with axios
3. Handle loading and error states

## Testing

Current setup ready for:

- Jest (add `npm install jest`)
- React Testing Library
- Cypress for E2E testing

## Accessibility

- Semantic HTML used throughout
- ARIA labels where needed
- Color contrast compliant
- Keyboard navigation supported

## Code Style

- ES6+ syntax
- Functional components with hooks
- Consistent naming conventions
- Comments for complex logic

## Git Workflow

```bash
git add .
git commit -m "Feature description"
git push origin main
```

## Support

Refer to main README.md for full-stack documentation.
