import { motion } from "framer-motion";
import { haptic } from "@/lib/haptics";
import { useEffect, useState } from "react";

const BOOKING_URL = "https://calendly.com/sdc2117715/30min";

const links = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Methodology", href: "#methodology" },
  { label: "Strategy", href: "#strategy" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`glass-panel flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled ? "shadow-[var(--shadow-elevated)]" : ""
        }`}
      >
        <a
          href="#top"
          onClick={() => haptic(10)}
          className="group flex items-center gap-2.5"
          aria-label="Synapse Global Services"
        >
          <Logo />
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.22em] text-foreground sm:inline">
            Synapse <span className="text-muted-foreground">Global Services</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <motion.a
                href={l.href}
                onClick={() => haptic(10)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="relative rounded-full px-4 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
                <span className="pointer-events-none absolute inset-x-4 -bottom-px h-px scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-300 hover:scale-x-100" />
              </motion.a>
            </li>
          ))}
        </ul>

        <motion.a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => haptic(15)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold to-gold-deep px-4 py-2 text-[12px] font-semibold uppercase tracking-wider text-obsidian shadow-[var(--shadow-gold-glow)] transition-shadow hover:shadow-[0_0_60px_-6px_color-mix(in_oklab,var(--gold)_70%,transparent)] sm:px-5 sm:text-[13px]"
        >
          <span className="hidden sm:inline">Schedule</span>
          <span>1-on-1 Strategy</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.a>
      </nav>
    </motion.header>
  );
}

function Logo() {
  return (
    <motion.div
      whileHover={{ rotate: 90 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid h-8 w-8 place-items-center rounded-full border border-gold/30 bg-charcoal-elevated"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <circle cx="4" cy="6" r="1.4" />
        <circle cx="20" cy="6" r="1.4" />
        <circle cx="4" cy="18" r="1.4" />
        <circle cx="20" cy="18" r="1.4" />
        <path d="M5.2 6.8 10.4 11M18.8 6.8 13.6 11M5.2 17.2 10.4 13M18.8 17.2 13.6 13" strokeLinecap="round" />
      </svg>
      <span className="absolute inset-0 rounded-full bg-gold/20 blur-md" aria-hidden />
    </motion.div>
  );
}
