# Fly Away Backend

REST API for a flight booking system built with Spring Boot, JWT authentication, and event-based notifications. This is the backend service for the Fly Away platform.

## Technologies

- **Java 26** / Spring Boot 4.1
- Spring Security 7 + JWT (Auth0 java-jwt)
- Spring Data JPA / H2 in-memory database
- Lombok, ModelMapper, Jakarta Validation
- Maven

## Requirements

- **Java 26** - Verify with `java -version`
- **No external database required** - Uses H2 in-memory database

## Starting the Server

```bash
./mvnw spring-boot:run
```

The server starts on `http://localhost:8080`. You should see:

```
Started Week07SolutionApplication in 3.2 seconds
```

> **Note:** The H2 database lives entirely in memory. Every time you stop and restart the server, all data (users, flights, bookings) is cleared and sample data is reloaded (see below). Any bookings and users/flights you created will not persist.

### Sample Data

On startup, the application automatically loads (`DataInitializer`) this data so you can test without creating anything manually:

**Users** (role `USER`, password `Password1` for all):

| ID | Email | Name |
|----|-------|--------|
| 1 | `ana.garcia@utec.edu.pe` | Ana Garcia |
| 2 | `carlos.lopez@utec.edu.pe` | Carlos Lopez |
| 3 | `maria.torres@utec.edu.pe` | Maria Torres |
| 4 | `diego.ramirez@utec.edu.pe` | Diego Ramirez |
| 5 | `lucia.flores@utec.edu.pe` | Lucia Flores |

**Flights** - dates are relative to when the server starts:

| ID | Flight | Airline | Departure | Purpose |
|----|-------|-----------|--------|----------------|
| 1–15 | `LA101`, `LA202`, `AV303`, `AV404`, `CM505`, `CM606`, `AA707`, `AA808`, `IB909`, `SK110`, `JB211`, `DL312`, `UA413`, `AF514`, `KL615` | LATAM, Avianca, Copa, American, Iberia, Sky, JetBlue, Delta, United, Air France, KLM | From +2 days to +16 days (one per day) | Successful bookings |
| 16 | `LA100` | LATAM Airlines | 2 days ago | Test error `Cannot book a past flight` |
| 17 | `SK120` | Sky Airline | +2 days, overlaps with `LA101` | Book `LA101` first then `SK120` to test error `Overlapping flight found` |

## Inspect Database (H2 Console)

While the server is running, you can explore the database at:

```
http://localhost:8080/h2-console
```

Use these connection details:

| Field | Value |
|-------|-------|
| JDBC URL | `jdbc:h2:mem:week07-solution` |
| User Name | `sa` |
| Password | *(leave blank)* |

Click **Connect** - you can run SQL queries directly on live data.

---

## Authentication

Protected endpoints require a JWT token in the `Authorization` header:

```
Authorization: Bearer <token>
```

Get a token by registering a user and then logging in (see below). There are two roles:

| Role | Who has it |
|-----|---------------|
| `USER` | Every registered user |
| `ADMIN` | Must be assigned manually in the database (no registration endpoint for admins) |

---

## Endpoints

### Auth

#### `POST /auth/login`

No authentication required.

**Request body:**
```json
{
  "email": "alice@example.com",
  "password": "Password1"
}
```

**Response `200 OK`:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors:**
- `400` - missing fields or user not found

---

### Users

#### `POST /users/register`

No authentication required. Creates a new user with role `USER`.

**Request body:**
```json
{
  "email": "alice@example.com",
  "firstName": "Alice",
  "lastName": "Smith",
  "password": "Password1"
}
```

> **Password rules:** minimum 8 characters, at least one uppercase letter and one digit.
> **Name rules:** `firstName` and `lastName` must start with uppercase.

**Response `201 Created`:**
```json
{ "id": 1 }
```

**Errors:**
- `400` - validation failure (weak password, incorrect name format, email already registered)

