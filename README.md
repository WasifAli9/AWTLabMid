# Easy Fuel — MERN Stack Application

**Easy Fuel** is an on-demand fuel delivery platform. Customers order fuel online, suppliers manage inventory and depots, drivers complete deliveries, and admins monitor the platform.

## Scope Statement

| Item | Description |
|------|-------------|
| **Business name** | Easy Fuel |
| **Purpose** | Online fuel ordering with real-time order and delivery tracking |
| **Actors** | Customer, Supplier, Driver, Admin |

### Services by actor

- **Customer:** Browse catalog, place orders, view/cancel orders, manage delivery addresses
- **Supplier:** CRUD products and depots, accept/reject orders, assign drivers
- **Driver:** View assigned deliveries, update status and availability
- **Admin:** View all users, orders, and deliveries

## Tech Stack

| Layer | Technology |
|-------|------------|
| **M**ongoDB | Database via Mongoose (`src_store.js`) |
| **E**xpress | REST API (`app.js`, `routes/`) |
| **R**eact | Vite SPA (`client/`) — components, props, state, fetch API |
| **N**ode.js | Server (`server.js`) |

## Project Structure

```
LabMidAWT/
├── app.js, server.js          # Express app & startup
├── routes/                    # REST route modules
├── src_store.js               # Mongoose models & seed
├── src_middleware.js          # Auth, roles, errors
├── helper.js                  # JWT, ApiError
├── client/                    # React SPA (Vite)
│   └── src/
│       ├── api/               # fetch wrappers
│       ├── components/        # Reusable UI
│       ├── context/           # AuthContext
│       └── pages/             # Role dashboards
├── EasyFuel_MERN_Report.html  # Full submission report (Word-compatible)
├── report_assets/             # UI screenshots for report
└── Assignment2_Report.html    # Earlier API report
```

## Run Locally

### Prerequisites

- Node.js 18+
- MongoDB running on `127.0.0.1:27017`

### 1. Backend API

```bash
npm install
copy .env.example .env
npm run dev
```

API: `http://localhost:5050`

### 2. React Client

```bash
cd client
npm install
npm run dev
```

SPA: `http://localhost:5173`

### 3. Both together (from project root)

```bash
npm run dev:all
```

## Environment Variables

| Variable | Example |
|----------|---------|
| `PORT` | `5050` |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/labmidawt` |
| `JWT_SECRET` | your secret |
| `CORS_ORIGIN` | `http://localhost:5173` |

Client (`client/.env`):

```
VITE_API_URL=http://localhost:5050/api
```

## Test Credentials (seeded)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@easyfuel.test | admin123 |
| Customer | customer@easyfuel.test | customer123 |
| Supplier | supplier@easyfuel.test | supplier123 |
| Driver | driver@easyfuel.test | driver123 |

## API Endpoints

| Prefix | Description |
|--------|-------------|
| `/api/auth` | Register, login, refresh, logout |
| `/api/users` | Profile (`/me`), admin user list |
| `/api/customers` | Addresses |
| `/api/suppliers` | Profile, orders, assign driver |
| `/api/drivers` | Deliveries, availability |
| `/api/products` | Product CRUD |
| `/api/depots` | Depot CRUD |
| `/api/orders` | Create order, my orders, admin list |
| `/api/deliveries` | Admin delivery list |

## React Frontend Highlights

- **Components:** `Navbar`, `ProductList`, `OrderForm`, `DataTable`, `StatusBadge`, `ProtectedRoute`
- **Props:** e.g. `ProductList` receives `products`, `onEdit`, `onDelete`, `canManage`
- **State:** form inputs, lists, loading/error in page components
- **fetch API:** `client/src/api/http.js` and resource modules
- **Auth:** JWT in `localStorage`, `AuthContext`, role-based routes

## Group

- Wasif Ali (FA23-BSE-100)
- Sufian Siddique (FA23-BSE-090)
