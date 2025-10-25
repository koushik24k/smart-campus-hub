import { 
  lostItems as initialLostItems, 
  foundItems as initialFoundItems, 
  events as initialEvents, 
  feedbackSubmissions as initialFeedbackSubmissions, 
  clubs as initialClubs 
} from './mockData';

// --- Type Definitions ---
export interface LostItem { id: number; name: string; description: string; date: string; status: 'Reported' | 'Claimed'; }
export interface FoundItem { id: number; name: string; description: string; date: string; status: 'Available' | 'Claimed'; }
export interface Event { id: number; title: string; category: string; date: string; status: 'upcoming' | 'past'; image: string; }
export interface FeedbackSubmission { id: number; title: string; date: string; status: 'Submitted' | 'In Review' | 'Resolved'; }
export interface Club { id: number; name: string; tagline: string; members: number; logo: string; }

/*
  This file provides two modes of operation:
  1) Remote backend mode: when you set VITE_API_BASE in your Vite env (e.g. .env), the API will try
     to call remote endpoints.
  2) Local mock mode: when VITE_API_BASE is not set, the app keeps using the existing mock-data + localStorage simulation.

  Assumptions for remote endpoints (reasonable defaults):
  - GET    ${API_BASE}/api/lost-items        -> list of lost items
  - GET    ${API_BASE}/api/found-items       -> list of found items
  - GET    ${API_BASE}/api/events            -> list of events
  - GET    ${API_BASE}/api/feedback          -> list of feedback submissions
  - POST   ${API_BASE}/api/feedback          -> submit feedback (body: { title, description, category })
  - GET    ${API_BASE}/api/clubs             -> list of clubs
  - POST   ${API_BASE}/api/auth/login        -> { email, password }
  - POST   ${API_BASE}/api/auth/signup       -> { email, password }

  If your backend uses different paths, either adjust the paths below or tell me the exact API and I will wire them.
*/

// --- API Simulation (unchanged) ---
const simulateRequest = <T>(data: T, delay: number = 1000): Promise<T> => {
  return new Promise(resolve => setTimeout(() => resolve(JSON.parse(JSON.stringify(data))), delay));
};

const simulateError = (message: string, delay: number = 1000): Promise<any> => {
    return new Promise((_, reject) => setTimeout(() => reject(new Error(message)), delay));
}

// --- Local Storage Helpers (Simulating Database) ---
const getFromStorage = <T>(key: string, defaultData: T[]): T[] => {
  try {
    const storedData = localStorage.getItem(key);
    if (storedData) {
      return JSON.parse(storedData);
    } else {
      localStorage.setItem(key, JSON.stringify(defaultData));
      return defaultData;
    }
  } catch (error) {
    console.error(`Error reading from localStorage key "${key}":`, error);
    return defaultData;
  }
};

