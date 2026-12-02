# Fly Away — Full-Stack Flight Booking Platform

A modern full-stack flight booking application built with Spring Boot, React, and TypeScript. This platform allows users to search for flights, make reservations, and manage their bookings through a clean and intuitive interface.

## Project Overview

Fly Away is a comprehensive flight booking system that demonstrates modern full-stack development practices. The application features a RESTful API backend with JWT authentication and a responsive React frontend with real-time flight search capabilities.

**Note:** This project uses simulated flight data for demonstration purposes. It does not integrate with real airline APIs.

## Business Problem

Travelers need an efficient way to search for flights, compare options, and make reservations without navigating through multiple airline websites. Fly Away addresses this by providing a unified platform where users can:

- Search flights across multiple airlines
- Filter results by airline, flight number, and departure dates
- Book flights with real-time seat availability
- Manage their booking history

## Key Features

### Authentication & Authorization
- User registration with validation
- JWT-based authentication
- Role-based access control (USER, ADMIN)
- Protected routes and endpoints

### Flight Management
- Search flights by airline name, flight number, and date range
- Real-time seat availability tracking
- Multiple flight creation (async)
- Flight details view

### Booking System
- One-click flight reservation
- Overlapping flight detection
- Past flight prevention
- Booking history management
- Email notification simulation

### User Experience
- Responsive design with TailwindCSS
- Smooth animations with Animate UI
- Real-time search feedback
- Error handling and validation messages

## Technology Stack

### Backend
- **Java 26** - Programming language
- **Spring Boot 4.1.2** - Application framework
- **Spring Security 7** - Security framework
- **Spring Data JPA** - Data persistence
- **H2 Database** - In-memory database
- **JWT (Auth0)** - Token-based authentication
- **Lombok** - Code generation
- **ModelMapper** - Object mapping
- **Maven** - Build tool

### Frontend
- **React 19** - UI library
- **TypeScript 7.0** - Type-safe JavaScript
- **Vite 8.3** - Build tool and dev server
- **Axios** - HTTP client
- **React Router DOM 7** - Client-side routing
- **TailwindCSS 4.3** - Utility-first CSS framework
- **Animate UI 2.4** - Animation components
- **Motion 14.12** - Motion effects

## System Architecture

```mermaid
graph TB
    subgraph "Frontend"
        A[React App]
        B[React Router]
        C[Axios Client]
    end
    
    subgraph "Backend"
        D[Spring Boot]
        E[REST Controllers]
        F[Service Layer]
        G[Repository Layer]
        H[H2 Database]
        I[JWT Filter]
    end
    
    A --> B
    A --> C
    C --> D
    D --> I
    D --> E
    E --> F
    F --> G
    G --> H
    I --> F
```

## Database Design

### Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ BOOKING : makes
    FLIGHT ||--o{ BOOKING : has
    
    USER {
        bigint id PK
        string username
        string email
        string firstName
        string lastName
        string password
        string role
    }
    
    FLIGHT {
        bigint id PK
        string airlineName
        string flightNumber
        datetime estDepartureTime
        datetime estArrivalTime
        integer availableSeats
    }
    
    BOOKING {
        bigint id PK
        datetime bookingDate
        bigint flightId FK
        bigint customerId FK
    }
```

### Tables

#### Users (`app_user`)
- `id` - Primary key
- `username` - Unique username
- `email` - User email
- `firstName` - User's first name
- `lastName` - User's last name
- `password` - Encrypted password
- `role` - User role (USER/ADMIN)

#### Flights
- `id` - Primary key
- `airlineName` - Airline name
- `flightNumber` - Unique flight identifier
- `estDepartureTime` - Estimated departure time
- `estArrivalTime` - Estimated arrival time
- `availableSeats` - Number of available seats

#### Bookings
- `id` - Primary key
- `bookingDate` - When the booking was made
- `flight_id` - Foreign key to Flights
- `customer_id` - Foreign key to Users

### Database Configuration
The application supports two database profiles:

**H2 (Default - In-Memory):**
- No external database required
- Data is lost on restart
- Ideal for development and testing
- Activated by setting `SPRING_PROFILES_ACTIVE=h2`

**PostgreSQL (Production Alternative):**
- Persistent database storage
- Requires PostgreSQL server
- Activated by setting `SPRING_PROFILES_ACTIVE=postgres`
- Configure connection via environment variables

## Flight Booking Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant DB as Database
    
    U->>F: Search flights
    F->>B: GET /flights/search
    B->>DB: Query flights
    DB-->>B: Flight results
    B-->>F: Return flights
    F-->>U: Display results
    
    U->>F: Select flight & book
    F->>B: POST /flights/book (with JWT)
    B->>B: Validate booking rules
    B->>DB: Check seat availability
    B->>DB: Create booking
    B->>DB: Update seats
    B-->>F: Booking confirmation
    F-->>U: Show booking ID
```

## REST API Documentation

### Base URL
```
http://localhost:8080
```

### Authentication

All protected endpoints require a JWT token in the `Authorization` header:
```
Authorization: Bearer <token>
```

### Public Endpoints

#### Authentication
- `POST /auth/login` - User login
- `POST /users/register` - User registration

#### Flights
- `GET /flights` - List all flights
- `GET /flights/{id}` - Get flight by ID
- `GET /flights/search` - Search flights with filters
- `POST /flights/create` - Create a new flight
- `POST /flights/create-many` - Create multiple flights (async)

#### Utilities
- `DELETE /cleanup` - Clear all data (testing only)

### Protected Endpoints (Require Authentication)

#### Users
- `GET /users/current` - Get current user profile
- `GET /users/{id}` - Get user by ID (ADMIN only)
- `GET /users` - List all users (ADMIN only)

#### Bookings
- `POST /flights/book` - Book a flight
- `GET /flights/book/{id}` - Get booking details

### Request/Response Examples

#### Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "Password1"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Search Flights
```bash
GET /flights/search?airlineName=LATAM&estDepartureTimeFrom=2026-12-01T00:00:00Z

Response:
{
  "items": [
    {
      "id": 1,
      "airlineName": "LATAM Airlines",
      "flightNumber": "LA101",
      "estDepartureTime": "2026-12-01T10:00:00.000Z",
      "estArrivalTime": "2026-12-01T14:00:00.000Z",
      "availableSeats": 180
    }
  ]
}
```

#### Book Flight
```bash
POST /flights/book
Authorization: Bearer <token>
Content-Type: application/json

{
  "flightId": 1
}

Response:
{
  "id": 1
}
```

## Authentication & Security

### JWT Authentication
- Tokens are generated upon successful login
- Tokens contain user ID, email, and role
- **Configurable token expiration** (default 24 hours via `JWT_EXPIRATION_HOURS`)
- Tokens are validated on each protected request
- Secret and issuer configured via environment variables

### Security Features
- Password validation (8+ chars, uppercase, digit)
- Name validation (must start with uppercase)
- Email validation
- CORS enabled for localhost
- Role-based access control

### Configuration
JWT secret, issuer, and expiration are configured via environment variables:
- `JWT_SECRET` - Secret key for token signing
- `JWT_ISSUER` - Token issuer identifier
- `JWT_EXPIRATION_HOURS` - Token expiration time in hours (default: 24)

## Email Notification System

The application simulates email notifications by writing booking confirmation files to the working directory. Each successful booking generates a text file containing:

- Customer name
- Flight details (number, airline, times)
- Booking date
- Confirmation message

**Note:** This is a simulation. No actual emails are sent. For production, integrate with an SMTP service or email API.

## Repository Structure

```
FlyAway-FullStack/
├── backend/
│   ├── src/main/java/utec/week07/solution/
│   │   ├── auth/              # JWT authentication
│   │   ├── users/             # User management
│   │   ├── flights/           # Flight & booking logic
│   │   ├── cleanup/           # Data cleanup utilities
│   │   └── common/            # Shared components
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── pom.xml
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── utils/             # Utility functions
│   │   ├── api.ts             # Axios configuration
│   │   └── App.tsx            # Root component
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Installation & Configuration

### Prerequisites

- **Java 26** - [Download](https://adoptium.net)
- **Node.js 20.19+ or 22.12+** - [Download](https://nodejs.org)
- **Maven** (included with backend wrapper)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Configure environment variables (optional):
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Install dependencies and run:
```bash
./mvnw spring-boot:run
```

The backend will start on `http://localhost:8080`.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables (optional):
```bash
cp .env.example .env
# Edit .env with your API URL
```

4. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`.

### Running Both Services

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
./mvnw spring-boot:run
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## Testing

### Backend Tests
```bash
cd backend
./mvnw test
```

### Frontend Tests
```bash
cd frontend
npm run test
```

### Manual Testing

1. **Register a user:**
   - Navigate to `/register`
   - Fill in the form with valid data
   - Submit and verify success message

2. **Login:**
   - Navigate to `/login`
   - Enter credentials
   - Verify token is stored in localStorage

3. **Search flights:**
   - Navigate to `/search`
   - Apply filters
   - Verify results display correctly

4. **Book a flight:**
   - Click "Reservar" on a flight
   - Verify booking confirmation
   - Check seat count decreases

5. **View bookings:**
   - Navigate to `/my-bookings`
   - Verify booking history displays

## Screenshots & Demo

### Home Page
- Clean landing page with navigation
- Call-to-action for registration/login

### Flight Search
- Search form with multiple filters
- Results displayed in cards
- Real-time seat availability

### Booking Flow
- One-click reservation
- Instant confirmation
- Error handling for edge cases

### My Bookings
- List of user's reservations
- Flight details and dates
- Quick access to booking info

## Deployment

### Docker Deployment

The project includes Docker and Docker Compose configuration for easy local deployment.

**Using Docker Compose (Recommended):**

```bash
# Build and start all services (PostgreSQL, Backend, Frontend)
docker-compose up --build

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

This will:
- Start PostgreSQL database on port 5432
- Start backend API on port 8080
- Start frontend on port 80
- Configure PostgreSQL profile for backend

**Manual Docker Build:**

```bash
# Build backend
cd backend
docker build -t flyaway-backend .

# Build frontend
cd ../frontend
docker build -t flyaway-frontend .

# Run backend (requires PostgreSQL)
docker run -p 8080:8080 \
  -e SPRING_PROFILES_ACTIVE=postgres \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://host.docker.internal:5432/flyaway \
  -e SPRING_DATASOURCE_USERNAME=flyaway \
  -e SPRING_DATASOURCE_PASSWORD=flyaway_password \
  flyaway-backend

# Run frontend
docker run -p 80:80 flyaway-frontend
```

### Backend Deployment

The backend can be deployed to any platform supporting Java:

1. **Build the JAR:**
```bash
cd backend
./mvnw clean package
```

2. **Run with production configuration:**
```bash
java -jar target/week07-solution-0.0.1-SNAPSHOT.jar
```

3. **Environment Variables:**
Set the following in your production environment:
- `JWT_SECRET` - Strong secret key
- `JWT_ISSUER` - Your application identifier
- `JWT_EXPIRATION_HOURS` - Token expiration time (default: 24)
- `SPRING_PROFILES_ACTIVE` - Database profile (h2 or postgres)
- `SPRING_DATASOURCE_URL` - Production database URL
- `SPRING_DATASOURCE_USERNAME` - Database username
- `SPRING_DATASOURCE_PASSWORD` - Database password

### Frontend Deployment

1. **Build for production:**
```bash
cd frontend
npm run build
```

2. **Deploy the `dist` folder** to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront

3. **Configure API URL:**
Set `VITE_API_BASE_URL` to your production backend URL.

## Limitations & Future Improvements

### Current Limitations

1. **In-Memory Database (Default):** H2 database loses all data on restart. PostgreSQL profile is available for persistent storage.
2. **Simulated Email:** Email notifications are file-based. Integrate with SendGrid, Mailgun, or AWS SES for production.
3. **No Real Airline Data:** Flight data is simulated. For production, integrate with airline APIs like Amadeus or Sabre.
4. **No Payment Processing:** Booking is free. Add payment integration (Stripe, PayPal).
5. **Limited Testing:** Basic integration tests included. Add comprehensive unit and E2E tests.
6. **Frontend State Management:** Uses React hooks only. Consider Redux or Zustand for complex state.

### Future Improvements

1. **Database Migration:** Use PostgreSQL with Flyway migrations for production
2. **Token Refresh:** Implement JWT refresh token mechanism
3. **Real Email:** Integrate SMTP service for actual email notifications
4. **Airline API Integration:** Connect to real airline booking systems
5. **Payment Gateway:** Add Stripe or PayPal integration
6. **Test Coverage:** Add comprehensive unit and integration tests
7. **State Management:** Implement Redux or Zustand for complex state
8. **Admin Dashboard:** Add admin panel for flight and user management
9. **Advanced Search:** Add origin/destination search, price sorting
10. **User Reviews:** Allow users to rate flights and airlines
11. **Multi-language Support:** Add i18n for multiple languages

## License

This project was developed as part of an academic course. Please respect the original attribution and license terms.

