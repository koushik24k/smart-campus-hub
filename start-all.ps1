# Quick Start Script for Windows PowerShell
# Run both frontend and backend servers

Write-Host "🚀 Starting KLH Smart Campus Hub..." -ForegroundColor Cyan
Write-Host ""

# Start backend in a new window
Write-Host "📡 Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; npm start"

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start frontend in a new window
Write-Host "💻 Starting Frontend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run dev"

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Access your application:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   Backend:  http://localhost:5000" -ForegroundColor White
Write-Host ""
Write-Host "🔑 Demo Users:" -ForegroundColor Cyan
Write-Host "   Admin:   admin@klh.edu / admin123" -ForegroundColor White
Write-Host "   Faculty: faculty@klh.edu / faculty123" -ForegroundColor White
Write-Host "   Student: student@klh.edu / student123" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to exit this window (servers will keep running)..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
