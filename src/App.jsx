import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { 
  ArrowRight, ArrowUpRight, ArrowLeft, Download, Menu, X, Mail, Phone, 
  Brain, Globe, Database, Languages, BarChart
} from 'lucide-react';
import { DEEP_DIVES } from './data/deepDivesData.js';
import './App.css';

/* -- Animation helpers --------------------------- */
const inView = (delay = 0, y = 28) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

const inViewX = (delay = 0, x = -24) => ({
  initial: { opacity: 0, x },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

/* -- Nav ----------------------------------------- */
const NAV_ITEMS = [
  { label: 'How I Think', href: '#how-i-think' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Built', href: '#build' },
  { label: 'Experience', href: '#experience' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'My Story', href: '#story' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

function Nav({ activeDeepDive, onBackToPortfolio }) {
  const [activeSection, setActiveSection] = useState('how-i-think');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (activeDeepDive) return;
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      const sections = NAV_ITEMS.map(item => item.href.substring(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeDeepDive]);

  if (activeDeepDive) {
    const scrollToSection = (id) => {
      const el = document.getElementById(id);
      if (el) {
        const topOffset = 88;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - topOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    };

    return (
      <div className="floating-nav-wrapper">
        <nav className="floating-nav-pill floating-nav-pill--deepdive" role="navigation" aria-label="Deep dive navigation">
          <button 
            type="button"
            className="floating-nav-back-pill" 
            onClick={() => onBackToPortfolio(activeDeepDive.type === 'case-study' ? '#work' : '#build')}
            aria-label="Back to Portfolio"
          >
            <ArrowLeft size={14} /> Back to {activeDeepDive.type === 'case-study' ? 'Case Studies' : 'Built Systems'}
          </button>
          <div className="floating-nav-divider" />
          <div className="floating-nav-links" role="list">
            <button 
              type="button"
              className="floating-nav-link-btn"
              onClick={() => scrollToSection('deepdive-triad')}
            >
              Problem & Idea
            </button>
            <button 
              type="button"
              className="floating-nav-link-btn"
              onClick={() => scrollToSection('deepdive-details')}
            >
              Full Spec
            </button>
          </div>
          <div className="floating-nav-divider" />
          <button 
            type="button"
            className="floating-nav-cta-btn" 
            onClick={() => onBackToPortfolio('#contact')}
          >
            Contact Kiran ?
          </button>
        </nav>
      </div>
    );
  }

  return (
    <div className="floating-nav-wrapper">
      <nav className="floating-nav-pill" role="navigation" aria-label="Main navigation">
        <a 
          href="#" 
          className="floating-nav-logo" 
          aria-label="Kiran Sai — Home"
          onClick={(e) => {
            if (activeDeepDive) {
              e.preventDefault();
              onBackToPortfolio();
            }
          }}
        >
          Kiran Sai
        </a>

        <div className="floating-nav-links" role="list">
          {NAV_ITEMS.map(item => {
            const secId = item.href.substring(1);
            const isActive = !activeDeepDive && activeSection === secId;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`floating-nav-link ${isActive ? 'active' : ''}`}
                onClick={(e) => {
                  if (activeDeepDive) {
                    e.preventDefault();
                    onBackToPortfolio(item.href);
                  }
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <a 
          href={`${import.meta.env.BASE_URL}Garimalla_Kiran_Sai_General_Resume.pdf`} 
          download 
          className="floating-nav-resume" 
          aria-label="Download resume"
        >
          <Download size={11} /> Resume
        </a>

        <button 
          className="floating-nav-burger" 
          onClick={() => setMenuOpen(!menuOpen)} 
          aria-expanded={menuOpen} 
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            className="floating-nav-mobile" 
            role="menu"
            initial={{ opacity: 0, y: -10, scale: 0.95 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: -10, scale: 0.95 }} 
            transition={{ duration: 0.2 }}
          >
            {NAV_ITEMS.map(item => (
              <a 
                key={item.label} 
                href={item.href} 
                className="floating-nav-mobile-link"
                role="menuitem" 
                onClick={(e) => {
                  setMenuOpen(false);
                  if (activeDeepDive) {
                    e.preventDefault();
                    onBackToPortfolio(item.href);
                  }
                }}
              >
                {item.label}
              </a>
            ))}
            <a 
              href={`${import.meta.env.BASE_URL}Garimalla_Kiran_Sai_General_Resume.pdf`} 
              download 
              className="floating-nav-resume" 
              style={{ marginTop: '8px', justifyContent: 'center' }}
            >
              <Download size={11} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


function JackpotCounter({ text }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    if (typeof text !== 'string') {
      setDisplay(text);
      return;
    }
    const match = text.match(/([^\d]*)([\d.,]+)([^\d]*)/);
    if (!match) {
      setDisplay(text);
      return;
    }
    const prefix = match[1];
    const numStr = match[2].replace(/,/g, '');
    const suffix = match[3];
    const targetNum = parseFloat(numStr);
    const isFloat = numStr.includes('.');
    
    if (isNaN(targetNum)) {
      setDisplay(text);
      return;
    }
    
    let startTimestamp = null;
    const duration = 2000;
    let animationFrameId;
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = easeProgress * targetNum;
      
      setDisplay(prefix + (isFloat ? current.toFixed(2) : Math.floor(current)) + suffix);
      
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };
    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [text, isInView]);
  return <span ref={ref}>{display}</span>;
}

/* -- Hero ---------------------------------------- */
const FLOW_STEPS = ['Problem', 'Insight', 'Product', 'System', 'Outcome'];

function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <section id="hero" className="hero" ref={heroRef} aria-label="Introduction">
      <div className="hero__bg-line" aria-hidden="true" />
      <motion.div className="hero__inner" style={{ opacity }}>
        <div className="hero__content">
          <motion.div 
            style={{ fontFamily: 'var(--font-body)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            Hi, I am
          </motion.div>
          <motion.h1 className="hero__name"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease: [0.16,1,0.3,1] }}>
            Garimalla Kiran Sai
          </motion.h1>
          <motion.p className="hero__positioning"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}>
            Full Stack Developer &middot; Software Engineer &middot; AI Engineer
          </motion.p>
          <motion.p className="hero__thesis"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }}>
            Full Stack Developer, Software Engineer, and AI Engineer — building intelligent, end-to-end products from React frontends and Node.js/Spring Boot backends to Agentic AI systems powered by LangGraph, LangChain, and LLMs. I work at the intersection of engineering, AI, and entrepreneurship: turning ambiguous problems into well-designed products and scalable systems that work in production. Beyond code, I co-founded Yantriksha X Hub — a 700+ member innovation ecosystem guiding students from problem discovery to real products and ventures. I bring engineering depth, product thinking, and an entrepreneurial mindset to everything I build.
          </motion.p>
          <motion.div className="hero__flow"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: 0.6 }}>
            {FLOW_STEPS.map((step, i) => (
              <div key={step} className="hero__flow-step">
                <div className="flow-node">
                  <div className="flow-node-dot" />
                  <span className="flow-node-label">{step}</span>
                </div>
                {i < FLOW_STEPS.length - 1 && <div className="flow-arrow" aria-hidden="true" />}
              </div>
            ))}
          </motion.div>
          <motion.div className="hero__cta"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}>
            <a href="#work" className="btn-primary" id="explore-work-btn">Explore Work <ArrowRight size={14} /></a>
            <a href="#contact" className="btn-secondary" id="contact-btn">Get in Touch</a>
            <a href={`${import.meta.env.BASE_URL}Garimalla_Kiran_Sai_General_Resume.pdf`} download className="btn-secondary" id="download-resume-btn">
              <Download size={13} /> Resume
            </a>
          </motion.div>
        </div>
        <motion.div className="hero__portrait"
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.16,1,0.3,1] }}>
          <div className="hero__portrait-frame">
            <img src={`${import.meta.env.BASE_URL}photo.png`} alt="Kiran Sai" loading="eager" />
            <div className="hero__portrait-overlay" aria-hidden="true" />
          </div>
          <div className="hero__portrait-tag" aria-hidden="true">Full Stack · AI Engineer · Software Engineer</div>
        </motion.div>
      </motion.div>
      <motion.div className="hero__metrics"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.7 }}>
        {[
          { val: '6x', lbl: 'Order Volume Scaled' },
          { val: 'Over 75%', lbl: 'Manual Work Eliminated' },
          { val: '98.4%', lbl: 'AI Prediction Accuracy' },
          { val: '8.93', lbl: 'CGPA' },
        ].map(({ val, lbl }) => (
          <div key={lbl} className="hero__metric">
            <span className="hero__metric-val"><JackpotCounter text={val} /></span>
            <span className="hero__metric-lbl">{lbl}</span>
          </div>
        ))}
      </motion.div>
      <a href="#how-i-think" className="scroll-cue" aria-label="Scroll down">
        <div className="scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}

