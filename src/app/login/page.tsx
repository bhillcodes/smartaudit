'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SectionHeader, Card, Input, Button } from '@/components';

export default function Login() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const isDev = process.env.NODE_ENV === 'development';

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

      // Redirect to dashboard on success
      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  const handleQuickLogin = async (quickIdentifier: string) => {
    setIdentifier(quickIdentifier);
    setPassword('password');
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

      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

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
              placeholder="admin or admin@example.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
              autoComplete="username"
            />
            
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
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
                    Log in as Admin
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    type="button"
                    onClick={() => handleQuickLogin('member')}
                    disabled={loading}
                    className="flex-1"
                  >
                    Log in as Member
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
