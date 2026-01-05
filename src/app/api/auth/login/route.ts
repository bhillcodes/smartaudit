import { NextRequest, NextResponse } from 'next/server';
import { findUserByIdentifier, verifyPassword, createSession, clearDevNoAutoLogin } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { identifier, password } = body;
    
    if (!identifier || !password) {
      return NextResponse.json(
        { error: 'Username/email and password are required' },
        { status: 400 }
      );
    }
    
    // Find user by username or email
    const user = findUserByIdentifier(identifier);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid username/email or password' },
        { status: 401 }
      );
    }
    
    // Verify password
    if (!verifyPassword(user, password)) {
      return NextResponse.json(
        { error: 'Invalid username/email or password' },
        { status: 401 }
      );
    }
    
    // Create session
    await createSession({
      username: user.username,
      email: user.email,
      role: user.role,
    });
    
    // Clear dev_no_autologin flag on successful login
    await clearDevNoAutoLogin();
    
    return NextResponse.json({
      success: true,
      user: {
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'An error occurred during login' },
      { status: 500 }
    );
  }
}

