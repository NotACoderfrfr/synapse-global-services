import { motion } from "framer-motion";

const STAGES = [
  {
    number: "01",
    title: "Identity Deconstruction",
    duration: "Pillar A — Week 1 - 3",
    copy:
      "Strip away the functional engineering profile. Align your communications hierarchy around macro investor objectives, resource allocation, and market capitalization dynamics.",
  },
  {
    number: "02",
    title: "Sponsor Interlocking",
    duration: "Pillar B — Week 4 - 6",
    copy:
      "Structure dedicated matrix alliance pathways. Formulate political leverage maps inside matrix orgs to naturally attract and lock executive sponsorship.",
  },
  {
    number: "03",
    title: "Placement Engineering",
    duration: "Pillar C — Week 7 - 9",
    copy:
      "Secure exclusive access pathways to restricted opportunities. Direct positioning bypasses typical recruitment screenings directly to decision-maker boards.",
  },
  {
    number: "04",
    title: "Sovereign Wealth Setup",
    duration: "Pillar D — Week 10 - 12",
    copy:
      "Audit, protect, and isolate executive remuneration structures against predatory taxation codes and coordinate optimized multi-tranche stock equity pools.",
  },
];

export function Methodology() {
  return (
    <section
      id="methodology"
      className="relative overflow-hidden bg-obsidian py-28 sm:py-36"
    >
      {/* Ambient backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      />
      <div
        aria-hidden
        className="absolute top-1/3 -right-40 w-[40rem] h-[40rem] rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: "var(--gradient-radial-gold)", filter: "blur(90px)" }}
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl overflow-visible"
        >
          <span className="text-[0.7rem] tracking-[0.32em] uppercase text-gold/80">
            🛡️ The Accelerator Methodology Framework
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.2] tracking-tight text-foreground overflow-visible pb-2">
            Our Meticulous{" "}
            <span className="text-gold-gradient italic inline-block pr-4 pl-1 pb-2 align-baseline">
              Executive Journey Blueprint.
            </span>
          </h2>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-foreground/75 max-w-2xl overflow-visible">
            A twelve-week chronological ascent. Four interlocking pillars
            engineered to transform technical operators into board-room
            sovereigns.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-20">
          {/* Dashed connector — desktop horizontal, mobile vertical */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-12 left-0 right-0 h-px"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--gold) 50%, transparent 50%)",
              backgroundSize: "14px 1px",
              opacity: 0.35,
            }}
          />
          <div
            aria-hidden
            className="lg:hidden absolute top-0 bottom-0 left-6 w-px"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, var(--gold) 50%, transparent 50%)",
              backgroundSize: "1px 14px",
              opacity: 0.35,
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8 overflow-visible">
            {STAGES.map((stage, i) => (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-16 lg:pl-0 overflow-visible"
              >
                {/* Glowing indicator badge */}
                <div className="absolute lg:relative left-0 lg:left-auto top-0 lg:mb-8 flex items-center justify-center">
                  <div
                    className="relative w-12 h-12 rounded-full flex items-center justify-center border border-gold/40 bg-obsidian"
                    style={{
                      boxShadow:
                        "0 0 24px color-mix(in oklab, var(--gold) 35%, transparent), inset 0 0 12px color-mix(in oklab, var(--gold) 18%, transparent)",
                    }}
                  >
                    <span className="font-display text-sm text-gold-gradient">
                      {stage.number}
                    </span>
                  </div>
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-gold/15 bg-charcoal/60 backdrop-blur-sm px-6 py-7 overflow-visible transition-colors hover:border-gold/30">
                  <span className="inline-block text-[0.65rem] tracking-[0.28em] uppercase text-gold/80 border border-gold/25 rounded-full px-3 py-1">
                    {stage.number} Stage
                  </span>
                  <h3 className="mt-5 font-display text-2xl lg:text-[1.7rem] leading-[1.2] text-foreground overflow-visible pb-1">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-xs tracking-[0.18em] uppercase text-gold/70 overflow-visible">
                    {stage.duration}
                  </p>
                  <p className="mt-5 text-sm sm:text-[0.95rem] leading-relaxed text-foreground/70 overflow-visible">
                    {stage.copy}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
