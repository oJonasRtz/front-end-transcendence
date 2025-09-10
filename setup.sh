#!/bin/bash

echo "🚀 Setting up Transcendence Frontend Project..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18 or higher."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version $NODE_VERSION is too old. Please install Node.js 18 or higher."
    exit 1
fi
echo "✅ Node.js version: $(node -v)"

if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi
echo "✅ npm version: $(npm -v)"
cd front-end
echo "Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies."
    exit 1
fi

echo "🔍 Checking for linting errors..."
npm run lint

echo ""
echo "🎉 Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  cd front-end"
echo "  npm run dev"
echo ""
echo "The application will be available at: http://localhost:5173"
