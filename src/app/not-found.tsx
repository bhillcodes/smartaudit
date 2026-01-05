import Link from 'next/link';
import { Button, Card, SectionHeader } from '@/components';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <SectionHeader
          title="404 - Page Not Found"
          subtitle="The page you're looking for doesn't exist or has been moved."
          align="center"
        />
        
        <Card className="mt-8">
          <div className="space-y-6">
            <div className="text-6xl font-bold text-[#2563eb]/20 mb-4">404</div>
            <p className="text-[#4a5568] text-lg">
              We couldn&apos;t find the page you&apos;re looking for. It might have been moved, deleted, or the URL might be incorrect.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button variant="primary" size="lg" href="/">
                Go to Home
              </Button>
              <Button variant="secondary" size="lg" href="/phases">
                Browse Phases
              </Button>
            </div>
            
            <div className="pt-6 border-t border-[#e2e8f0]">
              <p className="text-sm text-[#718096] mb-4">Quick Links:</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/dashboard"
                  className="text-[#2563eb] hover:text-[#1d4ed8] transition-colors text-sm focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded"
                >
                  Dashboard
                </Link>
                <Link
                  href="/templates"
                  className="text-[#2563eb] hover:text-[#1d4ed8] transition-colors text-sm focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded"
                >
                  Templates
                </Link>
                <Link
                  href="/pricing"
                  className="text-[#2563eb] hover:text-[#1d4ed8] transition-colors text-sm focus-visible:outline-2 focus-visible:outline-[#2563eb] focus-visible:outline-offset-2 rounded"
                >
                  Pricing
                </Link>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

