import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Instagram,
  MessageSquare,
  ChevronRight,
  Clock,
  Lock,
  Globe,
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  LayoutGrid
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Register plugins
gsap.registerPlugin(ScrollTrigger);

// --- Brand Configuration ---
const BRAND = {
  name: "Haute Horologe",
  tagline: "A curator of horological excellence and timeless precision.",
  ctaLabel: "Inquire via WhatsApp",
  whatsappUrl: "https://wa.me/971563465193",
  vps: [
    {
      title: "Diagnostic Heritage",
      description: "Tracing the lineage of every movement with forensic accuracy."
    },
    {
      title: "Telemetry Precision",
      description: "Real-time verification of horizontal and vertical amplitude."
    },
    {
      title: "Curatorial Sovereignty",
      description: "Exclusive access to the world's most elusive horological assets."
    }
  ]
};

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-5xl rounded-full transition-all duration-500 border border-white/10 ${isScrolled ? 'bg-primary/80 backdrop-blur-xl py-3 px-8 shadow-2xl scale-[0.98]' : 'bg-transparent py-5 px-10'
      }`}>
      <div className="flex items-center justify-between">
        <div className="text-xl font-bold tracking-tight text-white transition-colors duration-500">
          {BRAND.name.toUpperCase()}
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-[0.1em] text-white/70">
          {["COLLECTION", "ARCHIVE", "PROTOCOL", "OFFICE"].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-accent transition-colors duration-300">
              {link}
            </a>
          ))}
        </div>

        <a
          href={BRAND.whatsappUrl}
          className="hidden md:flex relative group items-center gap-2 bg-accent text-primary px-6 py-2 rounded-full text-xs font-bold uppercase overflow-hidden transition-transform duration-500 hover:scale-105 active:scale-95"
        >
          <span className="relative z-10">INQUIRE</span>
          <ArrowUpRight size={14} className="relative z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>

        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full mt-4 bg-primary/95 backdrop-blur-2xl rounded-3xl p-8 border border-white/5 flex flex-col gap-6 md:hidden"
          >
            {["COLLECTION", "ARCHIVE", "PROTOCOL", "OFFICE"].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-lg font-bold tracking-widest text-white/50 hover:text-accent transition-colors">
                {link}
              </a>
            ))}
            <a href={BRAND.whatsappUrl} className="bg-accent text-primary w-full text-center py-4 rounded-xl font-bold uppercase tracking-widest">
              INQUIRE NOW
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1.5 } });

    tl.from(".hero-headline span", {
      y: 100,
      opacity: 0,
      stagger: 0.2,
    })
      .from(".hero-cta", {
        y: 40,
        opacity: 0,
      }, "-=1")
      .from(".hero-image-overlay", {
        opacity: 0,
      }, 0);
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative h-screen min-h-[700px] w-full flex items-end overflow-hidden bg-primary">
      {/* Background with parallax effect */}
      <div
        className="hero-image-overlay absolute inset-0 bg-cover bg-center brightness-[0.4] transition-transform duration-700 hover:scale-105"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1547996160-81dfa63595dd?q=80&w=2574&auto=format&fit=crop')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />

      <div className="relative z-10 w-full px-8 pb-16 md:px-20 md:pb-24">
        <div className="hero-headline flex flex-col max-w-5xl">
          <span className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-2">
            HOROLOGY MEETS
          </span>
          <span className="drama-serif text-6xl md:text-[10rem] text-accent leading-[0.8] mb-8">
            Precision.
          </span>
        </div>

        <div className="hero-cta flex flex-col md:flex-row items-center gap-8 mt-4">
          <a
            href={BRAND.whatsappUrl}
            className="relative group bg-accent text-primary h-14 px-10 rounded-full flex items-center justify-center font-bold uppercase tracking-widest text-sm overflow-hidden transition-all duration-500 hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] active:scale-95"
          >
            <span className="relative z-10">START CONSULTATION</span>
            <div className="absolute inset-x-0 bottom-0 h-0 bg-white group-hover:h-full transition-all duration-500 opacity-20" />
          </a>
          <p className="max-w-xs text-white/40 text-sm leading-relaxed border-l border-accent/30 pl-6 uppercase tracking-widest">
            A boutique agency specialising in rare Patek Philippe, Audemars Piguet, and A. Lange & Söhne assets.
          </p>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  return (
    <section id="collection" className="py-24 px-8 md:px-20 bg-bg text-primary rounded-t-[4rem] relative z-20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
            Functional <br />Artifacts
          </h2>
          <p className="text-primary/60 max-w-md">Our curatorial framework prioritizes transparency and verifiable provenance in every acquisition.</p>
        </div>
        <div className="mono-data text-xs uppercase tracking-widest bg-primary text-white py-2 px-4 rounded-full flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          SYSTEM OPERATIONAL / LIVE MARKET FEED
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <ShufflerCard />
        <TypewriterCard />
        <SchedulerCard />
      </div>
    </section>
  );
};

const ShufflerCard = () => {
  const [items, setItems] = useState([
    { id: 1, label: "CALIBRE L043.1", value: "345 Parts" },
    { id: 2, label: "TURBILLON REVOLUTION", value: "60s Rotation" },
    { id: 3, label: "PERPETUAL MOON", value: "122.6 Years" },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setItems(prev => {
        const copy = [...prev];
        const last = copy.pop();
        copy.unshift(last);
        return copy;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-primary text-white p-10 rounded-[3rem] h-[500px] flex flex-col justify-between group overflow-hidden border border-white/5 transition-all duration-700 hover:shadow-2xl">
      <div>
        <ShieldCheck className="text-accent mb-6" size={32} />
        <h3 className="text-2xl font-bold uppercase tracking-tight mb-2">Diagnostic Heritage</h3>
        <p className="text-white/40 text-sm">Forensic motion verification for every calibre.</p>
      </div>

      <div className="relative h-40 flex items-center justify-center">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50, scale: 0.9, zIndex: -i }}
              animate={{
                opacity: 1 - i * 0.3,
                y: i * -20,
                scale: 1 - i * 0.05,
                zIndex: items.length - i
              }}
              exit={{ opacity: 0, y: -50, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="absolute w-full bg-accent text-primary p-6 rounded-2xl flex items-center justify-between border border-white/10"
            >
              <div className="flex flex-col">
                <span className="mono-data text-[10px] uppercase font-bold opacity-60">{item.label}</span>
                <span className="font-black uppercase tracking-tight">{item.value}</span>
              </div>
              <ChevronRight size={20} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const TypewriterCard = () => {
  const [text, setText] = useState("");
  const fullText = "> SCANNING HOROLOGICAL SIGNALS... \n> AUTHENTICITY CONFIRMED... \n> CALIBRE AMPLITUDE: 298°... \n> STATUS: GRADE A ASSET...";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) index = 0;
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-primary text-white p-10 rounded-[3rem] h-[500px] flex flex-col justify-between group overflow-hidden border border-white/5 transition-all duration-700 hover:shadow-2xl">
      <div>
        <Zap className="text-accent mb-6" size={32} />
        <h3 className="text-2xl font-bold uppercase tracking-tight mb-2">Telemetry Precision</h3>
        <p className="text-white/40 text-sm">Real-time verification of movement health.</p>
      </div>

      <div className="bg-black/50 p-6 rounded-2xl font-mono text-xs text-accent/80 h-32 overflow-hidden border border-accent/20">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] tracking-widest uppercase">Live Terminal Feed</span>
        </div>
        <pre className="whitespace-pre-wrap leading-relaxed">{text}<span className="inline-block w-2 h-4 bg-accent animate-pulse ml-1" /></pre>
      </div>
    </div>
  );
};

const SchedulerCard = () => {
  const [activeDay, setActiveDay] = useState(2); // Tuesday

  return (
    <div className="bg-primary text-white p-10 rounded-[3rem] h-[500px] flex flex-col justify-between group overflow-hidden border border-white/5 transition-all duration-700 hover:shadow-2xl">
      <div>
        <LayoutGrid className="text-accent mb-6" size={32} />
        <h3 className="text-2xl font-bold uppercase tracking-tight mb-2">Curatorial Sovereignty</h3>
        <p className="text-white/40 text-sm">Synchronizing access to limited inventory.</p>
      </div>

      <div className="p-4 bg-white/5 rounded-3xl border border-white/5">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
            <div
              key={i}
              className={`h-10 flex items-center justify-center rounded-lg text-[10px] font-bold transition-all duration-500 scale-animation ${i === activeDay ? 'bg-accent text-primary' : 'bg-white/10 text-white/40'
                }`}
            >
              {day}
            </div>
          ))}
        </div>
        <div className="h-6 w-full bg-white/10 rounded-full flex items-center px-4 overflow-hidden">
          <motion.div
            animate={{ x: [-100, 300] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-10 h-full bg-accent/30 blur-sm"
          />
          <span className="mono-data text-[8px] uppercase tracking-[0.2em] relative z-10">SYNCING PROTOCOL...</span>
        </div>
      </div>
    </div>
  );
};

const Manifesto = () => {
  const container = useRef(null);

  useGSAP(() => {
    gsap.from(".split-text", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
      y: 40,
      opacity: 0,
      rotateX: -45,
      stagger: 0.1,
      duration: 1,
      ease: "power4.out"
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-40 px-8 md:px-20 bg-primary text-white overflow-hidden relative">
      <div
        className="absolute inset-0 bg-cover bg-fixed opacity-10 grayscale brightness-50"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=2690&auto=format&fit=crop')` }}
      />
      <div className="relative z-10 max-w-6xl mx-auto">
        <p className="text-white/40 uppercase tracking-[0.3em] font-bold text-xs mb-12">THE MANIFESTO</p>
        <div className="flex flex-col gap-12">
          <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter leading-[1.1] max-w-4xl split-text">
            Most curation focus on price and prestige.
          </h3>
          <h3 className="text-5xl md:text-[8rem] font-bold uppercase tracking-tighter leading-[0.85] split-text">
            We focus on <br />
            <span className="drama-serif text-accent italic">Engineering Integrity.</span>
          </h3>
        </div>
      </div>
    </section>
  );
};

