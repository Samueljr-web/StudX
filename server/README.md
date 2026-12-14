# StudExpress — Server

REST API for StudExpress. Providers post trips; students book seats on them.
This is a test build: **everything is public — no login needed to add a trip or book a seat.**

**Stack:** Node.js + Express 5 + MongoDB (Mongoose). Plain CommonJS.

## Getting started

```bash
cp .env.example .env     # then edit MONGO_URI if needed
npm install
npm run dev              # nodemon, http://localhost:5000
```

Requires a running MongoDB (local `mongod` or a MongoDB Atlas URI in `MONGO_URI`).

## Project structure

```
config/        env + database connection
models/        trip, booking        (provider, student — only used by the optional auth)
controllers/   trip, booking        (auth — optional)
routes/        trip, booking        (auth — optional), mounted under /api
middleware/    validate, error      (auth — optional JWT guard)
validators/    trip, booking        (auth — optional)
utils/         ApiError, asyncHandler, token
app.js         Express app          server.js  bootstrap (connect DB, then listen)
```

## Endpoints

Prefixed with `/api`. `GET /health` (no prefix) is a liveness check.

### Trips
| Method | Path | Notes |
| --- | --- | --- |
| GET | `/trips` | **paginated** list — `?page&limit&from&to&available=true` |
| GET | `/trips/:id` | one trip (for the booking modal) |
| POST | `/trips` | add a trip (body mirrors the Add Trip form) |

**Create trip body:** `from, to, pricePerSeat, totalSeats, departureDate` (required);
`vehicle, loadAllowance, duration, comfortStyle, feature, departureTime, providerName, rating, reviews` (optional).

**List response:** `{ success, page, limit, total, totalPages, hasPrev, hasNext, count, trips }`.

### Bookings
| Method | Path | Notes |
| --- | --- | --- |
| GET | `/bookings` | list bookings (optional `?trip=<id>`) |
| POST | `/bookings` | book a seat: `tripId, passengerName, phone, emergencyContact, seats?` |

Booking total is computed server-side: `pricePerSeat × seats + SERVICE_FEE`.
Seats are reserved atomically so a trip can never be oversold.

### Auth (optional, left in place — not required by the flows above)
`POST /auth/register/provider`, `POST /auth/register/student`, `POST /auth/login`, `GET /auth/me`.

## Response shape

Success: `{ "success": true, ...data }`.
Error: `{ "success": false, "message": "...", "errors"?: [ ... ] }` with the right HTTP status.
