import type { ColorSpec, TypographyScale, VoiceTone, UiComponent, LandingTestVariant } from '../types';

export const logotypeGuidelines = {
  description:
    'The Argon Branding monogram combines the shield of resilience with a pulse line to signal live operational intelligence. It should always feel precise, balanced, and ready for action.',
  usage: [
    'Maintain a minimum clear space of the logotype “A” height on all sides.',
    'Use the Primary Blue mark on light backgrounds and the white mark on Primary Blue or Midnight Navy fills.',
    'Scale proportionally in increments of 4px to preserve hinting in digital canvases.',
  ],
  misuse: [
    'Do not add drop shadows, gradients, or outlines to the mark.',
    'Never rotate, skew, or stretch the logotype.',
    'Avoid placing the mark on photography with less than 60% contrast unless you apply a navy overlay at 60% opacity.',
  ],
  downloads: [
    { label: 'SVG Logotype', link: '/downloads/logotype.svg' },
    { label: 'PNG Logotype (Dark)', link: '/downloads/logotype-dark.png' },
  ],
};

export const colorPalette: ColorSpec[] = [
  {
    name: 'Primary Blue',
    hex: '#0033A1',
    role: 'Hero backgrounds, key headlines, buttons',
    usage: 'Use for all brand-first touchpoints and data callouts that require authority.',
    contrast: 'AA compliant on white text at large sizes.',
  },
  {
    name: 'Secondary Action Green',
    hex: '#0FB37A',
    role: 'Primary CTA buttons, success states, live badges',
    usage: 'Pair with deep navy text for accessibility and use sparingly to signal action.',
    contrast: 'AAA with #0B1B3A text.',
  },
  {
    name: 'Momentum Amber',
    hex: '#FFB703',
    role: 'Attention banners, KPI deltas, micro charts',
    usage: 'Use to highlight “fix the bottleneck” insights or SLA risks.',
    contrast: 'AA with #0B1B3A body copy.',
  },
  {
    name: 'Midnight Navy',
    hex: '#0B1B3A',
    role: 'Backgrounds, overlays, typography',
    usage: 'Default background for the Engine and Rhythm sections.',
    contrast: 'AAA with white text.',
  },
  {
    name: 'Cloud Neutral',
    hex: '#EEF2FF',
    role: 'Panels, cards, and table backgrounds',
    usage: 'Use to separate data sets without heavy borders.',
    contrast: 'AA with #0033A1 for small text.',
  },
];

export const typographyScale: TypographyScale[] = [
  {
    token: 'Display XL',
    fontFamily: 'Space Grotesk',
    size: '64px / 4rem',
    lineHeight: '72px',
    weight: '600',
    usage: 'Hero statements and key metrics callouts',
  },
  {
    token: 'Display L',
    fontFamily: 'Space Grotesk',
    size: '48px / 3rem',
    lineHeight: '56px',
    weight: '600',
    usage: 'Section openers and proof statements',
  },
  {
    token: 'Heading M',
    fontFamily: 'Space Grotesk',
    size: '32px / 2rem',
    lineHeight: '40px',
    weight: '500',
    usage: 'Card headings and navigation overlays',
  },
  {
    token: 'Body L',
    fontFamily: 'Inter',
    size: '18px / 1.125rem',
    lineHeight: '28px',
    weight: '400',
    usage: 'Long-form storytelling and case studies',
  },
  {
    token: 'Body S',
    fontFamily: 'Inter',
    size: '14px / 0.875rem',
    lineHeight: '22px',
    weight: '400',
    usage: 'UI labels, table headers, helper text',
  },
  {
    token: 'Mono Detail',
    fontFamily: 'IBM Plex Mono',
    size: '13px / 0.8125rem',
    lineHeight: '20px',
    weight: '400',
    usage: 'Data stamps, SLA timers, analytics tags',
  },
];

