# 🎓 KLH Smart Campus Hub

A comprehensive, dynamic campus management platform built with React, TypeScript, and Express.js. This all-in-one digital companion connects, empowers, and simplifies campus life at KLH University.

## ✨ Core Features

### 🔐 Role-Based Authentication System
- **Three User Roles**: Student, Faculty, Admin
- **Secure Login/Signup** with role selection
- **Persistent Sessions** using localStorage
- **Access Control**: Different permissions based on roles
- Test accounts:
  - Admin: `admin@klh.edu / admin123`
  - Faculty: `faculty@klh.edu / faculty123`
  - Student: `student@klh.edu / student123`

### 📦 Lost & Found Management
- **Report Lost Items**: Students can report missing items with detailed descriptions
- **Report Found Items**: Help reunite items with owners
- **Status Tracking**: Reported, Available, Claimed
- **Real-time Updates**: Instant synchronization with backend
- **Search & Filter**: Find items quickly

### 📅 Event Management System
- **Create Events**: Faculty and Admin can create campus events
- **Category Filtering**: Tech, Cultural, Sports, Academic, Social
- **Status Management**: Upcoming vs Past events
- **Beautiful UI**: Card-based layout with event images
- **Event Details**: Title, date, category, description, and more

### 💬 Feedback & Grievance System
- **Submit Feedback**: Students can submit feedback with categories
- **Status Tracking**: Submitted, In Review, Resolved
- **Admin Moderation**: Faculty/Admin can review and update status
- **Categories**: Infrastructure, Food, Academics, etc.

### 🎯 Clubs & Student Organizations
- **Club Directory**: Browse all student clubs
- **Join/Leave Clubs**: Easy membership management
- **Member Count**: Real-time member statistics
- **Club Details**: Description, tagline, logo

### 📢 Announcements System
- **Campus-wide Announcements**: Important updates and notices
- **Priority Levels**: High, Medium, Low
- **Admin Control**: Only admins can create announcements

### 🔔 Toast Notification System
- **Real-time Feedback**: Success, error, warning, info toasts
- **Auto-dismiss**: Customizable duration
- **Smooth Animations**: Slide-in effects
- **User-friendly**: Clear action confirmations

### 🎨 Modern UI/UX
- **Responsive Design**: Works on desktop, tablet, mobile
- **Dark Theme**: Easy on the eyes
- **Smooth Animations**: Fade-in, slide-in, hover effects
- **Loading States**: Spinners and skeleton loaders
- **Intuitive Navigation**: Easy to use interface

## 🏗️ Architecture

```
Frontend (React + Vite)          Backend (Express.js)
Port: 3000                       Port: 5000
├── React 19                     ├── Express.js
├── TypeScript                   ├── CORS enabled
├── Tailwind CSS                 ├── REST API
├── Context API (Auth/Toast)     ├── In-memory storage
└── services/api.ts  <--->       └── 30+ endpoints
```

## 🚀 Quick Start

**Prerequisites:** Node.js (v16 or higher)

### 1. Clone & Install Frontend
```bash
npm install
```

### 2. Install Backend
```bash
cd backend
npm install
cd ..
```

### 3. Start Backend Server (Terminal 1)
```bash
cd backend
npm start
```
✅ Backend runs on: **http://localhost:5000**

### 4. Start Frontend (Terminal 2)
```bash
npm run dev
```
✅ Frontend runs on: **http://localhost:3000**

### 5. Open in Browser
Visit: **http://localhost:3000**

## � API Endpoints

See [BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md) for complete API documentation.

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Lost & Found
- `GET /api/lost-items` - Fetch lost items
- `POST /api/lost-items` - Report lost item
- `GET /api/found-items` - Fetch found items
- `POST /api/found-items` - Report found item

### Events
- `GET /api/events` - Fetch all events
- `POST /api/events` - Create event (Faculty/Admin)

### Feedback
- `GET /api/feedback` - Fetch all feedback
- `POST /api/feedback` - Submit feedback

### Clubs
- `GET /api/clubs` - Fetch all clubs
- `POST /api/clubs/:id/join` - Join club
- `POST /api/clubs/:id/leave` - Leave club

### Announcements
- `GET /api/announcements` - Fetch announcements
- `POST /api/announcements` - Create announcement (Admin)

## 📄 Pages & Routes

- **Home** (`/`) - Hero, features, dashboard preview
- **Events** (`/events`) - Browse and create events
- **Clubs** (`/clubs`) - Explore student clubs
- **Lost & Found** (`/lost-and-found`) - Report items
- **Feedback** (`/feedback`) - Submit feedback

## 🔐 Test Credentials

- **Email**: user@klh.edu
- **Password**: password123

## 🛠️ Tech Stack

### Frontend
- React 19 + TypeScript
- React Router DOM
- Vite
- TailwindCSS

### Backend
- Node.js + Express
- CORS enabled
- In-memory data storage

## 📚 Documentation

- [MULTI_PAGE_GUIDE.md](MULTI_PAGE_GUIDE.md) - Complete feature guide
- [QUICK_START.md](QUICK_START.md) - Quick reference
- [PROJECT_SETUP.md](PROJECT_SETUP.md) - Detailed setup
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Fix issues

## 🎯 Key Features

✅ Multi-page routing with clean URLs  
✅ Real-time search and filtering  
✅ Form validation with character counters  
✅ Toast notifications  
✅ Skeleton loaders  
✅ Responsive design  
✅ Backend API integration  
✅ Authentication system  

## 📝 License

MIT License
