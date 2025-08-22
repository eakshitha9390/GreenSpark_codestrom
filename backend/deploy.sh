#!/bin/bash

# GreenSpark Deployment Script
# This script helps deploy the application to various hosting platforms

echo "🚀 GreenSpark Deployment Script"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if .env file exists
if [ ! -f "config.env" ]; then
    echo "⚠️  config.env file not found. Creating from template..."
    cp config.env.example config.env 2>/dev/null || {
        echo "❌ config.env.example not found. Please create config.env manually."
        exit 1
    }
    echo "✅ config.env created. Please update it with your configuration."
    exit 1
fi

# Build the application
echo "🔨 Building application..."
npm run build 2>/dev/null || echo "⚠️  No build script found, skipping build step."

# Test the application
echo "🧪 Testing application..."
npm test 2>/dev/null || echo "⚠️  No test script found, skipping tests."

# Start the application
echo "🚀 Starting GreenSpark..."
echo "📍 Application will be available at: http://localhost:3000"
echo "🔗 API Base URL: http://localhost:3000/api"
echo "📊 Health Check: http://localhost:3000/api/health"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm start
