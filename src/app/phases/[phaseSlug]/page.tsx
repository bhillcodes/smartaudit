import { SectionHeader, Card, Badge, Button, Breadcrumbs } from '@/components';
import { getPhaseBySlug, getAllPhases } from '@/content/curriculum';
import { notFound } from 'next/navigation';
import { requireAuth } from '@/lib/auth';

interface PhasePageProps {
  params: Promise<{ phaseSlug: string }>;
}

export async function generateStaticParams() {
  const phases = getAllPhases();
  return phases.map((phase) => ({
    phaseSlug: phase.slug,
  }));
}

export default async function PhasePage({ params }: PhasePageProps) {
  await requireAuth();
  
  const { phaseSlug } = await params;
  const phase = getPhaseBySlug(phaseSlug);
  
  if (!phase) {
    notFound();
  }
  
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Phases', href: '/phases' },
            { label: phase.title },
          ]}
        />
        
        <header>
          <SectionHeader
            title={phase.title}
            subtitle={phase.description}
          />
        </header>
        
        <section aria-labelledby="modules-heading">
          <h2 id="modules-heading" className="sr-only">Modules in {phase.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {phase.modules.map((module) => (
            <Card key={module.slug} hover glow>
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold text-[#1a1f2e] flex-1">{module.title}</h3>
                <Badge variant="info">{module.estimatedTime}</Badge>
              </div>
              <p className="text-[#4a5568] mb-4 text-sm">{module.description}</p>
              
              <div className="mb-4">
                <p className="text-xs font-medium text-[#4a5568] mb-2 uppercase tracking-wide">
                  Key Outcomes
                </p>
                <ul className="space-y-1.5">
                  {module.outcomes.slice(0, 3).map((outcome, index) => (
                    <li key={index} className="text-sm text-[#1a1f2e] flex items-start gap-2">
                      <span className="text-[#2563eb] mt-1">•</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                  {module.outcomes.length > 3 && (
                    <li className="text-xs text-[#4a5568]">
                      +{module.outcomes.length - 3} more outcomes
                    </li>
                  )}
                </ul>
              </div>
              
              <div className="mb-4">
                <p className="text-xs font-medium text-[#4a5568] mb-2 uppercase tracking-wide">
                  Templates
                </p>
                <div className="flex flex-wrap gap-2">
                  {module.templateTypes.map((template, index) => (
                    <Badge key={index} variant="default" className="text-xs">
                      {template}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <Button variant="primary" size="sm" href={`/phases/${phaseSlug}/${module.slug}`} className="w-full">
                View Module Details
              </Button>
            </Card>
          ))}
          </div>
        </section>
      </div>
    </div>
  );
}

