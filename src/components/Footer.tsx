import { haptic } from "@/lib/haptics";

const links = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Methodology", href: "#methodology" },
  { label: "Strategy", href: "#strategy" },
];

export function Footer() {
  return (
    <footer className="relative overflow-visible border-t border-border-subtle bg-background py-12 sm:py-16">
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col items-center justify-between gap-10 lg:flex-row overflow-visible">
          {/* Left: Logo */}
          <div className="flex items-center gap-2.5 overflow-visible">
            <div className="relative grid h-7 w-7 place-items-center rounded-full border border-gold/30 bg-charcoal-elevated">
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 text-gold"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                <circle cx="4" cy="6" r="1.4" />
                <circle cx="20" cy="6" r="1.4" />
                <circle cx="4" cy="18" r="1.4" />
                <circle cx="20" cy="18" r="1.4" />
                <path
                  d="M5.2 6.8 10.4 11M18.8 6.8 13.6 11M5.2 17.2 10.4 13M18.8 17.2 13.6 13"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 rounded-full bg-gold/20 blur-md" aria-hidden />
            </div>
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-foreground">
              Synapse{" "}
              <span className="text-muted-foreground">Global Services</span>
            </span>
          </div>

          {/* Center: Anchors */}
          <nav className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 overflow-visible">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => haptic(10)}
                className="rounded-full px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right: Copyright */}
          <div className="text-center lg:text-right overflow-visible">
            <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-muted-foreground/50 leading-relaxed">
              © 2026 SYNAPSE GLOBAL SERVICES.
            </p>
            <p className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground/40 leading-relaxed">
              ALL RIGHTS SECURED.
            </p>
            <p className="text-[0.6rem] tracking-[0.15em] uppercase text-muted-foreground/40 leading-relaxed">
              CONFIDENTIAL INTELLECTUAL VALUE SHIELD.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
