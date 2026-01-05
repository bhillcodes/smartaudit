'use client';

import { useState, useMemo } from 'react';
import { SectionHeader, Card, Badge, Button, Input } from '@/components';
import { getAllTemplates, type Template, type TemplateType } from '@/lib/templates';
import { getAllPhases } from '@/content/curriculum';
import { getTemplateColor } from '@/lib/template-colors';
import { useAuth } from '@/lib/use-auth';

type SortOption = 'name-asc' | 'name-desc' | 'phase-asc';

/**
 * Main Templates page component.
 * Uses split component pattern to prevent hook-order violations:
 * - All hooks are called unconditionally at the top
 * - Member/admin-only hooks are moved to TemplatesAuthed component
 * - Public users see TemplatesPublicPreview (no hooks)
 */
export default function TemplatesPage() {
  // Must call useAuth unconditionally - never skip this hook
  const { user, loading } = useAuth();

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#4a5568]">Loading...</div>
      </div>
    );
  }

  // Show public preview for unauthenticated users (no hooks called in this branch)
  if (!user || user.role === 'public') {
    return <TemplatesPublicPreview />;
  }

  // Show full templates for authenticated users (member/admin)
  return <TemplatesAuthed />;
}

/**
 * Public preview component - no hooks, just static preview content
 */
function TemplatesPublicPreview() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Templates"
          subtitle="Browse and access all available audit templates"
        />
        
        <Card>
          <div className="text-center py-16">
            <div className="mb-6">
              <svg
                className="mx-auto h-16 w-16 text-[#718096]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#1a1f2e] mb-2">Templates Available</h3>
            <p className="text-[#4a5568] mb-6 max-w-md mx-auto">
              Sign in to access our comprehensive library of audit templates, including risk matrices, assessment checklists, scope documents, and more.
            </p>
            <Button variant="primary" size="md" href="/login">
              Sign In to Access Templates
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

/**
 * Authenticated templates view - all member/admin-only hooks live here
 * This ensures hooks are always called in the same order for authenticated users
 */
function TemplatesAuthed() {
  // All hooks are called unconditionally - no early returns before hooks
  const allTemplates = getAllTemplates();
  const phases = getAllPhases();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhase, setSelectedPhase] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<TemplateType | 'all'>('all');
  const [sortOption, setSortOption] = useState<SortOption>('name-asc');

  const filteredAndSortedTemplates = useMemo(() => {
    const filtered = allTemplates.filter((template) => {
      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.moduleTitle.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Phase filter
      const matchesPhase = selectedPhase === 'all' || template.phase === selectedPhase;
      
      // Type filter
      const matchesType = selectedType === 'all' || template.type === selectedType;
      
      return matchesSearch && matchesPhase && matchesType;
    });

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortOption) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'phase-asc':
          return a.phaseTitle.localeCompare(b.phaseTitle) || a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return sorted;
  }, [allTemplates, searchQuery, selectedPhase, selectedType, sortOption]);

  const getStatusBadge = (status: Template['status']) => {
    switch (status) {
      case 'available':
        return <Badge variant="success">Available</Badge>;
      case 'coming-soon':
        return <Badge variant="warning">Coming Soon</Badge>;
      case 'premium':
        return <Badge variant="info">Premium</Badge>;
    }
  };

  const getTypeBadge = (type: TemplateType) => {
    switch (type) {
      case 'Sheet':
        return <Badge variant="default">Sheet</Badge>;
      case 'Doc':
        return <Badge variant="info">Doc</Badge>;
      case 'Checklist':
        return <Badge variant="success">Checklist</Badge>;
      case 'Simulator':
        return <Badge variant="warning">Simulator</Badge>;
    }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader
          title="Templates"
          subtitle="Browse and access all available audit templates"
        />

        {/* Filters and Search */}
        <div className="mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="md:col-span-2 lg:col-span-2">
              <Input
                label="Search Templates"
                type="text"
                placeholder="Search by template name or module..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#1a1f2e] mb-2">
                Filter by Phase
              </label>
              <select
                value={selectedPhase}
                onChange={(e) => setSelectedPhase(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#e2e8f0] rounded-lg text-[#1a1f2e] focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb] transition-all duration-200 hover:border-[#cbd5e1]"
              >
                <option value="all">All Phases</option>
                {phases.map((phase) => (
                  <option key={phase.slug} value={phase.slug}>
                    {phase.title}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#1a1f2e] mb-2">
                Filter by Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as TemplateType | 'all')}
                className="w-full px-4 py-2.5 bg-white border border-[#e2e8f0] rounded-lg text-[#1a1f2e] focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb] transition-all duration-200 hover:border-[#cbd5e1]"
              >
                <option value="all">All Types</option>
                <option value="Sheet">Sheet</option>
                <option value="Doc">Doc</option>
                <option value="Checklist">Checklist</option>
                <option value="Simulator">Simulator</option>
              </select>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#4a5568]">
              Showing {filteredAndSortedTemplates.length} of {allTemplates.length} templates
            </p>
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-[#1a1f2e]">Sort:</label>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="px-3 py-1.5 bg-white border border-[#e2e8f0] rounded-lg text-[#1a1f2e] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb] transition-all duration-200 hover:border-[#cbd5e1]"
              >
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
                <option value="phase-asc">By Phase</option>
              </select>
            </div>
          </div>
        </div>

        {/* Template Results */}
        {filteredAndSortedTemplates.length === 0 ? (
          <Card>
            <div className="text-center py-16">
              <div className="mb-6">
                <svg
                  className="mx-auto h-16 w-16 text-[#718096]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#1a1f2e] mb-2">No templates found</h3>
              <p className="text-[#4a5568] mb-6 max-w-md mx-auto">
                {searchQuery || selectedPhase !== 'all' || selectedType !== 'all'
                  ? "Try adjusting your search terms or filters to find what you're looking for."
                  : "No templates are available at the moment."}
              </p>
              {(searchQuery || selectedPhase !== 'all' || selectedType !== 'all') && (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedPhase('all');
                    setSelectedType('all');
                  }}
                >
                  Clear All Filters
                </Button>
              )}
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedTemplates.map((template, index) => (
              <Card key={index} hover glow className={getTemplateColor(template.name)}>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-[#1a1f2e] flex-1 pr-2">
                    {template.name}
                  </h3>
                  {getStatusBadge(template.status)}
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  {getTypeBadge(template.type)}
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-[#4a5568]">Phase:</span>
                    <span className="text-[#1a1f2e]">{template.phaseTitle}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-[#4a5568]">Module:</span>
                    <span className="text-[#1a1f2e]">{template.moduleTitle}</span>
                  </div>
                </div>
                
                <Button
                  variant="primary"
                  size="sm"
                  href={template.href}
                  className="w-full"
                >
                  Open Template
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
