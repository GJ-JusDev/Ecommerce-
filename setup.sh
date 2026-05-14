#!/usr/bin/env bash

# Ecommerce Platform - Automatic Setup Script
# This script sets up both frontend and backend

echo "🚀 Starting Ecommerce Platform Setup..."
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Download from: https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✅ Node.js found: $(node --version)${NC}"

# Check if MongoDB is installed or accessible
if command -v mongod &> /dev/null; then
    echo -e "${GREEN}✅ MongoDB found: $(mongod --version)${NC}"
else
    echo -e "${YELLOW}⚠️ MongoDB not found locally${NC}"
    echo "Options:"
    echo "1. Install MongoDB locally: https://docs.mongodb.com/manual/installation/"
    echo "2. Use MongoDB Atlas: https://www.mongodb.com/cloud/atlas"
    echo ""
    read -p "Continue without local MongoDB? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Setup Backend
echo ""
echo -e "${YELLOW}📦 Setting up Backend...${NC}"

cd backend 2>/dev/null || { echo -e "${RED}❌ Backend folder not found${NC}"; exit 1; }

echo "Installing backend dependencies..."
npm install

# Create .env if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo -e "${GREEN}✅ .env created - Please edit with your settings${NC}"
fi

cd ..

# Setup Frontend
echo ""
echo -e "${YELLOW}🎨 Setting up Frontend...${NC}"

cd frontend 2>/dev/null || { echo -e "${RED}❌ Frontend folder not found${NC}"; exit 1; }

echo "Installing frontend dependencies..."
npm install

cd ..

echo ""
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your MongoDB URI"
echo "2. Start backend: cd backend && npm run dev"
echo "3. In another terminal: cd frontend && npm run dev"
echo ""
echo "Frontend will be available at: http://localhost:5173"
echo "Backend will be available at: http://localhost:5000"
