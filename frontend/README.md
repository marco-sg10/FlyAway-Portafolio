# Fly Away Frontend

React + TypeScript frontend for the Fly Away flight booking platform. This application provides a modern, responsive interface for searching flights, managing bookings, and user authentication.

## Technologies

- **React 19** - UI library
- **TypeScript 7.0** - Type-safe JavaScript
- **Vite 8.3** - Build tool and dev server
- **Axios** - HTTP client
- **React Router DOM 7** - Client-side routing
- **TailwindCSS 4.3** - Utility-first CSS framework
- **Animate UI 2.4** - Animation components
- **Motion 14.12** - Motion effects

## Requirements

- **Node.js 20.19+ or 22.12+** - Verify with `node -v`

## Installation

```bash
npm install
```

## Starting the Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`.

## Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Pages

- `/` - Home page
- `/register` - User registration
- `/login` - User login
- `/search` - Flight search (main page)
- `/my-bookings` - User's booking history

## Features

### Authentication
- User registration with validation
- JWT-based login
- Token storage in localStorage
- Automatic logout on token expiration (403)

### Flight Search
- Search by flight number
- Search by airline name
- Filter by departure date range
- Real-time results display
- Seat availability tracking

### Booking System
- One-click flight reservation
- Booking confirmation with ID
- Error handling for past flights
- Error handling for overlapping flights
- Booking history management

### User Experience
- Responsive design
- Smooth animations
- Gradient backgrounds
- Modern card-based UI
- Error message display

## API Configuration

The frontend connects to the backend API at `http://localhost:8080` by default. To change this:

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit the `VITE_API_BASE_URL` variable:
```env
VITE_API_BASE_URL=http://localhost:8080
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── DashboardShell.tsx    # Main layout component
│   ├── ui/
│   │   └── GradientBackground.tsx # Background component
│   ├── FlightSearch.tsx           # Flight search component
│   ├── LoginForm.tsx              # Login form
│   ├── RegisterForm.tsx           # Registration form
│   └── MyBookings.tsx             # Bookings list
├── pages/
│   ├── Home.tsx                   # Home page
│   ├── Login.tsx                  # Login page
│   ├── Register.tsx               # Registration page
│   ├── Search.tsx                 # Search page
│   └── MyBookings.tsx             # My bookings page
├── utils/
│   ├── dateUtils.ts               # Date formatting utilities
│   └── errorHandler.ts            # Error handling utilities
├── api.ts                         # Axios configuration
├── App.tsx                        # Root component
└── main.tsx                       # Entry point
```

## Key Components

### API Client (`src/api.ts`)

Configured Axios instance with:
- Base URL from environment variable
- Request interceptor for JWT token
- Response interceptor for 403 handling (auto-logout)

### Error Handling (`src/utils/errorHandler.ts`)

Extracts error messages from backend responses using `err.response.data.detail`.

### Date Utilities (`src/utils/dateUtils.ts`)

Formats ISO-8601 dates to locale strings for display.

## Backend Integration

The frontend expects the backend API to be running on `http://localhost:8080`. Make sure to start the backend before running the frontend.

For more details on the backend API, see the [backend README](../backend/README.md).

## License

This project was developed as part of an academic course. Please respect the original attribution and license terms.
