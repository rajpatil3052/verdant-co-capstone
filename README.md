# Verdant & Co. — Complete MERN Capstone

A polished full-stack skincare e-commerce application built as the final capstone for the ProAzure Web Development internship. It brings the practical skills from the 60-day curriculum together in one working project.

## What is included

### Frontend
- React 18 + Vite
- React Router pages and protected routes
- Responsive Tailwind CSS UI
- Reusable components
- Search + category filtering with debounced REST requests
- Product detail pages and ratings
- Cart state with `useReducer` + `localStorage`
- Registration/login/logout
- JWT-based authentication
- Protected checkout and order history
- Profile page
- FAQ and contact form
- Admin dashboard with order status management
- Local SVG product assets so the catalog does not depend on external image hosts
- Loading, empty, validation and error states

### Backend
- Node.js + Express REST API
- MongoDB Atlas + Mongoose
- Product CRUD
- Order creation with server-side price/stock validation
- User registration/login
- Password hashing with bcrypt
- JWT authentication middleware
- Role-based admin middleware
- Protected order history
- Admin order-status updates
- CORS, request logging, centralized 404/error handling

### Database collections
- `products`
- `users`
- `orders`

## Curriculum mapping

The final application demonstrates the practical parts of Days 1–60: semantic HTML and forms, responsive CSS/Flexbox/Grid, accessibility-friendly controls, Bootstrap-era layout concepts, JavaScript variables/functions/arrays/objects/DOM concepts, ES6 syntax, async/await and Fetch/Axios, React components/props/state/events/forms/effects/hooks, REST APIs, Express middleware/error handling, JWT authentication, MongoDB Atlas, Mongoose schemas/CRUD, frontend-backend integration, state management, project planning, API building, responsive frontend integration and deployment readiness.

Professional ethics, entrepreneurship, resume/interview and viva lessons are learning modules rather than website features, so they are documented in the project notes rather than artificially added to the storefront.

## Local setup

### 1. Backend

```powershell
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace_with_a_long_random_secret
```

Then seed the catalog:

```powershell
npm run seed
```

Start the API:

```powershell
npm run dev
```

### 2. Frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

### 3. Create an admin account

After adding `JWT_SECRET` to `backend/.env`, run:

```powershell
npm run create-admin -- admin@example.com StrongPassword123 "Verdant Admin"
```

Then sign in with that account and open **Admin**.

## API

| Method | Route | Purpose | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create account | Public |
| POST | `/api/auth/login` | Sign in | Public |
| GET | `/api/auth/me` | Current user | User |
| GET | `/api/products` | Product list/search/filter | Public |
| GET | `/api/products/:id` | Product detail | Public |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |
| POST | `/api/orders` | Place order | User |
| GET | `/api/orders` | Current user's orders / all admin orders | User/Admin |
| GET | `/api/orders/:id` | View an order | Owner/Admin |
| PUT | `/api/orders/:id/status` | Change status | Admin |
| GET | `/api/users` | User list | Admin |

## Important security notes

- Never commit `backend/.env` or `frontend/.env`.
- Never share the MongoDB connection string or JWT secret.
- Use a strong JWT secret in deployed environments.
- Restrict MongoDB network access where practical instead of leaving it open permanently.
- The checkout is a demonstration order flow; it does not charge real money.

## Submission demo flow

1. Open the storefront.
2. Search/filter products.
3. Open a product detail page.
4. Add products to the routine/cart.
5. Register or sign in.
6. Checkout and place a test order.
7. Open Order History.
8. Sign in as admin.
9. Open Admin dashboard.
10. Change an order from pending → confirmed → shipped → delivered.

## Deployment

Frontend can be deployed to Vercel and the Express API to Render. MongoDB Atlas hosts the database. Set production environment variables on the hosting platforms rather than committing them to source control.
