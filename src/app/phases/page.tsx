import { SectionHeader, Card, Badge, ProgressBar, Button, PhaseDiagram } from '@/components';
import { getAllPhases } from '@/content/curriculum';
import { requireAuth } from '@/lib/auth';

export default async function Phases() {
  await requireAuth();
  const phases = getAllPhases();
  
  const getPhaseProgress = (phase: typeof phases[0]) => {
    // Placeholder: calculate progress based on completed modules
    // For now, return a static value
    if (phase.slug === 'planning') return 100;
    if (phase.slug === 'implementation') return 65;
    return 0;
  };
  
  const getPhaseStatus = (phase: typeof phases[0]) => {
    const progress = getPhaseProgress(phase);
    if (progress === 100) return 'complete' as const;
    if (progress > 0) return 'active' as const;
    return 'upcoming' as const;
  };
  
  const getStatusBadge = (status: 'complete' | 'active' | 'upcoming') => {
    switch (status) {
      case 'complete':
        return <Badge variant="success">Complete</Badge>;
      case 'active':
        return <Badge variant="info">Active</Badge>;
      case 'upcoming':
        return <Badge variant="default">Upcoming</Badge>;
    }
  };

  const getPhaseColor = (phaseSlug: string) => {
    switch (phaseSlug) {
      case 'planning':
        return 'text-[#a78bfa]'; // pastel purple
      case 'implementation':
        return 'text-[#60a5fa]'; // pastel blue
      case 'closing':
        return 'text-[#34d399]'; // pastel green
      default:
        return 'text-[#1a1f2e]';
    }
  };
  
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <header>
          <SectionHeader
            title="Audit Phases"
            subtitle="Navigate through the structured phases of the audit framework"
          />
        </header>
        
        <PhaseDiagram />
        
        <section aria-labelledby="phases-list-heading">
          <h2 id="phases-list-heading" className="sr-only">Phases List</h2>
          <div className="space-y-6">
          {phases.map((phase) => {
            const progress = getPhaseProgress(phase);
            const status = getPhaseStatus(phase);
            
            return (
              <Card key={phase.slug} hover glow={status === 'active'}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className={`text-2xl font-semibold ${getPhaseColor(phase.slug)}`}>{phase.title}</h3>
                      {getStatusBadge(status)}
                    </div>
                    <p className="text-[#4a5568] mb-4">{phase.description}</p>
                    <div className="mb-4">
                      <ProgressBar
                        value={progress}
                        showLabel
                        variant={status === 'complete' ? 'success' : status === 'active' ? 'default' : 'default'}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-[#4a5568]">
                        {phase.modules.length} modules in this phase
                      </p>
                      <Button variant="secondary" size="sm" href={`/phases/${phase.slug}`}>
                        View Modules
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
          </div>
        </section>
      </div>
    </div>
  );
}
