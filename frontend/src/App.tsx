import {
  ctaBanners,
  colorPalette,
  landingPageTests,
  logotypeGuidelines,
  typographyScale,
  uiKitComponents,
  voiceTone,
} from './data/brand';
import { analyticsPlan, crmStages, emailInfrastructure, riskScanLeadFlow } from './data/operations';
import { onboardingChecklist } from './data/pilot';
import { downloadCollectionsFallback, editorialCalendarFallback, videoAssetsFallback } from './data/content';
import { recommendationFallback, scorecardFallback } from './data/analytics';
import { DataTable } from './components/DataTable';
import { Hero } from './components/Hero';
import { Navigation } from './components/Navigation';
import { Section } from './components/Section';
import { Footer } from './components/Footer';
import { KpiTile } from './components/KpiTile';
import { useBackendData } from './hooks/useBackendData';
import type {
  DownloadCollections,
  EditorialItem,
  Recommendation,
  VideoAsset,
  WeeklyScorecard,
} from './types';

function BrandSection() {
  return (
    <Section
      id="look"
      eyebrow="Look & Feel"
      title="A coherent design system for decisive operators."
      description="Every surface communicates focus: bold typography, confident blues, and action-first components. The brand system includes logotype guidance, palette governance, typography tokens, voice, UI kit, and landing experiments."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Logotype Guidelines</p>
          <p className="mt-2 text-lg font-medium text-brand-primary">{logotypeGuidelines.description}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Usage</h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                {logotypeGuidelines.usage.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-green" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Do Not</h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                {logotypeGuidelines.misuse.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-amber" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-brand-primary">
            {logotypeGuidelines.downloads.map((file) => (
              <a key={file.label} href={file.link} className="rounded-full border border-brand-primary px-4 py-2">
                {file.label}
              </a>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Color Palette</p>
          <div className="mt-4 grid gap-4">
            {colorPalette.map((color) => (
              <div key={color.name} className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4">
                <div className="h-14 w-14 rounded-2xl" style={{ backgroundColor: color.hex }} />
                <div>
                  <p className="text-sm font-semibold">{color.name}</p>
                  <p className="text-xs text-slate-500">{color.hex}</p>
                  <p className="text-xs text-slate-500">{color.role}</p>
                  <p className="text-xs text-slate-400">{color.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Typography Scale</p>
          <DataTable
            headers={['Token', 'Font', 'Size', 'Usage']}
            rows={typographyScale.map((type) => [
              type.token,
              type.fontFamily,
              `${type.size} / ${type.lineHeight}`,
              type.usage,
            ])}
          />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Voice & Tone</p>
          <p className="mt-2 text-lg font-medium">{voiceTone.persona}</p>
          <p className="mt-1 text-sm text-slate-600">{voiceTone.description}</p>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-brand-green">Do</h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                {voiceTone.do.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-brand-amber">Do Not</h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                {voiceTone.dont.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 space-y-4 rounded-2xl bg-slate-50 p-4">
            {voiceTone.microTemplates.map((template) => (
              <div key={template.label}>
                <p className="text-xs uppercase tracking-wide text-slate-400">{template.label}</p>
                <p className="text-sm text-slate-700">{template.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {uiKitComponents.map((component) => (
          <div key={component.name} className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">UI Kit</p>
            <h3 className="mt-2 text-lg font-semibold text-brand-primary">{component.name}</h3>
            <p className="text-sm text-slate-600">{component.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {component.guidelines.map((rule) => (
                <li key={rule} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-primary" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {landingPageTests.map((variant) => (
          <div key={variant.label} className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-xs uppercase tracking-wide text-slate-400">{variant.label}</p>
            <h4 className="mt-3 text-xl font-semibold">{variant.headline}</h4>
            <p className="mt-2 text-sm text-slate-600">{variant.subhead}</p>
            <p className="mt-4 text-sm font-semibold text-brand-primary">{variant.proof}</p>
            <button
              className={`mt-4 w-full rounded-full px-4 py-3 text-sm font-semibold text-white ${
                variant.accent === 'blue'
                  ? 'bg-brand-primary'
                  : variant.accent === 'green'
                    ? 'bg-brand-green text-brand-navy'
                    : 'bg-brand-amber text-brand-navy'
              }`}
            >
              {variant.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {ctaBanners.map((banner) => (
          <div
            key={banner.label}
            className="rounded-3xl bg-gradient-to-br from-brand-primary to-brand-navy p-6 text-white shadow-lg"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-brand-amber">{banner.label}</p>
            <h4 className="mt-3 text-2xl font-semibold">{banner.headline}</h4>
            <p className="mt-2 text-sm text-white/80">{banner.detail}</p>
            <button className="mt-4 rounded-full bg-brand-green/90 px-5 py-2 text-sm font-semibold text-brand-navy">
              {banner.action}
            </button>
          </div>
        ))}
      </div>
    </Section>
  );
}

function OperationsSection() {
  const { data: scorecard, loading: scorecardLoading, error: scorecardError } = useBackendData<WeeklyScorecard>(
    '/api/analytics/scorecard',
    scorecardFallback,
  );
  const { data: recommendations } = useBackendData<Recommendation[]>(
    '/api/operations/recommendations',
    recommendationFallback,
  );

  return (
    <Section
      id="engine"
      eyebrow="Engine"
      title="Growth Operations & Analytics"
      description="CRM precision, risk scan orchestration, authenticated email, analytics governance, and a real-time scorecard keep the engine honest."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">CRM Configuration</p>
          <DataTable
            headers={['Stage', 'Intent', 'Exit Criteria', 'Required Fields']}
            rows={crmStages.map((stage) => [
              stage.name,
              stage.intent,
              stage.exitCriteria,
              stage.requiredFields.join(', '),
            ])}
          />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Risk Scan Lead Flow</p>
          <ol className="mt-4 space-y-4">
            {riskScanLeadFlow.map((step, index) => (
              <li key={step.step} className="rounded-2xl border border-slate-100 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-brand-primary">
                    {index + 1}. {step.step}
                  </p>
                  <span className="text-xs uppercase tracking-wide text-slate-400">{step.owner}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{step.detail}</p>
                <p className="mt-1 text-xs font-semibold text-brand-amber">SLA: {step.sla}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Email Infrastructure</p>
          <div className="mt-4 grid gap-4">
            <div className="rounded-2xl bg-slate-50 p-4 text-sm">
              <p className="font-semibold text-brand-primary">Domain: {emailInfrastructure.domain}</p>
              <p className="text-slate-500">SPF · DKIM · DMARC enforced</p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wide text-slate-400">Authentication</h4>
              <div className="mt-2 space-y-2">
                {emailInfrastructure.authentication.map((record) => (
                  <div key={record.record} className="rounded-2xl border border-slate-100 p-3 text-sm">
                    <p className="font-semibold">{record.record}</p>
                    <p className="text-xs text-slate-500">{record.notes}</p>
                    <span
                      className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        record.status === 'pass' ? 'bg-brand-green/20 text-brand-green' : 'bg-brand-amber/20 text-brand-amber'
                      }`}
                    >
                      {record.status === 'pass' ? 'Pass' : 'Warn'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wide text-slate-400">Reputation Monitoring</h4>
              <div className="mt-2 space-y-2 text-sm">
                {emailInfrastructure.reputation.map((tool) => (
                  <div key={tool.tool} className="rounded-2xl bg-slate-50 p-3">
                    <p className="font-semibold">{tool.tool}</p>
                    <p className="text-xs text-slate-500">
                      {tool.cadence} · Threshold: {tool.threshold}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Analytics Tracking Plan</p>
          <DataTable
            headers={['Page', 'Event', 'Goal', 'Dashboard Field']}
            rows={analyticsPlan.map((item) => [item.page, item.event, item.goal, item.dashboardField])}
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-brand-amber">Weekly Scorecard</p>
              <h4 className="text-2xl font-semibold text-brand-primary">Channel → Demo → Pilot Outcomes</h4>
            </div>
            {scorecardError && <span className="text-xs text-red-500">Fallback data shown</span>}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <KpiTile label="Channel Volume" value={`${scorecard.summary.channelVolume}`} />
            <KpiTile label="Booked Demonstrations" value={`${scorecard.summary.bookedDemonstrations}`} tone="success" />
            <KpiTile label="Pilot Starts" value={`${scorecard.summary.pilotStarts}`} tone="warning" />
          </div>
          <DataTable
            headers={['Channel', 'Volume', 'Booked Demos', 'Pilot Starts', 'Outcomes']}
            rows={scorecard.channels.map((row) => [row.channel, row.volume, row.booked, row.pilots, row.outcomes])}
          />
          {scorecardLoading && <p className="mt-4 text-xs text-slate-400">Syncing live data…</p>}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs uppercase tracking-wide text-brand-amber">Recommendations</p>
          <div className="mt-4 space-y-4">
            {recommendations.map((rec) => (
              <div key={rec.focus} className="rounded-2xl border border-slate-100 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{rec.type}</p>
                <p className="text-lg font-semibold text-brand-primary">{rec.focus}</p>
                <p className="text-sm text-slate-600">{rec.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function ContentSection() {
  const { data: editorial } = useBackendData<EditorialItem[]>(
    '/api/content/editorial-calendar',
    editorialCalendarFallback,
  );
  const { data: videoAssets } = useBackendData<VideoAsset[]>('/api/content/video-assets', videoAssetsFallback);
  const { data: downloads } = useBackendData<DownloadCollections>(
    '/api/resources/downloads',
    downloadCollectionsFallback,
  );

  return (
    <Section
      id="story"
      eyebrow="Story"
      title="Content & Evidence"
      description="Editorial calendar, video proof, and case study templates equip every stage of the customer narrative."
    >
      <div className="rounded-3xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Editorial Calendar · 2 Weeks</p>
        <DataTable
          headers={['Day', 'Channel', 'Theme', 'Format', 'Owner']}
          rows={editorial.map((item) => [item.day, item.channel, item.theme, item.format, item.owner])}
        />
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {videoAssets.map((asset) => (
          <div key={asset.id} className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-xs uppercase tracking-wide text-slate-400">Video Asset</p>
            <h4 className="mt-2 text-xl font-semibold">{asset.title}</h4>
            <p className="text-sm text-slate-600">{asset.script}</p>
            <div className="mt-4">
              <p className="text-xs uppercase tracking-wide text-slate-400">Storyboard</p>
              <ol className="mt-2 space-y-1 text-sm text-slate-600">
                {asset.storyboard.map((frame) => (
                  <li key={frame}>• {frame}</li>
                ))}
              </ol>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-brand-primary">
              <a href={asset.links.final} className="rounded-full border border-brand-primary px-4 py-2">
                Final Video
              </a>
              <a href={asset.links.walkthrough} className="rounded-full border border-brand-primary px-4 py-2">
                Screen Capture
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs uppercase tracking-wide text-brand-amber">Case Study Templates</p>
          <div className="mt-4 space-y-3 text-sm font-semibold text-brand-primary">
            {downloads.caseStudies.map((doc) => (
              <a key={doc.label} href={doc.link} className="flex items-center justify-between rounded-2xl border border-slate-100 p-3">
                {doc.label}
                <span className="text-xs text-slate-400">Download</span>
              </a>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs uppercase tracking-wide text-brand-amber">Manager Huddle Pack</p>
          <div className="mt-4 space-y-3 text-sm font-semibold text-brand-primary">
            {downloads.managerPack.map((doc) => (
              <a key={doc.label} href={doc.link} className="flex items-center justify-between rounded-2xl border border-slate-100 p-3">
                {doc.label}
                <span className="text-xs text-slate-400">Download</span>
              </a>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            Micro-template reminder: Top 5 Actions slide pairs metric deltas with responsible owner + due date.
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
        <p className="text-xs uppercase tracking-wide text-brand-amber">Executive One-Page Summary</p>
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-brand-primary">Finance-ready weekly snapshot.</p>
            <p className="text-sm text-slate-600">
              Highlights stockouts down, cash recovered, and signed-off next steps. Built for CFO inboxes.
            </p>
          </div>
          <a
            href={downloads.executiveSummary.link}
            className="rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white"
          >
            {downloads.executiveSummary.label}
          </a>
        </div>
      </div>
    </Section>
  );
}

function PilotSection() {
  const { data: downloads } = useBackendData<DownloadCollections>(
    '/api/resources/downloads',
    downloadCollectionsFallback,
  );

  return (
    <Section
      id="rhythm"
      eyebrow="Rhythm"
      title="Pilot Success Kit"
      description="Onboarding checklist, manager huddle pack, and executive summary template lock in rhythm."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Onboarding Checklist</p>
          <ol className="mt-4 space-y-4">
            {onboardingChecklist.map((item, idx) => (
              <li key={item.title} className="rounded-2xl border border-slate-100 p-4">
                <div className="flex items-center justify-between text-sm font-semibold text-brand-primary">
                  <span>
                    {idx + 1}. {item.title}
                  </span>
                  <span className="text-xs uppercase tracking-wide text-slate-400">{item.owner}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
                {item.title.includes('Wizard') && (
                  <p className="mt-2 text-xs font-semibold text-brand-green">⭐ Concierge Upload Wizard highlighted</p>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-amber">Manager Huddle Pack</p>
          <div className="mt-4 space-y-3">
            {downloads.managerPack.map((doc) => (
              <a
                key={doc.label}
                href={doc.link}
                className="flex items-center justify-between rounded-2xl border border-slate-100 p-3 text-sm font-semibold text-brand-primary"
              >
                {doc.label}
                <span className="text-xs text-slate-400">Download</span>
              </a>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            Manager huddles focus on Top 5 actions, blockers, and before/after snapshots to celebrate momentum.
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-brand-amber">Executive Summary Template</p>
            <h4 className="mt-2 text-2xl font-semibold text-brand-primary">Finance endorsement ready.</h4>
            <p className="text-sm text-slate-600">
              Includes weekly KPI strip (Stockouts down, Cash recovered), recommendation, and “endorse & send” button for
              finance.
            </p>
          </div>
          <a
            href={downloads.executiveSummary.link}
            className="rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-brand-navy"
          >
            Download Template
          </a>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <KpiTile label="Stockouts down" value="-29%" tone="success" badge="Target 20%" />
          <KpiTile label="Cash recovered" value="$2.3M" badge="Finance endorsed" />
          <KpiTile label="Time to rollout" value="6 wks" tone="warning" badge="Stretch 4 wks" />
        </div>
      </div>
    </Section>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 md:px-10">
      <Navigation />
      <Hero />
      <main className="mt-10 space-y-12">
        <BrandSection />
        <OperationsSection />
        <ContentSection />
        <PilotSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

