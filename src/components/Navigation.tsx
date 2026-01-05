'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from './Button';
import { useAuth } from '@/lib/use-auth';

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, loading, logout } = useAuth();

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  // Public nav links (NOT LOGGED IN)
  // Must show: Pricing, Home, Login, Sign Up (in that order)
  const publicNavLinks = [
    { href: '/pricing', label: 'Pricing' },
    { href: '/', label: 'Home' },
    { href: '/login', label: 'Login' },
  ];

  // Member nav links (LOGGED IN - NON-ADMIN)
  // Must show: Dashboard, Phases, Templates, Feedback, Logout
  // MUST NOT show: Login, Sign Up, Pricing
  const memberNavLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/phases', label: 'Phases' },
    { href: '/templates', label: 'Templates' },
    { href: '/feedback', label: 'Feedback' },
  ];

  // Admin nav links (LOGGED IN - ADMIN ROLE)
  // Must show ONLY: Dashboard, Users, Profits, Feedback, Logout
  // MUST NOT show: Login, Sign Up, Pricing
  const adminNavLinks = [
    { href: '/admin', label: 'Dashboard' },
    { href: '/admin/users', label: 'Users' },
    { href: '/admin/profit', label: 'Profits' },
    { href: '/admin/feedback', label: 'Feedback' },
  ];

  // Determine which nav links to show based strictly on auth state and role
  // This is the single source of truth for navbar selection
  let navLinks = publicNavLinks;
  let showLogout = false;
  let showSignUp = false;
  
  if (loading) {
    // While loading, show public nav as safe default (will update once auth state is known)
    navLinks = publicNavLinks;
    showLogout = false;
    showSignUp = true;
  } else if (user && user.role === 'admin') {
    // ADMIN: Show admin nav links only
    navLinks = adminNavLinks;
    showLogout = true;
    showSignUp = false;
  } else if (user && user.role === 'member') {
    // MEMBER: Show member nav links only
    navLinks = memberNavLinks;
    showLogout = true;
    showSignUp = false;
  } else {
    // PUBLIC: Show public nav links only
    navLinks = publicNavLinks;
    showLogout = false;
    showSignUp = true;
  }

  return (
    <nav className="border-b border-[#e2e8f0] bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link 
              href="/" 
              className="text-xl font-semibold text-[#2563eb] hover:text-[#1d4ed8] transition-colors focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded"
              aria-label="Smart Audit Theory Home"
            >
              Smart Audit Theory
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded px-2 py-1 ${
                  isActive(link.href)
                    ? 'text-[#2563eb] font-medium'
                    : 'text-[#4a5568] hover:text-[#2563eb]'
                }`}
                aria-current={isActive(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            {showLogout && (
              <Button variant="secondary" size="sm" onClick={logout}>
                Logout
              </Button>
            )}
            {showSignUp && (
              <Button variant="primary" size="sm" href="/signup">
                Sign Up
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#4a5568] hover:text-[#2563eb] focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle mobile menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden py-4 border-t border-[#e2e8f0] bg-white"
            role="menu"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`transition-colors focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded px-3 py-2 ${
                    isActive(link.href)
                      ? 'text-[#2563eb] font-medium bg-[#dbeafe]'
                      : 'text-[#4a5568] hover:text-[#2563eb] hover:bg-[#f5f7fa]'
                  }`}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  role="menuitem"
                >
                  {link.label}
                </Link>
              ))}
              {showLogout && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="w-full"
                >
                  Logout
                </Button>
              )}
              {showSignUp && (
                <Button
                  variant="primary"
                  size="sm"
                  href="/signup"
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}


