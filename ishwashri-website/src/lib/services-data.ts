export interface SubService {
  name: string;
  description: string;
}

export interface ServiceDomain {
  id: string;
  name: string;
  tagline: string;
  subServices: SubService[];
}

export const serviceDomains: ServiceDomain[] = [
  {
    id: 'salesforce',
    name: 'Salesforce',
    tagline: 'End-to-end Salesforce expertise from strategy to go-live.',
    subServices: [
      {
        name: 'Consulting',
        description: 'Define CRM roadmaps aligned with your sales, service, and marketing goals.',
      },
      {
        name: 'Architecture',
        description: 'Design scalable org structures, data models, and integration patterns.',
      },
      {
        name: 'Build',
        description: 'Implement custom objects, flows, Apex, and Lightning components.',
      },
      {
        name: 'Testing',
        description: 'Validate deployments with unit tests, UAT scripting, and regression suites.',
      },
    ],
  },
  {
    id: 'data',
    name: 'Data',
    tagline: 'Turn raw data into reliable, decision-ready assets.',
    subServices: [
      {
        name: 'Consulting',
        description: 'Assess data maturity and craft a modern data strategy.',
      },
      {
        name: 'Architecture',
        description: 'Design data lakes, warehouses, and pipeline frameworks.',
      },
      {
        name: 'Build',
        description: 'Develop ETL pipelines, dbt models, and reporting layers.',
      },
      {
        name: 'Testing',
        description: 'Ensure data quality with automated reconciliation and profiling.',
      },
    ],
  },
  {
    id: 'ai',
    name: 'AI',
    tagline: 'Practical AI solutions grounded in business value.',
    subServices: [
      {
        name: 'Consulting',
        description: 'Identify high-ROI AI opportunities and build a prioritized roadmap.',
      },
      {
        name: 'Architecture',
        description: 'Design ML pipelines, model registries, and inference infrastructure.',
      },
      {
        name: 'Build',
        description: 'Build and fine-tune models, agents, and LLM-powered features.',
      },
      {
        name: 'Testing',
        description: 'Evaluate model accuracy, fairness, and production reliability.',
      },
    ],
  },
  {
    id: 'pricing',
    name: 'Pricing',
    tagline: 'Smarter pricing engines that adapt as markets move.',
    subServices: [
      {
        name: 'Consulting',
        description: 'Audit pricing logic and surface revenue optimisation opportunities.',
      },
      {
        name: 'Architecture',
        description: 'Design rule engines, CPQ integrations, and pricing APIs.',
      },
      {
        name: 'Build',
        description: 'Implement dynamic pricing workflows and Salesforce CPQ configurations.',
      },
      {
        name: 'Testing',
        description: 'Validate pricing accuracy across product catalogs and edge cases.',
      },
    ],
  },
  {
    id: 'integration',
    name: 'Integration',
    tagline: 'Seamless connectivity across your enterprise technology stack.',
    subServices: [
      {
        name: 'Consulting',
        description: 'Map integration landscapes and recommend patterns and platforms.',
      },
      {
        name: 'Architecture',
        description: 'Design event-driven, API-first, or middleware-based architectures.',
      },
      {
        name: 'Build',
        description: 'Build integrations using MuleSoft, Boomi, or custom REST/GraphQL APIs.',
      },
      {
        name: 'Testing',
        description: 'End-to-end integration testing covering contracts, load, and failover.',
      },
    ],
  },
];
