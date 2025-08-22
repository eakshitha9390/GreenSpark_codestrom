// GreenSpark API Test Script
// Run this script to test all API endpoints

const BASE_URL = 'http://localhost:3000/api';

// Test data
const testUser = {
  fullName: 'Test User',
  email: 'test@example.com',
  phoneNumber: '+1234567890',
  password: 'password123',
  confirmPassword: 'password123',
  role: 'farmer'
};

let authToken = '';

// Helper function to make API calls
async function makeRequest(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...(authToken && { 'Authorization': `Bearer ${authToken}` }),
      ...options.headers
    }
  };

  try {
    const response = await fetch(url, { ...defaultOptions, ...options });
    const data = await response.json();
    
    console.log(`✅ ${options.method || 'GET'} ${endpoint} - Status: ${response.status}`);
    if (response.status >= 400) {
      console.log(`❌ Error: ${data.message || 'Unknown error'}`);
    }
    
    return { response, data };
  } catch (error) {
    console.log(`❌ ${options.method || 'GET'} ${endpoint} - Network Error: ${error.message}`);
    return { response: null, data: null };
  }
}

// Test functions
async function testHealthCheck() {
  console.log('\n🏥 Testing Health Check...');
  await makeRequest('/health');
}

async function testUserRegistration() {
  console.log('\n👤 Testing User Registration...');
  const { data } = await makeRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(testUser)
  });
  
  if (data.token) {
    authToken = data.token;
    console.log('✅ Registration successful, token stored');
  }
}

async function testUserLogin() {
  console.log('\n🔐 Testing User Login...');
  const { data } = await makeRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: testUser.email,
      password: testUser.password
    })
  });
  
  if (data.token) {
    authToken = data.token;
    console.log('✅ Login successful, token updated');
  }
}

async function testGetProfile() {
  console.log('\n👤 Testing Get Profile...');
  await makeRequest('/auth/profile');
}

async function testGetCrops() {
  console.log('\n🌾 Testing Get Crops...');
  await makeRequest('/crops');
}

async function testGetInvestments() {
  console.log('\n💰 Testing Get Investments...');
  await makeRequest('/investments');
}

async function testAIChat() {
  console.log('\n🤖 Testing AI Chat...');
  await makeRequest('/chat', {
    method: 'POST',
    body: JSON.stringify({
      message: 'What are the best practices for growing tomatoes?'
    })
  });
}

// Main test runner
async function runTests() {
  console.log('🚀 Starting GreenSpark API Tests...');
  console.log(`📍 Testing against: ${BASE_URL}`);
  
  try {
    await testHealthCheck();
    await testUserRegistration();
    await testUserLogin();
    await testGetProfile();
    await testGetCrops();
    await testGetInvestments();
    await testAIChat();
    
    console.log('\n🎉 All tests completed!');
    console.log('\n📋 Test Summary:');
    console.log('- Health check endpoint');
    console.log('- User registration');
    console.log('- User login');
    console.log('- Profile retrieval');
    console.log('- Crops listing');
    console.log('- Investments listing');
    console.log('- AI chat functionality');
    
  } catch (error) {
    console.error('\n❌ Test suite failed:', error);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = { runTests };
