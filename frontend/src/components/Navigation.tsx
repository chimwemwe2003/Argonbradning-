const links = [
  { href: '#look', label: 'Look & Feel' },
  { href: '#engine', label: 'Growth Engine' },
  { href: '#story', label: 'Content Story' },
  { href: '#rhythm', label: 'Pilot Rhythm' },
];

export function Navigation() {
  return (
    <nav className="sticky top-4 z-10 mb-6">
      <div className="flex items-center justify-between rounded-full border border-slate-200 bg-white/80 px-6 py-3 backdrop-blur">
        <div className="flex items-center gap-2 text-sm font-semibold text-brand-primary">
          <span className="h-2 w-2 rounded-full bg-brand-green" />
          Argon Branding OS
        </div>
        <div className="hidden gap-6 text-sm font-medium text-slate-500 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-brand-primary">
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#rhythm"
          className="rounded-full bg-brand-green px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-navy"
        >
          Start Pilot
        </a>
      </div>
    </nav>
  );
}