All `400` errors arrive as `ProblemDetail`; the message is in `detail` (if multiple fields fail, they are separated by `;`):
```json
{
  "title": "Bad Request",
  "status": 400,
  "detail": "password: must be at least 8 characters; firstName: must start with an uppercase letter",
  "instance": "/users/register"
}
```

| Case | `detail` |
|------|----------|
| Password less than 8 characters | `password: must be at least 8 characters` |
| Password without uppercase or digit | `password: must contain at least one uppercase letter and one digit` |
| Name/last name in lowercase | `firstName: must start with an uppercase letter` |
| Missing field | `firstName: is required` |
| Invalid email | `email: must be a valid email` |
| Email already registered | `Username already exists` |

---

#### `GET /users/current`

Requires: any authenticated user (`USER` or `ADMIN`).

Returns the profile of the currently authenticated user.

**Response `200 OK`:**
```json
{
  "id": 1,
  "username": "alice@example.com",
  "email": "alice@example.com",
  "firstName": "Alice",
  "lastName": "Smith",
  "role": "USER"
}
```

---

#### `GET /users/{id}`

Requires: `ADMIN`.

Returns the profile of any user by ID.

**Response `200 OK`:** same structure as `/users/current`.

**Errors:**
- `403` - user is not admin
- `500` - user ID not found

---

#### `GET /users`

Requires: `ADMIN`.

Returns the list of all registered users.

**Response `200 OK`:**
```json
[
  {
    "id": 1,
    "username": "alice@example.com",
    "email": "alice@example.com",
    "firstName": "Alice",
    "lastName": "Smith",
    "role": "USER"
  }
]
```

---

### Flights

#### `POST /flights/create`

No authentication required.

**Request body:**
```json
{
  "airlineName": "LATAM",
  "flightNumber": "LA123",
  "estDepartureTime": "2026-12-01T10:00:00Z",
  "estArrivalTime": "2026-12-01T14:00:00Z",
  "availableSeats": 100
}
```

> **Flight number format:** 2-3 uppercase letters followed by exactly 3 digits (e.g., `LA123`, `AMX456`).

**Response `201 Created`:**
```json
{ "id": 1 }
```

**Errors:**
- `400` - flight number already exists or validation failure

---

#### `POST /flights/create-many`

No authentication required. Creates multiple flights asynchronously - the server responds immediately while flights are saved in the background.

**Request body:**
```json
{
  "inputs": [
    {
      "airlineName": "LATAM",
      "flightNumber": "LA124",
      "estDepartureTime": "2026-12-02T08:00:00Z",
      "estArrivalTime": "2026-12-02T12:00:00Z",
      "availableSeats": 80
    },
    {
      "airlineName": "Avianca",
      "flightNumber": "AV200",
      "estDepartureTime": "2026-12-03T15:00:00Z",
      "estArrivalTime": "2026-12-03T19:00:00Z",
      "availableSeats": 60
    }
  ]
}
```

**Response `201 Created`:** empty body - flights are being created in the background.

---

#### `GET /flights`

No authentication required.

Returns the list of all flights.

**Response `200 OK`:**
```json
[
  {
    "id": 1,
    "airlineName": "LATAM",
    "flightNumber": "LA123",
    "estDepartureTime": "2026-12-01T10:00:00.000Z",
    "estArrivalTime": "2026-12-01T14:00:00.000Z",
    "availableSeats": 100
  }
]
```

---

#### `GET /flights/{id}`

No authentication required.

Returns a flight by its ID.

**Response `200 OK`:** same structure as an element of `GET /flights`.

**Errors:**
- `500` - flight ID not found

---

#### `GET /flights/search`

No authentication required.

All parameters are optional and can be combined.

