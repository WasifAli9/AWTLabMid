# LabMidAWT - Easy Fuel REST API Specification

This folder contains a complete REST API implementation for Assignment 2 (Advanced Web Technology), focused on backend API specification only.

## Implemented Requirements

- Modular Express structure (`app.js`, `server.js`, `routes/`, `models/`, config/middleware/utils/store modules)
- `dotenv` environment configuration
- Proper HTTP status codes (`200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`, `422`, `429`, `500`)
- Authentication + Authorization:
  - JWT Bearer token auth
  - Refresh token support
  - Role authorization (`customer`, `supplier`, `driver`, `admin`)
- Required middleware:
  - `express.json()`
  - CORS
  - request trace id
  - request logging
  - sanitization
  - validation (Zod)
  - rate limiting (auth + payment)
  - centralized error handling
- Model/schema definitions with relationship-style references:
  - `users.id` referenced by `orders.customerId`, `orders.supplierId`
  - `orders.id` referenced by `deliveries.orderId` and `payments.orderId`
- Complete route prefixes and module endpoints from assignment:
  - `/api/auth`
  - `/api/users`
  - `/api/customers`
  - `/api/suppliers`
  - `/api/drivers`
  - `/api/products`
  - `/api/depots`
  - `/api/orders`
  - `/api/deliveries`
  - `/api/payments`
  - `/api/notifications`
  - `/api/admin`

## Run

1. Open terminal in `LabMidAWT`.
2. Install dependencies:
   - `npm install`
3. Copy env:
   - `copy .env.example .env`
4. Start server:
   - `npm run dev`

Server runs on `http://localhost:5050` by default.

### Environment Variables

- `PORT`
- `DB_URL` (currently defaults to in-memory mode for this assignment)
- `JWT_SECRET`
- `JWT_EXPIRES_IN_SECONDS`
- `REFRESH_EXPIRES_IN_SECONDS`
- `CORS_ORIGIN`

## Test Credentials (seeded)

- Admin: `admin@easyfuel.test` / `admin123`
- Customer: `customer@easyfuel.test` / `customer123`
- Supplier: `supplier@easyfuel.test` / `supplier123`
- Driver: `driver@easyfuel.test` / `driver123`
