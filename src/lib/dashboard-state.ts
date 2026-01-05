export interface PhaseProgress {
  phaseSlug: string;
  progress: number;
}

export interface LastVisitedModule {
  phaseSlug: string;
  moduleSlug: string;
  moduleTitle: string;
  phaseTitle: string;
  visitedAt: number;
}

const STORAGE_KEYS = {
  PHASE_PROGRESS: 'audit-framework-phase-progress',
  LAST_VISITED_MODULE: 'audit-framework-last-visited-module',
} as const;

export function getPhaseProgress(): PhaseProgress[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.PHASE_PROGRESS);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading phase progress:', error);
  }
  
  // Return default mock progress
  return [
    { phaseSlug: 'planning', progress: 85 },
    { phaseSlug: 'implementation', progress: 45 },
    { phaseSlug: 'closing', progress: 0 },
  ];
}

export function setPhaseProgress(progress: PhaseProgress[]): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEYS.PHASE_PROGRESS, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving phase progress:', error);
  }
}

export function getLastVisitedModule(): LastVisitedModule | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.LAST_VISITED_MODULE);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading last visited module:', error);
  }
  
  return null;
}

export function setLastVisitedModule(module: LastVisitedModule): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_VISITED_MODULE, JSON.stringify(module));
  } catch (error) {
    console.error('Error saving last visited module:', error);
  }
}

// Initialize default progress if not exists
export function initializeDefaultProgress(): void {
  if (typeof window === 'undefined') return;
  
  const existing = localStorage.getItem(STORAGE_KEYS.PHASE_PROGRESS);
  if (!existing) {
    setPhaseProgress([
      { phaseSlug: 'planning', progress: 85 },
      { phaseSlug: 'implementation', progress: 45 },
      { phaseSlug: 'closing', progress: 0 },
    ]);
  }
}

/**
 * Get progress for a specific phase
 */
export function getProgressForPhase(phaseSlug: string): number {
  const allProgress = getPhaseProgress();
  const phaseProgress = allProgress.find((p) => p.phaseSlug === phaseSlug);
  return phaseProgress?.progress || 0;
}

