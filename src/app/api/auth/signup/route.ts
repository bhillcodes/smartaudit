import { NextRequest, NextResponse } from 'next/server';
import { createSession } from '@/lib/auth';

/**
 * Signup API - Creates a member account
 * For now, this is a simplified signup that creates a member session
 * In a real app, this would create a new user in the database
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, firstName, lastName } = body;
    
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }
    
    // For now, we'll create a temporary member session
    // In a real app, you would:
    // 1. Validate email format
    // 2. Check if email already exists
    // 3. Hash password
    // 4. Create user in database
    // 5. Send verification email
    
    // For demo purposes, create a member session with the email as username
    const username = email.split('@')[0]; // Use email prefix as username
    
    await createSession({
      username,
      email,
      role: 'member', // All signups are members
    });
    
    return NextResponse.json({
      success: true,
      user: {
        username,
        email,
        role: 'member',
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'An error occurred during signup' },
      { status: 500 }
    );
  }
}

