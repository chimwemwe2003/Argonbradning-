import type { Recommendation, WeeklyScorecard } from '../types';

export const scorecardFallback: WeeklyScorecard = {
  channels: [
    { channel: 'LinkedIn Organic', volume: 220, booked: 28, pilots: 5, outcomes: '3 wins' },
    { channel: 'Partner Referrals', volume: 90, booked: 24, pilots: 8, outcomes: '6 wins' },
    { channel: 'Paid Risk Scans', volume: 150, booked: 19, pilots: 7, outcomes: 'Pending' },
  ],
  summary: {
    channelVolume: 460,
    bookedDemonstrations: 71,
    pilotStarts: 20,
    outcomes: { scale: 'Partner Referrals', bottleneck: 'Paid Risk Scans → demo follow up' },
  },
};

export const recommendationFallback: Recommendation[] = [
  {
    type: 'Scale What Works',
    focus: 'Partner referrals',
    action: 'Spin up enablement sprints with new testimonial slides.',
  },
  {
    type: 'Fix the Bottleneck',
    focus: 'Risk Scan to Demo',
    action: 'Trigger concierge outreach within 10 minutes of submission.',
  },
];

