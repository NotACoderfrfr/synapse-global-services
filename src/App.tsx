import React, { useState, useEffect, useRef } from 'react';
import { InteractiveParticles } from './components/InteractiveParticles';
import { 
  ArrowRight, 
  Globe, 
  Layers, 
  Coins, 
  TrendingUp, 
  Sparkles, 
  Shield, 
  ChevronRight, 
  Check, 
  Award, 
  X, 
  Menu, 
  MessageSquare,
  Activity,
  Briefcase,
  Sliders,
  DollarSign,
  UserCheck
} from 'lucide-react';

// Custom IntersectionObserver Hook for Scroll-Animations
function useElementOnScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    const currentRef = containerRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return [containerRef, isVisible] as const;
}

// Scroll Reveal Component utilizing Intersection Observer
interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

function ScrollReveal({ children, className = '', delay = 0 }: ScrollRevealProps) {
  const [ref, isVisible] = useElementOnScreen();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 pointer-events-none'
      } ${className}`}
    >
      {children}
    </div>
  );
}

// Custom 3D Tilt Hook for interactive cards
function useTilt() {
  const [style, setStyle] = useState<React.CSSProperties>({});

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    // Limits of rotation (in degrees)
    const maxRotate = 4;
    const rotX = (yc - y) / yc * maxRotate;
    const rotY = (x - xc) / xc * maxRotate;
    
    setStyle({
      transform: `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.01, 1.01, 1.01)`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const onMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
    });
  };

  return { style, onMouseMove, onMouseLeave };
}

interface ServiceItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  gradientText: string;
}

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  onClick: (index: number) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index, onClick }) => {
  const tilt = useTilt();
  
  return (
    <div 
      {...tilt}
      id={`service-card-${service.id}`}
      onClick={() => onClick(index)}
      className="bg-[#16120F] hover:bg-[#201915] rounded-3xl p-10 md:p-12 border-2 border-[#E2B857]/20 hover:border-[#E2B857]/60 shadow-xl shadow-black hover:shadow-[#E2B857]/10 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group cursor-pointer flex flex-col justify-between"
    >
      {/* Glow Element */}
      <div 
        className="absolute -right-16 -top-16 w-36 h-36 rounded-full blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:opacity-100 opacity-30" 
        style={{ backgroundColor: service.accentColor }}
      />
      
      <div>
        {/* Service Icon */}
        <div className="inline-flex p-4 rounded-2xl bg-[#201A16] border border-[#E2B857]/20 text-[#E2B857] mb-8 group-hover:text-white group-hover:bg-[#E2B857]/20 group-hover:rotate-6 transition-all duration-500">
          <service.icon className="w-8 h-8" />
        </div>
        
        <div className="font-sans text-xs text-[#E2B857]/80 font-black tracking-widest uppercase mb-3">
          0{service.id} — SECURE COHORT
        </div>
        
        <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white font-sans group-hover:text-[#E2B857] transition-colors duration-300">
          {service.title}
        </h3>
        
        <p className="text-xs font-semibold tracking-wider text-stone-400 uppercase mt-1.5 mb-6">
          {service.subtitle}
        </p>
        
        <p className="text-stone-300 group-hover:text-[#EAE6DF] font-body text-base leading-relaxed mb-8 transition-colors duration-250">
          {service.description}
        </p>
      </div>

      <div className="flex items-center gap-2 text-[#E2B857] font-black font-sans text-xs tracking-wider group-hover:text-white group-hover:gap-4 transition-all duration-300 uppercase">
        EXPLORE CORE SPECIALTIES <ArrowRight className="w-4 h-4 text-[#E2B857]" />
      </div>
    </div>
  );
}

export default function App() {
  // Cursor position tracking state for the background glowing orb
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });
  const [orbPos, setOrbPos] = useState({ x: -200, y: -200 });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'mindset' | 'strategy' | 'compensation'>('mindset');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<number | null>(null);

  // Track mouse coordinates globally
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Soft cursor-orb smoothing (interpolation)
  useEffect(() => {
    let animationFrameId: number;
    const updateOrb = () => {
      setOrbPos(prev => {
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        // Adjust speed parameter to control follow elasticity (0.05 is beautifully fluid)
        return {
          x: prev.x + dx * 0.04,
          y: prev.y + dy * 0.04
        };
      });
      animationFrameId = requestAnimationFrame(updateOrb);
    };
    animationFrameId = requestAnimationFrame(updateOrb);
    return () => cancelAnimationFrame(animationFrameId);
  }, [mousePos]);

  // Core Services details
  const services = [
    {
      id: 1,
      title: "USA & Global Interview Mastery",
      subtitle: "Bridging the Executive 'Identity Gap'",
      description: "Deconstruct your technical baseline to assume immediate strategic gravity. Master the intricate art of high-stakes verbal positioning, stakeholder mapping defense, and corporate value architecture required to command global boardrooms.",
      details: [
        "Executive presence calibration & narrative reconstruction",
        "Frameworks to handle complex boardroom adversarial scenarios",
        "Identity-shift mapping from functional expert to macro leader",
        "High-influence storytelling & behavioral alignment strategy"
      ],
      icon: Globe,
      accentColor: "rgba(226, 184, 87, 0.35)", // luxurious gold glow
      gradientText: "from-[#E2B857] to-[#CCA43B]"
    },
    {
      id: 2,
      title: "Strategic Promotion & Post-Hiring Enhancement",
      subtitle: "Cracking the Enterprise Promotion Nexus",
      description: "A calculated corporate blueprint to cement unshakeable operational leverage. Learn how to engineer high-impact cross-functional coalitions, assert strategic dominance, and claim direct pathing to C-suite roles within 6–12 months.",
      details: [
        "90-Day rapid entry leverage optimization mapping",
        "Sponsor acquisition & political coalition engineering",
        "Strategic authority signals across matrixed organizations",
        "Board exposure mechanics & executive reputation management"
      ],
      icon: TrendingUp,
      accentColor: "rgba(204, 164, 59, 0.30)", // warm bronze glow
      gradientText: "from-[#E2B857] to-[#CCA43B]"
    },
    {
      id: 3,
      title: "Strategic Placement Services",
      subtitle: "Exclusive Off-Market Executive Gateways",
      description: "Bypass generic corporate pipeline filters and talent acquisition bottleneck gates. Leverage our restricted-access sponsor network for direct placements into elite technical, operational, and general management leadership roles.",
      details: [
        "Direct executive sponsor advocacy mapping",
        "Hidden-market advisory board and C-level roles sourcing",
        "Confidential identity representation to top-tier enterprises",
        "Pre-negotiated candidate introductions to select board members"
      ],
      icon: Layers,
      accentColor: "rgba(226, 184, 87, 0.25)", // soft amber glow
      gradientText: "from-[#E2B857] to-[#CCA43B]"
    },
    {
      id: 4,
      title: "Financial Excellence: Taxation & Wealth",
      subtitle: "Sovereign Compensation & Asset Defense",
      description: "Navigate the complex mechanics of high-bracket executive remuneration. Construct optimized, tax-compliant legacy structures covering multi-jurisdiction exposure, double-taxation barriers, and sophisticated multi-tranche stock equity grants.",
      details: [
        "Cross-border executive tax planning & offshore optimization",
        "Equity grant restructuring (RSU, Options, Founder packages)",
        "Premium trust & asset shielding structure modeling",
        "Next-generation intergenerational wealth allocation strategies"
      ],
      icon: Coins,
      accentColor: "rgba(240, 201, 117, 0.30)", // radiant gold glow
      gradientText: "from-[#E2B857] to-[#CCA43B]"
    }
  ];

  const handleServiceClick = (index: number) => {
    setSelectedService(index);
    setModalOpen(true);
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-[#0D0A08] text-[#EAE6DF] font-body relative selection:bg-[#E2B857]/30 selection:text-white">
      
      {/* INTERACTIVE DYNAMIC SYNAPSE PARTICLES */}
      <InteractiveParticles />

      {/* GLOWING ORB - BACKGROUND CURSOR TRACKING (Haptic visual feedback) */}
      <div 
        className="fixed w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#E2B857]/8 to-[#CCA43B]/2 pointer-events-none z-0 floating-orb mix-blend-screen opacity-50"
        style={{
          transform: `translate3d(${orbPos.x - 225}px, ${orbPos.y - 225}px, 0)`,
          transition: 'transform 0.1s ease-out'
        }}
      />
      
      {/* SECONDARY COSMIC ORB IN THE TOP RIGHT (BLOB 1 FROM ARTISTIC FLAIR) */}
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-[#E2B857]/10 blur-[130px] opacity-25 pointer-events-none z-0 animate-float-blob-1" />
      {/* THIRD CORE ORB BOTTOM LEFT (BLOB 2 FROM ARTISTIC FLAIR) */}
      <div className="absolute bottom-[-50px] left-[-50px] w-[350px] h-[350px] rounded-full bg-[#CCA43B]/8 blur-[130px] opacity-25 pointer-events-none z-0 animate-float-blob-2" />

      {/* Subtle Floating Side Decoration Text - Cinematic/Artistic Touch from Design HTML */}
      <div className="hidden xl:block fixed right-10 bottom-10 z-30 font-sans text-[10px] font-black uppercase tracking-[0.25em] opacity-40 text-stone-500 theme-decoration-text pointer-events-none select-none">
        © 2026 SYNAPSE GLOBAL SERVICES — ALL RIGHTS RESERVED
      </div>

      {/* FLOATING NAVIGATION BAR */}
      <nav id="navbar-main" className="sticky top-0 z-50 w-full glass-nav px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-500">
        <a id="logo-anchor" href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-neon flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
            <svg className="w-6 h-6 text-slate-950" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5 6C16 4.2 13.8 3.5 11.5 3.5C7.5 3.5 5.5 6 5.5 9C5.5 13.5 17.5 11.5 17.5 15.5C17.5 18 15.5 20.5 11.5 20.5C8.8 20.5 6.8 19.2 5.5 17.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="17.5" cy="6" r="1.2" fill="currentColor" />
              <circle cx="5.5" cy="17.5" r="1.2" fill="currentColor" />
            </svg>
          </div>
          <div>
            <span className="font-sans font-black tracking-widest text-white text-lg block leading-none">
              SYNAPSE
            </span>
            <span className="font-sans text-[10px] tracking-widest text-[#E2B857] font-black block uppercase mt-0.5">
              GLOBAL SERVICES
            </span>
          </div>
        </a>

        {/* Desktop Links - Exec-level Minimalist Typography */}
        <div id="desktop-links" className="hidden lg:flex items-center gap-10 font-sans text-[12px] tracking-wider font-semibold uppercase text-stone-300">
          <a href="#alignment" className="hover:text-[#E2B857] transition-colors duration-200">
            01 Philosophy
          </a>
          <a href="#services" className="hover:text-[#E2B857] transition-colors duration-200">
            02 Capabilities
          </a>
          <a href="#insights" className="hover:text-[#E2B857] transition-colors duration-200">
            03 Methodology
          </a>
          <a href="#consultation" className="hover:text-[#E2B857] transition-colors duration-200">
            04 Strategy
          </a>
        </div>

        {/* Dynamic Consultation Link Button in Nav bar */}
        <div className="hidden sm:block">
          <a
            id="navbar-cta-btn"
            href="https://calendly.com/sdc2117715/30min" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-[#E2B857] hover:bg-[#F0C975] text-[#0D0A08] font-sans text-xs font-black tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-[#E2B857]/20 border border-[#E2B857]/10 haptic-hover"
          >
            Schedule 1-on-1 Strategy Session
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button 
          id="btn-mobile-menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-stone-300 hover:text-[#E2B857] transition-colors rounded-lg"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* MOBILE EXPANDED MENU */}
      {isMobileMenuOpen && (
        <div id="mobile-menu-overlay" className="fixed inset-0 z-40 bg-[#0D0A08]/98 backdrop-blur-md pt-24 px-8 pb-12 flex flex-col justify-between lg:hidden transition-all duration-500 text-stone-200">
          <div className="flex flex-col gap-8 font-sans font-bold text-2xl tracking-tight">
            <a 
              href="#alignment" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#E2B857] flex items-center justify-between"
            >
              <span>01 PHILOSOPHY</span>
              <ChevronRight className="w-6 h-6 text-[#E2B857]" />
            </a>
            <a 
              href="#services" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#E2B857] flex items-center justify-between"
            >
              <span>02 CAPABILITIES</span>
              <ChevronRight className="w-6 h-6 text-[#E2B857]" />
            </a>
            <a 
              href="#insights" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#E2B857] flex items-center justify-between"
            >
              <span>03 METHODOLOGY</span>
              <ChevronRight className="w-6 h-6 text-[#E2B857]" />
            </a>
            <a 
              href="#consultation" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#E2B857] flex items-center justify-between"
            >
              <span>04 STRATEGY</span>
              <ChevronRight className="w-6 h-6 text-[#E2B857]" />
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <a
              id="mobile-menu-cta"
              href="https://calendly.com/sdc2117715/30min"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-[#E2B857] hover:bg-[#F0C975] text-[#0D0A08] font-sans text-sm font-black tracking-widest uppercase transition-all duration-300 haptic-hover"
            >
              Schedule 1-on-1 Strategy Session
            </a>
            <div className="text-center font-sans text-[10px] font-black text-[#E2B857]/80 tracking-widest uppercase">
              SYNAPSE GLOBAL &copy; 2026 — ALL RIGHTS SECURED
            </div>
          </div>
        </div>
      )}

      {/* HERO SECTION - MASSIVE VISUAL BREATHABLE IMPACT */}
      <section id="hero" className="relative pt-16 pb-20 md:pt-28 md:pb-28 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center justify-center text-center grid-dots z-10">
        <ScrollReveal className="w-full">

          {/* MASSIVE HERO HEADLINE */}
          <h1 className="text-5xl md:text-7xl lg:text-[85px] leading-[1.05] font-sans font-black text-white tracking-tight max-w-5xl mx-auto text-neon-glow selection:bg-[#E2B857]/30 animate-heading-reveal">
            Move Beyond Technical Expertise. <br className="hidden md:inline" />
            <span className="inline-block px-1 pr-4 text-[#E2B857] italic overflow-visible">Command</span> the Global Boardroom.
          </h1>

          {/* Subtitle - Elite positioning */}
          <p className="text-lg md:text-2xl text-stone-300 font-body font-light max-w-3xl mx-auto mt-8 md:mt-12 leading-relaxed">
            The exclusive accelerator engineered for technical leaders, CTOs, and VPs. 
            We bridge the unspoken <strong className="text-white font-semibold italic">Identity Gap</strong> to translate technical execution authority 
            into global macro boardroom dominance.
          </p>

          {/* Call to action element (No forms as requested) */}
          <div className="mt-12 md:mt-16 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              id="hero-massive-cta"
              href="https://calendly.com/sdc2117715/30min" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-4 px-10 py-6 text-lg rounded-full bg-[#E2B857] hover:bg-[#F0C975] text-[#0D0A08] font-sans font-black tracking-widest uppercase transition-all duration-300 shadow-xl shadow-[#E2B857]/15 haptic-hover"
            >
              Schedule 1-on-1 Strategy Session
            </a>
            
            <a 
              href="#services" 
              className="inline-flex items-center justify-center gap-2 group text-sm font-black tracking-wider font-sans text-[#E2B857] hover:text-[#F0C975] transition-colors duration-250 py-3 uppercase"
            >
              EXPLORE COHORT TRACKS 
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
            </a>
          </div>

          {/* Client Logo Grid in super-minimal executive style */}
          <div className="mt-24 md:mt-32 pt-10 border-t border-stone-800/40">
            <p className="font-sans text-[11px] font-black tracking-[0.25em] text-[#E2B857]/80 uppercase mb-8">
              OUR LEADERS COMMAND ROLES AT WORLD-CLASS ENTERPRISES
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-70">
              <span className="font-sans font-bold text-xl tracking-tight text-stone-400 hover:text-[#E2B857] transition-all">ALPHA LABS</span>
              <span className="font-serif italic font-semibold text-2xl text-stone-400 hover:text-[#E2B857] transition-all">Cognitive Corp</span>
              <span className="font-sans font-extrabold text-lg text-stone-400 hover:text-[#E2B857] transition-all">APEX.GLOBAL</span>
              <span className="font-sans font-black tracking-widest text-sm text-stone-400 hover:text-[#E2B857] transition-all">ZEPHYR S.G.</span>
              <span className="font-serif text-xl tracking-wide text-stone-400 hover:text-[#E2B857] transition-all">Vectra Partners</span>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* CORE IDENTITY REVEAL - BRIDGING THE GAP */}
      <section id="alignment" className="scroll-mt-24 py-16 md:py-24 bg-transparent z-10 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              
              {/* Left Column: Contextual explanation */}
              <div className="lg:col-span-5 space-y-6">
                <div className="font-sans text-xs font-black text-[#E2B857] tracking-widest uppercase flex items-center gap-2.5 animate-heading-reveal select-none mb-6 border-l-4 border-[#E2B857] pl-3 w-fit leading-none">
                  THE CORE PROBLEM
                </div>
                <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white leading-tight">
                  Why Technical Brilliance Stops Short at the C-Suite Door.
                </h2>
                <p className="text-stone-300 leading-relaxed font-body">
                  Most executive placement failures are not rooted in a lack of technical expertise, architecture designs, or project management execution.
                </p>
                <p className="text-[#E2B857] font-semibold italic">
                  It is a failure of Identity Alignment.
                </p>
                <p className="text-stone-350 leading-relaxed font-body">
                  While typical recruiters focus solely on matching keywords, Synapse engineers a meticulous transformation—breaking the functional silo so you command global capital decisions, direct matrix stakeholders, and capture ultimate leverage.
                </p>
                
                <div className="pt-6">
                  <a 
                    id="identity-section-cta"
                    href="#consultation" 
                    className="inline-flex items-center gap-2 font-sans text-sm font-black text-[#E2B857] hover:text-[#F0C975] tracking-wider hover:gap-4 transition-all duration-300 uppercase"
                  >
                    READ UNPUBLISHED SYLLABUS <ChevronRight className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Comparative Interactive Tab widget (Shows dynamic Gen-Z styling) */}
              <div className="lg:col-span-7 bg-[#16120F]/90 backdrop-blur-2xl rounded-3xl p-8 md:p-12 relative overflow-hidden border border-[#E2B857]/20 shadow-2xl shadow-black/80">
                <div className="absolute right-0 top-0 w-32 h-32 rounded-full bg-gradient-to-tr from-[#E2B857]/10 to-transparent blur-2xl pointer-events-none" />
                
                {/* Tabs Selector */}
                <div className="flex border-b border-stone-850 border-stone-800/80 pb-3 mb-8 gap-6 overflow-x-auto">
                  <button 
                    id="tab-mindset"
                    onClick={() => setActiveTab('mindset')}
                    className={`pb-3 px-2 font-sans text-xs md:text-sm font-black tracking-widest uppercase border-b-3 transition-all duration-300 whitespace-nowrap leading-none ${
                      activeTab === 'mindset' 
                        ? 'border-[#E2B857] text-[#E2B857] font-black' 
                        : 'border-transparent text-stone-400 hover:text-stone-200 font-bold'
                    }`}
                  >
                    01 THE MINDSET GAP
                  </button>
                  <button 
                    id="tab-strategy"
                    onClick={() => setActiveTab('strategy')}
                    className={`pb-3 px-2 font-sans text-xs md:text-sm font-black tracking-widest uppercase border-b-3 transition-all duration-300 whitespace-nowrap leading-none ${
                      activeTab === 'strategy' 
                        ? 'border-[#E2B857] text-[#E2B857] font-black' 
                        : 'border-transparent text-stone-400 hover:text-stone-200 font-bold'
                    }`}
                  >
                    02 CORE INFLUENCE
                  </button>
                  <button 
                    id="tab-compensation"
                    onClick={() => setActiveTab('compensation')}
                    className={`pb-3 px-2 font-sans text-xs md:text-sm font-black tracking-widest uppercase border-b-3 transition-all duration-300 whitespace-nowrap leading-none ${
                      activeTab === 'compensation' 
                        ? 'border-[#E2B857] text-[#E2B857] font-black' 
                        : 'border-transparent text-stone-400 hover:text-stone-200 font-bold'
                    }`}
                  >
                    03 RETENTION BLOCK
                  </button>
                </div>

                {/* Sub Tab Panel Content with Beautiful Animated Transitions */}
                <div className="space-y-6 min-h-[280px] flex flex-col justify-between">
                  {activeTab === 'mindset' && (
                    <div className="animate-fadeIn">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3 p-6 rounded-2xl bg-[#1E1916] border border-[#E2B857]/15 shadow-sm backdrop-blur-md">
                          <span className="font-sans text-[11px] font-black text-[#E2B857]/80 tracking-wider uppercase border-b border-stone-850 border-stone-800 pb-1.5 block">THE FUNCTIONAL INDIVIDUAL</span>
                          <h4 className="text-xl font-extrabold text-white font-sans tracking-tight">The Technical Sentinel</h4>
                          <p className="text-sm text-stone-300 leading-relaxed font-body font-medium">
                            Focuses on micro optimization, system uptime, and flawless sprint execution. Commits block metrics to validate worth.
                          </p>
                          <ul className="text-xs text-rose-400 space-y-1.5 pt-2 font-bold font-sans">
                            <li className="flex items-center gap-1.5">✕ Locked in implementation layers</li>
                            <li className="flex items-center gap-1.5">✕ Lacks influence over strategic capitals</li>
                          </ul>
                        </div>
                        <div className="space-y-3 p-6 rounded-2xl bg-[#E2B857]/5 border border-[#E2B857]/25 shadow-sm backdrop-blur-md relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-[#E2B857]/10 rounded-full blur-xl pointer-events-none" />
                          <span className="font-sans text-[11px] font-black text-[#E2B857] tracking-wider uppercase border-b border-[#E2B857]/20 pb-1.5 block">THE SYNAPSE EXECUTIVE</span>
                          <h4 className="text-xl font-extrabold text-white font-sans tracking-tight">The Boardroom Director</h4>
                          <p className="text-sm text-stone-250 text-stone-200 leading-relaxed font-body font-medium">
                            Commands global margin projection, structures capital resources, and manages high-influence corporate networks.
                          </p>
                          <ul className="text-xs text-[#E2B857] space-y-1.5 pt-2 font-bold font-sans">
                            <li className="flex items-center gap-1.5">✓ Aligns technology to P&L growth</li>
                            <li className="flex items-center gap-1.5">✓ Asserts unshakeable systemic authority</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'strategy' && (
                    <div className="space-y-4 animate-fadeIn">
                      <h4 className="text-2xl font-black text-white tracking-tight font-sans">Systemic Influence vs Functional Reporting</h4>
                      <p className="text-stone-300 text-sm leading-relaxed font-body font-medium">
                        Top-tier technical leaders are often treated as highly expensive functional resources. Executive authorities, on the other hand, drive policies. Synapse empowers you with political matrix defense maps.
                      </p>
                      <div className="space-y-3 pt-3">
                        <div className="flex items-start gap-3">
                          <div className="p-1 rounded-full bg-[#E2B857]/10 text-[#E2B857] mt-0.5"><Check className="w-3.5 h-3.5 font-bold" /></div>
                          <p className="text-xs text-stone-300 font-bold"><strong className="text-[#E2B857]">Advocacy Maps:</strong> Identify, approach, and align multi-department sponsor executives.</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="p-1 rounded-full bg-[#E2B857]/10 text-[#E2B857] mt-0.5"><Check className="w-3.5 h-3.5 font-bold" /></div>
                          <p className="text-xs text-stone-300 font-bold"><strong className="text-[#E2B857]">Language Shift:</strong> Translate legacy database uptime metrics into direct business risk coverage matrices.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'compensation' && (
                    <div className="space-y-4 animate-fadeIn">
                      <h4 className="text-2xl font-black text-white tracking-tight font-sans">Hostile Tax Regimes & Custom Multi-Tranche Splits</h4>
                      <p className="text-stone-300 text-sm leading-relaxed font-body font-medium">
                        Standard W2 salaries fail to shield true high-net-worth earnings. We structure high-level corporate compensation with maximum tax sovereignty.
                      </p>
                      <div className="p-5 rounded-2xl bg-[#1E1916] border border-[#E2B857]/15 shadow-sm backdrop-blur-md text-xs text-stone-300 space-y-2.5 font-sans font-bold">
                        <p className="text-[#E2B857] font-black text-sm">// SAMPLE STRUCTURE ANALYSIS</p>
                        <p>• Tier-1 Base Target: $450,000 W2</p>
                        <p>• Multi-Tranche Custom Options Option Wrapper: 45% (Deferred Trust Structure)</p>
                        <p>• Cross-border asset offset shield: Active (Estimated recovery +$84,000 net/year)</p>
                      </div>
                    </div>
                  )}

                  {/* Absolute Call to Action below tab content */}
                  <div className="pt-6 border-t border-stone-800/60 flex items-center justify-between">
                    <span className="font-sans text-xs font-black text-[#E2B857] tracking-wider">STATUS: PRIVATE PORTAL ACTIVE</span>
                    <a 
                      id="tab-section-cta-btn"
                      href="https://calendly.com/sdc2117715/30min" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#E2B857] hover:bg-[#F0C975] text-[#0D0A08] font-sans text-xs font-black tracking-widest uppercase transition-all duration-300 haptic-hover"
                    >
                      Schedule 1-on-1 Strategy Session
                    </a>
                  </div>

                </div>

              </div>
              
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* CORE 4 ACCELERATORS - THE BENTO GRID */}
      <section id="services" className="scroll-mt-24 py-16 md:py-24 bg-transparent z-10 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto space-y-6 mb-24">
              <div className="font-sans text-xs font-black text-[#E2B857] tracking-widest uppercase select-none mb-6 animate-heading-reveal border-l-4 border-[#E2B857] pl-3 inline-block leading-none">
                ⚡ COHORT TRACKS & METICULOUS CAPABILITIES
              </div>
              <h2 className="text-4xl md:text-6xl font-sans font-black tracking-tight text-white leading-tight">
                An Executive Engine Designed for Ultimate Autonomy.
              </h2>
              <div className="h-1 w-20 bg-gradient-neon mx-auto rounded-full" />
              <p className="text-stone-300 text-lg">
                We organize our elite methodology into four core pillars. Every component has been designed to maximize immediate boardroom presence, secure off-market placement, and retain financial autonomy.
              </p>
            </div>
          </ScrollReveal>

          {/* Core Services Grid */}
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {services.map((service, index) => (
                <ServiceCard key={service.id} service={service} index={index} onClick={handleServiceClick} />
              ))}
            </div>
          </ScrollReveal>

          {/* Sub-text anchor to secure one-on-one session */}
          <ScrollReveal>
            <div className="mt-16 text-center">
              <div>
                <a 
                  id="services-grid-massive-cta"
                  href="https://calendly.com/sdc2117715/30min" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-5 rounded-full bg-[#E2B857] hover:bg-[#F0C975] text-[#0D0A08] font-sans font-black tracking-widest text-sm uppercase haptic-hover"
                >
                  Schedule 1-on-1 Strategy Session
                </a>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>


      {/* SYNAPSE METHODOLOGY & ROADMAP */}
      <section id="insights" className="scroll-mt-24 py-16 md:py-24 bg-transparent relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto space-y-6 mb-24">
              <div className="font-sans text-xs font-black text-[#E2B857] tracking-widest uppercase select-none mb-6 animate-heading-reveal border-l-4 border-[#E2B857] pl-3 inline-block leading-none">
                🛡️ THE ACCELERATOR METHODOLOGY FRAMEWORK
              </div>
              <h2 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-white leading-tight">
                Our Meticulous Executive Journey Blueprint.
              </h2>
              <div className="h-1 w-20 bg-gradient-neon mx-auto rounded-full" />
              <p className="text-stone-300 text-base">
                An engineered transition structured over discrete acceleration modules. We do not gamble on timing; we map operational leverage milestones designed to systematically build authority.
              </p>
            </div>
          </ScrollReveal>

          {/* Custom Roadmap Steps */}
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
              {/* Decorative line mapping */}
              <div className="absolute hidden lg:block top-1/2 left-[12%] right-[12%] h-0.5 bg-dashed bg-stone-800 -z-10" />

              <div className="p-8 rounded-2xl bg-[#16120F]/90 border border-[#E2B857]/15 space-y-4">
                <div className="font-sans text-3xl font-black text-[#E2B857]">01 STAGE</div>
                <h4 className="text-xl font-bold font-sans text-white tracking-tight">Identity Deconstruction</h4>
                <p className="text-[10px] text-[#E2B857] uppercase font-black font-sans tracking-widest bg-[#E2B857]/10 border border-[#E2B857]/15 px-2 py-0.5 rounded w-fit pb-1">Pillar A — Week 1 - 3</p>
                <p className="text-sm text-stone-350 leading-relaxed font-body">
                  Strip away the functional engineering profile. Align your communications hierarchy around macro investor objectives, resource allocation, and market capitalization dynamics.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-[#16120F]/90 border border-[#E2B857]/15 space-y-4">
                <div className="font-sans text-3xl font-black text-[#E2B857]">02 STAGE</div>
                <h4 className="text-xl font-bold font-sans text-white tracking-tight">Sponsor Interlocking</h4>
                <p className="text-[10px] text-[#E2B857] uppercase font-black font-sans tracking-widest bg-[#E2B857]/10 border border-[#E2B857]/15 px-2 py-0.5 rounded w-fit pb-1">Pillar B — Week 4 - 6</p>
                <p className="text-sm text-stone-350 leading-relaxed font-body">
                  Structure dedicated matrix alliance pathways. Formulate political leverage maps inside matrix orgs to naturally attract and lock executive sponsorship.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-[#16120F]/90 border border-[#E2B857]/15 space-y-4">
                <div className="font-sans text-3xl font-black text-[#E2B857]">03 STAGE</div>
                <h4 className="text-xl font-bold font-sans text-white tracking-tight">Placement Engineering</h4>
                <p className="text-[10px] text-[#E2B857] uppercase font-black font-sans tracking-widest bg-[#E2B857]/10 border border-[#E2B857]/15 px-2 py-0.5 rounded w-fit pb-1">Pillar C — Week 7 - 9</p>
                <p className="text-sm text-stone-350 leading-relaxed font-body">
                  Secure exclusive access pathways to restricted opportunities. Direct positioning bypasses typical recruitment screenings directly to decision-maker boards.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-[#16120F]/90 border border-[#E2B857]/15 space-y-4">
                <div className="font-sans text-3xl font-black text-[#E2B857]">04 STAGE</div>
                <h4 className="text-xl font-bold font-sans text-white tracking-tight">Sovereign Wealth Setup</h4>
                <p className="text-[10px] text-[#E2B857] uppercase font-black font-sans tracking-widest bg-[#E2B857]/10 border border-[#E2B857]/15 px-2 py-0.5 rounded w-fit pb-1">Pillar D — Week 10 - 12</p>
                <p className="text-sm text-stone-350 leading-relaxed font-body">
                  Audit, protect, and isolate executive remuneration structures against predatory taxation codes and coordinate optimized multi-tranche stock equity pools.
                </p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* FINAL UNIFIED CALL TO ACTION SECTION */}
      <section id="consultation" className="scroll-mt-24 py-16 md:py-24 bg-transparent z-10 relative">
        <div className="max-w-5xl mx-auto px-6">
          
          <ScrollReveal>
            <div className="rounded-[40px] bg-[#16120F]/95 text-stone-200 p-8 md:p-20 relative overflow-hidden text-center shadow-2xl border border-[#E2B857]/20">
              {/* Backglow Orbs */}
              <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-[#E2B857]/10 blur-3xl pointer-events-none" />
              <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#CCA43B]/8 blur-3xl pointer-events-none" />
              
              <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#201A16] border border-[#E2B857]/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-sans text-[10px] tracking-[0.2em] text-[#E2B857] font-black uppercase">
                    ★ SECURED INQUIRY CHANNEL ACTIVE FOR {new Date().getFullYear()}
                  </span>
                </div>

                <h2 className="text-3xl md:text-6xl font-sans font-black tracking-tight leading-none text-white selection:bg-[#E2B857]/20">
                  Reconstruct Your Authority. Claims Your Boardroom Seat.
                </h2>

                <p className="text-stone-300 font-body text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                  Do not genericize your career track of excellence. Command direct cross-border executive placements and secure peak compensation arrangements via global boardroom mastery alignment.
                </p>

                {/* MASSIVE MOTION CTA LINK AS EXPLICITLY INSTRUCTED BY CRITICAL SPEC: "No form elements or calendars. Build a massive beautifully animated HTML link button" */}
                <div className="pt-6">
                  <a 
                    id="final-section-massive-cta"
                    href="https://calendly.com/sdc2117715/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-4 px-12 py-7 text-xl rounded-full bg-gradient-neon text-[#0D0A08] font-sans font-black tracking-widest uppercase shadow-2xl hover:shadow-[#E2B857]/20 haptic-hover"
                  >
                    Schedule 1-on-1 Strategy Session
                  </a>
                </div>

                <div className="pt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-sans text-xs text-stone-500 font-semibold tracking-wider uppercase">
                  <span>CONFIDENTIAL TELEMETRY SECURED</span>
                  <span className="hidden sm:inline">•</span>
                  <span>NO THIRD-PARTY DISCLOSURE LISTINGS</span>
                  <span className="hidden sm:inline">•</span>
                  <span>USA — EU — APAC GATEWAYS LOCK</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer-main" className="border-t border-stone-800 bg-[#0D0A08] pointer-events-auto z-10 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-neon flex items-center justify-center text-slate-950 shadow-md">
              <svg className="w-5 h-5 text-slate-950" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.5 6C16 4.2 13.8 3.5 11.5 3.5C7.5 3.5 5.5 6 5.5 9C5.5 13.5 17.5 11.5 17.5 15.5C17.5 18 15.5 20.5 11.5 20.5C8.8 20.5 6.8 19.2 5.5 17.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="17.5" cy="6" r="1.2" fill="currentColor" />
                <circle cx="5.5" cy="17.5" r="1.2" fill="currentColor" />
              </svg>
            </div>
            <div>
              <span className="font-sans font-black tracking-widest text-white text-lg block leading-none">
                SYNAPSE
              </span>
              <span className="font-sans text-[9px] tracking-widest text-[#E2B857] font-black block uppercase mt-0.5">
                GLOBAL SERVICES
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-stone-300 font-sans text-xs font-semibold tracking-wider uppercase">
            <a href="#alignment" className="hover:text-[#E2B857] transition-colors duration-200">Philosophy</a>
            <a href="#services" className="hover:text-[#E2B857] transition-colors duration-200">Capabilities</a>
            <a href="#insights" className="hover:text-[#E2B857] transition-colors duration-200">Methodology</a>
            <a href="#consultation" className="hover:text-[#E2B857] transition-colors duration-200">Strategy</a>
          </div>

          <div className="text-center md:text-right space-y-1">
            <p className="font-sans text-[10px] text-stone-500 font-semibold tracking-widest uppercase mb-1">
              &copy; {new Date().getFullYear()} SYNAPSE GLOBAL SERVICES. ALL RIGHTS SECURED.
            </p>
            <p className="font-sans text-[9px] text-[#E2B857]/60 font-black tracking-widest uppercase">
              CONFIDENTIAL INTELLECTUAL VALUE SHIELD
            </p>
          </div>

        </div>
      </footer>

      {/* MODAL WINDOW - CAPABILITY COMPILATION EXPLORER */}
      {modalOpen && selectedService !== null && (
        <div id="service-modal-overlay" className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#16120F]/95 rounded-[30px] max-w-2xl w-full p-8 md:p-12 relative overflow-hidden shadow-2xl border border-[#E2B857]/20">
            
            <button 
              id="btn-close-modal"
              onClick={() => { setSelectedService(null); setModalOpen(false); }}
              className="absolute right-6 top-6 p-2 rounded-full bg-stone-850 bg-stone-800 text-stone-400 hover:text-[#E2B857] border border-stone-700 transition-colors duration-200"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="font-sans text-xs text-[#E2B857] font-black uppercase tracking-wider border-b border-stone-850 border-stone-800 pb-2">
                CAPABILITY BLUEPRINT — SECURE COMPILATION
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-sans font-black text-white">
                  {services[selectedService].title}
                </h3>
                <p className="text-sm font-bold tracking-wide text-[#E2B857] uppercase mt-1">
                  {services[selectedService].subtitle}
                </p>
              </div>

              <p className="text-stone-300 text-sm font-body leading-relaxed font-medium">
                {services[selectedService].description}
              </p>

              <div className="space-y-3 pt-2">
                <span className="font-sans text-xs text-white font-black tracking-wider uppercase">CORE COHORT SPECIALTIES:</span>
                <div className="grid grid-cols-1 gap-2.5">
                  {services[selectedService].details.map((detail, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-[#1D1815] border border-[#E2B857]/10 rounded-xl">
                      <div className="p-1 rounded-full bg-[#E2B857]/10 text-[#E2B857] mt-0.5">
                        <Check className="w-3.5 h-3.5 font-bold" />
                      </div>
                      <span className="text-xs text-stone-300 leading-relaxed font-body font-semibold">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-850 border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-sans text-[10px] text-[#E2B857]/80 font-black uppercase tracking-wider">
                  ACCESS STATUS: PRIVATE SELECTION OPEN
                </span>
                <a 
                  id="modal-cta-btn"
                  href="https://calendly.com/sdc2117715/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => { setSelectedService(null); setModalOpen(false); }}
                  className="font-sans font-black tracking-widest text-xs uppercase px-6 py-3.5 rounded-full bg-[#E2B857] hover:bg-[#F0C975] text-[#0D0A08] w-full sm:w-auto text-center shadow-md hover:shadow-[#E2B857]/10 haptic-hover"
                >
                  Schedule Strategy Session
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