const saveToStorage = <T>(key: string, data: T[]): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving to localStorage key "${key}":`, error);
  }
};


// --- Remote fetch helpers ---
const API_BASE: string = ((import.meta as any)?.env?.VITE_API_BASE as string) || '';
const useRemote = API_BASE.length > 0;

const remoteFetch = async <T>(path: string, init?: RequestInit, tryApiPrefix: boolean = true): Promise<T> => {
  if (!useRemote) throw new Error('Remote API not configured');

  // Try /api/<path> first then fallback to path without /api if requested
  const candidates = tryApiPrefix ? [`/api${path}`, path] : [path];
  let lastErr: any;
  for (const p of candidates) {
    try {
      const res = await fetch(`${API_BASE}${p}`, init);
      if (!res.ok) throw new Error(`Request failed ${res.status} ${res.statusText}`);
      return await res.json();
    } catch (err) {
      lastErr = err;
      // try next candidate
    }
  }
  throw lastErr;
};

// --- API methods (try remote, fallback to mock/localStorage) ---
export const fetchLostItems = async (): Promise<LostItem[]> => {
    if (useRemote) {
      try {
        return await remoteFetch<LostItem[]>('/lost-items');
      } catch (err) {
        console.warn('Remote fetchLostItems failed, falling back to local mock:', err);
      }
    }
    const data = getFromStorage('klh_hub_lost_items', initialLostItems);
    return simulateRequest(data);
};

export const fetchFoundItems = async (): Promise<FoundItem[]> => {
    if (useRemote) {
      try {
        return await remoteFetch<FoundItem[]>('/found-items');
      } catch (err) {
        console.warn('Remote fetchFoundItems failed, falling back to local mock:', err);
      }
    }
    const data = getFromStorage('klh_hub_found_items', initialFoundItems);
    return simulateRequest(data);
};

export const fetchEvents = async (): Promise<Event[]> => {
    if (useRemote) {
      try {
        return await remoteFetch<Event[]>('/events');
      } catch (err) {
        console.warn('Remote fetchEvents failed, falling back to local mock:', err);
      }
    }
    const data = getFromStorage('klh_hub_events', initialEvents);
    return simulateRequest(data);
};

export const fetchFeedbackHistory = async (): Promise<FeedbackSubmission[]> => {
    if (useRemote) {
      try {
        return await remoteFetch<FeedbackSubmission[]>('/feedback');
      } catch (err) {
        console.warn('Remote fetchFeedbackHistory failed, falling back to local mock:', err);
      }
    }
    const data = getFromStorage('klh_hub_feedback', initialFeedbackSubmissions);
    return simulateRequest(data);
};

export const submitFeedback = async (newFeedback: { title: string; description: string, category: string }): Promise<FeedbackSubmission> => {
  if (useRemote) {
    try {
      return await remoteFetch<FeedbackSubmission>('/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFeedback),
      });
    } catch (err) {
      console.warn('Remote submitFeedback failed, falling back to local mock:', err);
    }
  }

  return new Promise(resolve => {
    setTimeout(() => {
      const currentSubmissions = getFromStorage('klh_hub_feedback', initialFeedbackSubmissions);
      const newSubmission: FeedbackSubmission = {
        id: (currentSubmissions.length > 0 ? Math.max(...currentSubmissions.map(f => f.id)) : 0) + 1,
        title: newFeedback.title,
        date: new Date().toISOString().split('T')[0],
        status: 'Submitted',
      };
      const updatedSubmissions = [newSubmission, ...currentSubmissions];
      saveToStorage('klh_hub_feedback', updatedSubmissions);
      resolve(newSubmission);
    }, 1500);
  });
};

export const fetchClubs = async (): Promise<Club[]> => {
    if (useRemote) {
      try {
        return await remoteFetch<Club[]>('/clubs');
      } catch (err) {
        console.warn('Remote fetchClubs failed, falling back to local mock:', err);
      }
    }
    const data = getFromStorage('klh_hub_clubs', initialClubs);
    return simulateRequest(data);
};

export const login = async (email: string, pass: string): Promise<{ success: boolean; message: string; user?: any; token?: string; }> => {
    if (useRemote) {
      try {
        return await remoteFetch<{ success: boolean; message: string; user?: any; token?: string; }>('/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password: pass }),
        });
      } catch (err) {
        console.warn('Remote login failed, falling back to local mock:', err);
      }
    }
    if (email === 'user@klh.edu' && pass === 'password123') {
        return simulateRequest({ success: true, message: 'Login successful!' });
    } else {
        return simulateError('Invalid email or password.');
    }
}

export const signup = async (email: string, pass: string, name: string, role: string): Promise<{ success: boolean; message: string; user?: any; token?: string; }> => {
    if (useRemote) {
      try {
        return await remoteFetch<{ success: boolean; message: string; user?: any; token?: string; }>('/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password: pass, name, role }),
        });
      } catch (err) {
        console.warn('Remote signup failed, falling back to local mock:', err);
      }
    }
    if (email.includes('@')) {
        return simulateRequest({ success: true, message: 'Signup successful!' });
    } else {
        return simulateError('Invalid email provided.');
    }
}

// --- Lost & Found: Add Items ---
export const addLostItem = async (item: Omit<LostItem, 'id'>): Promise<LostItem> => {
  if (useRemote) {
    try {
      return await remoteFetch<LostItem>('/lost-items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      });
    } catch (err) {
      console.warn('Remote addLostItem failed, falling back to local mock:', err);
    }
  }

  return new Promise(resolve => {
    setTimeout(() => {
      const currentItems = getFromStorage('klh_hub_lost_items', initialLostItems);
      const newItem: LostItem = {
        id: (currentItems.length > 0 ? Math.max(...currentItems.map(i => i.id)) : 0) + 1,
        ...item,
      };
      const updatedItems = [newItem, ...currentItems];
      saveToStorage('klh_hub_lost_items', updatedItems);
      resolve(newItem);
    }, 1000);
  });
};

export const addFoundItem = async (item: Omit<FoundItem, 'id'>): Promise<FoundItem> => {
  if (useRemote) {
    try {
      return await remoteFetch<FoundItem>('/found-items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      });
    } catch (err) {
      console.warn('Remote addFoundItem failed, falling back to local mock:', err);
    }
  }

  return new Promise(resolve => {
    setTimeout(() => {
      const currentItems = getFromStorage('klh_hub_found_items', initialFoundItems);
      const newItem: FoundItem = {
        id: (currentItems.length > 0 ? Math.max(...currentItems.map(i => i.id)) : 0) + 1,
        ...item,
      };
      const updatedItems = [newItem, ...currentItems];
      saveToStorage('klh_hub_found_items', updatedItems);
      resolve(newItem);
    }, 1000);
  });
};

// --- Events: Add Event ---
export interface CreateEventInput {
  title: string;
  category: string;
  date: string;
  image: string;
  description?: string;
}

export const addEvent = async (event: CreateEventInput): Promise<Event> => {
  if (useRemote) {
    try {
      return await remoteFetch<Event>('/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event),
      });
    } catch (err) {
      console.warn('Remote addEvent failed, falling back to local mock:', err);
    }
  }

  return new Promise(resolve => {
    setTimeout(() => {
      const currentEvents = getFromStorage('klh_hub_events', initialEvents);
      const newEvent: Event = {
        id: (currentEvents.length > 0 ? Math.max(...currentEvents.map(e => e.id)) : 0) + 1,
        ...event,
        status: new Date(event.date) > new Date() ? 'upcoming' : 'past',
      };
      const updatedEvents = [newEvent, ...currentEvents];
      saveToStorage('klh_hub_events', updatedEvents);
      resolve(newEvent);
    }, 1000);
  });
};
