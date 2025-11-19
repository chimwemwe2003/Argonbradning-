export function Footer() {
  return (
    <footer className="mt-16 rounded-3xl bg-slate-950 px-8 py-10 text-sm text-white/70">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Argon Branding · Operational Story OS.</p>
        <div className="flex gap-6 font-semibold text-white">
          <a href="#look">Brand System</a>
          <a href="#engine">Operations</a>
          <a href="#story">Content</a>
          <a href="#rhythm">Pilot Kit</a>
        </div>
      </div>
    </footer>
  );
}

