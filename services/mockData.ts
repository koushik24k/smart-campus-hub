import { LostItem, FoundItem, Event, FeedbackSubmission, Club } from './api';

export const lostItems: LostItem[] = [
  { id: 1, name: 'iPhone 13 Pro', description: 'Blue, in a clear case. Last seen near the library.', date: '2023-10-26', status: 'Reported' },
  { id: 2, name: 'Student ID Card', description: 'Belongs to John Doe. Found near the main canteen.', date: '2023-10-25', status: 'Reported' },
  { id: 3, name: 'Black Jansport Backpack', description: 'Contains a laptop and textbooks. Left in lecture hall C1.', date: '2023-10-25', status: 'Reported' },
];

export const foundItems: FoundItem[] = [
  { id: 4, name: 'Silver Watch', description: 'Fossil brand watch found on the football field.', date: '2023-10-24', status: 'Available' },
  { id: 5, name: 'Set of Keys', description: 'Bunch of keys with a red keychain. Handed over to security.', date: '2023-10-23', status: 'Available' },
];

export const events: Event[] = [
  { id: 1, title: 'InnovateX Tech Fest', category: 'Tech', date: '2023-11-15', status: 'upcoming', image: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=500' },
  { id: 2, title: 'Annual Sports Meet', category: 'Sports', date: '2023-11-20', status: 'upcoming', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500' },
  { id: 3, title: 'Cultural Night 2023', category: 'Cultural', date: '2023-10-10', status: 'past', image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=500' },
  { id: 4, title: 'AI/ML Workshop', category: 'Tech', date: '2023-11-25', status: 'upcoming', image: 'https://images.unsplash.com/photo-1674027444485-a940e4d12a52?w=500' },
];

export const feedbackSubmissions: FeedbackSubmission[] = [
  { id: 1, title: 'Wi-Fi connectivity issues in Block C', date: '2023-10-22', status: 'In Review' },
  { id: 2, title: 'Suggestion for more vegetarian options in canteen', date: '2023-10-18', status: 'Resolved' },
  { id: 3, title: 'Library closing time extension request', date: '2023-10-15', status: 'Submitted' },
];

export const clubs: Club[] = [
  { id: 1, name: 'Tech Elites', tagline: 'Coding the future, one line at a time.', members: 120, logo: '💻' },
  { id: 2, name: 'Literary Circle', tagline: 'For the love of words and stories.', members: 75, logo: '📚' },
  { id: 3, name: 'Phoenix Robotics', tagline: 'Building bots, breaking barriers.', members: 90, logo: '🤖' },
  { id: 4, name: 'Artistry Hub', tagline: 'Unleashing creativity on canvas.', members: 60, logo: '🎨' },
  { id: 5, name: 'The Debating Society', tagline: 'Argue, persuade, and conquer.', members: 55, logo: '🎤' },
  { id: 6, name: 'E-Sports Brigade', tagline: 'From pixels to victory.', members: 150, logo: '🎮' },
];
