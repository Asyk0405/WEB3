# Ignis Platform - Assignment 3

A modern Node.js web application implementing user authentication with Clean Architecture principles, using PostgreSQL and MongoDB databases.

## Features

- **User Registration**: Secure user registration with validation
- **User Login**: Authentication with password verification
- **User Profile**: Personal profile page for authenticated users
- **Clean Architecture**: Separation of concerns (Routes, Controllers, Services, Middlewares, Models)
- **Dual Database Support**: 
  - **PostgreSQL**: Stores user credentials and profile data
  - **MongoDB**: Stores request logs
- **Security**: 
  - Password hashing with `bcryptjs`
  - Server-side input validation
  - Centralized error handling
- **Modern UI**: Glassmorphism design with light/dark theme support
- **Responsive Design**: Optimized for all device sizes

## Technology Stack

- **Backend**: Node.js, Express.js
- **Databases**: PostgreSQL, MongoDB (Mongoose)
- **Security**: bcryptjs for password hashing
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Custom CSS with glassmorphism effects

## Project Structure

```
assignment-3/
├── controllers/          # HTTP request handlers
│   ├── authController.js
│   └── userController.js
├── services/             # Business logic
│   └── authService.js
├── middlewares/          # Request processing middleware
│   ├── validateAuth.js
│   ├── requestLogger.js
│   └── errorHandler.js
├── models/               # Database connections and schemas
│   ├── postgres.js
│   └── mongo.js
├── routes/               # API route definitions
│   ├── authRoutes.js
│   └── userRoutes.js
├── public/               # Frontend assets
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── profile.html
│   ├── style.css
│   ├── login.js
│   ├── register.js
│   ├── profile.js
│   └── theme.js
├── server.js             # Application entry point
├── package.json
├── .env.example
└── README.md
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (running on port 5432)
- MongoDB (running on port 27017)

### Setup Steps

1. **Clone or download the project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   PG_USER=postgres
   PG_HOST=localhost
   PG_DATABASE=postgres
   PG_PASSWORD=your_postgres_password
   PG_PORT=5432
   MONGODB_URI=mongodb://localhost:27017/assignment3
   ```

4. **Set up PostgreSQL database**
   
   The application will automatically create the `users` table on first run.

5. **Start MongoDB**
   
   Ensure MongoDB is running on your system.

6. **Run the application**
   ```bash
   npm run dev
   ```
   
   Or for production:
   ```bash
   npm start
   ```

7. **Access the application**
   
   Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Authentication

#### POST `/register`
Register a new user.

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Validation error (missing fields, invalid format, password too short)
- `409` - User already exists
- `500` - Database error

#### POST `/login`
Authenticate a user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Validation error
- `401` - Invalid credentials
- `500` - Database error

### User Profile

#### GET `/profile`
Get user profile information.

**Headers:**
```
x-user-id: <user_id>
```

**Success Response (200):**
```json
{
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `401` - Unauthorized (missing or invalid user ID)
- `404` - User not found
- `500` - Database error

## Validation Rules

### Registration
- **Username**: Required, must be provided
- **Email**: Required, must be valid email format
- **Password**: Required, minimum 6 characters
- **Duplicate Check**: Email and username must be unique

### Login
- **Email**: Required, must be valid email format
- **Password**: Required, minimum 6 characters

## Security Features

1. **Password Hashing**: All passwords are hashed using bcryptjs with salt rounds of 10
2. **No Plain-text Storage**: Passwords are never stored in plain text
3. **Input Validation**: All user inputs are validated on the server side
4. **Error Handling**: Database errors are handled gracefully without exposing internal details

## Middleware

### Request Logger
Logs all incoming HTTP requests to MongoDB with:
- HTTP method
- Request path
- Client IP
- Response status code
- Response time

### Validation Middleware (`validateAuthRequest`)
- Validates required fields
- Checks email format
- Enforces password constraints
- Returns structured error responses

### Error Handler
Centralized error handling that:
- Catches all unhandled errors
- Returns appropriate HTTP status codes
- Provides structured JSON error responses
- Logs errors for debugging

## Database Schema

### PostgreSQL - Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### MongoDB - Request Logs Collection
```javascript
{
    method: String,
    path: String,
    ip: String,
    timestamp: Date,
    statusCode: Number,
    responseTime: Number
}
```

## Design Decisions

1. **Clean Architecture**: Separated concerns into distinct layers (routes, controllers, services, models) for maintainability and testability.

2. **Dual Database Approach**: 
   - PostgreSQL for structured user data (ACID compliance)
   - MongoDB for flexible logging (document-based storage)

3. **Middleware Pattern**: Centralized validation and error handling for consistency.

4. **Client-Side Validation**: Provides immediate feedback, but server-side validation is the source of truth.

5. **Simple Authentication**: Uses user ID in localStorage for profile access (in production, use JWT tokens).

## Responsive Design

The application is fully responsive with:
- Mobile-first approach
- Breakpoints at 768px and 480px
- Flexible layouts using CSS Grid and Flexbox
- Touch-friendly interface elements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Running in Development Mode
```bash
npm run dev
```

Uses `nodemon` for automatic server restart on file changes.

### Environment Variables
See `.env.example` for required environment variables.

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL and MongoDB are running
- Check connection credentials in `.env`
- Verify database ports are not blocked

### Port Already in Use
- Change `PORT` in `.env` file
- Or stop the process using port 3000

## License

ISC

## Author

Assignment 3 - Web Technologies (Backend)
