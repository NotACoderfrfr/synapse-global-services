import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { haptic } from "@/lib/haptics";

const tabs = [
  { id: "mindset", label: "01 THE MINDSET GAP" },
  { id: "influence", label: "02 CORE INFLUENCE" },
  { id: "retention", label: "03 RETENTION BLOCK" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function Philosophy() {
  const [active, setActive] = useState<TabId>("mindset");

  return (
    <section
      id="philosophy"
      className="relative bg-charcoal/60 py-28 sm:py-36 overflow-hidden border-t border-gold/10"
    >
      {/* ambient glow */}
      <div
        className="glow-orb"
        style={{ width: 520, height: 520, left: "-10%", top: "20%", opacity: 0.18 }}
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        {/* Heading block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 pl-3 border-l-2 border-gold">
            <span className="text-[0.7rem] tracking-[0.32em] uppercase text-gold/90 font-medium">
              The Core Problem
            </span>
          </div>

          <h2 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.12] tracking-tight text-foreground px-1 pb-1 overflow-visible">
            Why Technical Brilliance{" "}
            <span className="text-gold-gradient italic inline-block pr-2">
              Stops Short
            </span>{" "}
            at the C-Suite Door.
          </h2>

          <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Executive placement failures rarely originate from a deficit of
            technical command. They emerge from an{" "}
            <span className="text-foreground/90">identity alignment block</span>{" "}
            — a quiet mismatch between operator instincts and the systemic
            authority a global boardroom demands.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-16 sm:mt-20"
        >
          <div
            role="tablist"
            className="relative flex flex-col sm:flex-row gap-1 sm:gap-2 p-1.5 rounded-full glass-panel w-full sm:w-fit"
          >
            {tabs.map((t) => {
              const isActive = active === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    haptic(10);
                    setActive(t.id);
                  }}
                  className="relative px-5 sm:px-6 py-3 text-[0.72rem] tracking-[0.22em] font-medium uppercase transition-colors duration-300"
                >
                  {isActive && (
                    <motion.span
                      layoutId="philosophy-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-gold/20 to-gold/5 border border-gold/30 shadow-[0_0_30px_-10px_var(--gold)]"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isActive ? "text-gold" : "text-muted-foreground hover:text-foreground/80"
                    }`}
                  >
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div className="mt-12 sm:mt-16 min-h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {active === "mindset" && <MindsetPanel />}
                {active === "influence" && <InfluencePanel />}
                {active === "retention" && <RetentionPanel />}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────── Panels ─────────────── */

function MindsetPanel() {
  return (
    <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
      {/* Card A — The Technical Sentinel */}
      <div className="relative rounded-2xl border border-border bg-charcoal/70 p-8 sm:p-10">
        <div className="flex items-center justify-between">
          <span className="text-[0.65rem] tracking-[0.28em] uppercase text-muted-foreground">
            Persona A — Operator
          </span>
          <span className="h-2 w-2 rounded-full bg-destructive shadow-[0_0_12px_var(--destructive)]" />
        </div>
        <h3 className="mt-5 font-display text-2xl sm:text-3xl text-foreground">
          The Technical Sentinel
        </h3>
        <p className="mt-1 text-sm text-muted-foreground italic">
          The functional individual.
        </p>
        <p className="mt-6 text-[0.95rem] leading-relaxed text-foreground/80">
          Focuses on micro-optimization, system uptime, sprint execution, and
          block metrics to validate worth. Identity is anchored to the artefact,
          not the outcome.
        </p>
        <ul className="mt-8 space-y-3">
          {[
            "Locked in implementation layers",
            "Lacks influence over strategic capitals",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-foreground/85"
            >
              <span className="mt-[2px] text-destructive">✕</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Card B — Boardroom Director */}
      <div className="relative rounded-2xl glass-panel p-8 sm:p-10 overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--gold), transparent)",
          }}
        />
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-30 pointer-events-none"
          style={{ background: "var(--gradient-radial-gold)", filter: "blur(40px)" }}
        />
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="text-[0.65rem] tracking-[0.28em] uppercase text-gold/90">
              Persona B — Synapse Executive
            </span>
            <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_14px_var(--gold)]" />
          </div>
          <h3 className="mt-5 font-display text-2xl sm:text-3xl">
            <span className="text-gold-gradient">The Boardroom Director</span>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground italic">
            The Synapse Executive.
          </p>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-foreground/85">
            Commands global margin projection, structures capital resources,
            and manages high-influence corporate networks. Identity is anchored
            to systemic outcomes.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Aligns technology to P&L growth",
              "Asserts unshakeable systemic authority",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-foreground/90"
              >
                <span className="mt-[2px] text-gold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function InfluencePanel() {
  return (
    <div className="rounded-2xl border border-gold/10 bg-charcoal/70 p-8 sm:p-12 lg:p-16">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <span className="text-[0.65rem] tracking-[0.28em] uppercase text-gold/80">
            Section 02
          </span>
          <h3 className="mt-4 font-display text-3xl sm:text-4xl leading-tight text-foreground">
            Systemic Influence{" "}
            <span className="text-muted-foreground/60 italic font-normal">vs</span>{" "}
            <br className="hidden sm:block" />
            <span className="text-gold-gradient">Functional Reporting</span>
          </h3>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <p className="text-[0.98rem] leading-relaxed text-foreground/80">
            Top-tier technical leaders are routinely genericized as expensive
            functional assets — escalation endpoints, not policy makers. True
            executive authorities operate one layer up: they drive policy using{" "}
            <span className="text-foreground">political matrix defense maps</span>,
            converting technical ground truth into board-room leverage.
          </p>

          <ul className="space-y-5 pt-2">
            {[
              {
                title: "Advocacy Maps",
                body:
                  "Identify, approach, and align multi-department sponsor executives before initiatives reach the table.",
              },
              {
                title: "Language Shift",
                body:
                  "Translate legacy database uptime metrics into direct business risk coverage matrices the board already trusts.",
              },
            ].map((row) => (
              <li
                key={row.title}
                className="flex gap-4 p-5 rounded-xl border border-border-subtle bg-obsidian/40"
              >
                <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full border border-gold/40 text-gold flex items-center justify-center text-[0.7rem]">
                  ✓
                </span>
                <div>
                  <div className="text-sm font-medium text-foreground tracking-wide">
                    {row.title}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {row.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function RetentionPanel() {
  const metrics = [
    {
      label: "BASE TARGET",
      value: "$450,000",
      subtitle: "W2 Salary Anchor",
      delay: 0,
    },
    {
      label: "OPTION WRAPPER",
      value: "45%",
      subtitle: "Deferred Trust (Multi-Tranche, 4yr Vesting)",
      delay: 0.1,
    },
    {
      label: "CROSS-BORDER SHIELD",
      value: "+$84,000",
      subtitle: "Net/Year Asset Offset Recovery",
      delay: 0.2,
      gold: true,
    },
  ];

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5">
        <span className="text-[0.65rem] tracking-[0.28em] uppercase text-gold/80">
          Section 03
        </span>
        <h3 className="mt-4 font-display text-3xl sm:text-4xl leading-tight text-foreground">
          Hostile Tax Regimes &{" "}
          <span className="text-gold-gradient">Custom Multi-Tranche Splits</span>
        </h3>
        <p className="mt-6 text-[0.98rem] leading-relaxed text-foreground/80">
          Standard W2 salaries fail to shield high-net-worth earnings from
          hostile tax regimes. Genuine retention requires{" "}
          <span className="text-foreground">tax sovereignty structures</span>{" "}
          — deferred trust wrappers, jurisdictional offsets, and asymmetric option
          tranches engineered around the executive's domicile.
        </p>
      </div>

      {/* Executive Financial Dashboard */}
      <div className="lg:col-span-7">
        <div className="relative rounded-2xl border border-gold/10 bg-charcoal/80 backdrop-blur-xl overflow-hidden shadow-elevated">
          {/* Subtle top glow */}
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--gold), transparent)",
            }}
          />
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-20 pointer-events-none"
            style={{ background: "var(--gradient-radial-gold)", filter: "blur(50px)" }}
          />

          <div className="relative p-6 sm:p-8 lg:p-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <span className="text-[0.65rem] tracking-[0.28em] uppercase text-muted-foreground">
                Structure Analysis
              </span>
              <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_var(--gold)]" />
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 overflow-visible">
              {metrics.map((m) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: m.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative min-w-0 flex flex-col items-center justify-center text-center rounded-xl border border-border bg-obsidian/50 px-4 py-6 overflow-visible"
                >
                  <span className="block text-[0.6rem] tracking-[0.22em] uppercase text-muted-foreground whitespace-nowrap">
                    {m.label}
                  </span>
                  <div
                    className={`mt-3 font-display text-2xl sm:text-3xl lg:text-4xl tracking-normal leading-[1.15] whitespace-nowrap px-0.5 pb-1 overflow-visible ${
                      m.gold ? "text-gold-gradient" : "text-foreground"
                    }`}
                  >
                    {m.value}
                  </div>
                  <p className="mt-2 text-[0.78rem] leading-relaxed text-muted-foreground">
                    {m.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Uplift Banner */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 rounded-xl p-5 sm:p-6 text-center"
              style={{
                background: "var(--gradient-gold)",
              }}
            >
              <span className="text-[0.65rem] tracking-[0.28em] uppercase text-obsidian/70 font-medium">
                Total Effective Uplift
              </span>
              <div className="mt-1 font-display text-3xl sm:text-4xl text-obsidian tracking-normal leading-[1.18] px-1 pb-1 overflow-visible">
                ≈ +29.4%
              </div>
            </motion.div>
          </div>
        </div>

        <p className="mt-4 text-xs text-muted-foreground italic px-1">
          Illustrative. Final structures are domicile-specific and engineered
          per engagement.
        </p>
      </div>
    </div>
  );
}
