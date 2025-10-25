import express from 'express';
import cors from 'cors';
import crypto from 'crypto';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data storage
let users = [
  { 
    id: '1', 
    email: 'admin@klh.edu.in', 
    password: 'admin123', // In production, use bcrypt hashing
    name: 'Admin User', 
    role: 'admin' 
  },
  { 
    id: '2', 
    email: 'faculty@klh.edu.in', 
    password: 'faculty123', 
    name: 'Dr. John Smith', 
    role: 'faculty' 
  },
  { 
    id: '3', 
    email: 'student@klh.edu.in', 
    password: 'student123', 
    name: 'Jane Doe', 
    role: 'student' 
  }
];

let lostItems = [
  { id: 1, name: 'Blue Backpack', description: 'Contains textbooks', date: '2024-01-15', status: 'Reported', reportedBy: '3' },
  { id: 2, name: 'iPhone 13', description: 'Black case with stickers', date: '2024-01-14', status: 'Reported', reportedBy: '3' }
];

let foundItems = [
  { id: 1, name: 'Laptop Charger', description: 'HP charger found in library', date: '2024-01-16', status: 'Available', reportedBy: '3' },
  { id: 2, name: 'Student ID Card', description: 'Found near cafeteria', date: '2024-01-15', status: 'Available', reportedBy: '2' }
];

let events = [
  { id: 1, title: 'Tech Fest 2024', category: 'Tech', date: '2025-02-20', status: 'upcoming', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400', createdBy: '2', description: 'Annual technology festival' },
  { id: 2, title: 'Annual Sports Day', category: 'Sports', date: '2025-03-15', status: 'upcoming', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400', createdBy: '1', description: 'University sports competition' },
  { id: 3, title: 'Cultural Night', category: 'Cultural', date: '2024-01-10', status: 'past', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400', createdBy: '2', description: 'Cultural performance evening' }
];

let feedbackSubmissions = [
  { id: 1, title: 'Improve WiFi Speed', date: '2024-01-10', status: 'In Review', description: 'WiFi is very slow in Block C', category: 'Infrastructure', submittedBy: '3' },
  { id: 2, title: 'More Parking Space', date: '2024-01-08', status: 'Submitted', description: 'Need more parking for students', category: 'Facilities', submittedBy: '3' }
];

let clubs = [
  { id: 1, name: 'Coding Club', tagline: 'Learn. Code. Innovate.', members: 150, logo: '💻', description: 'For coding enthusiasts' },
  { id: 2, name: 'Drama Society', tagline: 'Express through art', members: 80, logo: '🎭', description: 'Theater and performing arts' },
  { id: 3, name: 'Sports Club', tagline: 'Stay fit, stay strong', members: 200, logo: '⚽', description: 'All sports activities' }
];

// Helper function to generate simple ID
const generateId = () => crypto.randomUUID();

// Middleware: Simple auth check (in production, use JWT)
const authenticateUser = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    // In production, verify JWT token here
    req.userId = token; // For demo, we'll pass userId as token
    next();
  } else {
    next(); // Allow anonymous access for now
  }
};

// Middleware: Check if user has required role
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    const user = users.find(u => u.id === req.userId);
    if (!user || !roles.includes(user.role)) {
      return res.status(403).json({ success: false, message: 'Insufficient permissions' });
    }
    req.user = user;
    next();
  };
};

// API Routes

// ===== AUTH ENDPOINTS =====
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }

  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // In production, generate JWT token here
    const token = user.id; // Simplified: using userId as token
    res.json({ 
      success: true, 
      message: 'Login successful!',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      token
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
});

app.post('/api/auth/signup', (req, res) => {
  const { email, password, name, role } = req.body;
  
  if (!email || !password || !name) {
    return res.status(400).json({ success: false, message: 'Email, password, and name required' });
  }
  
  // Only allow @klh.edu.in emails
  if (!email.endsWith('@klh.edu.in')) {
    return res.status(400).json({ success: false, message: 'Only @klh.edu.in email addresses are allowed' });
  }

  // Check if user already exists
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ success: false, message: 'User already exists' });
  }

  const newUser = {
    id: generateId(),
    email,
    password, // In production, hash with bcrypt
    name,
    role: role || 'student'
  };

  users.push(newUser);

  const token = newUser.id;
  res.status(201).json({ 
    success: true, 
    message: 'Signup successful!',
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role
    },
    token
  });
});

// ===== LOST ITEMS ENDPOINTS =====
app.get('/api/lost-items', (req, res) => {
  res.json(lostItems);
});

app.post('/api/lost-items', authenticateUser, (req, res) => {
  const { name, description, date } = req.body;
  
  if (!name || !description) {
    return res.status(400).json({ error: 'Name and description are required' });
  }

  const newItem = {
    id: lostItems.length > 0 ? Math.max(...lostItems.map(i => i.id)) + 1 : 1,
    name,
    description,
    date: date || new Date().toISOString().split('T')[0],
    status: 'Reported',
    reportedBy: req.userId || 'anonymous'
  };
  
  lostItems.unshift(newItem);
  res.status(201).json(newItem);
});

