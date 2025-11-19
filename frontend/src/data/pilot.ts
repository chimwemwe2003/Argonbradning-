import type { ChecklistItem } from '../types';

export const onboardingChecklist: ChecklistItem[] = [
  {
    title: 'Kickoff Alignment',
    detail: 'Confirm pilot goal, SLAs, and success metrics with sponsor + finance partner.',
    owner: 'Pilot Lead',
  },
  {
    title: 'Concierge Upload Wizard',
    detail: 'Schedule white-glove import; wizard flags gaps and assigns remediation tasks.',
    owner: 'Data Concierge',
  },
  {
    title: 'Scorecard Wiring',
    detail: 'Connect deal dashboards to deal/scorecard fields; validate sample data.',
    owner: 'Analytics Lead',
  },
  {
    title: 'Huddle Rhythm',
    detail: 'Book manager huddles, circulate Top 5 Actions slide, prep before/after views.',
    owner: 'Operations Manager',
  },
  {
    title: 'Pilot Exit Criteria',
    detail: 'Document target deltas for stockouts + cash recovered; set exec endorsement date.',
    owner: 'Finance Partner',
  },
];

