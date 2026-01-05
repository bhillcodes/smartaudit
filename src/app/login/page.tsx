'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SectionHeader, Card, Input, Button } from '@/components';
import { useAuth } from '@/lib/use-auth';

export default function Login() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const isDev = process.env.NODE_ENV === 'development';

  // Redirect if already authenticated
  useEffect(() => {
    if (!authLoading && user) {
      if (user.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ identifier, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }

      // Redirect based on user role - use window.location to force full page refresh
      // This ensures auth state is properly updated in Navigation component
      window.location.href = data.user?.role === 'admin' ? '/admin' : '/dashboard';
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  const handleQuickLogin = async (quickIdentifier: string) => {
    // Don't set form values - just authenticate directly
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ identifier: quickIdentifier, password: 'password' }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }

      // Force refresh to update auth state across the app
      window.location.href = data.user?.role === 'admin' ? '/admin' : '/dashboard';
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  // Show loading state while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-16">
        <div className="text-[#4a5568]">Loading...</div>
      </div>
    );
  }

  // Don't render login form if already authenticated (redirect will happen)
  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-16">
      <div className="w-full max-w-md px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Welcome Back"
          subtitle="Sign in to your account"
          align="center"
        />
        
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}
            
            <Input
              label="Username or Email"
              type="text"
              placeholder="JohnDoe123"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
              autoComplete="username"
            />
            
            <Input
              label="Password"
              type="password"
              placeholder="JohnDoe@gmail.com"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[#2a2a2a] bg-[#121212] text-[#0A84FF] focus:ring-[#0A84FF]"
                />
                <span className="text-sm text-[#a0a0a0]">Remember me</span>
              </label>
              <a
                href="#"
                className="text-sm text-[#0A84FF] hover:text-[#0066CC] transition-colors"
              >
                Forgot password?
              </a>
            </div>
            
            <Button 
              variant="primary" 
              size="lg" 
              className="w-full" 
              type="submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Log in'}
            </Button>
            
            {isDev && (
              <div className="pt-4 border-t border-[#e2e8f0]">
                <p className="text-xs text-[#718096] mb-3 text-center">Dev Quick Login:</p>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    type="button"
                    onClick={() => handleQuickLogin('admin')}
                    disabled={loading}
                    className="flex-1"
                  >
                    DevAdmin
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    type="button"
                    onClick={() => handleQuickLogin('member')}
                    disabled={loading}
                    className="flex-1"
                  >
                    DevMember
                  </Button>
                </div>
              </div>
            )}
          </form>
        </Card>
      </div>
    </div>
  );
}
