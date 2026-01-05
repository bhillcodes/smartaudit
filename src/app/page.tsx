import { SectionHeader, Card, Button, Badge } from '@/components';
import { getPastelCardVariants, getPastelVariant } from '@/lib/pastel-variants';
import { getSession } from '@/lib/auth';
import Link from 'next/link';

export default async function Home() {
  const user = await getSession();
  const isPublic = !user || user.role === 'public';

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <header>
          <SectionHeader
            title="Welcome to Smart Audit Theory"
            subtitle="A comprehensive platform for audit planning, execution, and close"
          />
        </header>
        
        {isPublic ? (
          <>
            {/* Marketing content for public users */}
            <section aria-labelledby="features-heading" className="mb-12">
              <h2 id="features-heading" className="text-2xl font-bold text-[#1a1f2e] mb-6">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className={getPastelVariant(0)}>
                  <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">Structured Audit Framework</h3>
                  <p className="text-sm text-[#4a5568]">
                    Follow a proven methodology for audit planning, execution, and close.
                  </p>
                </Card>
                <Card className={getPastelVariant(1)}>
                  <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">Comprehensive Templates</h3>
                  <p className="text-sm text-[#4a5568]">
                    Access ready-to-use templates for every phase of your audit.
                  </p>
                </Card>
                <Card className={getPastelVariant(2)}>
                  <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">Progress Tracking</h3>
                  <p className="text-sm text-[#4a5568]">
                    Monitor your audit progress and stay on track with visual dashboards.
                  </p>
                </Card>
              </div>
            </section>

            {/* Locked previews */}
            <section aria-labelledby="preview-heading" className="mb-8">
              <h2 id="preview-heading" className="text-2xl font-bold text-[#1a1f2e] mb-6">Preview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <Card className={`${getPastelVariant(0)} opacity-75 relative`}>
                  <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm rounded-xl">
                    <Badge variant="warning">Login Required</Badge>
                  </div>
                  <h3 className="text-xl font-semibold text-[#1a1f2e] mb-4">Dashboard</h3>
                  <p className="text-[#4a5568] mb-4">
                    Track your audit progress and activities.
                  </p>
                  <div className="h-20 bg-[#e2e8f0] rounded mb-4"></div>
                  <Button variant="secondary" size="sm" href="/login" className="w-full">
                    Sign In to Access
                  </Button>
                </Card>
                
                <Card className={`${getPastelVariant(1)} opacity-75 relative`}>
                  <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm rounded-xl">
                    <Badge variant="warning">Login Required</Badge>
                  </div>
                  <h3 className="text-xl font-semibold text-[#1a1f2e] mb-4">Templates</h3>
                  <p className="text-[#4a5568] mb-4">
                    Browse and access all available audit templates.
                  </p>
                  <div className="h-20 bg-[#e2e8f0] rounded mb-4"></div>
                  <Button variant="secondary" size="sm" href="/login" className="w-full">
                    Sign In to Access
                  </Button>
                </Card>
                
                <Card className={`${getPastelVariant(2)} opacity-75 relative`}>
                  <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm rounded-xl">
                    <Badge variant="warning">Login Required</Badge>
                  </div>
                  <h3 className="text-xl font-semibold text-[#1a1f2e] mb-4">Audit Phases</h3>
                  <p className="text-[#4a5568] mb-4">
                    Navigate through structured phases of the audit framework.
                  </p>
                  <div className="h-20 bg-[#e2e8f0] rounded mb-4"></div>
                  <Button variant="secondary" size="sm" href="/login" className="w-full">
                    Sign In to Access
                  </Button>
                </Card>
              </div>
            </section>

            <section className="text-center">
              <Button variant="primary" size="lg" href="/login">
                Get Started
              </Button>
            </section>
          </>
        ) : (
          <section aria-labelledby="quick-access-heading">
            <h2 id="quick-access-heading" className="sr-only">Quick Access</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <Card hover glow className={getPastelCardVariants(0)}>
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold">
                    <span className="text-[#dc2626]">Quick Start</span>
                  </h3>
                  <Badge variant="info">New</Badge>
                </div>
                <p className="text-[#4a5568] mb-4">
                  Get started with our comprehensive audit framework in minutes.
                </p>
                <Button variant="primary" size="sm" href="/dashboard">
                  Get Started
                </Button>
              </Card>
              
              <Card hover className={getPastelCardVariants(1)}>
                <h3 className="text-xl font-semibold text-[#1a1f2e] mb-4">Phases</h3>
                <p className="text-[#4a5568] mb-4">
                  Explore our structured approach to audit phases.
                </p>
                <Button variant="primary" size="sm" href="/phases">
                  View Phases
                </Button>
              </Card>
              
              <Card hover className={getPastelCardVariants(2)}>
                <h3 className="text-xl font-semibold text-[#1a1f2e] mb-4">Pricing</h3>
                <p className="text-[#4a5568] mb-4">
                  Choose the plan that works best for your team.
                </p>
                <Button variant="primary" size="sm" href="/pricing">
                  View Pricing
                </Button>
              </Card>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
