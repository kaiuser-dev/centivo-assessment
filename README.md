# Centivo User API

A Node.js Express API that connects to MongoDB and retrieves user data with age filtering.

## Overview

This API provides a single endpoint to retrieve user information from a MongoDB database, with the unique requirement that only users older than 21 are returned. The implementation includes proper error handling for invalid ObjectIds and comprehensive response formatting.

## Features

- **GET /users/:id** - Retrieve user by ID (age > 21 only)
- **GET /health** - Health check endpoint
- Graceful handling of invalid ObjectId errors
- Age filtering (users must be > 21)
- Comprehensive error responses
- MongoDB connection with Mongoose ODM

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or accessible via connection string)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd centivo-assessment
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```
MONGODB_URI=mongodb://localhost:27017/centivo_users
PORT=3000
```

4. Start MongoDB (if running locally):
```bash
# Using MongoDB service
brew services start mongodb-community

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

5. Seed the database with sample data:
```bash
npm run seed
```

6. Start the server:
```bash
# Development mode with auto-restart
npm run dev

# Or production mode
npm start
```

## API Endpoints

### GET /users/:id

Retrieves a user by their MongoDB ObjectId, but only if they are older than 21.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the user

**Response Examples:**

Success (200):
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "johndoe@email.com",
    "age": 30
  }
}
```

User not found (404):
```json
{
  "error": "User not found",
  "message": "User with the specified ID either does not exist or is not older than 21"
}
```

Invalid ObjectId (400):
```json
{
  "error": "Invalid user ID format",
  "message": "Please provide a valid MongoDB ObjectId"
}
```

### GET /health

Health check endpoint to verify the API is running.

**Response:**
```json
{
  "status": "OK",
  "message": "API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Database Schema

The users collection follows this schema:
```javascript
{
  "_id": ObjectId,
  "name": String,
  "email": String,
  "age": Number,
  "createdAt": Date,
  "updatedAt": Date
}
```

## Testing the API

1. Start the server and seed the database
2. Use the health endpoint to verify the API is running:
```bash
curl http://localhost:3000/health
```

3. Test with a valid user ID (from the seed data):
```bash
curl http://localhost:3000/users/507f1f77bcf86cd799439011
```

4. Test with an invalid ObjectId:
```bash
curl http://localhost:3000/users/invalid-id
```

5. Test with a non-existent user:
```bash
curl http://localhost:3000/users/507f1f77bcf86cd799439999
```

## Project Structure

```
centivo-assessment/
├── server.js          # Main Express server
├── seed.js            # Database seeding script
├── package.json       # Dependencies and scripts
├── README.md          # This file
└── .env               # Environment variables (create this)
```

## Approach

The implementation focuses on clean, maintainable code with proper error handling. The API uses Mongoose for MongoDB integration, implements the age filtering requirement directly in the database query for efficiency, and provides comprehensive error responses for different failure scenarios. The unique twist of only returning users older than 21 is handled at the database level using MongoDB's query operators, ensuring optimal performance.

## Scripts

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with auto-restart
- `npm run seed` - Seed the database with sample data

## Error Handling

The API includes comprehensive error handling for:
- Invalid MongoDB ObjectId format
- User not found (including age filtering)
- Database connection issues
- Internal server errors
- Invalid routes