| Parameter | Type | Description |
|-----------|------|-------------|
| `flightNumber` | string | Partial search on flight number (case-insensitive) |
| `airlineName` | string | Partial search on airline name (case-insensitive) |
| `estDepartureTimeFrom` | ISO-8601 | Lower bound of departure time (e.g., `2026-12-01T00:00:00Z`) |
| `estDepartureTimeTo` | ISO-8601 | Upper bound of departure time |

**Example:**
```
GET /flights/search?airlineName=LATAM&estDepartureTimeFrom=2026-12-01T00:00:00Z
```

**Response `200 OK`:**
```json
{
  "items": [
    {
      "id": 1,
      "airlineName": "LATAM",
      "flightNumber": "LA123",
      "estDepartureTime": "2026-12-01T10:00:00.000Z",
      "estArrivalTime": "2026-12-01T14:00:00.000Z",
      "availableSeats": 100
    }
  ]
}
```

---

#### `POST /flights/book`

Requires: any authenticated user.

Books a flight for the currently authenticated user.

**Request body:**
```json
{ "flightId": 1 }
```

**Response `200 OK`:**
```json
{ "id": 1 }
```

**Errors:**
- `400` - flight already departed, overlaps with another user booking, or no seats available
- `403` - not authenticated (missing or invalid token)

---

#### `GET /flights/book/{id}`

Requires: any authenticated user.

Returns the details of a booking by its ID.

**Response `200 OK`:**
```json
{
  "id": 1,
  "bookingDate": "2026-06-22T14:30:00.000Z",
  "flightId": 1,
  "flightNumber": "LA123",
  "airlineName": "LATAM",
  "estDepartureTime": "2026-12-01T10:00:00.000Z",
  "estArrivalTime": "2026-12-01T14:00:00.000Z",
  "customerId": 1,
  "customerFirstName": "Alice",
  "customerLastName": "Smith"
}
```

---

### Utilities

#### `DELETE /cleanup`

No authentication required. **Deletes all bookings, flights, and users.** For testing only.

**Response `200 OK`:** empty body.

---

## Business Rules for Bookings

1. **Past flights** - cannot book a flight whose departure or arrival time has already passed.
2. **Overlapping flights** - cannot book a flight if you already have a booking whose time window overlaps with it.
3. **Available seats** - booking reduces `availableSeats` by 1 atomically.
4. **Notifications** - each successful booking writes a `.txt` file in the working directory (simulates an email notification via Spring events).

---

## Quick Start

```bash
# 1. Start the server
./mvnw spring-boot:run

# 2. Register a user
curl -s -X POST http://localhost:8080/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","firstName":"Alice","lastName":"Smith","password":"Password1"}'

# 3. Login and get the token
TOKEN=$(curl -s -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"Password1"}' | grep -o '"token":"[^"]*"' | cut -d'"' -f4)

# 4. Create a flight (public - no auth required)
curl -s -X POST http://localhost:8080/flights/create \
  -H "Content-Type: application/json" \
  -d '{"airlineName":"LATAM","flightNumber":"LA123","estDepartureTime":"2026-12-01T10:00:00Z","estArrivalTime":"2026-12-01T14:00:00Z","availableSeats":100}'

# 5. Book the flight
curl -s -X POST http://localhost:8080/flights/book \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"flightId":1}'
```

---

## Project Structure

```
src/main/java/utec/week07/solution/
├── Configuration.java              # Security, ModelMapper, async executor
├── RestControllerAdviceHandler.java # Global exceptions → HTTP responses
├── auth/                           # JwtAuthFilter, login controller
├── users/                          # User entity, registration, role
├── flights/                        # Flight & booking logic, events, search
├── cleanup/                        # Helper DELETE /cleanup for testing
└── common/                         # ValidationException, NewIdDTO
```

## Environment Configuration

Copy `.env.example` to `.env` and configure:

```bash
JWT_SECRET=your-secret-key-here-change-in-production
JWT_ISSUER=my-app
SERVER_PORT=8080
```

## License

This project was developed as part of an academic course. Please respect the original attribution and license terms.
