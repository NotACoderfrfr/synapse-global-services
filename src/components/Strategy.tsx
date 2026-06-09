import { motion } from "framer-motion";
import { haptic } from "@/lib/haptics";

const BOOKING_URL = "https://calendly.com/sdc2117715/30min";

export function Strategy() {
  return (
    <section
      id="strategy"
      className="relative overflow-visible bg-charcoal-elevated py-28 sm:py-36"
    >
      {/* Ambient gold glow backdrop */}
      <div
        aria-hidden
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-[60rem] h-[30rem] rounded-full opacity-[0.07] pointer-events-none blur-3xl"
        style={{ background: "var(--gradient-radial-gold)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-[30rem] h-[20rem] rounded-full opacity-[0.04] pointer-events-none blur-3xl"
        style={{ background: "var(--gradient-radial-gold)" }}
      />

      <div className="relative mx-auto max-w-5xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-visible rounded-3xl border border-gold/15 bg-obsidian/80 backdrop-blur-sm px-8 py-16 sm:px-16 sm:py-24 text-center"
        >
          {/* Inner subtle glow */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              boxShadow:
                "inset 0 0 120px -40px color-mix(in oklab, var(--gold) 12%, transparent)",
            }}
          />

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative inline-flex items-center gap-2.5 rounded-full border border-border-subtle px-4 py-2 overflow-visible"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[0.65rem] font-medium tracking-[0.22em] uppercase text-muted-foreground whitespace-nowrap">
              ★ SECURED INQUIRY CHANNEL ACTIVE FOR 2026
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-8 font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[3.4rem] leading-[1.15] tracking-tight text-foreground overflow-visible pb-2"
          >
            Reconstruct Your Authority.{" "}
            <span className="text-gold-gradient italic inline-block pr-4 pl-1 pb-2 align-baseline">
              Claim Your Boardroom Seat.
            </span>
          </motion.h2>

          {/* Supporting paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-foreground/70 overflow-visible"
          >
            Do not genericize your career track of excellence. Command direct
            cross-border executive placements and secure peak compensation
            arrangements via global boardroom mastery alignment.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-10 overflow-visible"
          >
            <motion.a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => haptic(15)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-gold to-gold-deep px-8 py-4 text-sm sm:text-base font-semibold uppercase tracking-wider text-obsidian shadow-[var(--shadow-gold-glow)] transition-shadow hover:shadow-[0_0_80px_-6px_color-mix(in_oklab,var(--gold)_70%,transparent)] whitespace-nowrap"
            >
              Schedule 1-on-1 Strategy Session
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  d="M5 12h14M13 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>
          </motion.div>

          {/* Security signifiers */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[0.6rem] tracking-[0.2em] uppercase text-muted-foreground/60 overflow-visible"
          >
            <span className="whitespace-nowrap">CONFIDENTIAL TELEMETRY SECURED</span>
            <span className="hidden sm:inline text-muted-foreground/30">•</span>
            <span className="whitespace-nowrap">NO THIRD-PARTY DISCLOSURE LISTINGS</span>
            <span className="hidden sm:inline text-muted-foreground/30">•</span>
            <span className="whitespace-nowrap">USA — EU — APAC GATEWAYS LOCKED</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
