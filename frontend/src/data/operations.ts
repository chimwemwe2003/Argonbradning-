import type { AnalyticsEvent, CrmStage, EmailInfrastructure, RiskFlowStep } from '../types';

export const crmStages: CrmStage[] = [
  {
    name: 'Lead',
    intent: 'Capture inbound interest from Risk Scan, referrals, and campaigns.',
    exitCriteria: 'Lead sourced, ICP fit confirmed, and routing owner assigned.',
    requiredFields: ['Source channel', 'ICP score', 'Routing owner', 'Time captured'],
  },
  {
    name: 'Demonstration',
    intent: 'Deliver contextual walkthrough with hero variant that matches channel promise.',
    exitCriteria: 'Demo recording shared, success criteria captured, pilot decision date logged.',
    requiredFields: ['Demo link', 'Decision date', 'Pilot success metric', 'Stakeholder stack'],
  },
  {
    name: 'Pilot Evaluation',
    intent: 'Align on concierge wizard scope and define what “success” means for finance and ops.',
    exitCriteria: 'Handoff checklists approved, weekly scorecard owners assigned, data access confirmed.',
    requiredFields: ['Pilot sponsor', 'Concierge upload scope', 'Weekly scorecard owner', 'Data connectors'],
  },
  {
    name: 'Pilot',
    intent: 'Run 2-week execution rhythm with huddles, Top 5 actions, and finance-ready proof.',
    exitCriteria: 'Stockouts reduced or cash recovered hits target, executive summary endorsed.',
    requiredFields: ['Pilot start date', 'Scorecard link', 'Finance reviewer', 'Risk notes'],
  },
  {
    name: 'Rollout',
    intent: 'Scale the winning workflow across channels with automation and governance.',
    exitCriteria: 'Rollout playbook signed, enablement complete, analytics hooks monitored.',
    requiredFields: ['Rollout scope', 'Automation backlog', 'Training cadence', 'Executive sponsor'],
  },
];

export const riskScanLeadFlow: RiskFlowStep[] = [
  {
    step: 'Lead Capture',
    owner: 'Marketing Ops',
    detail: 'Progressive form with SKU-level upload, value calculator, and compliance opt-in.',
    sla: '< 5 minutes to create CRM record with ICP score.',
  },
  {
    step: 'Routing',
    owner: 'RevOps Bot',
    detail: 'Priority score pushes hot leads to demo concierge via Slack and email.',
    sla: '15 minutes to first human contact.',
  },
  {
    step: 'Demo Concierge',
    owner: 'Growth PM',
    detail: 'Shares tailored landing hero, schedules pilot orientation, and bundles case study templates.',
    sla: 'Same business day scheduling.',
  },
  {
    step: 'Pilot Prep',
    owner: 'Implementation',
    detail: 'Concierge wizard session to import historical risk data and assign scorecard owners.',
    sla: '48 hours to “ready for pilot”.',
  },
];

export const emailInfrastructure: EmailInfrastructure = {
  domain: 'argonbranding.com',
  authentication: [
    { record: 'SPF', status: 'pass', notes: 'v=spf1 include:_spf.google.com include:sendgrid.net ~all' },
    { record: 'DKIM', status: 'pass', notes: '1024-bit key rotated quarterly; selector=argon1' },
    { record: 'DMARC', status: 'pass', notes: 'p=quarantine; rua=mailto:dmarc@argonbranding.com' },
  ],
  reputation: [
    { tool: 'GlockApps', cadence: 'Weekly', threshold: '> 90% inbox placement' },
    { tool: 'Postmaster Tools', cadence: 'Daily', threshold: '< 0.1% complaint rate' },
    { tool: 'SendGrid Reputation', cadence: 'Daily', threshold: '> 95 sender score' },
  ],
};

export const analyticsPlan: AnalyticsEvent[] = [
  {
    page: 'Hero · Brand & Design',
    event: 'cta_book_demo',
    goal: 'Drive high-intent calls',
    dashboardField: 'Channel Volume → Booked Demonstrations',
  },
  {
    page: 'UI Kit · Component Tab',
    event: 'component_copy',
    goal: 'Measure adoption of design tokens',
    dashboardField: 'Scorecard → Enablement Completion',
  },
  {
    page: 'Risk Scan Lead Flow',
    event: 'risk_scan_submit',
    goal: 'Track lead-to-demo velocity',
    dashboardField: 'Pipeline → Leads Qualified',
  },
  {
    page: 'Weekly Scorecard',
    event: 'recommendation_saved',
    goal: 'Action accountability',
    dashboardField: 'Scorecard → Top Actions Logged',
  },
  {
    page: 'Pilot Success Kit',
    event: 'template_download',
    goal: 'Pilot readiness',
    dashboardField: 'Pilot → Enablement Readiness %',
  },
];

