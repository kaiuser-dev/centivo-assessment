# Quick Setup Guide

## Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud)

## Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment:**
Create a `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/centivo_users
PORT=3000
```

3. **Start MongoDB:**
```bash
# Local MongoDB
brew services start mongodb-community

# Or Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

4. **Seed the database:**
```bash
npm run seed
```

5. **Start the server:**
```bash
npm run dev
```

6. **Test the API:**
```bash
# Health check
curl http://localhost:3000/health

# Test with a user ID (use one from seed output)
curl http://localhost:3000/users/507f1f77bcf86cd799439011

# Test invalid ID
curl http://localhost:3000/users/invalid-id
```

## Key Features Implemented

✅ **GET /users/:id endpoint** - Retrieves user by ID  
✅ **Age filtering** - Only returns users older than 21  
✅ **404 handling** - Proper response when user not found  
✅ **Invalid ObjectId handling** - Graceful error for malformed IDs  
✅ **MongoDB integration** - Using Mongoose ODM  
✅ **Comprehensive error handling** - All edge cases covered  
✅ **Sample data** - Seeded database with test users  

## API Response Examples

**Success (user > 21):**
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

**User not found (404):**
```json
{
  "error": "User not found",
  "message": "User with the specified ID either does not exist or is not older than 21"
}
```

**Invalid ObjectId (400):**
```json
{
  "error": "Invalid user ID format",
  "message": "Please provide a valid MongoDB ObjectId"
}
```
