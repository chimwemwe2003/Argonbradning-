export type ColorSpec = {
  name: string;
  hex: string;
  role: string;
  usage: string;
  contrast: string;
};

export type TypographyScale = {
  token: string;
  fontFamily: string;
  size: string;
  lineHeight: string;
  weight: string;
  usage: string;
};

export type VoiceTone = {
  persona: string;
  description: string;
  do: string[];
  dont: string[];
  microTemplates: { label: string; copy: string }[];
};

export type UiComponent = {
  name: string;
  description: string;
  guidelines: string[];
};

export type LandingTestVariant = {
  label: string;
  headline: string;
  subhead: string;
  proof: string;
  cta: string;
  accent: 'blue' | 'green' | 'amber';
};

export type CrmStage = {
  name: string;
  intent: string;
  exitCriteria: string;
  requiredFields: string[];
};

export type RiskFlowStep = {
  step: string;
  owner: string;
  detail: string;
  sla: string;
};

export type EmailInfrastructure = {
  domain: string;
  authentication: { record: string; status: 'pass' | 'warn'; notes: string }[];
  reputation: { tool: string; cadence: string; threshold: string }[];
};

export type AnalyticsEvent = {
  page: string;
  event: string;
  goal: string;
  dashboardField: string;
};

export type ScorecardChannel = {
  channel: string;
  volume: number;
  booked: number;
  pilots: number;
  outcomes: string;
};

export type ScorecardSummary = {
  channelVolume: number;
  bookedDemonstrations: number;
  pilotStarts: number;
  outcomes: { scale: string; bottleneck: string };
};

export type WeeklyScorecard = {
  channels: ScorecardChannel[];
  summary: ScorecardSummary;
};

export type EditorialItem = {
  day: string;
  channel: string;
  theme: string;
  format: string;
  owner: string;
};

export type VideoAsset = {
  id: string;
  title: string;
  storyboard: string[];
  script: string;
  links: { final: string; walkthrough: string };
};

export type DownloadLink = {
  label: string;
  link: string;
};

export type DownloadCollections = {
  caseStudies: DownloadLink[];
  managerPack: DownloadLink[];
  executiveSummary: DownloadLink;
};

export type Recommendation = {
  type: 'Scale What Works' | 'Fix the Bottleneck';
  focus: string;
  action: string;
};

export type ChecklistItem = {
  title: string;
  detail: string;
  owner: string;
};

