#!/usr/bin/env node

// Simple test script to verify the setup
const http = require('http');

console.log('🔍 Testing AI Agent Setup...\n');

// Test backend
const backendReq = http.request({
  hostname: 'localhost',
  port: 3001,
  path: '/api/chat',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  }
}, (res) => {
  console.log('✅ Backend server is running on port 3001');
  console.log('📡 Status:', res.statusCode);

  res.on('data', (chunk) => {
    const response = JSON.parse(chunk.toString());
    console.log('💬 Sample response:', response.response.substring(0, 50) + '...');
  });

  // Test frontend (just check if port is open)
  setTimeout(() => {
    const frontendReq = http.request({
      hostname: 'localhost',
      port: 3000,
      path: '/',
      method: 'GET'
    }, (res) => {
      console.log('\n✅ Frontend server is running on port 3000');
      console.log('\n🎉 Both servers are running successfully!');
      console.log('\n🌐 Open http://localhost:3000 in your browser to use the app');
      process.exit(0);
    });

    frontendReq.on('error', () => {
      console.log('\n❌ Frontend server is NOT running on port 3000');
      console.log('💡 Make sure to run: cd frontend && npm run dev');
      process.exit(1);
    });

    frontendReq.end();
  }, 1000);
});

backendReq.on('error', () => {
  console.log('❌ Backend server is NOT running on port 3001');
  console.log('💡 Make sure to run: cd backend && npm start');
  process.exit(1);
});

backendReq.write(JSON.stringify({ message: 'test' }));
backendReq.end();