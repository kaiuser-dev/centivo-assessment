const mongoose = require('mongoose');
require('dotenv').config();

// MongoDB connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/centivo_users';
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// User Schema (same as in server.js)
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number,
    required: true,
    min: 0
  }
}, {
  timestamps: true
});

const User = mongoose.model('User', userSchema);

// Sample data
const sampleUsers = [
  {
    name: "John Doe",
    email: "johndoe@email.com",
    age: 30
  },
  {
    name: "Jane Smith",
    email: "janesmith@email.com",
    age: 25
  },
  {
    name: "Bob Johnson",
    email: "bobjohnson@email.com",
    age: 19  // This user will not be returned by the API (age <= 21)
  },
  {
    name: "Alice Brown",
    email: "alicebrown@email.com",
    age: 28
  },
  {
    name: "Charlie Wilson",
    email: "charliewilson@email.com",
    age: 22
  },
  {
    name: "Diana Davis",
    email: "dianadavis@email.com",
    age: 18  // This user will not be returned by the API (age <= 21)
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');
    
    // Insert sample users
    const users = await User.insertMany(sampleUsers);
    console.log(`Inserted ${users.length} users`);
    
    // Display the created users with their IDs
    console.log('\nCreated users:');
    users.forEach(user => {
      console.log(`ID: ${user._id}, Name: ${user.name}, Age: ${user.age}`);
    });
    
    console.log('\nNote: Users with age <= 21 will not be returned by the API');
    
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\nDatabase connection closed');
  }
};

seedDatabase();
