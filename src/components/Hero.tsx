import { motion, type Variants } from "framer-motion";
import { haptic } from "@/lib/haptics";

const BOOKING_URL = "https://calendly.com/sdc2117715/30min";

const networks = [
  "FAANG+ ENTERPRISE",
  "FORTUNE 100 SYSTEMS",
  "SERIES C/D SCALEUPS",
  "GLOBAL TECH CONGLOMERATES",
  "TIER-1 VENTURE PORTFOLIOS",
];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { y: 28, opacity: 0, filter: "blur(8px)" },
  show: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* Background orbs */}
      <div className="glow-orb left-[-10%] top-[10%] h-[420px] w-[420px]" aria-hidden />
      <div
        className="glow-orb right-[-12%] top-[35%] h-[520px] w-[520px]"
        style={{ opacity: 0.35 }}
        aria-hidden
      />
      {/* Grain / noise base */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          {/* Eyebrow */}
          <motion.div
            variants={item}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-gold/20 bg-charcoal/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_var(--gold)]" />
            Executive Placement &middot; By Invitation
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="max-w-5xl text-balance px-2 pb-2 text-5xl font-medium leading-[1.08] tracking-tight overflow-visible sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            Move Beyond Technical Expertise.{" "}
            <span className="text-gold-gradient italic inline-block pr-2">
              Command the Global Boardroom.
            </span>
          </motion.h1>

          {/* Sub-copy */}
          <motion.p
            variants={item}
            className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            For CTOs and senior technical leaders ascending to global C-suite roles.
            We bridge the executive <em className="text-foreground/90 not-italic">Identity Gap</em>—
            translating deep technical authority into the presence, language, and
            strategic posture demanded of a world-class operator.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => haptic(15)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-gold to-gold-deep px-7 py-4 text-sm font-semibold uppercase tracking-wider text-obsidian shadow-[var(--shadow-gold-glow)] transition-shadow hover:shadow-[0_0_80px_-4px_color-mix(in_oklab,var(--gold)_80%,transparent)]"
            >
              Schedule 1-on-1 Strategy Session
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>

            <motion.a
              href="#philosophy"
              onClick={() => haptic(10)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-4 text-sm font-medium text-foreground/80 transition-colors hover:border-gold/40 hover:text-foreground"
            >
              Read the Philosophy
            </motion.a>
          </motion.div>

          {/* Network signifiers */}
          <motion.div
            variants={item}
            className="mt-24 w-full"
          >
            <div className="mx-auto mb-6 max-w-xs">
              <div className="hairline" />
            </div>
            <p className="mb-7 text-[10px] font-medium uppercase tracking-[0.32em] text-muted-foreground/70">
              Trusted Across the Enterprise Network
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-14">
              {networks.map((name, i) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.7, y: 0 }}
                  transition={{ delay: 1.2 + i * 0.08, duration: 0.6 }}
                  whileHover={{ opacity: 1, scale: 1.04 }}
                  className="cursor-default font-display text-base font-medium tracking-[0.18em] text-foreground/80 sm:text-lg"
                >
                  {name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
