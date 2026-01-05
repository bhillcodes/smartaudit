// Mock data for admin dashboard
// This can be replaced with real API calls later

export interface MockUser {
  id: string;
  name: string;
  email: string;
  joinedDate: Date;
  lastActive?: Date;
}

export interface RevenueDataPoint {
  week: string;
  revenue: number;
}

export interface SubscriberCounts {
  starter: number;
  professional: number;
}

// Generate dummy users
export const mockUsers: MockUser[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    joinedDate: new Date('2024-01-15'),
    lastActive: new Date('2024-12-10'),
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    joinedDate: new Date('2024-02-20'),
    lastActive: new Date('2024-12-12'),
  },
  {
    id: '3',
    name: 'Aisha Khan',
    email: 'aisha.khan@example.com',
    joinedDate: new Date('2024-03-05'),
    lastActive: new Date('2024-12-11'),
  },
  {
    id: '4',
    name: 'Miguel Rivera',
    email: 'miguel.rivera@example.com',
    joinedDate: new Date('2024-03-18'),
    lastActive: new Date('2024-12-09'),
  },
  {
    id: '5',
    name: 'Sarah Chen',
    email: 'sarah.chen@example.com',
    joinedDate: new Date('2024-04-10'),
    lastActive: new Date('2024-12-13'),
  },
  {
    id: '6',
    name: 'David Kim',
    email: 'david.kim@example.com',
    joinedDate: new Date('2024-05-22'),
    lastActive: new Date('2024-12-08'),
  },
  {
    id: '7',
    name: 'Emily Johnson',
    email: 'emily.johnson@example.com',
    joinedDate: new Date('2024-06-14'),
    lastActive: new Date('2024-12-12'),
  },
  {
    id: '8',
    name: 'Michael Brown',
    email: 'michael.brown@example.com',
    joinedDate: new Date('2024-07-03'),
    lastActive: new Date('2024-12-11'),
  },
  {
    id: '9',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@example.com',
    joinedDate: new Date('2024-08-19'),
    lastActive: new Date('2024-12-10'),
  },
  {
    id: '10',
    name: 'Robert Taylor',
    email: 'robert.taylor@example.com',
    joinedDate: new Date('2024-09-25'),
    lastActive: new Date('2024-12-09'),
  },
  {
    id: '11',
    name: 'Maria Garcia',
    email: 'maria.garcia@example.com',
    joinedDate: new Date('2024-10-08'),
    lastActive: new Date('2024-12-13'),
  },
  {
    id: '12',
    name: 'James Wilson',
    email: 'james.wilson@example.com',
    joinedDate: new Date('2024-11-12'),
    lastActive: new Date('2024-12-12'),
  },
];

// Calculate days active for a user
export function getDaysActive(user: MockUser): number {
  const now = new Date();
  const joined = user.joinedDate;
  const diffTime = now.getTime() - joined.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

// Revenue data for the last 8 weeks
export const mockRevenueSeries: RevenueDataPoint[] = [
  { week: 'Week 1', revenue: 12450 },
  { week: 'Week 2', revenue: 13200 },
  { week: 'Week 3', revenue: 11800 },
  { week: 'Week 4', revenue: 14500 },
  { week: 'Week 5', revenue: 15200 },
  { week: 'Week 6', revenue: 13800 },
  { week: 'Week 7', revenue: 16100 },
  { week: 'Week 8', revenue: 16800 },
];

// Subscriber counts
export const mockSubscriberCounts: SubscriberCounts = {
  starter: 45,
  professional: 28,
};

// Calculate MRR (Monthly Recurring Revenue)
export function calculateMRR(): number {
  return mockSubscriberCounts.starter * 29 + mockSubscriberCounts.professional * 79;
}

// Revenue this month (dummy)
export const revenueThisMonth = 62450;

// New users this week (dummy)
export const newUsersThisWeek = 8;

// Starter vs Professional signups trend (last 8 weeks)
export const mockSignupTrend = [
  { week: 'Week 1', starter: 3, professional: 2 },
  { week: 'Week 2', starter: 4, professional: 3 },
  { week: 'Week 3', starter: 2, professional: 1 },
  { week: 'Week 4', starter: 5, professional: 4 },
  { week: 'Week 5', starter: 6, professional: 3 },
  { week: 'Week 6', starter: 4, professional: 2 },
  { week: 'Week 7', starter: 7, professional: 5 },
  { week: 'Week 8', starter: 8, professional: 4 },
];

