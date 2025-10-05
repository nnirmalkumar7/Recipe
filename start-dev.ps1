# Recipe Management System - Development Server Startup Script (PowerShell)
Write-Host "🚀 Starting Recipe Management System Development Environment..." -ForegroundColor Green

# Function to check if a port is available
function Test-Port {
    param([int]$Port)

    try {
        $listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $Port)
        $listener.Start()
        $listener.Stop()
        return $true
    }
    catch {
        return $false
    }
}

# Check required ports
Write-Host "🔍 Checking port availability..." -ForegroundColor Yellow
$ports = @(3000, 3001, 3002, 8000, 8001, 8002, 8003)
foreach ($port in $ports) {
    if (!(Test-Port -Port $port)) {
        Write-Host "❌ Port $port is already in use. Please free it up before continuing." -ForegroundColor Red
        exit 1
    }
}

Write-Host "✅ All ports available" -ForegroundColor Green

# Start backend services
Write-Host "🔧 Starting backend services..." -ForegroundColor Cyan

# Start API Gateway
Write-Host "📡 Starting API Gateway (port 8000)..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-Command", "cd backend\api-gateway; npm run dev" -WindowStyle Minimized

# Wait a moment for gateway to start
Start-Sleep -Seconds 3

# Start Recipe Service
Write-Host "📝 Starting Recipe Service (port 8001)..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-Command", "cd backend\services\recipe-service; npm run dev" -WindowStyle Minimized

# Start Auth Service
Write-Host "🔐 Starting Auth Service (port 8002)..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-Command", "cd backend\services\auth-service; npm run dev" -WindowStyle Minimized

# Start Workflow Service
Write-Host "📊 Starting Workflow Service (port 8003)..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-Command", "cd backend\services\workflow-service; npm run dev" -WindowStyle Minimized

# Wait for backend services to initialize
Write-Host "⏳ Waiting for backend services to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 8

# Start frontend applications
Write-Host "🎨 Starting frontend applications..." -ForegroundColor Cyan

# Start Customer App
Write-Host "🛍️ Starting Customer App (port 3011)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-Command", "cd apps\customer-app; npm run dev" -WindowStyle Minimized

# Start Creator Dashboard
Write-Host "👨‍🍳 Starting Creator Dashboard (port 3012)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-Command", "cd apps\creator-dashboard; npm run dev" -WindowStyle Minimized

# Start Admin Panel
Write-Host "👨‍💼 Starting Admin Panel (port 3001)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-Command", "cd apps\admin-panel; npm run dev" -WindowStyle Minimized

# Start Home Application
Write-Host "🏠 Starting Home Application (port 3010)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-Command", "cd apps\home; npm run dev" -WindowStyle Minimized

# Wait for frontend apps to start
Start-Sleep -Seconds 8

Write-Host ""
Write-Host "🎉 Recipe Management System is now running!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Frontend Applications:" -ForegroundColor White
Write-Host "   🏠  Home Application: http://localhost:3010" -ForegroundColor Cyan
Write-Host "   🛍️  Customer App:     http://localhost:3011" -ForegroundColor Cyan
Write-Host "   👨‍🍳 Creator Dashboard: http://localhost:3012" -ForegroundColor Cyan
Write-Host "   👨‍💼 Admin Panel:      http://localhost:3001" -ForegroundColor Cyan
Write-Host ""
Write-Host "🔧 Backend Services:" -ForegroundColor White
Write-Host "   📡 API Gateway:       http://localhost:8000" -ForegroundColor Yellow
Write-Host "   📝 Recipe Service:    http://localhost:8001" -ForegroundColor Yellow
Write-Host "   🔐 Auth Service:      http://localhost:8002" -ForegroundColor Yellow
Write-Host "   📊 Workflow Service:  http://localhost:8003" -ForegroundColor Yellow
Write-Host ""
Write-Host "🩺 Health Check:        http://localhost:8000/health" -ForegroundColor Green
Write-Host ""
Write-Host "Press Ctrl+C to stop monitoring (services will continue running in background)" -ForegroundColor Red
Write-Host "To stop all services, close all PowerShell windows or use Task Manager" -ForegroundColor Red

# Keep script running
try {
    while ($true) {
        Start-Sleep -Seconds 1
    }
}
catch {
    Write-Host "🛑 Monitoring stopped" -ForegroundColor Red
}