export const voiceTone: VoiceTone = {
  persona: 'Decisive Strategic Operator',
  description:
    'Direct, data-backed, and optimistic. We blend board-level clarity with the urgency of on-the-ground operations.',
  do: [
    'Lead with quantified proof before describing features.',
    'Use active voice and verbs tied to action: accelerate, compress, unlock.',
    'Reference time horizons (this week, within 30 days) to reinforce momentum.',
  ],
  dont: [
    'Overuse adjectives without evidence.',
    'Make the reader hunt for next steps or owners.',
    'Default to fear-based messaging—show control instead.',
  ],
  microTemplates: [
    {
      label: 'LinkedIn Hook',
      copy: 'Pilot teams cut stockouts by {{percent}} in {{timeframe}} because visibility moved from inboxes to one live scorecard.',
    },
    {
      label: 'Demo Follow-Up',
      copy: 'Here is the clip we bookmarked at {{timestamp}} that shows the concierge upload wizard handing off to your finance analysts.',
    },
    {
      label: 'Weekly Ops Note',
      copy: 'Channel {{channel}} is pacing {{delta}} to target. We are scaling {{play}} and unblocking {{bottleneck}} before Tuesday’s huddle.',
    },
  ],
};

export const uiKitComponents: UiComponent[] = [
  {
    name: 'Navigation System',
    description: 'Sticky top nav with section jump links and a “Book a Pilot” CTA.',
    guidelines: [
      'Collapse into a command palette on screens under 768px.',
      'Highlight the active section using the Secondary Action Green underline.',
    ],
  },
  {
    name: 'Insight Card',
    description: 'Used across Engine and Rhythm sections to package metrics + action.',
    guidelines: [
      'Pair metric badges with IBM Plex Mono labels.',
      'Elevate critical actions with a subtle amber border.',
    ],
  },
  {
    name: 'Data Table',
    description: 'Cloud Neutral backgrounds with 1px Midnight Navy dividers.',
    guidelines: [
      'Use zebra striping only when more than six rows.',
      'Include summary footers for total volume or SLA references.',
    ],
  },
  {
    name: 'Form Field Stack',
    description: 'CRM/Risk Scan inputs with floating labels and validation icons.',
    guidelines: [
      'Show inline validation within 300ms.',
      'Surface SLA countdown timers for time-sensitive forms.',
    ],
  },
  {
    name: 'CTA Button Pair',
    description: 'Primary (green) and secondary (outline) button duo.',
    guidelines: [
      'Primary CTA always uses action verbs (Launch Pilot, Run Risk Scan).',
      'Outline CTA links to the content track (Download Case Study).',
    ],
  },
];

export const landingPageTests: LandingTestVariant[] = [
  {
    label: 'Test A · Executive Clarity',
    headline: 'See every stockout risk before finance feels it.',
    subhead: 'Live dashboards tie channel inputs to cash recovered weekly.',
    proof: 'Avg. 29% stockouts down in 60 days.',
    cta: 'Book a 20-min Ops Review',
    accent: 'blue',
  },
  {
    label: 'Test B · Operator Speed',
    headline: 'Concierge upload wizard → pilot-ready in 48 hours.',
    subhead: 'We staff your first workflow so the team feels the win immediately.',
    proof: 'Pilots activate 3x faster vs. DIY onboarding.',
    cta: 'Launch the Wizard',
    accent: 'green',
  },
  {
    label: 'Test C · Finance Outcomes',
    headline: 'Cash recovered is a weekly conversation, not a quarterly surprise.',
    subhead: 'Scorecards cascade to Finance with “endorse & send” templates.',
    proof: '$2.3M average cash unlocked per rollout.',
    cta: 'Preview the Finance Summary',
    accent: 'amber',
  },
];

export const ctaBanners = [
  {
    label: 'Scale What Works',
    headline: 'Spin up your next channel in 7 days.',
    detail: 'Bundle scorecards, UI kit tokens, and pilot ops in one launch checklist.',
    action: 'Start the Launch Checklist',
  },
  {
    label: 'Fix the Bottleneck',
    headline: 'Diagnose your Risk Scan leak in one working session.',
    detail: 'We co-build the routing logic and auto-create demo concierge tasks.',
    action: 'Book the Live Audit',
  },
];

