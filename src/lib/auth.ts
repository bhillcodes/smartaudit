import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export type UserRole = 'public' | 'member' | 'admin';

export interface User {
  username: string;
  email: string;
  role: UserRole;
}

// Hardcoded users for now (with passwords)
interface UserWithPassword extends User {
  password: string;
}

const USERS: UserWithPassword[] = [
  {
    username: 'admin',
    email: 'admin@example.com',
    password: 'password',
    role: 'admin',
  },
  {
    username: 'member',
    email: 'member@example.com',
    password: 'password',
    role: 'member',
  },
];

const SESSION_COOKIE_NAME = 'audit-session';
const DEV_NO_AUTOLOGIN_COOKIE = 'dev_no_autologin';

/**
 * Normalize input (trim + lowercase)
 */
function normalizeIdentifier(identifier: string): string {
  return identifier.trim().toLowerCase();
}

/**
 * Find user by username or email
 */
export function findUserByIdentifier(identifier: string): UserWithPassword | null {
  const normalized = normalizeIdentifier(identifier);
  
  return USERS.find(
    (user) => user.username.toLowerCase() === normalized || user.email.toLowerCase() === normalized
  ) || null;
}

/**
 * Verify password
 */
export function verifyPassword(user: { password: string }, password: string): boolean {
  return user.password === password;
}

/**
 * Get session from cookies
 */
export async function getSession(): Promise<User | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
  
  if (!sessionCookie?.value) {
    return null;
  }
  
  try {
    const session = JSON.parse(sessionCookie.value);
    // Verify user still exists
    const user = USERS.find((u) => u.username === session.username);
    if (!user) {
      return null;
    }
    
    return {
      username: user.username,
      email: user.email,
      role: user.role,
    };
  } catch {
    return null;
  }
}

/**
 * Create session
 */
export async function createSession(user: User): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify({
    username: user.username,
    email: user.email,
    role: user.role,
  }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

/**
 * Clear session
 */
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  
  // In dev, set dev_no_autologin flag
  if (process.env.NODE_ENV === 'development') {
    cookieStore.set(DEV_NO_AUTOLOGIN_COOKIE, '1', {
      httpOnly: false, // Accessible from client for dev
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: '/',
    });
  }
}

/**
 * Check if dev auto-login should be enabled
 */
export async function shouldAutoLogin(): Promise<boolean> {
  if (process.env.NODE_ENV !== 'development') {
    return false;
  }
  
  const cookieStore = await cookies();
  const noAutoLogin = cookieStore.get(DEV_NO_AUTOLOGIN_COOKIE);
  
  // If flag is set, don't auto-login
  if (noAutoLogin?.value === '1') {
    return false;
  }
  
  // If session exists, don't auto-login
  const session = await getSession();
  if (session) {
    return false;
  }
  
  return true;
}

/**
 * Clear dev_no_autologin flag (called on successful login)
 */
export async function clearDevNoAutoLogin(): Promise<void> {
  if (process.env.NODE_ENV === 'development') {
    const cookieStore = await cookies();
    cookieStore.delete(DEV_NO_AUTOLOGIN_COOKIE);
  }
}

/**
 * Require authentication - redirects to login if not authenticated
 */
export async function requireAuth(): Promise<User> {
  const user = await getSession();
  
  if (!user || user.role === 'public') {
    redirect('/login');
  }
  
  return user;
}

/**
 * Require specific role - redirects to login or appropriate page if not authorized
 */
export async function requireRole(requiredRole: 'admin' | 'member'): Promise<User> {
  const user = await requireAuth();
  
  if (requiredRole === 'admin' && user.role !== 'admin') {
    redirect('/dashboard');
  }
  
  if (requiredRole === 'member' && user.role === 'public') {
    redirect('/login');
  }
  
  return user;
}

/**
 * Get admin user for dev auto-login
 */
export function getAdminUser(): User {
  const admin = USERS.find((u) => u.role === 'admin');
  if (!admin) {
    throw new Error('Admin user not found');
  }
  return {
    username: admin.username,
    email: admin.email,
    role: admin.role,
  };
}

