import type { DownloadCollections, EditorialItem, VideoAsset } from '../types';

export const editorialCalendarFallback: EditorialItem[] = [
  { day: 'Monday', channel: 'LinkedIn', theme: 'Brand Origin Story', format: 'Carousel', owner: 'Nora' },
  { day: 'Tuesday', channel: 'Newsletter', theme: 'Engine Deep Dive', format: 'Email', owner: 'Sam' },
  { day: 'Wednesday', channel: 'Video', theme: 'Concierge Wizard', format: '2-min demo', owner: 'Casey' },
];

export const videoAssetsFallback: VideoAsset[] = [
  {
    id: 'wizard',
    title: 'Concierge Upload Wizard',
    storyboard: ['Select dataset', 'Review validation', 'Assign owner'],
    script: 'Show how the wizard removes friction and keeps finance confident.',
    links: { final: '#', walkthrough: '#' },
  },
];

export const downloadCollectionsFallback: DownloadCollections = {
  caseStudies: [
    { label: 'Executive One-Pager', link: '/downloads/case-study-executive.pdf' },
    { label: 'Long-Form Narrative', link: '/downloads/case-study-narrative.docx' },
    { label: 'Slide Deck Template', link: '/downloads/case-study-deck.pptx' },
  ],
  managerPack: [
    { label: 'Weekly Agenda', link: '/downloads/huddle-agenda.docx' },
    { label: 'Top 5 Actions Slide', link: '/downloads/huddle-top-5.pptx' },
    { label: 'Before/After Snapshots', link: '/downloads/huddle-snapshots.pdf' },
  ],
  executiveSummary: { label: 'Executive Summary Template', link: '/downloads/executive-summary.docx' },
};

