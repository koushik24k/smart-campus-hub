# College Campus Connect - Backend API

Express.js backend server for the College Campus Connect application.

## 🚀 Running the Backend

```bash
# Install dependencies
npm install

# Start the server
npm start
```

The server will run on **http://localhost:5000**

## 📡 API Endpoints

### Lost & Found
- `GET /api/lost-items` - Get all lost items
- `POST /api/lost-items` - Report a lost item
- `GET /api/found-items` - Get all found items
- `POST /api/found-items` - Report a found item

### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create a new event

### Feedback
- `GET /api/feedback` - Get all feedback submissions
- `POST /api/feedback` - Submit new feedback

### Clubs
- `GET /api/clubs` - Get all clubs

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User signup

### Health Check
- `GET /api/health` - Check if server is running

## 🔧 Configuration

The backend uses in-memory storage (no database required for demo).
Data will reset when the server restarts.

## 🌐 CORS

CORS is enabled for all origins to allow frontend connections.

## 📝 Test Credentials

- **Email**: user@klh.edu
- **Password**: password123
