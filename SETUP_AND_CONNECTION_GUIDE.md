# 🎓 KLH Smart Campus Hub - Full Stack Implementation

## 🚀 Complete Project Setup & Connection Guide

This project is a **fully dynamic Smart Campus Ecosystem** with React frontend and Node.js/Express backend, implementing all features from the problem statement.

---

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [Testing the Connection](#testing-the-connection)
- [API Documentation](#api-documentation)
- [Demo Users](#demo-users)
- [Deployment](#deployment)

---

## ✨ Features Implemented

### Core Features (Problem Statement Requirements)
✅ **Role-Based Authentication**
- Student, Faculty, and Admin roles
- Role selection during signup
- Protected routes based on permissions

✅ **Lost & Found Management**
- Report lost/found items with detailed forms
- Real-time status updates
- User-specific item tracking

✅ **Event Management**
- Create events (Faculty/Admin only)
- Category filtering (Tech, Cultural, Sports, etc.)
- Upcoming/Past event tracking
- Image uploads and descriptions

✅ **Feedback & Grievance System**
- Submit feedback with categories
- Status tracking (Submitted, In Review, Resolved)
- Admin dashboard for review

✅ **Club Dashboards**
- View all campus clubs
- Member count tracking
- Club information display

✅ **Real-Time Updates**
- Toast notifications for user actions
- Immediate UI updates on data changes
- Backend persistence with in-memory storage

✅ **Intuitive UI/UX**
- Modern dark theme design
- Smooth animations and transitions
- Responsive for all devices
- Loading states and error handling

---

## 🛠 Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **TailwindCSS** - Styling
- **Context API** - State management

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **In-Memory Storage** - Data persistence (easily replaceable with MongoDB)
- **CORS** - Cross-origin resource sharing

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Two terminal windows

### 1. Install Dependencies

**Frontend:**
\`\`\`bash
npm install
\`\`\`

**Backend:**
\`\`\`bash
cd backend
npm install
cd ..
\`\`\`

### 2. Start Backend Server
\`\`\`bash
cd backend
npm start
\`\`\`

✅ Backend will start on **http://localhost:5000**

### 3. Start Frontend Dev Server
In a new terminal:
\`\`\`bash
npm run dev
\`\`\`

✅ Frontend will start on **http://localhost:3000**

### 4. Open in Browser
Navigate to **http://localhost:3000**

---

## 🔧 Backend Setup

### File Structure
\`\`\`
backend/
├── server.js          # Main server file
├── package.json       # Dependencies
└── README.md         # Backend documentation
\`\`\`

### Environment Variables (Optional)
Create `backend/.env`:
\`\`\`env
PORT=5000
NODE_ENV=development
\`\`\`

### Available Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

#### Lost & Found
- `GET /api/lost-items` - Get all lost items
- `POST /api/lost-items` - Report lost item
- `PATCH /api/lost-items/:id` - Update item status
- `GET /api/found-items` - Get all found items
- `POST /api/found-items` - Report found item
- `PATCH /api/found-items/:id` - Update item status

#### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create new event (Faculty/Admin)
- `PATCH /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

#### Feedback
- `GET /api/feedback` - Get all feedback
- `POST /api/feedback` - Submit feedback
- `PATCH /api/feedback/:id` - Update feedback status (Admin)

#### Clubs
- `GET /api/clubs` - Get all clubs
- `POST /api/clubs` - Create new club (Admin)

#### Health Check
- `GET /api/health` - Server health status

---

## 💻 Frontend Setup

### File Structure
\`\`\`
src/
├── components/          # Reusable UI components
│   ├── AuthModal.tsx
│   ├── Header.tsx
│   ├── ReportItemModal.tsx
│   └── CreateEventModal.tsx
├── contexts/           # React Context providers
│   ├── AuthContext.tsx
│   └── ToastContext.tsx
├── services/           # API integration
│   ├── api.ts
│   └── mockData.ts
├── pages/              # Page components
│   ├── HomePage.tsx
│   ├── LostAndFoundPage.tsx
│   ├── EventsPage.tsx
│   ├── FeedbackPage.tsx
│   └── ClubsPage.tsx
└── App.tsx            # Main app component
\`\`\`

### Environment Variables
Create `.env` in project root:
\`\`\`env
# Backend API URL
VITE_API_BASE=http://localhost:5000
\`\`\`

**Note:** If `VITE_API_BASE` is not set or backend is offline, the frontend will automatically use mock data from localStorage.

---

## 🧪 Testing the Connection

### Method 1: Through UI

1. **Test Authentication:**
   - Click "Sign Up" button
   - Create account: `test@klh.edu` / `password` / `Student` role
   - Should see success toast
   - User menu appears in header

2. **Test Lost & Found:**
   - Navigate to Lost & Found page
   - Click "Report Lost Item"
   - Fill form and submit
   - Item should appear in the list immediately

3. **Test Events (Faculty/Admin only):**
   - Log out and login as Faculty: `faculty@klh.edu` / `faculty123`
   - Navigate to Events page
   - Click "Create Event"
   - Fill form and submit
   - Event should appear in upcoming events

### Method 2: API Testing with cURL

**Health Check:**
\`\`\`bash
curl http://localhost:5000/api/health
\`\`\`

**Login:**
\`\`\`bash
curl -X POST http://localhost:5000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"student@klh.edu","password":"student123"}'
\`\`\`

**Get Events:**
\`\`\`bash
curl http://localhost:5000/api/events
\`\`\`

**Create Event:**
\`\`\`bash
curl -X POST http://localhost:5000/api/events \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Test Event",
    "category": "Tech",
    "date": "2025-12-01",
    "description": "Test event description"
  }'
\`\`\`

### Method 3: Browser Console

Open browser console (F12) and run:
\`\`\`javascript
// Test backend connection
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(data => console.log('Backend Status:', data));

// Test event fetching
fetch('http://localhost:5000/api/events')
  .then(r => r.json())
  .then(data => console.log('Events:', data));
\`\`\`

---

## 👥 Demo Users

The backend comes with 3 pre-configured demo users:

| Role | Email | Password | Permissions |
|------|-------|----------|-------------|
| **Admin** | admin@klh.edu | admin123 | Full access to all features |
| **Faculty** | faculty@klh.edu | faculty123 | Create events, manage content |
| **Student** | student@klh.edu | student123 | Basic features, submit items/feedback |

---

## 📡 API Documentation

### Authentication Flow

**Login Request:**
\`\`\`json
POST /api/auth/login
{
  "email": "student@klh.edu",
  "password": "student123"
}
\`\`\`

**Login Response:**
\`\`\`json
{
  "success": true,
  "message": "Login successful!",
  "user": {
    "id": "3",
    "email": "student@klh.edu",
    "name": "Jane Doe",
    "role": "student"
  },
  "token": "3"
}
\`\`\`

**Signup Request:**
\`\`\`json
POST /api/auth/signup
{
  "email": "newuser@klh.edu",
  "password": "securepass",
  "name": "New User",
  "role": "student"
}
\`\`\`

### Lost & Found

**Report Lost Item:**
\`\`\`json
POST /api/lost-items
{
  "name": "iPhone 13 Pro",
  "description": "Blue case, last seen near library",
  "date": "2025-10-25"
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": 3,
  "name": "iPhone 13 Pro",
  "description": "Blue case, last seen near library",
  "date": "2025-10-25",
  "status": "Reported",
  "reportedBy": "3"
}
\`\`\`

### Events

**Create Event:**
\`\`\`json
POST /api/events
{
  "title": "AI/ML Workshop",
  "category": "Tech",
  "date": "2025-11-15",
  "image": "https://example.com/image.jpg",
  "description": "Hands-on AI workshop"
}
\`\`\`

### Feedback

**Submit Feedback:**
\`\`\`json
POST /api/feedback
{
  "title": "Library Hours Extension",
  "description": "Please extend library hours until 10 PM",
  "category": "Facilities"
}
\`\`\`

---

## 🌐 Deployment

### Deploy to Render (Free)

#### Backend Deployment

1. Push code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click "New +" → "Web Service"
4. Connect your GitHub repo
5. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
6. Add environment variable: `PORT=5000`
7. Click "Create Web Service"
8. Note your backend URL: `https://your-app.onrender.com`

#### Frontend Deployment

1. Update `.env`:
   \`\`\`env
   VITE_API_BASE=https://your-backend.onrender.com
   \`\`\`
2. Build frontend:
   \`\`\`bash
   npm run build
   \`\`\`
3. Deploy `dist/` folder to:
   - **Render Static Site**
   - **Netlify**
   - **Vercel**
   - **GitHub Pages**

### Alternative: Single Deployment (Backend serves Frontend)

Update `backend/server.js`:
\`\`\`javascript
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Serve static files from frontend build
app.use(express.static(path.join(__dirname, '../dist')));

// Handle React routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});
\`\`\`

Build and deploy together:
\`\`\`bash
npm run build
cd backend
npm start
\`\`\`

---

## 🔧 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Run: `lsof -i :5000` (Mac/Linux) or `netstat -ano | findstr :5000` (Windows)
- Kill process or change port in backend

### Frontend can't connect to backend
- Verify backend is running: `curl http://localhost:5000/api/health`
- Check `.env` file has correct `VITE_API_BASE`
- Restart frontend dev server after changing `.env`
- Check browser console for CORS errors

### CORS errors
- Backend already has CORS enabled
- If using custom domain, update CORS in `server.js`:
\`\`\`javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com'
}));
\`\`\`

### Data not persisting
- Current backend uses in-memory storage
- Data resets on server restart
- To persist data, integrate MongoDB:
  1. Install mongoose: `npm install mongoose`
  2. Create models for each entity
  3. Replace in-memory arrays with MongoDB queries

---

## 📝 Next Steps

### Remaining Features (Optional Enhancements)

1. **Gemini Chatbot Integration**
   - Set up Gemini API key
   - Create chatbot component
   - Implement FAQs and navigation help

2. **Admin Dashboard**
   - Build admin panel for content moderation
   - Add analytics and user management
   - Implement role-based route protection

3. **Additional Features**
   - Campus announcements system
   - Polls and surveys
   - Resource sharing (notes, links)
   - Notification center with real-time updates

4. **Database Integration**
   - Set up MongoDB Atlas
   - Create Mongoose schemas
   - Implement data persistence

5. **Enhanced Security**
   - Implement JWT authentication
   - Add password hashing with bcrypt
   - Set up rate limiting
   - Add input validation with Joi/Zod

---

## 📄 License

MIT License - Feel free to use this project for educational purposes.

---

## 🤝 Contributing

This is a hackathon project. Feel free to fork and enhance!

---

## 📞 Support

For issues or questions, check:
- Browser console for frontend errors
- Terminal output for backend errors
- Network tab in DevTools for API calls

---

**Built with ❤️ for KLH University Smart Campus Initiative**