app.patch('/api/lost-items/:id', authenticateUser, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const item = lostItems.find(i => i.id === parseInt(id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  if (status) item.status = status;
  res.json(item);
});

// ===== FOUND ITEMS ENDPOINTS =====
app.get('/api/found-items', (req, res) => {
  res.json(foundItems);
});

app.post('/api/found-items', authenticateUser, (req, res) => {
  const { name, description, date } = req.body;
  
  if (!name || !description) {
    return res.status(400).json({ error: 'Name and description are required' });
  }

  const newItem = {
    id: foundItems.length > 0 ? Math.max(...foundItems.map(i => i.id)) + 1 : 1,
    name,
    description,
    date: date || new Date().toISOString().split('T')[0],
    status: 'Available',
    reportedBy: req.userId || 'anonymous'
  };
  
  foundItems.unshift(newItem);
  res.status(201).json(newItem);
});

app.patch('/api/found-items/:id', authenticateUser, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const item = foundItems.find(i => i.id === parseInt(id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  if (status) item.status = status;
  res.json(item);
});

// ===== EVENTS ENDPOINTS =====
app.get('/api/events', (req, res) => {
  res.json(events);
});

app.post('/api/events', authenticateUser, (req, res) => {
  // Check if user is faculty or admin (simplified check)
  const { title, category, date, image, description } = req.body;
  
  if (!title || !category || !date) {
    return res.status(400).json({ error: 'Title, category, and date are required' });
  }

  const newEvent = {
    id: events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1,
    title,
    category,
    date,
    image: image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
    description: description || '',
    status: new Date(date) > new Date() ? 'upcoming' : 'past',
    createdBy: req.userId || 'anonymous'
  };
  
  events.unshift(newEvent);
  res.status(201).json(newEvent);
});

app.patch('/api/events/:id', authenticateUser, (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const event = events.find(e => e.id === parseInt(id));
  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }
  
  Object.assign(event, updates);
  res.json(event);
});

app.delete('/api/events/:id', authenticateUser, (req, res) => {
  const { id } = req.params;
  const index = events.findIndex(e => e.id === parseInt(id));
  
  if (index === -1) {
    return res.status(404).json({ error: 'Event not found' });
  }
  
  events.splice(index, 1);
  res.json({ success: true, message: 'Event deleted' });
});

// ===== FEEDBACK ENDPOINTS =====
app.get('/api/feedback', (req, res) => {
  res.json(feedbackSubmissions);
});

app.post('/api/feedback', authenticateUser, (req, res) => {
  const { title, description, category } = req.body;
  
  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required' });
  }

  const newFeedback = {
    id: feedbackSubmissions.length > 0 ? Math.max(...feedbackSubmissions.map(f => f.id)) + 1 : 1,
    title,
    description,
    category: category || 'General',
    date: new Date().toISOString().split('T')[0],
    status: 'Submitted',
    submittedBy: req.userId || 'anonymous'
  };
  
  feedbackSubmissions.unshift(newFeedback);
  res.status(201).json(newFeedback);
});

app.patch('/api/feedback/:id', authenticateUser, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const feedback = feedbackSubmissions.find(f => f.id === parseInt(id));
  if (!feedback) {
    return res.status(404).json({ error: 'Feedback not found' });
  }
  
  if (status) feedback.status = status;
  res.json(feedback);
});

// ===== CLUBS ENDPOINTS =====
app.get('/api/clubs', (req, res) => {
  res.json(clubs);
});

app.post('/api/clubs', authenticateUser, (req, res) => {
  const { name, tagline, logo, description } = req.body;
  
  if (!name || !tagline) {
    return res.status(400).json({ error: 'Name and tagline are required' });
  }

  const newClub = {
    id: clubs.length > 0 ? Math.max(...clubs.map(c => c.id)) + 1 : 1,
    name,
    tagline,
    logo: logo || '🎯',
    description: description || '',
    members: 0
  };
  
  clubs.push(newClub);
  res.status(201).json(newClub);
});

// ===== HEALTH CHECK =====
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'KLH Campus Hub Backend is running!',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: ['/api/auth/login', '/api/auth/signup'],
      lostFound: ['/api/lost-items', '/api/found-items'],
      events: ['/api/events'],
      feedback: ['/api/feedback'],
      clubs: ['/api/clubs']
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    success: false, 
    message: 'Internal server error',
    error: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Endpoint not found',
    path: req.path
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 KLH Campus Hub Backend Server`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`� API endpoints available at http://localhost:${PORT}/api/*`);
  console.log(`\n📋 Available Endpoints:`);
  console.log(`   Authentication:`);
  console.log(`     POST /api/auth/login`);
  console.log(`     POST /api/auth/signup`);
  console.log(`   Lost & Found:`);
  console.log(`     GET  /api/lost-items`);
  console.log(`     POST /api/lost-items`);
  console.log(`     GET  /api/found-items`);
  console.log(`     POST /api/found-items`);
  console.log(`   Events:`);
  console.log(`     GET  /api/events`);
  console.log(`     POST /api/events`);
  console.log(`   Feedback:`);
  console.log(`     GET  /api/feedback`);
  console.log(`     POST /api/feedback`);
  console.log(`   Clubs:`);
  console.log(`     GET  /api/clubs`);
  console.log(`     POST /api/clubs`);
  console.log(`   Health:`);
  console.log(`     GET  /api/health`);
  console.log(`\n🔑 Demo Users:`);
  console.log(`   Admin:   admin@klh.edu.in / admin123`);
  console.log(`   Faculty: faculty@klh.edu.in / faculty123`);
  console.log(`   Student: student@klh.edu.in / student123`);
  console.log(``);
});
