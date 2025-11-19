type KpiTileProps = {
  label: string;
  value: string;
  badge?: string;
  tone?: 'default' | 'success' | 'warning';
};

const toneStyles: Record<NonNullable<KpiTileProps['tone']>, string> = {
  default: 'bg-slate-100 text-slate-900',
  success: 'bg-brand-green/15 text-brand-green border border-brand-green/40',
  warning: 'bg-brand-amber/15 text-brand-amber border border-brand-amber/40',
};

export function KpiTile({ label, value, badge, tone = 'default' }: KpiTileProps) {
  return (
    <div className={`rounded-2xl p-4 text-sm font-medium ${toneStyles[tone]}`}>
      <p className="text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      {badge && <p className="mt-1 text-xs uppercase tracking-wide">{badge}</p>}
    </div>
  );
}

