export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-cyan-200 uppercase">SonicFlow AI</p>
          <p className="mt-2 text-sm text-slate-400">AI voice automation platform for modern customer operations.</p>
        </div>
        <nav className="flex flex-wrap gap-6 text-sm text-slate-300">
          {[
            "Product",
            "Use Cases",
            "Pricing",
            "Security",
            "Developers",
            "Company",
          ].map((link) => (
            <a key={link} href="#" className="transition-colors duration-300 hover:text-cyan-200">
              {link}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
