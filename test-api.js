const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Test function
async function testAPI() {
  console.log('🧪 Testing Centivo User API\n');

  try {
    // Test 1: Health check
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check passed:', healthResponse.data);
    console.log('');

    // Test 2: Invalid ObjectId
    console.log('2. Testing invalid ObjectId...');
    try {
      await axios.get(`${BASE_URL}/users/invalid-id`);
    } catch (error) {
      if (error.response && error.response.status === 400) {
        console.log('✅ Invalid ObjectId handled correctly:', error.response.data);
      } else {
        console.log('❌ Unexpected error:', error.message);
      }
    }
    console.log('');

    // Test 3: Non-existent user
    console.log('3. Testing non-existent user...');
    try {
      await axios.get(`${BASE_URL}/users/507f1f77bcf86cd799439999`);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        console.log('✅ Non-existent user handled correctly:', error.response.data);
      } else {
        console.log('❌ Unexpected error:', error.message);
      }
    }
    console.log('');

    // Test 4: Valid user (you'll need to replace with actual ObjectId from seed data)
    console.log('4. Testing valid user...');
    console.log('ℹ️  Note: Replace the ObjectId below with an actual one from your seeded data');
    console.log('ℹ️  Run "npm run seed" first to populate the database');
    console.log('ℹ️  Then check the console output for valid ObjectIds');
    console.log('');

    console.log('🎉 API tests completed!');
    console.log('\nTo test with actual user data:');
    console.log('1. Make sure MongoDB is running');
    console.log('2. Run: npm run seed');
    console.log('3. Copy a valid ObjectId from the seed output');
    console.log('4. Test: curl http://localhost:3000/users/<ObjectId>');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\nMake sure the server is running: npm run dev');
  }
}

// Run tests
testAPI();
