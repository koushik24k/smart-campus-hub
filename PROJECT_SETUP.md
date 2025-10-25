# 🎓 College Campus Connect - Complete Setup Guide

A modern, dynamic web application for college campus management with React frontend and Express backend.

## 🌟 Features

- **Lost & Found** - Report and track lost/found items
- **Events Management** - Browse upcoming and past campus events
- **Feedback System** - Submit and track feedback
- **Clubs Directory** - Explore campus clubs and organizations
- **Authentication** - User login and signup
- **Real-time Search & Filtering**
- **Toast Notifications**
- **Skeleton Loaders**
- **Smooth Animations**

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)

### 1. Install Frontend Dependencies
```bash
npm install
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

### 3. Start Backend Server
```bash
cd backend
npm start
```
Backend runs on: **http://localhost:5000**

### 4. Start Frontend (in a new terminal)
```bash
npm run dev
```
Frontend runs on: **http://localhost:3000**

### 5. Open in Browser
Visit: **http://localhost:3000**

## 🔧 Configuration

### Frontend (.env)
```env
VITE_API_BASE=http://localhost:5000
```

- Set to backend URL to use real API
- Leave empty to use mock data

## 📡 API Endpoints

All endpoints are prefixed with `/api`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/lost-items | Get lost items |
| POST | /api/lost-items | Report lost item |
| GET | /api/found-items | Get found items |
| POST | /api/found-items | Report found item |
| GET | /api/events | Get all events |
| POST | /api/events | Create event |
| GET | /api/feedback | Get feedback |
| POST | /api/feedback | Submit feedback |
| GET | /api/clubs | Get all clubs |
| POST | /api/auth/login | User login |
| POST | /api/auth/signup | User signup |
| GET | /api/health | Health check |

## 🧪 Test Credentials

**Email**: user@klh.edu  
**Password**: password123

## 🎨 Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- TailwindCSS (via inline styles)
- Context API for state management

### Backend
- Node.js
- Express.js
- CORS enabled
- In-memory data storage

## 📁 Project Structure

```
college-campus-connect--main/
├── backend/                 # Express backend
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── README.md           # Backend docs
├── components/             # React components
├── contexts/               # React contexts
├── services/               # API services
├── App.tsx                 # Main app component
├── index.tsx               # Entry point
├── package.json            # Frontend dependencies
├── .env                    # Environment config
└── vite.config.ts          # Vite configuration
```

## 🌐 Current Status

✅ **Frontend**: Running on http://localhost:3000  
✅ **Backend**: Running on http://localhost:5000  
✅ **Connected**: Frontend is connected to backend API  
✅ **Browser Preview**: Available via IDE

## 🎯 Next Steps

1. **Test the application** - Try all features
2. **Add a database** - Replace in-memory storage with MongoDB/PostgreSQL
3. **Add authentication tokens** - Implement JWT
4. **Deploy** - Host on Vercel (frontend) + Railway/Render (backend)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (frontend)
npx kill-port 3000

# Kill process on port 5000 (backend)
npx kill-port 5000
```

### Frontend Not Connecting to Backend
1. Check backend is running: `curl http://localhost:5000/api/health`
2. Verify `.env` has correct `VITE_API_BASE`
3. Restart frontend after changing `.env`

### CORS Issues
Backend has CORS enabled for all origins. If issues persist, check browser console.

## 📝 Notes

- Backend uses in-memory storage - data resets on restart
- Frontend has fallback to mock data if backend is unavailable
- All animations and interactions work offline with mock data

---

**Enjoy your Campus Connect application! 🚀**
