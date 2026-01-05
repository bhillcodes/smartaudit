'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function AutoLoginProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    // Only run in development
    if (process.env.NODE_ENV !== 'development') {
      return;
    }

    // Check if dev_no_autologin flag is set
    const noAutoLogin = document.cookie.includes('dev_no_autologin=1');
    
    if (noAutoLogin) {
      return;
    }

    // Check if user is already logged in
    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => {
        // If no session, auto-login as admin
        if (!data.user) {
          fetch('/api/auth/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ identifier: 'admin', password: 'password' }),
          })
            .then((res) => res.json())
            .then(() => {
              router.refresh();
            })
            .catch(() => {
              // Silently fail
            });
        }
      })
      .catch(() => {
        // Silently fail
      });
  }, [router]);

  return <>{children}</>;
}

