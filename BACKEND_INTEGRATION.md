# Backend Integration Guide

## 🚀 Backend Setup Complete!

Your KLH Smart Campus Hub now has a fully functional backend API server that connects to the frontend.

## Architecture Overview

```
Frontend (React + Vite)          Backend (Express.js)
Port: 3000                       Port: 5000
├── services/api.ts     <--->   ├── server.js
├── contexts/           <--->   ├── In-memory data storage
└── components/         <--->   └── RESTful API endpoints
```

## What's Been Connected

### ✅ Authentication System
- **Login**: `POST /api/auth/login`
- **Signup**: `POST /api/auth/signup`
- Supports role-based access (Student, Faculty, Admin)
- Test credentials:
  - Admin: `admin@klh.edu / admin123`
  - Faculty: `faculty@klh.edu / faculty123`
  - Student: `student@klh.edu / student123`

### ✅ Lost & Found Management
- **GET** `/api/lost-items` - Fetch all lost items
- **POST** `/api/lost-items` - Report a lost item
- **PATCH** `/api/lost-items/:id` - Update item status
- **DELETE** `/api/lost-items/:id` - Remove item
- **GET** `/api/found-items` - Fetch all found items
- **POST** `/api/found-items` - Report a found item
- **PATCH** `/api/found-items/:id` - Update item status
- **DELETE** `/api/found-items/:id` - Remove item

### ✅ Event Management
- **GET** `/api/events` - Fetch all events
- **POST** `/api/events` - Create new event (Faculty/Admin only)
- **PATCH** `/api/events/:id` - Update event
- **DELETE** `/api/events/:id` - Delete event

### ✅ Feedback System
- **GET** `/api/feedback` - Fetch all feedback
- **POST** `/api/feedback` - Submit new feedback
- **PATCH** `/api/feedback/:id` - Update feedback status

### ✅ Clubs System
- **GET** `/api/clubs` - Fetch all clubs
- **POST** `/api/clubs/:id/join` - Join a club
- **POST** `/api/clubs/:id/leave` - Leave a club

### ✅ Announcements
- **GET** `/api/announcements` - Fetch all announcements
- **POST** `/api/announcements` - Create announcement (Admin only)

## How to Run

### Start Backend (Terminal 1)
```powershell
cd backend
npm install
npm start
```
Backend runs on: http://localhost:5000

### Start Frontend (Terminal 2)
```powershell
npm install
npm run dev
```
Frontend runs on: http://localhost:3000

## Environment Configuration

The frontend automatically connects to the backend via `.env`:
```
VITE_API_BASE=http://localhost:5000
```

### How It Works
- **With Backend**: Frontend calls `http://localhost:5000/api/*` endpoints
- **Without Backend**: Frontend falls back to localStorage mock data
- **Smart Fallback**: If backend fails, frontend gracefully uses local data

## Testing the Connection

### 1. Test Backend Health
```powershell
curl http://localhost:5000/api/health
```
Should return: `{"status":"ok","message":"Backend is running!"}`

### 2. Test Events API
```powershell
curl http://localhost:5000/api/events
```
Should return: JSON array of events

### 3. Test Frontend Connection
1. Open http://localhost:3000
2. Open browser DevTools (F12)
3. Check Console - should see API calls to `localhost:5000`
4. Check Network tab - should see requests to `/api/*`

## Data Flow Example

### Reporting a Lost Item:
```
1. User fills form in ReportItemModal.tsx
2. Calls addLostItem() from services/api.ts
3. api.ts sends POST to http://localhost:5000/api/lost-items
4. Backend server.js receives request
5. Adds item to in-memory storage
6. Returns new item with ID
7. Frontend updates UI with toast notification
8. Lost items list refreshes automatically
```

## Current Status

### ✅ Working Features
- Role-based authentication
- Lost & Found CRUD operations
- Event creation and management
- Feedback submission
- Club membership
- Toast notifications
- Persistent data during backend session

### 🔄 In Progress
- Real-time WebSocket updates
- Admin dashboard for moderation
- Chatbot integration

### 📝 Next Steps
1. Add database (MongoDB/PostgreSQL) for persistent storage
2. Implement JWT authentication tokens
3. Add WebSocket for real-time notifications
4. Deploy backend to Render
5. Configure CORS for production

## Troubleshooting

### Backend Won't Start
- **Error**: Port 5000 in use
- **Solution**: Backend is already running, or use different port
- **Check**: `netstat -ano | findstr :5000`

### Frontend Can't Connect
- **Check**: `.env` file has `VITE_API_BASE=http://localhost:5000`
- **Restart**: Frontend after changing .env
- **Verify**: Backend is running on port 5000

### CORS Errors
- Backend already has CORS enabled: `app.use(cors())`
- Should work for localhost development
- For production, configure specific origins

## API Request Examples

### Login
```javascript
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "student@klh.edu",
  "password": "student123"
}
```

### Create Event
```javascript
POST http://localhost:5000/api/events
Content-Type: application/json

{
  "title": "Hackathon 2024",
  "category": "Tech",
  "date": "2024-12-15",
  "image": "https://example.com/image.jpg",
  "description": "24-hour coding challenge",
  "createdBy": "faculty@klh.edu"
}
```

### Report Lost Item
```javascript
POST http://localhost:5000/api/lost-items
Content-Type: application/json

{
  "name": "Blue Backpack",
  "description": "Contains laptop and books",
  "date": "2024-10-25",
  "reportedBy": "student@klh.edu"
}
```

## Production Deployment

### Backend on Render
1. Push code to GitHub
2. Create new Web Service on Render
3. Set build command: `cd backend && npm install`
4. Set start command: `npm start`
5. Add environment variable: `PORT=10000`

### Frontend on Render
1. Create static site on Render
2. Set build command: `npm install && npm run build`
3. Set publish directory: `dist`
4. Add environment variable: `VITE_API_BASE=https://your-backend.onrender.com`

---

**Status**: ✅ Backend fully connected and operational
**Last Updated**: October 25, 2025
