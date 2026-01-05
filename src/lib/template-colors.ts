// Unique pastel accent colors for template cards
export const templateColors: Record<string, string> = {
  // Planning Phase Templates
  'Risk Matrix': 'bg-[#dbeafe] border-[#93c5fd]', // pastel-blue
  'Risk Register': 'bg-[#dbeafe] border-[#93c5fd]',
  'Assessment Checklist': 'bg-[#d1fae5] border-[#6ee7b7]', // pastel-mint
  'Scope Document': 'bg-[#e9d5ff] border-[#c084fc]', // pastel-lavender
  'Terms of Reference': 'bg-[#e9d5ff] border-[#c084fc]',
  'Engagement Letter': 'bg-[#e9d5ff] border-[#c084fc]',
  'Audit Plan': 'bg-[#fed7aa] border-[#fb923c]', // pastel-peach
  'Resource Allocation': 'bg-[#fed7aa] border-[#fb923c]',
  'Timeline Template': 'bg-[#fed7aa] border-[#fb923c]',
  'Stakeholder Map': 'bg-[#ccfbf1] border-[#5eead4]', // pastel-teal
  'Communication Plan': 'bg-[#ccfbf1] border-[#5eead4]',
  'Engagement Log': 'bg-[#ccfbf1] border-[#5eead4]',
  'Document Index': 'bg-[#fef3c7] border-[#fcd34d]', // pastel-yellow
  'Naming Convention Guide': 'bg-[#fef3c7] border-[#fcd34d]',
  'Template Library': 'bg-[#fef3c7] border-[#fcd34d]',
  
  // Implementation Phase Templates
  'Fieldwork Checklist': 'bg-[#d1fae5] border-[#6ee7b7]',
  'Evidence Log': 'bg-[#dbeafe] border-[#93c5fd]',
  'Observation Notes': 'bg-[#e9d5ff] border-[#c084fc]',
  'Test Plan': 'bg-[#fed7aa] border-[#fb923c]',
  'Test Results': 'bg-[#ccfbf1] border-[#5eead4]',
  'Sampling Worksheet': 'bg-[#fef3c7] border-[#fcd34d]',
  'Evidence Request List': 'bg-[#dbeafe] border-[#93c5fd]',
  'Evidence Evaluation': 'bg-[#d1fae5] border-[#6ee7b7]',
  'Finding Template': 'bg-[#e9d5ff] border-[#c084fc]',
  'Recommendation Log': 'bg-[#fed7aa] border-[#fb923c]',
  'Issue Tracking': 'bg-[#ccfbf1] border-[#5eead4]',
  'Interim Report': 'bg-[#fef3c7] border-[#fcd34d]',
  'Communication Log': 'bg-[#dbeafe] border-[#93c5fd]',
  'Status Update': 'bg-[#d1fae5] border-[#6ee7b7]',
  'Review Checklist': 'bg-[#e9d5ff] border-[#c084fc]',
  'Quality Assessment': 'bg-[#fed7aa] border-[#fb923c]',
  'Improvement Plan': 'bg-[#ccfbf1] border-[#5eead4]',
  
  // Closing Phase Templates
  'Report Template': 'bg-[#dbeafe] border-[#93c5fd]',
  'Executive Summary': 'bg-[#d1fae5] border-[#6ee7b7]',
  'Detailed Findings': 'bg-[#e9d5ff] border-[#c084fc]',
  'Response Request': 'bg-[#fed7aa] border-[#fb923c]',
  'Response Log': 'bg-[#ccfbf1] border-[#5eead4]',
  'Action Plan': 'bg-[#fef3c7] border-[#fcd34d]',
  'Follow-up Schedule': 'bg-[#dbeafe] border-[#93c5fd]',
  'Tracking Template': 'bg-[#d1fae5] border-[#6ee7b7]',
  'Success Criteria': 'bg-[#e9d5ff] border-[#c084fc]',
  'Lessons Learned': 'bg-[#fed7aa] border-[#fb923c]',
  'Best Practices Guide': 'bg-[#ccfbf1] border-[#5eead4]',
  'Knowledge Base': 'bg-[#fef3c7] border-[#fcd34d]',
  'Closure Checklist': 'bg-[#dbeafe] border-[#93c5fd]',
  'Archive Index': 'bg-[#d1fae5] border-[#6ee7b7]',
  'Engagement Summary': 'bg-[#e9d5ff] border-[#c084fc]',
};

export function getTemplateColor(templateName: string): string {
  return templateColors[templateName] || 'bg-[#f5f7fa] border-[#e2e8f0]';
}

