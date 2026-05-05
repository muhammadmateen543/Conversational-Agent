#!/usr/bin/env node

// Simple test to check if everything is set up correctly
console.log('🔍 Testing AI Agent Pro Setup...\n');

// Check if we're in the right directory
const fs = require('fs');
const path = require('path');

const backendDir = path.join(__dirname, 'backend');
const frontendDir = path.join(__dirname, 'frontend');

console.log('📁 Checking project structure...');

// Check backend
if (fs.existsSync(backendDir)) {
    console.log('✅ Backend directory exists');
    if (fs.existsSync(path.join(backendDir, 'package.json'))) {
        console.log('✅ Backend package.json exists');
        if (fs.existsSync(path.join(backendDir, 'node_modules'))) {
            console.log('✅ Backend node_modules exists');
        } else {
            console.log('❌ Backend dependencies not installed - run: cd backend && npm install');
        }
    } else {
        console.log('❌ Backend package.json missing');
    }
} else {
    console.log('❌ Backend directory missing');
}

// Check frontend
if (fs.existsSync(frontendDir)) {
    console.log('✅ Frontend directory exists');
    if (fs.existsSync(path.join(frontendDir, 'package.json'))) {
        console.log('✅ Frontend package.json exists');
        if (fs.existsSync(path.join(frontendDir, 'node_modules'))) {
            console.log('✅ Frontend node_modules exists');
        } else {
            console.log('❌ Frontend dependencies not installed - run: cd frontend && npm install');
        }
    } else {
        console.log('❌ Frontend package.json missing');
    }
} else {
    console.log('❌ Frontend directory missing');
}

console.log('\n🚀 To start the application:');
console.log('1. Double-click START-PREMIUM.bat (recommended)');
console.log('2. Or use start-simple.bat');
console.log('3. Or manually run:');
console.log('   cd backend && npm start');
console.log('   cd ../frontend && npm run dev');
console.log('4. Open http://localhost:3000\n');

console.log('🎨 Features:');
console.log('✨ World-class glass morphism design');
console.log('🌈 Dynamic gradient backgrounds');
console.log('💎 Premium shadows & lighting');
console.log('🎯 Sophisticated animations');
console.log('📱 Perfect responsive design\n');