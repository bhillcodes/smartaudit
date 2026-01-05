export interface Module {
  slug: string;
  title: string;
  description: string;
  outcomes: string[];
  estimatedTime: string;
  templateTypes: string[];
}

export interface Phase {
  slug: string;
  title: string;
  description: string;
  modules: Module[];
}

export const curriculum: Phase[] = [
  {
    slug: 'planning',
    title: 'Planning Phase',
    description: 'Initial planning and preparation for the audit, including risk assessment and scope definition.',
    modules: [
      {
        slug: 'risk-assessment',
        title: 'Retrospective & Risk Memory',
        description: 'Understanding past audit patterns to prevent repeated failures.',
        outcomes: [
          'Understand risk assessment methodologies',
          'Identify key risk areas',
          'Develop risk-based audit strategies',
          'Document risk assessment findings'
        ],
        estimatedTime: '4-6 hours',
        templateTypes: ['Risk Matrix', 'Risk Register', 'Assessment Checklist']
      },
      {
        slug: 'scope-definition',
        title: 'Scope Intelligence',
        description: 'Designing a clear, controlled, and predictable audit scope.',
        outcomes: [
          'Define audit scope and objectives',
          'Identify audit boundaries',
          'Establish audit criteria',
          'Document scope limitations'
        ],
        estimatedTime: '3-4 hours',
        templateTypes: ['Scope Document', 'Terms of Reference', 'Engagement Letter']
      },
      {
        slug: 'audit-planning',
        title: 'Audit Planning',
        description: 'Develop a comprehensive audit plan that outlines the approach, resources, and timeline for the audit.',
        outcomes: [
          'Create detailed audit plans',
          'Allocate resources effectively',
          'Establish audit timelines',
          'Define audit procedures'
        ],
        estimatedTime: '5-7 hours',
        templateTypes: ['Audit Plan', 'Resource Allocation', 'Timeline Template']
      },
      {
        slug: 'stakeholder-engagement',
        title: 'Stakeholder Engagement',
        description: 'Identify and engage with key stakeholders to ensure effective communication and collaboration.',
        outcomes: [
          'Identify key stakeholders',
          'Develop communication plans',
          'Establish engagement protocols',
          'Document stakeholder expectations'
        ],
        estimatedTime: '2-3 hours',
        templateTypes: ['Stakeholder Map', 'Communication Plan', 'Engagement Log']
      },
      {
        slug: 'documentation-setup',
        title: 'Documentation Setup',
        description: 'Establish documentation standards and systems for organizing audit evidence and findings.',
        outcomes: [
          'Set up documentation structure',
          'Define naming conventions',
          'Establish version control',
          'Create documentation templates'
        ],
        estimatedTime: '2-3 hours',
        templateTypes: ['Document Index', 'Naming Convention Guide', 'Template Library']
      }
    ]
  },
  {
    slug: 'implementation',
    title: 'Implementation Phase',
    description: 'Execute audit procedures, collect evidence, and perform testing according to the audit plan.',
    modules: [
      {
        slug: 'fieldwork-execution',
        title: 'Fieldwork Execution',
        description: 'Conduct on-site or remote audit procedures to gather evidence and test controls.',
        outcomes: [
          'Execute audit procedures effectively',
          'Collect sufficient audit evidence',
          'Document fieldwork activities',
          'Identify control weaknesses'
        ],
        estimatedTime: '8-12 hours',
        templateTypes: ['Fieldwork Checklist', 'Evidence Log', 'Observation Notes']
      },
      {
        slug: 'testing-procedures',
        title: 'Testing Procedures',
        description: 'Perform substantive and compliance testing to validate controls and processes.',
        outcomes: [
          'Design effective test procedures',
          'Execute test plans',
          'Document test results',
          'Evaluate test outcomes'
        ],
        estimatedTime: '6-8 hours',
        templateTypes: ['Test Plan', 'Test Results', 'Sampling Worksheet']
      },
      {
        slug: 'evidence-collection',
        title: 'Evidence Collection',
        description: 'Systematically collect, organize, and evaluate audit evidence to support findings.',
        outcomes: [
          'Collect relevant audit evidence',
          'Organize evidence systematically',
          'Evaluate evidence quality',
          'Maintain evidence chain of custody'
        ],
        estimatedTime: '5-7 hours',
        templateTypes: ['Evidence Request List', 'Evidence Log', 'Evidence Evaluation']
      },
      {
        slug: 'finding-documentation',
        title: 'Finding Documentation',
        description: 'Document audit findings, including observations, criteria, condition, and recommendations.',
        outcomes: [
          'Document findings clearly',
          'Link findings to criteria',
          'Assess finding significance',
          'Develop recommendations'
        ],
        estimatedTime: '4-6 hours',
        templateTypes: ['Finding Template', 'Recommendation Log', 'Issue Tracking']
      },
      {
        slug: 'interim-communication',
        title: 'Interim Communication',
        description: 'Communicate preliminary findings and progress updates to stakeholders throughout the audit.',
        outcomes: [
          'Prepare interim reports',
          'Communicate findings effectively',
          'Manage stakeholder expectations',
          'Document communications'
        ],
        estimatedTime: '3-4 hours',
        templateTypes: ['Interim Report', 'Communication Log', 'Status Update']
      },
      {
        slug: 'quality-review',
        title: 'Quality Review',
        description: 'Conduct quality reviews of audit work to ensure compliance with standards and completeness.',
        outcomes: [
          'Perform quality reviews',
          'Identify improvement areas',
          'Ensure compliance with standards',
          'Document review findings'
        ],
        estimatedTime: '3-5 hours',
        templateTypes: ['Review Checklist', 'Quality Assessment', 'Improvement Plan']
      }
    ]
  },
  {
    slug: 'closing',
    title: 'Closing Phase',
    description: 'Finalize audit work, prepare reports, and ensure proper closure of the audit engagement.',
    modules: [
      {
        slug: 'report-preparation',
        title: 'Report Preparation',
        description: 'Compile and prepare the final audit report with findings, conclusions, and recommendations.',
        outcomes: [
          'Structure audit reports effectively',
          'Present findings clearly',
          'Develop actionable recommendations',
          'Ensure report quality'
        ],
        estimatedTime: '6-8 hours',
        templateTypes: ['Report Template', 'Executive Summary', 'Detailed Findings']
      },
      {
        slug: 'management-response',
        title: 'Management Response',
        description: 'Obtain and document management responses to audit findings and recommendations.',
        outcomes: [
          'Request management responses',
          'Evaluate response adequacy',
          'Document responses',
          'Track response commitments'
        ],
        estimatedTime: '2-3 hours',
        templateTypes: ['Response Request', 'Response Log', 'Action Plan']
      },
      {
        slug: 'follow-up-planning',
        title: 'Follow-up Planning',
        description: 'Develop plans for following up on audit recommendations and tracking implementation progress.',
        outcomes: [
          'Create follow-up schedules',
          'Define success criteria',
          'Establish tracking mechanisms',
          'Document follow-up plans'
        ],
        estimatedTime: '2-3 hours',
        templateTypes: ['Follow-up Schedule', 'Tracking Template', 'Success Criteria']
      },
      {
        slug: 'knowledge-transfer',
        title: 'Knowledge Transfer',
        description: 'Transfer audit knowledge and insights to stakeholders and document lessons learned.',
        outcomes: [
          'Document lessons learned',
          'Share best practices',
          'Transfer knowledge effectively',
          'Update audit methodologies'
        ],
        estimatedTime: '2-4 hours',
        templateTypes: ['Lessons Learned', 'Best Practices Guide', 'Knowledge Base']
      },
      {
        slug: 'engagement-closure',
        title: 'Engagement Closure',
        description: 'Formally close the audit engagement, archive documentation, and complete administrative tasks.',
        outcomes: [
          'Complete administrative tasks',
          'Archive audit documentation',
          'Close engagement formally',
          'Update audit register'
        ],
        estimatedTime: '2-3 hours',
        templateTypes: ['Closure Checklist', 'Archive Index', 'Engagement Summary']
      }
    ]
  }
];

export function getPhaseBySlug(slug: string): Phase | undefined {
  return curriculum.find(phase => phase.slug === slug);
}

export function getModuleBySlug(phaseSlug: string, moduleSlug: string): Module | undefined {
  const phase = getPhaseBySlug(phaseSlug);
  return phase?.modules.find(module => module.slug === moduleSlug);
}

export function getAllPhases(): Phase[] {
  return curriculum;
}

