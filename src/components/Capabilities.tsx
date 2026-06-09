import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { haptic } from "@/lib/haptics";

const BOOKING_URL = "https://calendly.com/sdc2117715/30min";

type Capability = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  span: "wide" | "standard";
};

const capabilities: Capability[] = [
  {
    id: "interview-mastery",
    index: "01",
    title: "USA & Global Interview Mastery",
    subtitle: "Bridging the Executive 'Identity Gap'",
    description:
      "Deconstruct your technical baseline to assume immediate strategic gravity. Master the intricate art of high-stakes verbal positioning, stakeholder mapping defense, and corporate value architecture required to command global boardrooms.",
    details: [
      "Executive presence calibration & narrative reconstruction",
      "Frameworks to handle complex boardroom adversarial scenarios",
      "Identity-shift mapping from functional expert to macro leader",
      "High-influence storytelling & behavioral alignment strategy",
    ],
    span: "wide",
  },
  {
    id: "promotion",
    index: "02",
    title: "Strategic Promotion & Post-Hiring Enhancement",
    subtitle: "Cracking the Enterprise Promotion Nexus",
    description:
      "A calculated corporate blueprint to cement unshakeable operational leverage. Learn how to engineer high-impact cross-functional coalitions, assert strategic dominance, and claim direct pathing to C-suite roles within 6–12 months.",
    details: [
      "90-Day rapid entry leverage optimization mapping",
      "Sponsor acquisition & political coalition engineering",
      "Strategic authority signals across matrixed organizations",
      "Board exposure mechanics & executive reputation management",
    ],
    span: "standard",
  },
  {
    id: "placement",
    index: "03",
    title: "Strategic Placement Services",
    subtitle: "Exclusive Off-Market Executive Gateways",
    description:
      "Bypass generic corporate pipeline filters and talent acquisition bottleneck gates. Leverage our restricted-access sponsor network for direct placements into elite technical, operational, and general management leadership roles.",
    details: [
      "Direct executive sponsor advocacy mapping",
      "Hidden-market advisory board and C-level roles sourcing",
      "Confidential identity representation to top-tier enterprises",
      "Pre-negotiated candidate introductions to select board members",
    ],
    span: "standard",
  },
  {
    id: "financial",
    index: "04",
    title: "Financial Excellence: Taxation & Wealth",
    subtitle: "Sovereign Compensation & Asset Defense",
    description:
      "Navigate the complex mechanics of high-bracket executive remuneration. Construct optimized, tax-compliant legacy structures covering multi-jurisdiction exposure, double-taxation barriers, and sophisticated multi-tranche stock equity grants.",
    details: [
      "Cross-border executive tax planning & offshore optimization",
      "Equity grant restructuring (RSU, Options, Founder packages)",
      "Premium trust & asset shielding structure modeling",
      "Next-generation intergenerational wealth allocation strategies",
    ],
    span: "wide",
  },
];

export function Capabilities() {
  const [active, setActive] = useState<Capability | null>(null);

  const open = (c: Capability) => {
    haptic(12);
    setActive(c);
  };

  return (
    <section
      id="capabilities"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Ambient backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] rounded-full opacity-[0.07] pointer-events-none"
        style={{ background: "var(--gradient-radial-gold)", filter: "blur(80px)" }}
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
            The Capabilities
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.2] tracking-tight text-foreground overflow-visible pb-2">
            Four disciplines.{" "}
            <span className="text-gold-gradient italic inline-block pr-4 pl-1 pb-2 align-baseline">
              One sovereign trajectory.
            </span>
          </h2>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-foreground/75 max-w-2xl overflow-visible">
            Every engagement is engineered around four interlocking
            architectures. Each card opens a confidential brief of the
            mechanisms inside.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {capabilities.map((c, i) => (
            <CapabilityCard
              key={c.id}
              cap={c}
              index={i}
              onOpen={() => open(c)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <CapabilityModal cap={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function CapabilityCard({
  cap,
  index,
  onOpen,
}: {
  cap: Capability;
  index: number;
  onOpen: () => void;
}) {
  const wide = cap.span === "wide";

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className={`group relative text-left overflow-hidden rounded-2xl border border-gold/10 bg-charcoal shadow-elevated transition-colors hover:border-gold/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 ${
        wide ? "md:col-span-2" : "md:col-span-1"
      }`}
    >
      {/* Glass hover overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx, 50%) var(--my, 0%), color-mix(in oklab, var(--gold) 14%, transparent), transparent 55%)",
        }}
      />
      {/* Top gold line */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--gold), transparent)",
        }}
      />

      <div
        className={`relative flex flex-col h-full p-7 sm:p-9 lg:p-10 ${
          wide ? "min-h-[20rem] lg:min-h-[24rem]" : "min-h-[20rem] lg:min-h-[24rem]"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="text-[0.65rem] tracking-[0.32em] uppercase text-gold/70">
            {cap.index} / Capability
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/20 text-gold/80 transition-all group-hover:border-gold/60 group-hover:text-gold group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </div>

        <div className="mt-auto pt-10 px-2 overflow-visible">
          <h3 className="font-display text-2xl sm:text-[1.7rem] lg:text-3xl leading-normal tracking-tight text-foreground overflow-visible pb-1">
            {cap.title}
          </h3>
          <p className="mt-3 text-sm tracking-wide text-gold/85 italic overflow-visible">
            {cap.subtitle}
          </p>
          <p
            className={`mt-5 text-[0.95rem] leading-relaxed text-foreground/70 overflow-visible ${
              wide ? "max-w-xl" : ""
            }`}
          >
            {cap.description}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

function CapabilityModal({
  cap,
  onClose,
}: {
  cap: Capability;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 backdrop-blur-md bg-black/80"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cap.title}
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-gold/15 bg-charcoal shadow-elevated"
      >
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--gold), transparent)",
          }}
        />
        <div
          aria-hidden
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-20 pointer-events-none"
          style={{
            background: "var(--gradient-radial-gold)",
            filter: "blur(50px)",
          }}
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 bg-obsidian/60 text-foreground/80 transition-all hover:border-gold/60 hover:text-gold backdrop-blur"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="relative p-8 sm:p-10 lg:p-12">
          <span className="text-[0.65rem] tracking-[0.32em] uppercase text-gold/80">
            {cap.index} / Capability Brief
          </span>
          <h3 className="mt-4 font-display text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.15] tracking-tight text-foreground overflow-visible pb-1">
            {cap.title}
          </h3>
          <p className="mt-2 text-sm sm:text-base tracking-wide text-gold/85 italic">
            {cap.subtitle}
          </p>
          <p className="mt-6 text-[0.95rem] sm:text-base leading-relaxed text-foreground/75">
            {cap.description}
          </p>

          <div className="mt-8 h-px w-full bg-gold/10" />

          <ul className="mt-8 space-y-4">
            {cap.details.map((d, i) => (
              <motion.li
                key={d}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.07 }}
                className="flex items-start gap-4"
              >
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border border-gold/30 bg-gold/5 text-gold">
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
                <span className="text-[0.95rem] leading-relaxed text-foreground/85">
                  {d}
                </span>
              </motion.li>
            ))}
          </ul>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => haptic(12)}
            className="mt-10 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm tracking-wide font-medium text-obsidian transition-transform hover:scale-[1.02]"
            style={{ background: "var(--gradient-gold)" }}
          >
            Schedule Strategy Session
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
