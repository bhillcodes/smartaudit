// Feedback data store (in-memory for now, can be replaced with DB later)

export type FeedbackCategory = 'Bug' | 'Feature Request' | 'Content Issue' | 'Other';
export type FeedbackStatus = 'new' | 'reviewed' | 'resolved';

export interface Feedback {
  id: string;
  subject: string;
  category: FeedbackCategory;
  message: string;
  rating?: number;
  submittedAt: number; // timestamp
  submittedBy?: string; // user email/username
  status: FeedbackStatus;
}

// In-memory store (in production, this would be a database)
// Initialize with seed data
const seedFeedback: Feedback[] = [
  {
    id: '1',
    subject: 'Unable to save progress in Planning phase',
    category: 'Bug',
    message: 'When I try to save my progress in the Planning phase, I get an error message. This happens consistently when working on Module 2.',
    rating: 2,
    submittedAt: Date.now() - 5 * 24 * 60 * 60 * 1000, // 5 days ago
    submittedBy: 'john.doe@example.com',
    status: 'new',
  },
  {
    id: '2',
    subject: 'Add export functionality for templates',
    category: 'Feature Request',
    message: 'It would be great if we could export templates to PDF or Word format. This would make it easier to share with stakeholders.',
    rating: 5,
    submittedAt: Date.now() - 3 * 24 * 60 * 60 * 1000, // 3 days ago
    submittedBy: 'jane.smith@example.com',
    status: 'reviewed',
  },
  {
    id: '3',
    subject: 'Risk Matrix template has outdated terminology',
    category: 'Content Issue',
    message: 'The Risk Matrix template uses some terminology that seems outdated. Could we update it to match current industry standards?',
    rating: 4,
    submittedAt: Date.now() - 7 * 24 * 60 * 60 * 1000, // 7 days ago
    submittedBy: 'aisha.khan@example.com',
    status: 'reviewed',
  },
  {
    id: '4',
    subject: 'Dashboard progress bar not updating',
    category: 'Bug',
    message: 'The progress bar on my dashboard shows 0% even though I\'ve completed several modules. This seems like a display bug.',
    rating: 1,
    submittedAt: Date.now() - 2 * 24 * 60 * 60 * 1000, // 2 days ago
    submittedBy: 'miguel.rivera@example.com',
    status: 'new',
  },
  {
    id: '5',
    subject: 'Request for mobile app version',
    category: 'Feature Request',
    message: 'Would love to see a mobile app version of this platform. It would make it much easier to review audit materials on the go.',
    rating: 5,
    submittedAt: Date.now() - 10 * 24 * 60 * 60 * 1000, // 10 days ago
    submittedBy: 'sarah.chen@example.com',
    status: 'reviewed',
  },
  {
    id: '6',
    subject: 'Templates page loading slowly',
    category: 'Bug',
    message: 'The templates page takes a very long time to load, sometimes 10+ seconds. This makes it difficult to browse available templates.',
    rating: 2,
    submittedAt: Date.now() - 1 * 24 * 60 * 60 * 1000, // 1 day ago
    submittedBy: 'david.kim@example.com',
    status: 'new',
  },
  {
    id: '7',
    subject: 'Add collaboration features',
    category: 'Feature Request',
    message: 'It would be helpful to be able to collaborate with team members on audit documents. Maybe add comments or shared workspaces?',
    rating: 5,
    submittedAt: Date.now() - 4 * 24 * 60 * 60 * 1000, // 4 days ago
    submittedBy: 'emily.johnson@example.com',
    status: 'reviewed',
  },
  {
    id: '8',
    subject: 'Module 1 content formatting issue',
    category: 'Content Issue',
    message: 'In Module 1, Step 3, there\'s a formatting issue where bullet points are not displaying correctly. The text runs together.',
    rating: 3,
    submittedAt: Date.now() - 6 * 24 * 60 * 60 * 1000, // 6 days ago
    submittedBy: 'michael.brown@example.com',
    status: 'resolved',
  },
];

// In-memory store (in production, this would be a database)
let feedbackStore: Feedback[] = [...seedFeedback];

export function getAllFeedback(): Feedback[] {
  // Combine in-memory store with localStorage data
  const localFeedback = typeof window !== 'undefined' ? getFeedbackFromLocalStorage() : [];
  const allFeedback = [...feedbackStore, ...localFeedback];
  
  // Remove duplicates by ID
  const uniqueFeedback = allFeedback.filter(
    (feedback, index, self) => index === self.findIndex((f) => f.id === feedback.id)
  );
  
  return uniqueFeedback.sort((a, b) => b.submittedAt - a.submittedAt); // Most recent first
}

export function getFeedbackById(id: string): Feedback | null {
  const allFeedback = getAllFeedback();
  return allFeedback.find((f) => f.id === id) || null;
}

export function createFeedback(feedback: Omit<Feedback, 'id' | 'submittedAt' | 'status'>): Feedback {
  const newFeedback: Feedback = {
    ...feedback,
    id: Date.now().toString(), // Simple ID generation
    submittedAt: Date.now(),
    status: 'new',
  };
  
  // Add to in-memory store
  feedbackStore.push(newFeedback);
  
  return newFeedback;
}

// For client-side storage (localStorage fallback)
const STORAGE_KEY = 'audit-framework-feedback';

export function saveFeedbackToLocalStorage(feedback: Feedback): void {
  if (typeof window === 'undefined') return;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const existing = stored ? JSON.parse(stored) : [];
    existing.push(feedback);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch (error) {
    console.error('Error saving feedback to localStorage:', error);
  }
}

export function getFeedbackFromLocalStorage(): Feedback[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading feedback from localStorage:', error);
    return [];
  }
}