const ProtocolSection = () => {
  const container = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.stack-card');

      cards.forEach((card, i) => {
        if (i === 0) return;

        gsap.to(cards[i - 1], {
          scale: 0.85,
          opacity: 0.3,
          filter: "blur(20px)",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            end: "top 10%",
            scrub: true,
          }
        });
      });

      cards.forEach((card) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          pin: true,
          pinSpacing: false,
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="bg-primary rounded-t-[4rem] relative z-30">
      <ProtocolCard
        num="01"
        title="Physical Analysis"
        desc="Microscopic inspection of the bridge work, gears, and escapement to verify original components."
        bg="bg-primary"
      />
      <ProtocolCard
        num="02"
        title="Provenance Mapping"
        desc="A digital audit of service records and ownership history across global auction house archives."
        bg="bg-[#12121A]"
      />
      <ProtocolCard
        num="03"
        title="Asset Acquisition"
        desc="Executing high-frequency discrete transactions for the world's most sophisticated collectors."
        bg="bg-[#151520]"
      />
    </section>
  );
};

const ProtocolCard = ({ num, title, desc, bg }) => {
  return (
    <div className={`stack-card h-screen w-full flex items-center justify-center p-8 md:p-20 border-t border-white/5 ${bg}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center w-full max-w-7xl">
        <div className="flex flex-col gap-8">
          <span className="mono-data text-accent text-xl font-bold border-b border-accent/30 w-fit pb-2">{num}</span>
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">{title}</h2>
          <p className="text-white/40 text-lg md:text-2xl leading-relaxed max-w-md">{desc}</p>
          <div className="flex items-center gap-4 mt-8">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60">
              <ChevronRight />
            </div>
            <span className="mono-data text-[10px] uppercase tracking-widest font-bold">Protocol Active</span>
          </div>
        </div>

        <div className="hidden md:flex flex-col gap-4">
          <div className="w-full h-[500px] rounded-[3rem] border border-white/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              {/* Decorative mechanical motif */}
              <div className="w-64 h-64 border-[30px] border-white/20 rounded-full animate-spin-slow flex items-center justify-center">
                <div className="w-40 h-10 bg-white/20 rounded-full" />
              </div>
            </div>
            <div className="absolute bottom-10 left-10 mono-data text-[10px] text-white/40">
              SYSTEM_VERIFIED_PROTOCOL_{num}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Membership = () => {
  return (
    <section id="office" className="py-40 px-8 md:px-20 bg-bg text-primary rounded-[4rem] relative z-40 mb-[-4rem]">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <h2 className="text-5xl md:text-[9rem] font-black uppercase tracking-tighter leading-[0.8] mb-12">
          JOIN THE <br />
          <span className="drama-serif text-accent italic">Archive.</span>
        </h2>
        <p className="text-primary/60 text-lg md:text-xl max-w-2xl mb-16 uppercase tracking-widest font-bold">
          High-tier acquisitions are by invitation only. Professional background check required for all prospective members.
        </p>

        <a
          href={BRAND.whatsappUrl}
          className="relative group bg-primary text-white h-24 px-20 rounded-full flex items-center justify-center font-black uppercase tracking-widest text-xl overflow-hidden transition-all duration-500 hover:scale-[1.05] hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
        >
          <span className="relative z-10 flex items-center gap-4">
            BEGIN APPLICATION
            <ArrowUpRight size={24} />
          </span>
          <div className="absolute inset-x-0 bottom-0 h-0 bg-accent group-hover:h-full transition-all duration-500" />
        </a>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="footer-section pt-60 pb-20 px-8 md:px-20 bg-primary text-white rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-40">
          <div className="col-span-2">
            <h2 className="text-4xl font-black uppercase mb-8">{BRAND.name}</h2>
            <p className="text-white/40 text-lg leading-relaxed max-w-md">{BRAND.tagline}</p>
          </div>
          <div>
            <h4 className="mono-data text-xs uppercase tracking-widest text-white/30 mb-8 underline">DIRECTORY</h4>
            <div className="flex flex-col gap-4 text-xl font-bold uppercase tracking-widest">
              <a href="#collection" className="hover:text-accent transition-colors">Collection</a>
              <a href="#archive" className="hover:text-accent transition-colors">Archive</a>
              <a href="#protocol" className="hover:text-accent transition-colors">Protocol</a>
              <a href="#office" className="hover:text-accent transition-colors">Office</a>
            </div>
          </div>
          <div>
            <h4 className="mono-data text-xs uppercase tracking-widest text-white/30 mb-8 underline">DISCRETE</h4>
            <div className="flex flex-col gap-4 text-sm font-bold uppercase tracking-[0.2em] text-white/50">
              <span>+971 56 346 5193</span>
              <span>concierge@hautehorologe.com</span>
              <span>SZR, Dubai, UAE</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-12 gap-8 text-[10px] mono-data opacity-30 uppercase tracking-[0.3em]">
          <div>© {new Date().getFullYear()} HAUTE HOROLOGE — ALL RIGHTS RESERVED</div>
          <div className="flex gap-8">
            <a href="#">Privacy Protocol</a>
            <a href="#">Terms of Access</a>
            <a href="#">AML Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <main className="selection:bg-accent selection:text-primary">
      <Navbar />
      <Hero />
      <Features />
      <Manifesto />
      <ProtocolSection />
      <Membership />
      <Footer />
    </main>
  );
}

// Custom CSS for animations and components
const style = document.createElement('style');
style.textContent = `
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .animate-spin-slow {
    animation: spin-slow 20s linear infinite;
  }
  .scale-animation {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .scale-animation:hover {
    transform: scale(1.1);
  }
  html {
    scroll-behavior: smooth;
  }
`;
document.head.appendChild(style);