/* -- How I Think --------------------------------- */
const THINK_STEPS = [
  { num: '01', title: 'Find the Problem', desc: "Not the symptom. The root cause others overlook." },
  { num: '02', title: 'Understand the System', desc: "Who is affected? What creates this? What does the current system get wrong?" },
  { num: '03', title: 'Identify the Opportunity', desc: "Where is the value gap? What is underserved, misunderstood, or unseen?" },
  { num: '04', title: 'Design the Product', desc: "What specifically should be built? For whom? With what trade-offs?" },
  { num: '05', title: 'Build the System', desc: "Turn the design into functioning technology. Execute with precision." },
  { num: '06', title: 'Measure the Outcome', desc: "Did it solve the right problem? What does the evidence say? What changes next?" },
];

function HowIThink() {
  return (
    <section id="how-i-think" className="section section--tight" aria-labelledby="how-i-think-heading">
      <div className="container">
        <motion.div className="section__header" {...inView()}>
          <div className="sec-label">How I Think</div>
          <h2 id="how-i-think-heading" className="section__title">The Problem-First<br />Advantage.</h2>
          <div className="problem-statement-quote">
            "Anybody can build a solution to a given problem. I focus on identifying the right problem and understanding it deeply. While every engineer asks 'how do we solve this?', I ask 'is this really a problem worth solving?'"
          </div>
        </motion.div>
        
        {/* The 6 Steps Grid */}
        <motion.div className="thinking-grid" {...inView(0.1)} style={{ marginBottom: '64px' }}>
          {THINK_STEPS.map((step, i) => (
            <motion.div key={step.num} className="thinking-step" {...inView(0.06 * i)}>
              <span className="thinking-step__num">{step.num}</span>
              <div className="thinking-step__title">{step.title}</div>
              <div className="thinking-step__desc">{step.desc}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* The Comparison Section */}
        <div className="think-comparison">
          <motion.div className="think-others" {...inViewX(0.1)}>
            <div className="think-header">
              <span className="think-icon think-icon--bad">?</span>
              <h4>The Solution-First Trap</h4>
            </div>
            <ul className="think-list">
              <li>Start with a trendy technology or feature idea.</li>
              <li>Build the product as quickly as possible.</li>
              <li>Launch and try to find users for it.</li>
              <li>Discover if the problem actually existed.</li>
            </ul>
            <div className="think-result think-result--bad">Result: Building things nobody wants.</div>
          </motion.div>

          <motion.div className="think-me" {...inViewX(0.2, 24)}>
            <div className="think-header">
              <span className="think-icon think-icon--good">?</span>
              <h4>The Problem-First Approach</h4>
            </div>
            <ul className="think-list">
              <li>Start with an underserved, painful problem.</li>
              <li>Understand the root cause and system incentives.</li>
              <li>Identify the precise opportunity gap.</li>
              <li>Design and build the exact solution needed.</li>
            </ul>
            <div className="think-result think-result--good">Result: Building things that create actual value.</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -- Skills -------------------------------------- */
const SKILL_CATEGORIES = [
  {
    title: "Full Stack Development",
    icon: <Globe size={22} strokeWidth={1.5} />,
    skills: ["React", "Node.js", "Express.js", "Spring Boot", "HTML", "CSS", "JavaScript", "REST APIs", "JWT", "Bcrypt", "Multer"]
  },
  {
    title: "AI & Agentic Systems",
    icon: <Brain size={22} strokeWidth={1.5} />,
    skills: ["LLMs", "Agentic AI (LangGraph, LangChain, LangSmith)", "AI Workflow Automation (n8n)", "Machine Learning", "Prompt Engineering"]
  },
  {
    title: "Backend, Databases & Cloud",
    icon: <Database size={22} strokeWidth={1.5} />,
    skills: ["Python", "Java", "C", "MySQL", "MongoDB", "Firebase", "AWS S3", "GCP", "Git"]
  },
  {
    title: "Business & Analytics",
    icon: <BarChart size={22} strokeWidth={1.5} />,
    skills: ["SQL", "Power BI", "MS Excel", "Product Discovery", "Roadmapping", "KPI Tracking", "Competitive Analysis"]
  }
];

function Skills() {
  return (
    <section id="skills" className="section section--tight" aria-labelledby="skills-heading">
      <div className="container">
        <motion.div className="section__header" {...inView()}>
          <div className="sec-label">Skills & Capabilities</div>
          <h2 id="skills-heading" className="section__title">Full-Stack. AI. Software.<br />End-to-End Engineering.</h2>
          <p className="section__subtitle">
            A full-stack engineering toolkit spanning frontend, backend, cloud, and AI systems ? built for real-world production.
          </p>
        </motion.div>
        <div className="skills-grid">
          {SKILL_CATEGORIES.map((cat, i) => (
            <motion.div key={cat.title} className="skill-card" {...inView(0.06 * i)}>
              <div className="skill-card-header">
                <span className="skill-icon-svg" aria-hidden="true">{cat.icon}</span>
                <h3 className="skill-title">{cat.title}</h3>
              </div>
              <ul className="skill-list" role="list">
                {cat.skills.map((skill, j) => (
                  <li key={j} className="skill-item">
                    <span className="skill-dot" aria-hidden="true"/>{skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Case Studies (COMMENTED OUT — replace with your own work later) ─────────────

const CASE_STUDIES = [
  {
    index: '01',
    slug: 'ecom-buddy-salesperson',
    type: 'PRODUCT STRATEGY',
    title: 'AI Salesperson for E-Commerce',
    subtitle: 'Customer Decision Engine for Commerce',
    summary: 'E-commerce platforms make customers search, filter, compare, and decide what fits their needs; designed a conversational Customer Decision Engine that understands customer intent through voice/chat, asks decision-relevant questions, learns preferences and rejections, and shifts e-commerce from product search ? customer understanding ? curated recommendations, narrowing large catalogs to 2–3 confident options.',
    sections: [
      { label: 'The Problem', icon: '?', content: 'Online shopping follows a predictable journey: Search ? Filters ? Product List ? Reviews ? Comparison ? Decision. The customer is expected to know what product they need, which specifications matter, and how to interpret technical trade-offs. The real problem is not product discovery—it\'s that platforms do not understand the customer\'s underlying intent deeply enough.' },
      { label: 'Product Thesis', icon: '?', content: 'Build the digital equivalent of a great physical salesperson. A conversational Decision Layer for E-Commerce that asks decision-relevant questions, learns from preferences, and guides the customer toward a confident purchase rather than interrogating them or acting as a passive search bar.' },
      { label: 'Proposed Product', icon: '?', content: 'An AI Salesperson that conducts a natural, proactive conversation. It identifies actual needs (e.g., "Will you be running Docker? Then prioritize RAM over GPU"), dynamically refines recommendations based on rejection ("I don\'t like the weight"), and connects product intelligence across authorized marketplaces.' },
      { label: 'Strategic Positioning', icon: '?', content: 'Positioned between the consumer and existing commerce platforms. Marketplaces own inventory, payments, and fulfillment; the AI decision layer owns customer intent, requirement discovery, comparison, and recommendation.' },
      { label: 'The Impact', icon: '?', content: 'Transforms e-commerce from a reactive "Search ? Filters ? Lists" model into a proactive "Conversation ? Understanding ? Recommendation" engine. Reduces decision fatigue, comparison overload, and fear of making the wrong purchase.' }
    ],
    flow: [
      { stage: 'From', desc: 'Search ? Filters ? Lists ? Research ? Decision' },
      { stage: 'Conversation', desc: 'Understanding ? Recommendation' },
      { stage: 'Confidence', desc: 'Guided product selection' },
      { stage: 'Purchase', desc: 'High-conviction transaction' }
    ],
    tags: ['Product Strategy', 'Conversational AI', 'E-Commerce', 'Decision Engine']
  },
  {
    index: '02',
    slug: 'delivery-eta-intelligence',
    type: 'PRODUCT STRATEGY',
    title: 'Delivery ETA Intelligence Platform',
    subtitle: 'Translating Internal Logistics Data into Customer Intelligence',
    summary: 'Customers are forced to keep their day open for broad 9 AM–11 PM delivery windows; proposed a dynamic ETA layer using route, GPS, traffic, OpenBox & customer availability to convert these broad windows into focused, customer aware delivery windows that continuously adapt to changing conditions, reducing waiting uncertainty, WISMO tickets & failed deliveries.',
    sections: [
      { label: 'The Problem', icon: '?', content: 'Customers are forced to keep their day open for broad 9 AM–11 PM delivery windows. This creates customer uncertainty and contributes heavily to WISMO (Where Is My Order?) support requests, failed delivery attempts, re-delivery costs, and lower customer satisfaction.' },
      { label: 'Root Cause', icon: '?', content: 'Operational visibility remained primarily internal. Logistics providers already possess route, rider, GPS, traffic, package-sequence, and delivery-completion information, but this intelligence is not translated into useful, dynamic customer-facing delivery predictions.' },
      { label: 'Proposed Product', icon: '?', content: 'An ETA intelligence layer that predicts focused delivery windows based on route assignment, rider allocation, package sequence, real-time GPS location, traffic conditions, historical route data, and failed delivery patterns.' },
      { label: 'Product Strategy', icon: '?', content: 'A phased rollout: 1. Smart delivery slots. 2. Dynamic ETA updates. 3. Proactive customer notifications. 4. Delivery intelligence dashboard for logistics partners to monitor fleet efficiency.' },
      { label: 'The Impact', icon: '?', content: 'Dramatically reduces WISMO tickets and failed-delivery rates. Improves customer satisfaction by converting broad windows into focused, customer-aware delivery windows that continuously adapt to changing conditions.' }
    ],
    flow: [
      { stage: 'Internal Data', desc: 'Route · GPS · Traffic · Package Sequence' },
      { stage: 'Prediction Engine', desc: 'Smart delivery slots & dynamic updates' },
      { stage: 'Customer Window', desc: 'Proactive customer notifications' },
      { stage: 'Outcomes', desc: 'WISMO & failed delivery reduction' }
    ],
    tags: ['Product Strategy', 'Logistics', 'ETA Intelligence', 'Customer Experience']
  },
  {
    index: '03',
    slug: 'opportunity-os',
    type: 'RESEARCH / CONCEPTUAL FRAMEWORK',
    title: 'OpportunityOS',
    subtitle: 'Agentic AI Product Opportunity Discovery Framework',
    summary: 'Companies collect massive user signals across reviews, forums & tickets but struggle to discover which problems are worth solving; designed a multi-agent AI system that converts signals into emerging problems and scores them across severity, prevalence, growth momentum, underservedness, feasibility & novelty, bringing AI from problem solving to problem discovery intelligence.',
    sections: [
      { label: 'Research Question', icon: '?', content: 'How can heterogeneous user signals (app reviews, social media, developer forums, support tickets) be continuously transformed into validated product opportunities?' },
      { label: 'Core Concept', icon: '?', content: 'OpportunityOS is a conceptual agentic AI framework that moves from Raw Signals ? Problems ? Opportunities rather than beginning with an already-defined problem.' },
      { label: 'Conceptual Architecture', icon: '?', content: 'Contains five layers: Signal Ingestion, Signal Processing & Normalisation, Agentic Problem Extraction, Opportunity Synthesis & Scoring, and an Opportunity Intelligence Layer.' },
      { label: 'Agentic Workflow', icon: '?', content: 'Designed specialized agents for signal extraction, problem clustering, and opportunity synthesis. Evaluates opportunities based on Severity, Prevalence, Growth Momentum, Underservedness, Feasibility, and Novelty.' },
      { label: 'The Impact', icon: '?', content: 'Brings AI from problem-solving intelligence to problem-discovery intelligence. Enables organizations to identify high-value opportunities and underserved user needs before they become obvious market trends.' }
    ],
    flow: [
      { stage: 'The Shift', desc: 'From Problem Solving ? Problem Discovery' },
      { stage: 'Signal Ingestion', desc: 'App reviews · Social · Tickets · Forums' },
      { stage: 'Opportunity Synthesis', desc: 'Clustering heterogeneous signals' },
      { stage: 'Scoring', desc: 'Severity · Prevalence · Growth · Feasibility' }
    ],
    tags: ['Agentic AI', 'Product Discovery', 'Conceptual Framework', 'Signal Mining']
  },
  {
    index: '04',
    slug: 'intics-enterprise-ai',
    type: 'STRATEGIC PRODUCT ANALYSIS',
    title: 'Intics — Enterprise AI Strategy',
    subtitle: 'From Document Intelligence to Outcome Intelligence',
    summary: 'Recognized that Intics’ AI generates strong recommendations with no way to verify whether they worked or to act on them end-to-end; proposed Outcome, Action & Trust layers that let the platform learn from real business results while all customer data stays on-premise, preserving Intics’ sovereign-AI promise.',
    sections: [
      { label: 'Strategic Question', icon: '?', content: 'How can enterprise AI move beyond generating recommendations toward measurable business outcomes, workflow execution, trusted decisions, and broader operating intelligence?' },
      { label: 'Strategic Gap', icon: '?', content: 'Enterprise AI often acts as a recommendation endpoint. Without connecting these recommendations to real-world outcomes, the system cannot learn what actually works or verify if the decisions were effective.' },
      { label: 'Outcome Intelligence', icon: '?', content: 'Connecting: Document ? Decision ? Outcome ? Learning ? Improved Future Decisions. Evaluates outcome signals like loan performance, appeal outcomes, bid win rates, compliance outcomes, and operational results.' },
      { label: 'Trust & Sovereignty', icon: '?', content: 'Proposed Outcome, Action & Trust layers that let the platform learn from real business results while ensuring all customer data stays on-premise, strictly preserving the sovereign-AI promise.' },
      { label: 'The Impact', icon: '?', content: 'Evolves enterprise intelligence from Document Intelligence to a System of Action. Creates a continuous feedback loop that builds trusted, predictive operational intelligence based on real-world execution.' }
    ],
    flow: [
      { stage: 'Document', desc: 'Extracting insights from enterprise data' },
      { stage: 'Decision', desc: 'Generating AI recommendations' },
      { stage: 'Outcome', desc: 'Measuring business execution results' },
      { stage: 'Learning', desc: 'Feedback loop for predictive intelligence' }
    ],
    tags: ['Enterprise AI', 'Product Strategy', 'Outcome Intelligence', 'System of Action']
  },
  {
    index: '05',
    slug: 'battery-circular-economy',
    type: 'STARTUP STRATEGY · CIRCULAR ECONOMY',
    title: 'India Battery Lifecycle & Recovery Platform',
    subtitle: 'The Missing Middle in EV Battery Circular Economy',
    summary: 'Found that India’s announced Li-ion recycling capacity (80,000+ tonnes/yr) is already 2.2× its entire 2025 end-of-life battery supply (~36,000 tonnes/yr), yet only ~5,000 tonnes (~14%) get collected formally each year– so the real bottleneck isn’t recycling capacity, it’s collection; designed an asset-light Find ? Collect ? Grade ? Route platform partnering with existing recyclers to close that feedstock gap ahead of India’s projected 233,000 tonnes/yr EOL volume by 2035.',
    sections: [
      { label: 'Market Gap', icon: '?', content: 'India\'s announced Li-ion recycling capacity (80,000+ tonnes/yr) is already 2.2× its entire 2025 end-of-life battery supply (~36,000 tonnes/yr). The real bottleneck isn\'t recycling capacity—it\'s the fragmented collection system across service centres, dealers, and fleets.' },
      { label: 'Proposed Product Model', icon: '?', content: 'An independent EV-battery reverse network that specializes in fragmented collection, battery identification and grading, aggregation, and routing. Flow: Find ? Collect ? Identify ? Test/Assess ? Grade ? Aggregate ? Track ? Route.' },
      { label: 'Routing Logic', icon: '?', content: 'Maximizes value recovered per battery, not just tonnes recycled. Grade A ? Reuse/Refurbishment; Grade B ? Second-life energy storage; Grade C ? Authorized Recycling. Operates as an asset-light, neutral aggregation layer.' },
      { label: 'Scalability', icon: '?', content: 'Designed for India\'s future battery ecosystem, scaling from consumer electronics to EV service centres, fleet batteries, OEM take-backs, energy storage, and manufacturing scrap.' },
      { label: 'The Impact', icon: '?', content: 'Closes the feedstock gap ahead of India\'s projected 233,000 tonnes/yr EOL volume by 2035. Provides OEMs/fleets with visibility while giving recyclers/refurbishers predictable, high-quality, graded feedstock.' }
    ],
    flow: [
      { stage: 'Source', desc: 'OEMs · Fleets · Dealers · Workshops' },
      { stage: 'Grade', desc: 'Identify · Test/Assess · Categorize' },
      { stage: 'Aggregate', desc: 'Neutral, asset-light collection network' },
      { stage: 'Route', desc: 'Refurbishers · Second-life · Recyclers' }
    ],
    tags: ['Startup Strategy', 'Circular Economy', 'EV Batteries', 'Asset-Light']
  }];

function CaseStudyCard({ cs, i, onSelectDeepDive }) {
  return (
    <motion.article className="case-study-card" {...inView(0.04 * i)} aria-labelledby={`cs-title-${cs.index}`}>
      <div className="cs-meta">
        <span className="cs-index">{cs.index} / {CASE_STUDIES.length}</span>
        <span className="cs-type-badge">{cs.type}</span>
      </div>
      <h3 id={`cs-title-${cs.index}`} className="cs-title">{cs.title}</h3>
      <p className="cs-subtitle">{cs.subtitle}</p>
      
      <div className="cs-origin" style={{ margin: '24px 0' }}>
        <strong>Problem & Approach: </strong>
        {cs.summary}
      </div>

      <div className="cs-flow-section">
        <span className="cs-problem-label">How It Works</span>
        <div className="cs-flow">
          {cs.flow.map((f, j) => (
            <div key={j} className="cs-flow-item">
              <div className="cs-flow-dot" aria-hidden="true">{String(j + 1).padStart(2, '0')}</div>
              <div className="cs-flow-text">
                <span className="cs-flow-stage">{f.stage}</span>
                <span className="cs-flow-desc">{f.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '20px', marginBottom: '16px' }}>
        <button 
          className="btn-secondary" 
          onClick={() => onSelectDeepDive('case-study', cs.slug)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
          aria-label={`Read full deep dive for ${cs.title}`}
        >
          Read Full Deep Dive <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="cs-tags">
        {cs.tags.map(t => <span key={t} className="cs-tag">{t}</span>)}
      </div>
    </motion.article>
  );
}

function CaseStudies({ onSelectDeepDive }) {
  return (
    <section id="work" className="section" aria-labelledby="case-studies-heading">
      <div className="container">
        <motion.div className="section__header" {...inView()}>
          <div className="sec-label">Case Studies</div>
          <h2 id="case-studies-heading" className="section__title">Problem first.<br />Always.</h2>
          <p className="section__subtitle">
            Each case study begins with a real problem. Not a feature request. Not a technology looking for an application. A problem worth understanding.
          </p>
        </motion.div>
        <div className="case-studies-list">
          {CASE_STUDIES.map((cs, i) => (
            <CaseStudyCard key={cs.index} cs={cs} i={i} onSelectDeepDive={onSelectDeepDive} />
          ))}
        </div>
      </div>
    </section>
  );
}
────────────────── END CASE STUDIES (COMMENTED OUT) ────────────────────────── */

/* -- Built Systems ------------------------------- */
const BUILT_SYSTEMS = [
  {
    slug: 'restaurant-billing-iot',
    label: 'BUILT · Full-Stack + IoT',
    title: 'Cloud-Based Restaurant Billing & Order Management Platform',
    brief: 'Local restaurants paid for dedicated computers, hardware & upkeep at every billing/printing counter; built a low-cost ESP+MQTT thermal-printing system letting printers receive orders directly, cutting hardware dependency and scaling pilot volume 6× (25 ? 150+ orders/day; 9K ? 55K orders/year).',
    sections: [
      { label: 'The Problem', icon: '?', content: 'Local restaurants often rely on conventional billing and POS infrastructure requiring dedicated computers, hardware, maintenance, and recurring technology costs.' },
      { label: 'Technical Solution', icon: '?', content: 'Built an ESP-based thermal printing system using MQTT, enabling thermal printers to receive and process orders without requiring a dedicated computer at each printer. Designed a cloud-connected architecture allowing order information to move from the software platform to the printer through a lightweight communication layer.' },
      { label: 'Business Outcome', icon: '?', content: 'Reduced hardware and maintenance requirements for restaurants. Simplified restaurant order processing and reduced missed-order situations. Enabled pilot operations to scale from approximately 25 orders/day to 100–150+ orders/day.' }
    ],
    metric: { val: '6x', lbl: 'Order volume scaled', context: '~25 to 100–150+ orders/day in documented pilot' },
    tech: ['Cloud Architecture', 'MQTT', 'ESP', 'Thermal Printing', 'Full-Stack Development'],
    recognition: null,
  },
  {
    slug: 'precision-bid-management',
    label: 'BUILT · AI/ML Decision Support',
    title: 'Precision Bid Management & Tender Analysis System',
    brief: '(Pragyan Hackathon × Aurigo Software) – Contractors manually evaluated technical, financial & competitor data for bids; built an ML-powered decision-support platform analyzing historical bids, pricing & competitor trends to balance competitiveness with target profitability.',
    sections: [
      { label: 'The Problem', icon: '?', content: 'Contractors often rely on manual evaluation of technical requirements, financial information, competitor pricing, historical bids, material costs, and bidding trends when preparing tender submissions.' },
      { label: 'Product Approach', icon: '?', content: 'Analyzed historical bids, contracts, bidding trends, competitor pricing, material costs, and technical and commercial parameters. Used historical bidding information to identify patterns in winning bid prices, competitor pricing trends, material costs, and bidding behavior.' },
      { label: 'Context', icon: '?', content: 'Developed as a solution concept during the Pragyan Hackathon in collaboration with Aurigo Software Technologies.' }
    ],
    metric: { val: 'Data-Driven', lbl: 'Bidding Strategy', context: 'Replaced manual evaluation with predictive ML modeling' },
    tech: ['Machine Learning', 'Historical Data Analysis', 'Decision Support', 'Competitive Analysis'],
    recognition: 'Pragyan Hackathon · Aurigo Software Technologies',
  },
  {
    slug: 'smart-agriculture-iot',
    label: 'BUILT · AI + IoT · Winner',
    title: 'AI-Powered Smart Agriculture & Farm-to-Market Platform',
    brief: '(Winner – Prototyping Contest) – Farmers managed seed procurement, irrigation, monitoring & selling as disconnected processes; integrated IoT sensors (NPK, soil moisture, temperature, pH) with ML across the farm-to-market chain, achieving 98.4% prediction accuracy for crop & irrigation decisions.',
    sections: [
      { label: 'The Problem', icon: '?', content: 'Farmers often manage seed procurement, crop planning, irrigation, farm monitoring, and produce selling through fragmented processes.' },
      { label: 'Technical Approach', icon: '?', content: 'Integrated IoT sensors to monitor agricultural parameters including NPK levels, soil moisture, temperature, humidity, and pH. Applied machine learning to agricultural data for crop recommendations and irrigation decisions. Designed an integrated product ecosystem rather than treating these as separate workflows.' },
      { label: 'The Impact', icon: '?', content: 'Achieved 98.4% prediction accuracy in the developed prediction system.' }
    ],
    metric: { val: '98.4%', lbl: 'ML prediction accuracy', context: 'Based on cross-validation of key soil parameters' },
    tech: ['Machine Learning', 'IoT Sensors', 'React', 'Cloud Architecture'],
    recognition: 'Winner — Prototyping Contest',
  }
];

function BuiltSystemCard({ s, i, onSelectDeepDive }) {
  return (
    <motion.div className="built-card" {...inView(0.08 * i)}>
      <span className="built-card__label">{s.label}</span>
      <h3 className="built-card__title">{s.title}</h3>
      
      <div className="built-card__brief" style={{ lineHeight: 1.6 }}>
        <strong>Overview: </strong> {s.brief}
      </div>
      
      <div className="built-card__metric" style={{marginTop: '16px'}}>
        <span className="built-metric-val">{s.metric.val}</span>
        <div>
          <span className="built-metric-lbl">{s.metric.lbl}</span><br />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--text-tertiary)' }}>{s.metric.context}</span>
        </div>
      </div>
      
      <div style={{ marginTop: '20px', marginBottom: '16px' }}>
        <button 
          className="btn-secondary" 
          onClick={() => onSelectDeepDive('project', s.slug)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
          aria-label={`Read full deep dive for ${s.title}`}
        >
          Read Full Deep Dive <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="built-card__tech" style={{ marginTop: '12px', marginBottom: '12px' }}>
        {s.tech.map(t => <span key={t} className="built-tech-tag">{t}</span>)}
      </div>
      
      {s.recognition && (
        <div style={{ padding: '6px 12px', background: 'var(--link-soft)', border: '1px solid var(--link-line)', borderRadius: 'var(--r-xs)', fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-link)', display: 'inline-block' }}>
          {s.recognition}
        </div>
      )}
    </motion.div>
  );
}

function BuiltSystems({ onSelectDeepDive }) {
  return (
    <section id="build" className="section section--tight" aria-labelledby="built-systems-heading">
      <div className="container">
        <motion.div className="section__header" {...inView()}>
          <div className="sec-label">Built Systems</div>
          <h2 id="built-systems-heading" className="section__title">Not just strategy.<br />Actual execution.</h2>
          <p className="section__subtitle">
            These are systems I actually built and tested — translating strategy into functional, deployed technology.
          </p>
        </motion.div>
        <div className="case-studies-list">
          {BUILT_SYSTEMS.map((s, i) => (
            <BuiltSystemCard key={s.title} s={s} i={i} onSelectDeepDive={onSelectDeepDive} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -- Experience ---------------------------------- */
const EXP_STEPS = [
  { n: '01', title: 'Process Discovery', desc: 'Worked directly with founders to map fragmented, manual workflows across multiple startup operations. Identified root causes and prioritized high-impact automation targets.' },
  { n: '02', title: 'Product Requirements', desc: 'Translated operational pain points into structured product requirements — defining scope, success metrics, and integration constraints for each AI workflow.' },
  { n: '03', title: 'Agentic AI Build', desc: 'Designed and implemented 20+ intelligent workflows using LangGraph, LangChain, n8n and LLMs — converting fragmented manual processes into scalable AI-enabled systems.' },
  { n: '04', title: 'Assist Pro Platform', desc: 'Developed and enhanced Assist Pro — an AI-powered automation platform for startup operations — achieving over 75% manual effort reduction.' },
];

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <motion.div className="section__header" {...inView()}>
          <div className="sec-label">Experience</div>
          <h2 id="experience-heading" className="section__title">Where theory met<br />real operations.</h2>
        </motion.div>
        <div className="exp-layout">
          <motion.div className="exp-left" {...inViewX(0.1)}>
            <span className="exp-story-label">Modern Agriculture Technology Innovation Center</span>
            <h3 className="exp-company-name">MATIC</h3>
            <p className="exp-company-meta"><span className="highlight-role">Agentic AI Developer Intern</span> · MADeIT Incubated · IIITDM Kancheepuram<br />Chennai, Tamil Nadu · Jun 2025 – Oct 2025</p>
            <div className="exp-journey">
              {EXP_STEPS.map((step) => (
                <div key={step.n} className="exp-journey-step">
                  <div className="exp-step-dot" aria-hidden="true">{step.n}</div>
                  <div className="exp-step-body">
                    <div className="exp-step-title">{step.title}</div>
                    <div className="exp-step-desc">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div className="exp-right" {...inViewX(0.2, 24)}>
            <div className="exp-metric-block">
              <span className="exp-big-metric">Over 75%</span>
              <p className="exp-metric-context">Manual effort reduction across startup operations through AI workflow automation</p>
            </div>
            <div className="exp-detail-row">
              {[
                <><strong>Founder collaboration:</strong> Direct stakeholder engagement to map business processes and define product requirements</>,
                <><strong>LangGraph · LangChain · n8n · LLMs</strong> — complete agentic AI stack</>,
                <><strong>20+ intelligent workflows</strong> designed and implemented</>,
                <><strong>Internship type:</strong> Full-time · Hybrid · 4 months</>,
              ].map((text, i) => (
                <div key={i} className="exp-detail-item">
                  <div className="exp-detail-dot" aria-hidden="true" />
                  <div className="exp-detail-text">{text}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -- Education ----------------------------------- */
const EDUCATION = [
  {
    period: '2023 – 2027',
    degree: 'B.Tech in Computer Science and Engineering',
    specialization: 'Vel Tech R&D Institute of Science and Technology',
    institution: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology',
    location: 'Chennai, Tamil Nadu',
    score: 'CGPA: 8.93 / 10',
    featured: true,
    coursework: [
      'Machine Learning',
      'Deep Learning',
      'Generative AI & LLMs',
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks'
    ]
  },
  {
    period: '2021 – 2023',
    degree: 'Higher Secondary Certificate (Class XII)',
    specialization: 'Stream: MPC (Mathematics, Physics, Chemistry)',
    institution: "Bhavan's Republic School",
    location: 'Tadepalligudem, Andhra Pradesh',
    score: 'Percentage: 85.4%',
    featured: false,
    coursework: ['Advanced Mathematics', 'Physics', 'Chemistry']
  },
  {
    period: '2019 – 2021',
    degree: 'Secondary School Certificate (Class X)',
    specialization: 'Board of Secondary Education, AP',
    institution: "Bhavan's Republic School",
    location: 'Tadepalligudem, Andhra Pradesh',
    score: 'Percentage: 91.2%',
    featured: false,
    coursework: ['State Top Distinction', 'Science & Mathematics']
  }
];

function Education() {
  return (
    <section id="education" className="section section--tight" aria-labelledby="education-heading">
      <div className="container">
        <motion.div className="section__header" {...inView()}>
          <div className="sec-label">Education</div>
          <h2 id="education-heading" className="section__title">Academic Foundation.<br />Technical Rigor.</h2>
          <p className="section__subtitle">
            Formal foundations in Computer Science, Machine Learning, and Analytical Problem Solving.
          </p>
        </motion.div>
        <div className="edu-grid">
          {EDUCATION.map((edu, i) => (
            <motion.div 
              key={edu.degree} 
              className={`edu-card ${edu.featured ? 'edu-card--featured' : ''}`}
              {...inView(0.06 * i)}
            >
              <div className="edu-header">
                <span className="edu-year">{edu.period}</span>
                <span className="edu-score-badge">{edu.score}</span>
              </div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent)', marginBottom: '6px' }}>
                {edu.specialization}
              </div>
              <p className="edu-institution">{edu.institution} · {edu.location}</p>
              
              <div className="edu-coursework">
                <div className="edu-coursework-title">Key Coursework & Rigor</div>
                <div className="edu-tags">
                  {edu.coursework.map(c => (
                    <span key={c} className="edu-tag">{c}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -- Ventures ---------------------------------- */
function Ventures() {
  return (
    <section id="ventures" className="section" aria-labelledby="ventures-heading">
      <div className="container">
        <motion.div className="section__header" {...inView()}>
          <div className="sec-label">Ventures & Leadership</div>
          <h2 id="ventures-heading" className="section__title">Building the ecosystem<br />before the product.</h2>
          <p className="section__subtitle">Leading interdisciplinary communities to bridge the gap between engineering, management, and real-world execution.</p>
        </motion.div>
        
        <div className="ventures-split">
          <motion.div className="venture-card-large" {...inViewX(0.1)}>
            <div className="vc-header">
              <div className="vc-logo-wrapper">
                <img src={`${import.meta.env.BASE_URL}yxh.jpeg`} alt="Yantriksha X Hub Logo" className="vc-logo" />
              </div>
              <span className="vc-date">Feb 2025 – Present · <span className="highlight-role">Co-Founder, Chief Secretary</span></span>
              <a href="https://yantrikshaxhub.veltech.edu.in" target="_blank" rel="noopener noreferrer" className="vc-title-link">
                <h3 className="vc-title">Yantriksha X Hub</h3>
                <ArrowUpRight size={24} className="vc-arrow"/>
              </a>
              <span className="vc-subtitle">Student Innovation & Entrepreneurship Ecosystem</span>
            </div>
            
            <ul className="think-list" style={{ marginTop: '24px', marginBottom: '24px' }}>
              <li>
                Identified a gap in interdisciplinary problem discovery among students; built a 700+ student, 300+ alumni ecosystem across engineering, management & law using a <strong>Confusion (-1) ? Idea (0) ? Product (1)</strong> framework to guide teams from ambiguity to a validated idea to a working product.
              </li>
              <li>
                Facilitated 100+ internships, supported 100+ patentable projects, and built a network of 20+ industry experts via IICs, TBIs & startup partners.
              </li>
            </ul>
            
            <div className="yantriksha-framework">
              {[
                { num: '-1', label: 'Confusion', desc: 'Raw problem, ambiguity, unclear direction' },
                { num: '0', label: 'Idea', desc: 'Tech + Business + Legal disciplines converging' },
                { num: '1', label: 'Product', desc: 'Development, execution, validated venture' },
              ].map((s) => (
                <div key={s.num} className="yf-step">
                  <span className="yf-num">{s.num}</span>
                  <span className="yf-label">{s.label}</span>
                  <span className="yf-desc">{s.desc}</span>
                </div>
              ))}
            </div>
            
            <div className="yantriksha-stats" style={{marginTop: '32px'}}>
              {[
                { val: '700+', lbl: 'Active students' },
                { val: '300+', lbl: 'Alumni' },
                { val: '100+', lbl: 'Internships' },
                { val: '100+', lbl: 'Patents' },
              ].map(s => (
                <div key={s.lbl} className="ys-stat">
                  <span className="ys-val">{s.val}</span>
                  <span className="ys-lbl">{s.lbl}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="venture-card-large" {...inViewX(0.2, 24)}>
             <div className="vc-header">
              <div className="vc-logo-wrapper">
                <img src={`${import.meta.env.BASE_URL}jbu.jpeg`} alt="JBU Logo" className="vc-logo" />
              </div>
              <span className="vc-date">Feb 2026 – Present · <span className="highlight-role">Content Strategy &amp; Marketing Head</span></span>
              <a href="https://justbetweenus.veltech.edu.in" target="_blank" rel="noopener noreferrer" className="vc-title-link">
                <h3 className="vc-title">Just Between Us (JBU)</h3>
                <ArrowUpRight size={24} className="vc-arrow"/>
              </a>
              <span className="vc-subtitle">Student-Led Town Hall Platform</span>
            </div>
            
            <ul className="think-list" style={{ marginTop: '24px', marginBottom: '32px' }}>
              <li>
                Co-created a platform bridging students and accomplished leaders; led speaker outreach, content curation & event ops across 4 episodes, engaging hundreds of students.
              </li>
              <li style={{ marginTop: 16 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Key Episodes Hosted:</strong>
                <ul style={{ paddingLeft: '1.2rem', marginTop: 8, listStyleType: 'disc', color: 'var(--text-secondary)' }}>
                  <li><strong>Episode 1:</strong> Voleti Karthik – Founder & CEO, Flashoot</li>
                  <li><strong>Episode 2:</strong> Dr. Mrs. Rangarajan Mahalakshmi Kishore – Chairperson & Managing Trustee, Vel Tech</li>
                  <li><strong>Episode 3:</strong> Karen Vincent – Stand-up Comedian, Actor & Digital Content Creator</li>
                  <li><strong>Episode 4:</strong> Justice Markandey Katju – Former Judge, Supreme Court of India</li>
                </ul>
              </li>
            </ul>

            <div className="yantriksha-stats" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div className="ys-stat">
                <span className="ys-val">4</span>
                <span className="ys-lbl">Live Episodes</span>
              </div>
              <div className="ys-stat">
                <span className="ys-val">4</span>
                <span className="ys-lbl">Industry Speakers</span>
              </div>
              <div className="ys-stat">
                <span className="ys-val">300+</span>
                <span className="ys-lbl">Students Engaged</span>
              </div>
            </div>

            <div style={{ marginTop: 24, padding: '16px', background: 'var(--bg-2)', borderRadius: 'var(--r-sm)', border: '1px solid var(--surface-border)'}}>
               <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6}}>
                 JBU serves as the cultural heart of the ecosystem, creating a direct feedback loop between aspiring student builders and proven industry operators.
               </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -- Achievements -------------------------------- */
const ACHIEVEMENTS = [
  { badge: 'Winner', text: 'Prototyping Contest' },
  { badge: 'Winner', text: 'Cybersecurity Bootcamp, IIITDM Kancheepuram' },
  { badge: 'Runner-Up', text: 'Project Idea Contest' },
  { badge: 'Winner', text: 'CBSE South-Zone I Handball Championship' },
  { badge: 'Participant', text: 'CBSE National Handball Championship' },
  { badge: 'Organizer', text: 'VISAI 2026 (720+ students, 240+ teams, 44 institutions, 14 industry partners)' },
  { badge: 'Organizer', text: 'SIH 2026 Internal Hackathon (70 ? 200+ teams)' },
  { badge: 'Organizer', text: 'L&T Techgium 2025 & 2026' },
  { badge: 'Evaluator', text: 'Innovation Marathon, KRM Public School (300+ submissions)' },
  { badge: 'Volunteer', text: 'SDIP 4.0, EDII-Tamil Nadu' },
];

function Achievements() {
  return (
    <section id="achievements" className="section section--tight" aria-labelledby="achievements-heading">
      <div className="container">
        <motion.div className="section__header" {...inView()}>
          <div className="sec-label">Achievements & Competitions</div>
          <h2 id="achievements-heading" className="section__title">Evidence of execution,<br />not a trophy wall.</h2>
        </motion.div>
        <div className="achievements-layout">
          <motion.div {...inViewX(0.1)}>
            <div className="achievements-list">
              {ACHIEVEMENTS.map((a, i) => (
                <motion.div key={i} className="achieve-item" {...inView(0.04 * i)}>
                  <span className="achieve-badge-text">{a.badge}</span>
                  <span className="achieve-text">{a.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div {...inViewX(0.2, 24)}>
            <div className="visai-highlight">
              <h3 className="visai-title">VISAI 2026 — 16th International Project Expo and Hackathon</h3>
              <div className="visai-stats">
                {[
                  { val: '720+', lbl: 'Students' },
                  { val: '240+', lbl: 'Teams' },
                  { val: '44', lbl: 'Institutions' },
                  { val: '14', lbl: 'Industry Partners' },
                ].map(s => (
                  <div key={s.lbl}>
                    <span className="visai-stat-val">{s.val}</span>
                    <span className="visai-stat-lbl">{s.lbl}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginTop: 12 }}>Role: Organizer</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -- My Story ------------------------------------ */
const STORY_STEPS = [
  { n: '01', stage: 'Curiosity', title: 'How does it work?', text: 'It started with being curious about how things work under the hood. That pointed me toward Computer Science and AI.' },
  { n: '02', stage: 'Engineering', title: 'Learning to build', text: 'Engineering taught me systems, algorithms, and architecture. It taught me exactly how to build technology that works.' },
  { n: '03', stage: 'The Realization', title: 'The most expensive mistake', text: "Through hackathons and early projects, I realized something critical: The most expensive mistake isn't writing bad code. It's writing perfect code for the wrong problem." },
  { n: '04', stage: 'Problem Discovery', title: 'Asking a different question', text: 'While everyone else was asking "how do we solve this?", I started asking "are we solving the right problem? Is this even worth solving?"' },
  { n: '05', stage: 'Product Thinking', title: 'Connecting tech to value', text: 'Product Management expands engineering capability. It is the connective tissue between a technical solution, a user\'s pain point, and a business outcome.' },
  { n: '06', stage: 'Entrepreneurship', title: 'Building the ecosystem', text: 'Engineering is the how. Product is the what. Business is the why. Entrepreneurship is bringing them all together to create actual impact.' },
];

function MyStory() {
  return (
    <section id="story" className="section" aria-labelledby="story-heading">
      <div className="container">
        <motion.div className="section__header" {...inView()}>
          <div className="sec-label">My Story</div>
          <h2 id="story-heading" className="section__title">How I got here.<br />Where I am going.</h2>
          <p className="section__subtitle">This is not a resume. It is the logic behind all the choices.</p>
        </motion.div>
        <div className="story-layout">
          <motion.div {...inViewX(0.1)}>
            <div className="story-progression">
              {STORY_STEPS.map((step) => (
                <div key={step.n} className="story-step">
                  <div className="story-dot" aria-hidden="true">{step.n}</div>
                  <div className="story-body">
                    <span className="story-stage">{step.stage}</span>
                    <div className="story-title">{step.title}</div>
                    <p className="story-text">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <motion.div {...inView(0.2)} style={{ marginTop: 32 }}>
              <div className="story-direction">
                I did not change the destination.<br /><em>I changed the timeline.</em>
              </div>
            </motion.div>
          </motion.div>
          <motion.div className="story-aside" {...inViewX(0.2, 24)}>
            <div className="story-portrait">
              <img src={`${import.meta.env.BASE_URL}photo.png`} alt="Kiran Sai" loading="lazy" />
            </div>
            <div className="story-edu">
              <div className="edu-row">
                <div>
                  <div className="story-edu-title">Vel Tech R&D Institute</div>
                  <div className="story-edu-meta">B.Tech CSE · Expected 2027 · Open to Work</div>
                </div>
                <div className="story-edu-cgpa">8.93</div>
              </div>
            </div>
            <div style={{ marginTop: 24, padding: '20px', background: 'var(--bg-2)', borderRadius: 'var(--r-md)', border: '1px solid var(--surface-border)' }}>
              <p style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-tertiary)', marginBottom: 12 }}>
                <Languages size={14} /> Languages
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[['English', 'Professional'], ['Telugu', 'Native'], ['Hindi', 'Working'], ['Tamil', 'Working']].map(([l, lv]) => (
                  <span key={l} className="cs-tag" style={{ background: 'var(--bg-0)' }}>{l} · <span style={{ color: 'var(--text-tertiary)' }}>{lv}</span></span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -- Contact Form (Formspree) -------------------- */
function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', message: 'Sending Message...' });

    try {
      const response = await fetch('https://formspree.io/f/xdegvddn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ state: 'success', message: 'Message sent successfully! I will get back to you soon.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      console.error('Contact form error:', err);
      setStatus({ state: 'error', message: 'Failed to send message. Please email directly to kiran803534@gmail.com' });
    }
  };

  return (
    <div className="contact-simple-card">
      <div className="contact-simple-card-header">
        <span className="contact-simple-card-badge">Direct Channel</span>
        <h3 className="contact-simple-card-title">Send a Direct Message</h3>
      </div>

      {status.state === 'success' && (
        <div className="contact-form-status contact-form-status--success" style={{ marginBottom: 14 }}>
          ? {status.message}
        </div>
      )}
      {status.state === 'error' && (
        <div className="contact-form-status contact-form-status--error" style={{ marginBottom: 14 }}>
          ? {status.message}
        </div>
      )}

      <form 
        action="https://formspree.io/f/xdegvddn" 
        method="POST" 
        className="contact-simple-form" 
        onSubmit={handleSubmit}
      >
        <div className="contact-field-group">
          <label className="contact-field-label" htmlFor="contact-name">Your Name</label>
          <input 
            id="contact-name"
            type="text" 
            name="name" 
            className="contact-simple-input" 
            placeholder="Kiran" 
            value={formData.name} 
            onChange={handleChange} 
            required 
            disabled={status.state === 'submitting'}
          />
        </div>

        <div className="contact-field-group">
          <label className="contact-field-label" htmlFor="contact-email">Your Email</label>
          <input 
            id="contact-email"
            type="email" 
            name="email" 
            className="contact-simple-input" 
            placeholder="kiran@example.com" 
            value={formData.email} 
            onChange={handleChange} 
            required 
            disabled={status.state === 'submitting'}
          />
        </div>

        <div className="contact-field-group">
          <label className="contact-field-label" htmlFor="contact-message">Your Message</label>
          <textarea 
            id="contact-message"
            name="message" 
            className="contact-simple-textarea" 
            placeholder="Tell me about the role, project, or collaboration you'd like to discuss..." 
            rows={4} 
            value={formData.message} 
            onChange={handleChange} 
            required 
            disabled={status.state === 'submitting'}
          />
        </div>

        <button 
          type="submit" 
          className="contact-simple-btn" 
          disabled={status.state === 'submitting'}
        >
          {status.state === 'submitting' ? 'Sending Message...' : 'Send Message'}
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}

const LinkedInIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const GitHubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

/* -- Contact ------------------------------------- */
function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-inner" style={{ alignItems: 'center' }}>
          <motion.div className="contact-left" {...inViewX(0)}>
            <h2 id="contact-heading" className="contact-question">Hiring a Full Stack,<br />Software or AI Engineer?</h2>
            <p className="contact-sub" style={{ marginBottom: '28px' }}>
              I am actively looking for Full Stack Developer, Software Engineer, and AI Engineer roles. Open to full-time positions, internships, and AI/product collaborations. Let's build something great together.
            </p>
            <div className="contact-links">
              {[
                { icon: <Mail size={16} />, label: 'Email', val: 'kiran803534@gmail.com', href: 'mailto:kiran803534@gmail.com' },
                { icon: <Phone size={16} />, label: 'Phone', val: '+91 9491677683', href: 'tel:+919491677683' },
                { icon: <LinkedInIcon size={16} />, label: 'LinkedIn', val: 'kiran-sai-garimalla', href: 'https://in.linkedin.com/in/kiran-sai-garimalla-82a09a327' },
                { icon: <GitHubIcon size={16} />, label: 'GitHub', val: 'Sai-Garimalla', href: 'https://github.com/Sai-Garimalla' },
              ].map(({ icon, label, val, href }, i) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" className="clink"
                  {...inView(0.06 * i)} whileHover={{ x: 4 }} aria-label={`${label}: ${val}`}>
                  <span className="clink-icon" aria-hidden="true">{icon}</span>
                  <div>
                    <span className="clink-label">{label}</span>
                    <span className="clink-val">{val}</span>
                  </div>
                  <ArrowUpRight size={14} className="clink-arrow" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div {...inViewX(0.15, 20)} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <ContactForm />
          </motion.div>
        </div>
        <div className="footer">
          <span>© 2025–2026 Garimalla Kiran Sai</span>
        </div>
      </div>
    </section>
  );
}

/* -- Dedicated Deep Dive Page -------------------- */
function DeepDivePage({ item, onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [item]);

  if (!item) return null;

  return (
    <div className="deepdive-wrapper">
      <div className="container">
        {/* Top Breadcrumb Header */}
        <div className="deepdive-content-top">
          <div className="deepdive-breadcrumbs">
            <span onClick={() => onBack('#main-content')} style={{ cursor: 'pointer' }}>Portfolio</span>
            <span>/</span>
            <span onClick={() => onBack(item.type === 'case-study' ? '#work' : '#build')} style={{ cursor: 'pointer' }}>
              {item.type === 'case-study' ? 'Case Studies' : 'Built Systems'}
            </span>
            <span>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{item.title}</span>
          </div>
        </div>

        {/* Hero Header */}
        <div className="deepdive-hero">
          <span className="deepdive-badge">{item.badge}</span>
          <h1 className="deepdive-title">{item.title}</h1>
          <p className="deepdive-subtitle">{item.subtitle}</p>

          <div className="deepdive-stats-grid">
            {item.heroStats.map(stat => (
              <div key={stat.label} className="deepdive-stat-box">
                <div className="deepdive-stat-label">{stat.label}</div>
                <div className="deepdive-stat-value">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Triad: Problem -> Idea -> Impact (Horizontal Row Blocks) */}
        {item.problemIdeaImpact && (
          <div id="deepdive-triad" className="deepdive-triad-rows">
            {/* 01. Problem Row */}
            <div className="deepdive-row-card deepdive-row-card--problem">
              <div className="deepdive-row-top">
                <span className="deepdive-row-badge deepdive-row-badge--problem">01 · The Problem</span>
                <span className="deepdive-row-step-label">Phase 01 / Friction & Root Cause</span>
              </div>
              <div className="deepdive-row-body">
                <div className="deepdive-row-main">
                  <h3 className="deepdive-row-title">{item.problemIdeaImpact.problemTitle}</h3>
                  <p className="deepdive-row-desc">{item.problemIdeaImpact.problemDesc}</p>
                </div>
                {item.problemIdeaImpact.problemPoints && (
                  <div className="deepdive-row-points-box">
                    <div className="deepdive-row-points-header">Key Dynamics & Evidence</div>
                    <ul className="deepdive-row-points">
                      {item.problemIdeaImpact.problemPoints.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* 02. Idea & Solution Row */}
            <div className="deepdive-row-card deepdive-row-card--idea">
              <div className="deepdive-row-top">
                <span className="deepdive-row-badge deepdive-row-badge--idea">02 · The Idea & Solution</span>
                <span className="deepdive-row-step-label">Phase 02 / Strategic Architecture</span>
              </div>
              <div className="deepdive-row-body">
                <div className="deepdive-row-main">
                  <h3 className="deepdive-row-title">{item.problemIdeaImpact.ideaTitle}</h3>
                  <p className="deepdive-row-desc">{item.problemIdeaImpact.ideaDesc}</p>
                </div>
                {item.problemIdeaImpact.ideaPoints && (
                  <div className="deepdive-row-points-box">
                    <div className="deepdive-row-points-header">Execution Mechanisms</div>
                    <ul className="deepdive-row-points">
                      {item.problemIdeaImpact.ideaPoints.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* 03. Impact & Value Row */}
            <div className="deepdive-row-card deepdive-row-card--impact">
              <div className="deepdive-row-top">
                <span className="deepdive-row-badge deepdive-row-badge--impact">03 · The Impact & Value</span>
                <span className="deepdive-row-step-label">Phase 03 / Measurable Outcomes</span>
              </div>
              <div className="deepdive-row-body">
                <div className="deepdive-row-main">
                  <h3 className="deepdive-row-title">{item.problemIdeaImpact.impactTitle}</h3>
                  <p className="deepdive-row-desc">{item.problemIdeaImpact.impactDesc}</p>
                </div>
                {item.problemIdeaImpact.impactPoints && (
                  <div className="deepdive-row-points-box">
                    <div className="deepdive-row-points-header">Strategic Advantage</div>
                    <ul className="deepdive-row-points">
                      {item.problemIdeaImpact.impactPoints.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Overview Box */}
        <div className="deepdive-overview-card">
          <strong>Strategic Overview: </strong>{item.overview}
        </div>

        {/* Deep Dive Content Sections */}
        <div id="deepdive-details" className="deepdive-content">
          {item.sections.map((section) => (
            <section key={section.id} id={section.id} className="deepdive-section-block">
              <h2 className="deepdive-section-title">{section.title}</h2>
              {section.summary && (
                <p className="deepdive-section-lead">{section.summary}</p>
              )}

              {section.paragraphs && section.paragraphs.map((p, idx) => (
                <p key={idx} className="deepdive-p">{p}</p>
              ))}

              {section.callout && (
                <div className="deepdive-callout">
                  <div className="deepdive-callout-title">{section.callout.title}</div>
                  <div className="deepdive-callout-text">{section.callout.text}</div>
                </div>
              )}

              {section.table && (
                <div className="deepdive-table-wrapper">
                  <table className="deepdive-table">
                    <thead>
                      <tr>
                        {section.table.headers.map((h, i) => (
                          <th key={i}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, i) => (
                        <tr key={i}>
                          {row.map((cell, j) => (
                            <td key={j} style={j === 0 ? { fontWeight: 600, color: 'var(--text-primary)' } : {}}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.steps && (
                <div style={{ marginTop: '20px' }}>
                  {section.steps.map((st, i) => (
                    <div key={i} className="deepdive-step-card">
                      <div className="deepdive-step-title">{st.step}</div>
                      <div className="deepdive-step-desc">{st.desc}</div>
                    </div>
                  ))}
                </div>
              )}

              {section.points && (
                <ul style={{ paddingLeft: '20px', margin: '16px 0', lineHeight: 1.8 }}>
                  {section.points.map((pt, i) => (
                    <li key={i} className="deepdive-p" style={{ marginBottom: '8px' }}>{pt}</li>
                  ))}
                </ul>
              )}

              {section.financials && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginTop: '20px' }}>
                  {section.financials.map((fin, i) => (
                    <div key={i} className="deepdive-step-card" style={{ borderLeft: '3px solid var(--accent)' }}>
                      <div className="deepdive-step-title">{fin.label}</div>
                      <div className="deepdive-step-desc">{fin.detail}</div>
                    </div>
                  ))}
                </div>
              )}

              {section.metricsList && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginTop: '16px' }}>
                  {section.metricsList.map((m, i) => (
                    <div key={i} className="deepdive-step-card">
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>
                        {m.name}
                      </div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '4px' }}>
                        {m.target}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.risksList && (
                <div style={{ marginTop: '16px' }}>
                  {section.risksList.map((r, i) => (
                    <div key={i} className="deepdive-step-card" style={{ borderLeft: '3px solid #dc2626' }}>
                      <div className="deepdive-step-title" style={{ color: '#dc2626' }}>Risk: {r.risk}</div>
                      <div className="deepdive-step-desc"><strong>Mitigation: </strong>{r.mitigation}</div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Bottom CTA Card */}
        <div className="deepdive-footer-cta">
          <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Want to discuss this case study or explore collaboration?</h3>
          <p style={{ maxWidth: '600px', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            I am actively looking for Full Stack Developer, Software Engineer, and AI Engineer roles. Let's discuss architecture, engineering, and building great products.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className="btn-primary" onClick={() => onBack(item.type === 'case-study' ? '#work' : '#build')}>
              <ArrowLeft size={16} /> Return to Portfolio
            </button>
            <button className="btn-secondary" onClick={() => onBack('#contact')}>
              Get In Touch <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------
   APP
-------------------------------------------------- */
export default function App() {
  const [activeDeepDive, setActiveDeepDive] = useState(null);

  // Sync with URL hash
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/case-study/')) {
        const slug = hash.replace('#/case-study/', '');
        if (DEEP_DIVES[slug]) {
          setActiveDeepDive(DEEP_DIVES[slug]);
          window.scrollTo({ top: 0, behavior: 'instant' });
          return;
        }
      } else if (hash.startsWith('#/project/')) {
        const slug = hash.replace('#/project/', '');
        if (DEEP_DIVES[slug]) {
          setActiveDeepDive(DEEP_DIVES[slug]);
          window.scrollTo({ top: 0, behavior: 'instant' });
          return;
        }
      } else if (hash.startsWith('#deepdive-')) {
        // Internal deep dive jump link, keep deep dive active
        return;
      }
      setActiveDeepDive(null);
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleSelectDeepDive = (type, slug) => {
    if (DEEP_DIVES[slug]) {
      window.location.hash = `#/${type === 'case-study' ? 'case-study' : 'project'}/${slug}`;
      setActiveDeepDive(DEEP_DIVES[slug]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToPortfolio = (targetSection) => {
    const returnHash = targetSection || (activeDeepDive?.type === 'case-study' ? '#work' : '#build');
    window.location.hash = returnHash;
    setActiveDeepDive(null);
    setTimeout(() => {
      const el = document.querySelector(returnHash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  return (
    <>
      <Nav activeDeepDive={activeDeepDive} onBackToPortfolio={handleBackToPortfolio} />
      
      {activeDeepDive ? (
        <DeepDivePage item={activeDeepDive} onBack={handleBackToPortfolio} />
      ) : (
        <main id="main-content">
          <Hero />
          <div className="divider" />
          <HowIThink />
          <div className="divider" />
          <Skills />
          {/* <div className="divider" /> */}
          {/* <CaseStudies onSelectDeepDive={handleSelectDeepDive} /> */}{/* YOUR WORK SECTION — Uncomment CaseStudies above when ready */}
          <div className="divider" />
          <BuiltSystems onSelectDeepDive={handleSelectDeepDive} />
          <div className="divider" />
          <Experience />
          <div className="divider" />
          <Ventures />
          <div className="divider" />
          <Achievements />
          <div className="divider" />
          <MyStory />
          <div className="divider" />
          <Education />
          <Contact />
        </main>
      )}
    </>
  );
}