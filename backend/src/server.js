const path = require('path');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/downloads', express.static(path.join(__dirname, 'downloads')));

const WEEKLY_SCORECARD = {
  channels: [
    { channel: 'LinkedIn Organic', volume: 240, booked: 32, pilots: 6, outcomes: '4 wins' },
    { channel: 'Partner Referrals', volume: 80, booked: 22, pilots: 9, outcomes: '6 wins' },
    { channel: 'Paid Risk Scans', volume: 140, booked: 18, pilots: 7, outcomes: 'Pending' },
  ],
  summary: {
    channelVolume: 460,
    bookedDemonstrations: 72,
    pilotStarts: 22,
    outcomes: {
      scale: 'Partner Referrals',
      bottleneck: 'Paid Risk Scans → Demo handoff',
    },
  },
};

const EDITORIAL_CALENDAR = [
  { day: 'Monday', channel: 'LinkedIn', theme: 'Operational Blueprint', format: 'Carousel', owner: 'Nora' },
  { day: 'Tuesday', channel: 'Newsletter', theme: 'Founder Letter', format: 'Email', owner: 'Sam' },
  { day: 'Wednesday', channel: 'Product Video', theme: 'Concierge Upload Wizard', format: '2 min demo', owner: 'Casey' },
  { day: 'Thursday', channel: 'LinkedIn', theme: 'Pilot Proof Points', format: 'Short-form video', owner: 'Nora' },
  { day: 'Friday', channel: 'Newsletter', theme: 'Scorecard Recap', format: 'Email', owner: 'Sam' },
  { day: 'Monday', channel: 'LinkedIn', theme: 'Risk Scan Workflow', format: 'Infographic', owner: 'Nora' },
  { day: 'Tuesday', channel: 'Product Video', theme: 'Manager Huddle Pack', format: 'Screen capture', owner: 'Casey' },
  { day: 'Wednesday', channel: 'Newsletter', theme: 'Pilot Spotlight', format: 'Email', owner: 'Sam' },
  { day: 'Thursday', channel: 'LinkedIn', theme: 'Operations AMA', format: 'Live event', owner: 'Nora' },
  { day: 'Friday', channel: 'Product Video', theme: 'Finance Summary', format: 'Narrated slides', owner: 'Casey' },
];

const VIDEO_ASSETS = [
  {
    id: 'wizard-demo',
    title: 'Concierge Upload Wizard',
    storyboard: ['Customer selects SKU bundle', 'Wizard validates data', 'Ops manager confirms import'],
    script: 'Guide the viewer through the upload wizard, highlighting error handling and concierge support windows.',
    links: {
      final: 'https://videos.example.com/concierge-wizard.mp4',
      walkthrough: 'https://videos.example.com/screenshare-wizard.mp4',
    },
  },
  {
    id: 'pilot-scorecard',
    title: 'Pilot Scorecard Overview',
    storyboard: ['Channel intake view', 'Demo conversion dashboard', 'Pilot-to-rollout checklist'],
    script: 'Connect every metric back to stockouts avoided and cash recovered.',
    links: {
      final: 'https://videos.example.com/pilot-scorecard.mp4',
      walkthrough: 'https://videos.example.com/screenshare-scorecard.mp4',
    },
  },
];

const DOWNLOADS = {
  caseStudies: [
    { label: 'Executive One-Pager', link: '/downloads/case-study-executive.pdf' },
    { label: 'Long-Form Narrative', link: '/downloads/case-study-narrative.docx' },
    { label: 'Slide Deck Template', link: '/downloads/case-study-deck.pptx' },
  ],
  managerPack: [
    { label: 'Weekly Agenda', link: '/downloads/huddle-agenda.docx' },
    { label: 'Top 5 Actions', link: '/downloads/huddle-top-5.pptx' },
    { label: 'Before/After Snapshots', link: '/downloads/huddle-snapshots.pdf' },
  ],
  executiveSummary: { label: 'Executive Summary Template', link: '/downloads/executive-summary.docx' },
};

const RECOMMENDATIONS = [
  {
    type: 'Scale What Works',
    focus: 'Partner referrals',
    action: 'Double enablement cadence, refresh incentives, and mirror messaging on LinkedIn ads.',
  },
  {
    type: 'Fix the Bottleneck',
    focus: 'Paid Risk Scan follow-up',
    action: 'Insert demo concierge within 15 minutes and auto-create pilot prep tasks in CRM.',
  },
];

app.get('/api/analytics/scorecard', (_req, res) => {
  res.json(WEEKLY_SCORECARD);
});

app.get('/api/content/editorial-calendar', (_req, res) => {
  res.json(EDITORIAL_CALENDAR);
});

app.get('/api/content/video-assets', (_req, res) => {
  res.json(VIDEO_ASSETS);
});

app.get('/api/resources/downloads', (_req, res) => {
  res.json(DOWNLOADS);
});

app.get('/api/operations/recommendations', (_req, res) => {
  res.json(RECOMMENDATIONS);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});

