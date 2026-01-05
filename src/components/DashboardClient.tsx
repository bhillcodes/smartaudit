'use client';

import { useState, useEffect } from 'react';
import { Card, ProgressBar, Badge, Button, SectionHeader } from '@/components';
import { getAllPhases, getPhaseBySlug } from '@/content/curriculum';
import {
  getPhaseProgress,
  getLastVisitedModule,
  initializeDefaultProgress,
  type PhaseProgress,
  type LastVisitedModule,
} from '@/lib/dashboard-state';

interface RiskIssue {
  id: string;
  title: string;
  severity: 'high' | 'medium' | 'low';
  status: 'open' | 'in-review' | 'resolved';
  phase: string;
}

interface Template {
  name: string;
  phase: string;
  module: string;
  href: string;
}

export function DashboardClient() {
  // Initialize with empty state to match server render
  const [phaseProgress, setPhaseProgress] = useState<PhaseProgress[]>([]);
  const [lastVisited, setLastVisited] = useState<LastVisitedModule | null>(null);
  const [formattedDate, setFormattedDate] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  // Load data after mount to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
    initializeDefaultProgress();
    setPhaseProgress(getPhaseProgress());
    const visited = getLastVisitedModule();
    setLastVisited(visited);
    
    // Format date client-side only
    if (visited) {
      setFormattedDate(new Date(visited.visitedAt).toLocaleDateString());
    }
  }, []);

  // Mock risk issues data
  const riskIssues: RiskIssue[] = [
    {
      id: '1',
      title: 'Insufficient documentation for Q4 financial controls',
      severity: 'high',
      status: 'open',
      phase: 'Implementation',
    },
    {
      id: '2',
      title: 'Access control review pending for new system',
      severity: 'medium',
      status: 'in-review',
      phase: 'Planning',
    },
    {
      id: '3',
      title: 'Vendor management process needs update',
      severity: 'low',
      status: 'open',
      phase: 'Implementation',
    },
    {
      id: '4',
      title: 'Data backup verification incomplete',
      severity: 'medium',
      status: 'open',
      phase: 'Implementation',
    },
  ];

  // Extract templates from curriculum
  const getAllTemplates = (): Template[] => {
    const phases = getAllPhases();
    const templates: Template[] = [];
    
    phases.forEach((phase) => {
      phase.modules.forEach((module) => {
        module.templateTypes.forEach((templateName) => {
          templates.push({
            name: templateName,
            phase: phase.slug,
            module: module.slug,
            href: `/phases/${phase.slug}/${module.slug}`,
          });
        });
      });
    });
    
    // Return unique templates (first occurrence)
    const uniqueTemplates = templates.filter(
      (template, index, self) =>
        index === self.findIndex((t) => t.name === template.name)
    );
    
    return uniqueTemplates.slice(0, 6); // Return top 6 for quick access
  };

  const templates = getAllTemplates();

  const getSeverityBadge = (severity: RiskIssue['severity']) => {
    switch (severity) {
      case 'high':
        return <Badge variant="error">High</Badge>;
      case 'medium':
        return <Badge variant="warning">Medium</Badge>;
      case 'low':
        return <Badge variant="default">Low</Badge>;
    }
  };

  const getStatusBadge = (status: RiskIssue['status']) => {
    switch (status) {
      case 'open':
        return <Badge variant="error">Open</Badge>;
      case 'in-review':
        return <Badge variant="warning">In Review</Badge>;
      case 'resolved':
        return <Badge variant="success">Resolved</Badge>;
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <SectionHeader
            title="Dashboard"
            subtitle="Track your audit progress and activities"
          />
          <div className="text-center text-[#4a5568] py-12">Loading...</div>
        </div>
      </div>
    );
  }

  const phases = getAllPhases();
  // Calculate progress for Planning phase only - use state instead of calling function that accesses localStorage
  const planningProgress = phaseProgress.find((p) => p.phaseSlug === 'planning')?.progress || 0;

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Dashboard"
          subtitle="Track your audit progress and activities"
        />

        {/* Phase Progress Indicators */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#1a1f2e] mb-6">Phase Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {phases.map((phase) => {
              const progress = phaseProgress.find((p) => p.phaseSlug === phase.slug)?.progress || 0;
              const status = progress === 100 ? 'complete' : progress > 0 ? 'active' : 'upcoming';
              
              return (
                <Card key={phase.slug} hover glow={status === 'active'}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[#1a1f2e] mb-2">{phase.title}</h3>
                      <p className="text-sm text-[#4a5568] mb-3">{phase.description}</p>
                      <ProgressBar
                        value={progress}
                        showLabel
                        variant={status === 'complete' ? 'success' : status === 'active' ? 'default' : 'default'}
                      />
                      <div className="mt-3 flex items-center justify-between">
                        <Badge
                          variant={
                            status === 'complete'
                              ? 'success'
                              : status === 'active'
                              ? 'info'
                              : 'default'
                          }
                        >
                          {status === 'complete' ? 'Complete' : status === 'active' ? 'Active' : 'Upcoming'}
                        </Badge>
                        <Button variant="ghost" size="sm" href={`/phases/${phase.slug}`}>
                          View →
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Continue Where You Left Off */}
        {lastVisited && (
          <div className="mb-8">
            <Card glow className="border-[#2563eb]/50">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-semibold text-[#1a1f2e]">
                      Continue Where You Left Off
                    </h3>
                    <Badge variant="info">Resume</Badge>
                  </div>
                  <p className="text-[#4a5568] mb-1">
                    <span className="text-[#1a1f2e] font-medium">{lastVisited.moduleTitle}</span>
                    {' • '}
                    <span>{lastVisited.phaseTitle}</span>
                  </p>
                  <p className="text-xs text-[#718096]">
                    {formattedDate ? `Last visited ${formattedDate}` : 'Loading...'}
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  href={`/phases/${lastVisited.phaseSlug}/${lastVisited.moduleSlug}`}
                >
                  Continue
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Overall Progress */}
        <div className="mb-8">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#1a1f2e]">Overall progress in Planning phase</h3>
              <span className="text-2xl font-bold text-[#2563eb]">{planningProgress}%</span>
            </div>
            <ProgressBar value={planningProgress} showLabel variant="default" />
            <div className="mt-4 flex items-center gap-2">
              <Badge variant={planningProgress >= 70 ? 'success' : planningProgress >= 40 ? 'info' : 'warning'}>
                {planningProgress >= 70 ? 'On Track' : planningProgress >= 40 ? 'In Progress' : 'Getting Started'}
              </Badge>
            </div>
          </Card>
        </div>

        {/* Risk Memory Snapshot */}
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1a1f2e] mb-2">Risk Memory Snapshot</h2>
            <p className="text-[#4a5568] mb-6">
              A quick view of recurring issues and open risks pulled from your audit memory. Use this to spot patterns early and prioritize what to fix before the next checkpoint.
            </p>
            <Card>
              <div className="space-y-4">
                {riskIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="p-4 bg-[#f5f7fa] rounded-lg border border-[#e2e8f0] hover:border-[#cbd5e1] transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-[#1a1f2e] font-medium flex-1">{issue.title}</h4>
                    <div className="flex items-center gap-2 ml-4">
                      {getSeverityBadge(issue.severity)}
                      {getStatusBadge(issue.status)}
                      </div>
                    </div>
                    <p className="text-xs text-[#4a5568]">{issue.phase} Phase</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-[#e2e8f0]">
              <Button variant="secondary" size="sm" href="/phases">
                View All Issues
              </Button>
            </div>
          </Card>
        </div>

        {/* Quick Access Templates */}
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1a1f2e] mb-2">Quick Access Templates</h2>
            <p className="text-[#4a5568] mb-6">
              Jump into the core planning templates you&apos;ll use throughout the phase. These are the same artifacts you&apos;ll complete while following the modules.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {templates.map((template, index) => {
                // Template descriptions mapping
                const templateDescriptions: Record<string, string> = {
                  'Risk Matrix': 'Score and visualize risks by likelihood and impact.',
                  'Risk Register': 'Track risks, owners, mitigations, and status over time.',
                  'Assessment Checklist': 'Standardize evidence collection and control testing steps.',
                  'Scope Document': 'Define what&apos;s in/out of scope and why.',
                  'Terms of Reference': 'Align stakeholders on objectives, roles, and boundaries.',
                  'Engagement Letter': 'Formalize the engagement details, responsibilities, and timing.',
                };
                
                const description = templateDescriptions[template.name] || '';
                
                return (
                  <Card key={index} hover>
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-[#1a1f2e] font-medium flex-1">{template.name}</h4>
                      <Badge variant="info">Template</Badge>
                    </div>
                    {description && (
                      <p className="text-sm text-[#4a5568] mb-3">
                        {description}
                      </p>
                    )}
                    <p className="text-xs text-[#718096] mb-3">
                      {getPhaseBySlug(template.phase)?.title}
                    </p>
                    <Button variant="ghost" size="sm" href={template.href} className="w-full">
                      Open Template →
                    </Button>
                  </Card>
                );
              })}
            </div>
        </div>
      </div>
    </div>
  );
}

