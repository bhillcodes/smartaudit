import { SectionHeader, Card, Badge, Breadcrumbs } from '@/components';
import { ModuleTracker } from '@/components/ModuleTracker';
import { Module1Content } from '@/components/Module1Content';
import { Module2Content } from '@/components/Module2Content';
import { getModuleBySlug, getPhaseBySlug } from '@/content/curriculum';
import { notFound } from 'next/navigation';
import { requireAuth } from '@/lib/auth';

interface ModulePageProps {
  params: Promise<{ phaseSlug: string; moduleSlug: string }>;
}

export async function generateStaticParams() {
  const { getAllPhases } = await import('@/content/curriculum');
  const phases = getAllPhases();
  
  return phases.flatMap((phase) =>
    phase.modules.map((module) => ({
      phaseSlug: phase.slug,
      moduleSlug: module.slug,
    }))
  );
}

export default async function ModulePage({ params }: ModulePageProps) {
  await requireAuth();
  
  const { phaseSlug, moduleSlug } = await params;
  const phase = getPhaseBySlug(phaseSlug);
  const moduleData = getModuleBySlug(phaseSlug, moduleSlug);
  
  if (!phase || !moduleData) {
    notFound();
  }

  // Check if this is Module 1 (Planning Phase → Risk Assessment)
  const isModule1 = phaseSlug === 'planning' && moduleSlug === 'risk-assessment';
  // Check if this is Module 2 (Planning Phase → Scope Definition)
  const isModule2 = phaseSlug === 'planning' && moduleSlug === 'scope-definition';
  
  return (
    <div className="min-h-screen">
      <ModuleTracker
        phaseSlug={phaseSlug}
        moduleSlug={moduleSlug}
        moduleTitle={moduleData.title}
        phaseTitle={phase.title}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Phases', href: '/phases' },
            { label: phase.title, href: `/phases/${phaseSlug}` },
            { label: moduleData.title },
          ]}
        />
        
        <header>
          <SectionHeader
            title={moduleData.title}
            subtitle={moduleData.description}
          />
        </header>
        
        {isModule1 ? (
          <Module1Content />
        ) : isModule2 ? (
          <Module2Content />
        ) : (
          <>
            <section aria-labelledby="module-overview-heading">
              <h2 id="module-overview-heading" className="sr-only">Module Overview</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <Card>
                  <h3 className="text-lg font-semibold text-[#1a1f2e] mb-4">Module Overview</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-medium text-[#4a5568] mb-1 uppercase tracking-wide">
                        Estimated Time
                      </p>
                      <p className="text-[#1a1f2e] font-medium">{moduleData.estimatedTime}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#4a5568] mb-1 uppercase tracking-wide">
                        Phase
                      </p>
                      <p className="text-[#1a1f2e] font-medium">{phase.title}</p>
                    </div>
                  </div>
                </Card>
                
                <Card className="lg:col-span-2">
                  <h3 className="text-lg font-semibold text-[#1a1f2e] mb-4">Learning Outcomes</h3>
                  <ul className="space-y-3">
                    {moduleData.outcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#dbeafe] flex items-center justify-center mt-0.5">
                          <span className="text-[#2563eb] text-xs font-bold">{index + 1}</span>
                        </div>
                        <p className="text-[#1a1f2e] flex-1">{outcome}</p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </section>
            
            <section aria-labelledby="templates-heading">
              <h2 id="templates-heading" className="sr-only">Templates and Steps</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card id="templates">
                  <h3 className="text-lg font-semibold text-[#1a1f2e] mb-4">Available Templates</h3>
                  <div className="space-y-3">
                    {moduleData.templateTypes.map((template, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-[#f5f7fa] rounded-lg border border-[#e2e8f0] hover:border-[#cbd5e1] transition-colors"
                      >
                        <span className="text-[#1a1f2e] text-sm">{template}</span>
                        <Badge variant="info">Template</Badge>
                      </div>
                    ))}
                  </div>
                </Card>
                
                <Card>
                  <h3 className="text-lg font-semibold text-[#1a1f2e] mb-4">Module Steps</h3>
                  <div className="space-y-3">
                    <div className="p-4 bg-[#f5f7fa] rounded-lg border border-[#e2e8f0]">
                      <p className="text-[#4a5568] text-sm">
                        Step-by-step guidance will be available here. This section will include detailed instructions, checklists, and best practices for completing this module.
                      </p>
                    </div>
                    <div className="p-4 bg-[#f5f7fa] rounded-lg border border-[#e2e8f0]">
                      <p className="text-[#4a5568] text-sm">
                        Interactive elements and progress tracking will be integrated to help you complete the module systematically.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

