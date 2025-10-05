#!/bin/bash

# Recipe Management System - Development Server Startup Script
echo "🚀 Starting Recipe Management System Development Environment..."

# Function to check if a port is available
check_port() {
    local port=$1
    if netstat -an | grep -q ":$port.*LISTEN"; then
        echo "⚠️  Port $port is already in use"
        return 1
    fi
    return 0
}

# Check required ports
echo "🔍 Checking port availability..."
PORTS=(3000 3001 3002 8000 8001 8002 8003)
for port in "${PORTS[@]}"; do
    if ! check_port $port; then
        echo "❌ Please free up port $port before continuing"
        exit 1
    fi
done

echo "✅ All ports available"

# Start backend services
echo "🔧 Starting backend services..."

# Start API Gateway
echo "📡 Starting API Gateway (port 8000)..."
cd backend/api-gateway && npm run dev &
GATEWAY_PID=$!

# Wait a moment for gateway to start
sleep 2

# Start Recipe Service
echo "📝 Starting Recipe Service (port 8001)..."
cd ../services/recipe-service && npm run dev &
RECIPE_PID=$!

# Start Auth Service
echo "🔐 Starting Auth Service (port 8002)..."
cd ../auth-service && npm run dev &
AUTH_PID=$!

# Start Workflow Service
echo "📊 Starting Workflow Service (port 8003)..."
cd ../workflow-service && npm run dev &
WORKFLOW_PID=$!

# Wait for backend services to initialize
echo "⏳ Waiting for backend services to initialize..."
sleep 5

# Start frontend applications
echo "🎨 Starting frontend applications..."

# Start Customer App
echo "🛍️  Starting Customer App (port 3000)..."
cd ../../../apps/customer-app && npm run dev &
CUSTOMER_PID=$!

# Start Creator Dashboard
echo "👨‍🍳 Starting Creator Dashboard (port 3001)..."
cd ../creator-dashboard && npm run dev &
CREATOR_PID=$!

# Start Admin Panel
echo "👨‍💼 Starting Admin Panel (port 3002)..."
cd ../admin-panel && npm run dev &
ADMIN_PID=$!

# Wait for frontend apps to start
sleep 5

echo ""
echo "🎉 Recipe Management System is now running!"
echo ""
echo "📱 Frontend Applications:"
echo "   🛍️  Customer App:     http://localhost:3000"
echo "   👨‍🍳 Creator Dashboard: http://localhost:3001"
echo "   👨‍💼 Admin Panel:      http://localhost:3002"
echo ""
echo "🔧 Backend Services:"
echo "   📡 API Gateway:       http://localhost:8000"
echo "   📝 Recipe Service:    http://localhost:8001"
echo "   🔐 Auth Service:      http://localhost:8002"
echo "   📊 Workflow Service:  http://localhost:8003"
echo ""
echo "🩺 Health Check:        http://localhost:8000/health"
echo ""
echo "Press Ctrl+C to stop all services..."

# Cleanup function
cleanup() {
    echo ""
    echo "🛑 Shutting down all services..."
    kill $GATEWAY_PID $RECIPE_PID $AUTH_PID $WORKFLOW_PID $CUSTOMER_PID $CREATOR_PID $ADMIN_PID 2>/dev/null
    echo "✅ All services stopped"
    exit 0
}

# Set up signal trap
trap cleanup SIGINT SIGTERM

# Wait indefinitely
wait