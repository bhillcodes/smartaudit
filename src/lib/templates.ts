import { getAllPhases } from '@/content/curriculum';

export type TemplateType = 'Sheet' | 'Doc' | 'Checklist' | 'Simulator';
export type TemplateStatus = 'available' | 'coming-soon' | 'premium';

export interface Template {
  name: string;
  phase: string;
  phaseTitle: string;
  module: string;
  moduleTitle: string;
  moduleSlug: string;
  type: TemplateType;
  status: TemplateStatus;
  href: string;
}

// Map template names to types (you can expand this logic)
const getTemplateType = (templateName: string): TemplateType => {
  const name = templateName.toLowerCase();
  if (name.includes('checklist') || name.includes('check')) {
    return 'Checklist';
  }
  if (name.includes('simulator') || name.includes('sim')) {
    return 'Simulator';
  }
  if (name.includes('sheet') || name.includes('register') || name.includes('matrix')) {
    return 'Sheet';
  }
  return 'Doc';
};

// Map template names to status (you can expand this logic)
const getTemplateStatus = (templateName: string, moduleTitle: string): TemplateStatus => {
  // Mock logic - you can customize this
  if (templateName.toLowerCase().includes('premium') || moduleTitle.toLowerCase().includes('advanced')) {
    return 'premium';
  }
  if (templateName.toLowerCase().includes('coming') || templateName.toLowerCase().includes('soon')) {
    return 'coming-soon';
  }
  return 'available';
};

export function getAllTemplates(): Template[] {
  const phases = getAllPhases();
  const templates: Template[] = [];
  
  phases.forEach((phase) => {
    phase.modules.forEach((module) => {
      module.templateTypes.forEach((templateName) => {
        templates.push({
          name: templateName,
          phase: phase.slug,
          phaseTitle: phase.title,
          module: module.slug,
          moduleTitle: module.title,
          moduleSlug: module.slug,
          type: getTemplateType(templateName),
          status: getTemplateStatus(templateName, module.title),
          href: `/phases/${phase.slug}/${module.slug}#templates`,
        });
      });
    });
  });
  
  // Remove duplicates (keep first occurrence)
  const uniqueTemplates = templates.filter(
    (template, index, self) =>
      index === self.findIndex((t) => t.name === template.name && t.phase === template.phase)
  );
  
  return uniqueTemplates;
}

