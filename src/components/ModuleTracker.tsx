'use client';

import { useEffect } from 'react';
import { setLastVisitedModule, type LastVisitedModule } from '@/lib/dashboard-state';

interface ModuleTrackerProps {
  phaseSlug: string;
  moduleSlug: string;
  moduleTitle: string;
  phaseTitle: string;
}

export function ModuleTracker({
  phaseSlug,
  moduleSlug,
  moduleTitle,
  phaseTitle,
}: ModuleTrackerProps) {
  useEffect(() => {
    const moduleData: LastVisitedModule = {
      phaseSlug,
      moduleSlug,
      moduleTitle,
      phaseTitle,
      visitedAt: Date.now(),
    };
    setLastVisitedModule(moduleData);
  }, [phaseSlug, moduleSlug, moduleTitle, phaseTitle]);

  return null;
}

