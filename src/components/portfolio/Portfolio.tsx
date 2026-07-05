import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useInView, useMotionValue, useTransform, animate } from "motion/react";
import { useRef } from "react";
import {
  ArrowUp, Github, Linkedin, Mail, Download, Code2, Cloud,
  Wrench, Layers, Cpu, Sparkles, Building2, HeartPulse, Banknote, ShoppingCart,
  Award, MapPin, Phone, Menu, X, ArrowRight, Briefcase, GraduationCap, Trophy,
  Sun, Moon, Quote,
} from "lucide-react";

/* ---------- Data ---------- */

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "recommendations", label: "Recommendations" },
  { id: "contact", label: "Contact" },
];

const STACK_GROUPS = [
  {
    title: "Frontend",
    icon: Layers,
    items: ["Angular", "HTML", "CSS", "jQuery", "Bootstrap", "Cypress"],
  },
  {
    title: "Backend",
    icon: Code2,
    items: [
      ".NET Core",
      "Web API",
      "EF Core",
      "ASP.NET MVC",
      "Dapper",
      "SQL Server (MSSQL)",
      "RESTful API",
      "Unit Testing",
      "RDBMS",
      "OOP",
      "LINQ",
      "NUnit",
      "PowerShell",
    ],
  },
  {
    title: "Cloud",
    icon: Cloud,
    items: [
      "Azure Cloud",
      "Azure Functions",
      "Azure Blob Storage",
      "SignalR",
      "Azure Service Bus",
      "Azure DevOps",
    ],
  },
  {
    title: "Programming Languages",
    icon: Cpu,
    items: ["C#", "Python", "JavaScript", "TypeScript", "Java", "SQL"],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: [
      "Visual Studio",
      "Visual Studio Code",
      "Microsoft SSMS",
      "Git",
      "Postman",
      "DBeaver",
      "ReSharper",
      "Model Context Protocol (MCP)",
    ],
  },
];

const DOMAINS = [
  {
    icon: HeartPulse,
    title: "Healthcare",
    desc: "Built reusable Angular worklist frameworks and AutoNext procedure workflows at Siemens Healthineers, powering clinical productivity.",
  },
  {
    icon: ShoppingCart,
    title: "Procurement",
    desc: "Delivered enterprise procurement modules with dynamic forms, technical specification management, and approval workflows.",
  },
  {
    icon: Banknote,
    title: "Finance",
    desc: "Engineered Azure-based file processing, validation rules, and reporting pipelines for financial enterprise systems.",
  },
];

const EXPERIENCE = [
  {
    company: "Siemens Healthineers",
    role: "Senior Software Engineer",
    period: "Apr 2025 — Present",
    location: "Bengaluru, India",
    points: [
      "Designed a reusable Angular worklist framework with generic filters, global search, and shared components — standardizing logic across multiple worklists.",
      "Built an AutoNext algorithm to sequentially navigate procedures with start, stop, pause, resume, and skip via business-rule-driven selection.",
      "Architected an AI-driven test automation workflow with GitHub Copilot, MCP server, and Azure DevOps — auto-generating NUnit test metadata and Test Case work items via multi-agent orchestration.",
      "Designed RESTful APIs for seamless third-party integrations and reliable system communication.",
    ],
  },
  {
    company: "Ernst & Young GDS",
    role: "Senior Software Engineer",
    period: "Jul 2024 — Apr 2025",
    location: "Chennai, India",
    points: [
      "Implemented Azure Functions for file processing, data validation, and notification systems — improving workflow reliability.",
      "Resolved complex technical issues, improving system efficiency by 20%.",
      "Established coding best practices that reduced rework and increased team productivity.",
      "Collaborated with stakeholders in 10+ project meetings to refine requirements and ensure alignment.",
    ],
  },
  {
    company: "LTIMindtree",
    role: "Software Engineer",
    period: "Aug 2021 — Jul 2024",
    location: "Chennai, India",
    points: [
      "Spearheaded migration of 2+ web apps from .NET Framework MVC to .NET Core and Angular — improving performance and scalability by 30%.",
      "Earned top annual performance ratings during the application migration program.",
      "Delivered a Microsoft Teams app in Angular with responsive design across devices.",
      "Built intuitive UIs for technical specification forms, improving documentation accuracy.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Syngo Carbon Space",
    tag: "Siemens Healthineers · Imaging · Clinical Workflows",
    desc: "Unified workspace that brings imaging, relevant patient data, diagnostic software elements, and clinical tools together for both routine and complex cases. Designed to be intuitive, with integrated reporting and intelligent workflows that let users focus on the clinical image.",
    bullets: ["Unified imaging & patient data workspace", "Integrated reporting", "Intelligent clinical workflows", "Tooling: Cypress, DBeaver"],
    period: "Apr 2025 – Present",
  },
  {
    title: "Finance Automation — Ben&Comp Fiduciary Reporting Tool",
    tag: "EY · .NET Core · EF Core · Azure Functions",
    desc: "Centralized platform to streamline the generation, validation, and approval of fiduciary reports. Enabled the Ben&Comp team to efficiently generate and validate F01 files — ensuring accuracy, compliance, and data integrity before submission to the third-party platform.",
    bullets: ["F01 file generation & validation", "Approval workflows", "Azure Functions automation", "Compliance & data integrity"],
    period: "Jul 2024 – Apr 2025",
  },
  {
    title: "MyTime — Leave & Attendance Platform",
    tag: "LTIMindtree · .NET Core · API Development",
    desc: "Leave & Attendance application built exclusively for L&T Group employees across Construction and Non-Construction ICs. A transformation of the legacy WFS and EIP-HRM modules, serving ~58,500 employees with a modern UX and consolidated policy compliance.",
    bullets: ["Serves ~58,500 employees", "Time & attendance management", "Policy consolidation & compliance", "Migration from legacy WFS / EIP-HRM"],
    period: "Oct 2023 – Jul 2024",
  },
  {
    title: "Material Schedule Tracker (MST)",
    tag: "LTIMindtree · TypeScript · SQL Server",
    desc: "Tracks the progress of materials through every stage — RFP, PR, PO, MFC, Inspection, and Dispatch Clearance — by integrating with SCM. Gives project managers visibility into key and critical materials to drive better planning, coordination, and on-time delivery.",
    bullets: ["SCM integration", "Multi-stage progress tracking", "Critical material monitoring", "PM dashboards & reporting"],
    period: "Jun 2022 – Oct 2023",
  },
];

const CERTS = [
  { title: "50 Days Badge 2025", issuer: "LeetCode", year: "2025", category: "Programming" },
  { title: "Microsoft Certified: Azure AI Fundamentals", issuer: "Microsoft", year: "Mar 2025", category: "Cloud & AI" },
  { title: "EY Cloud – Bronze (2025)", issuer: "EY", year: "Jan 2025", category: "Cloud & AI" },
  { title: "A Practical Introduction to Cloud Computing", issuer: "Udemy", year: "Nov 2024", category: "Cloud & AI" },
  { title: "Navigating Generative AI Hurdles: Prototyping, Evaluation, and Ethics", issuer: "Pluralsight", year: "Dec 2023", category: "Generative AI" },
  { title: "Getting Started on Prompt Engineering with Generative AI", issuer: "Pluralsight", year: "Dec 2023", category: "Generative AI" },
  { title: "ChatGPT and Generative AI: The Big Picture", issuer: "Pluralsight", year: "Dec 2023", category: "Generative AI" },
  { title: "Exploring Generative AI Models and Architecture", issuer: "Pluralsight", year: "Dec 2023", category: "Generative AI" },
  { title: "AI & Generative AI: Executive Briefing", issuer: "Pluralsight", year: "Dec 2023", category: "Generative AI" },
  { title: "Technical Support Fundamentals", issuer: "Google", year: "Nov 2020", category: "Foundations" },
  { title: "Cloud Computing Basics (Cloud 101)", issuer: "LearnQuest", year: "Nov 2020", category: "Cloud & AI" },
  { title: "AI For Everyone", issuer: "DeepLearning.AI", year: "Nov 2020", category: "Cloud & AI" },
  { title: "Getting Started with AI using IBM Watson", issuer: "IBM", year: "Nov 2020", category: "Cloud & AI" },
  { title: "Introduction to Artificial Intelligence (AI)", issuer: "IBM", year: "Aug 2020", category: "Cloud & AI" },
  { title: "Python Data Structures", issuer: "Coursera", year: "Jul 2020", category: "Programming" },
  { title: "Programming for Everybody (Getting Started with Python)", issuer: "University of Michigan", year: "Jun 2020", category: "Programming" },
  { title: "Problem Solving Through Programming in C", issuer: "NPTEL", year: "—", category: "Programming" },
  { title: "Business English Certificate Vantage", issuer: "Cambridge English", year: "Apr 2019", category: "Foundations" },
];

const HONORS = [
  { icon: Trophy, title: "Smart India Hackathon 2020 Winner", body: "Conducted by Ministry of Education (MHRD), Government of India." },
  { icon: Award, title: "Super Crew Award", body: "Exceptional contributions to project success at LTIMindtree." },
];

const CERT_CATEGORIES = ["All", "Cloud & AI", "Generative AI", "Programming", "Foundations"] as const;

const RECOMMENDATIONS = [
  {
    name: "Ammu Anna Thomas",
    title: "Enterprise Risk Management — L&T Technology Services",
    relation: "AMMU ANNA was Nithish's client",
    date: "July 5, 2024",
    initials: "AT",
    quote:
      "I had the pleasure of working with Nithish for the past two years, during which he excelled as a full stack developer. His dedication and problem-solving skills were instrumental in the success of our project — Material Schedule Tracker. He consistently demonstrated patience and perseverance, often tackling complex issues with a calm and methodical approach. His ability to deliver assignments on time with high quality was impressive. Beyond his technical skills, Nithish is a dedicated professional who is always willing to go the extra mile to ensure project success. Highly recommend Nithish for any future endeavours. His technical expertise, combined with his outstanding work ethic, makes him a valuable asset to any team.",
  },
  {
    name: "Mageshwar J",
    title: "Pushing UX Boundaries Across Industries | Elevating User Experiences Through Data-Driven Innovation",
    relation: "Mageshwar worked with Nithish but at a different company",
    date: "October 16, 2023",
    initials: "MJ",
    quote:
      "Nithish is a highly skilled full stack developer who has the ability to turn design outputs into high-quality webpages and web applications quickly and efficiently. A great team member to work with.",
  },
];

/* ---------- Utilities ---------- */

function useTypewriter(words: string[], speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    if (!del && text === current) {
      const t = setTimeout(() => setDel(true), pause);
      return () => clearTimeout(t);
    }
    if (del && text === "") {
      setDel(false);
      setI((p) => p + 1);
      return;
    }
    const t = setTimeout(() => {
      setText((prev) =>
        del ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
      );
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);

  return text;
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.floor(v).toString() + suffix);
  useEffect(() => {
    if (inView) animate(mv, to, { duration: 1.6, ease: "easeOut" });
  }, [inView, mv, to]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Pieces ---------- */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX: x, transformOrigin: "0%" }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] gradient-bg"
    />
  );
}

function Particles() {
  const dots = Array.from({ length: 28 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const size = 2 + (i % 4);
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const dur = 6 + (i % 6);
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-foreground/40"
            style={{ width: size, height: size, left: `${left}%`, top: `${top}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.15, 0.6, 0.15] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: (i % 5) * 0.3 }}
          />
        );
      })}
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${scrolled ? "" : ""}`}>
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${
            scrolled ? "glass" : ""
          }`}
        >
          <a href="#top" className="flex items-center gap-2 font-display text-base font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg gradient-bg glow text-primary-foreground font-display font-bold">
              NK
            </span>
            <span className="hidden sm:inline">Nithish Kumar</span>
          </a>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="rounded-full px-4 py-2 text-sm text-muted-foreground transition hover:bg-surface-1 hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
            <ThemeToggle />
            <a
              href="/nithish-kumar-resume.pdf"
              download
              className="ml-2 inline-flex items-center gap-2 rounded-full gradient-bg px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:opacity-90"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setOpen((s) => !s)}
              aria-label="Toggle menu"
              className="grid h-10 w-10 place-items-center rounded-lg border border-hairline"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 grid gap-1 rounded-2xl glass p-3 md:hidden"
          >
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-surface-1 hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
            <a
              href="/nithish-kumar-resume.pdf"
              download
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg gradient-bg px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
          </motion.div>
        )}
      </div>
    </header>
  );
}

function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);
  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    const root = document.documentElement;
    if (next) {
      root.classList.add("dark");
      try { localStorage.setItem("theme", "dark"); } catch {}
    } else {
      root.classList.remove("dark");
      try { localStorage.setItem("theme", "light"); } catch {}
    }
  };
  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-10 w-10 place-items-center rounded-full border border-hairline bg-surface-1 text-muted-foreground transition hover:bg-surface-2 hover:text-foreground"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

function Hero() {
  const typed = useTypewriter([
    ".NET Full Stack Developer",
    "Azure Cloud Engineer",
    "Enterprise App Builder",
    "AI Engineering Learner",
  ]);
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <Particles />
      <div className="absolute -top-32 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.22),transparent)] blur-3xl" />
      <div className="absolute top-40 right-[10%] h-[20rem] w-[20rem] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.10),transparent)] blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Available for new opportunities
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-6 font-mono text-sm text-muted-foreground">Hello, I'm</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-7xl">
            <span className="gradient-text animate-gradient">Nithish Kumar</span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <h2 className="mt-4 text-xl font-medium text-foreground/90 sm:text-2xl">
            Software Engineer ·{" "}
            <span className="text-foreground">{typed}</span>
            <span className="ml-0.5 inline-block w-[2px] animate-blink bg-foreground align-middle h-[1.1em]" />
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Building scalable cloud applications and elegant enterprise systems with{" "}
            <span className="text-foreground">C#, .NET Core, Angular, and Microsoft Azure</span>.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/nithish-kumar-resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl gradient-bg px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:scale-[1.02] hover:shadow-xl"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold transition hover:bg-surface-2"
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              Contact Me
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.35}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground sm:text-sm">
            {["Angular", ".NET Core", "C#", "Azure", "SignalR", "SQL Server", "TypeScript", "Python"].map(
              (t, idx) => (
                <motion.span
                  key={t}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3 + (idx % 3), repeat: Infinity, ease: "easeInOut", delay: idx * 0.15 }}
                  className="font-mono"
                >
                  {t}
                </motion.span>
              ),
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SectionHeader({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{kicker}</p>
      <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader kicker="About" title="Engineering scalable enterprise software" />
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="glass relative rounded-2xl p-6">
              <p className="text-base leading-relaxed text-foreground/90">
                I'm a <span className="text-foreground">Senior Software Engineer</span> with{" "}
                <span className="text-foreground">5+ years</span> of experience designing and shipping
                enterprise web applications across <span className="text-foreground">Healthcare, Procurement, and Finance</span> domains.
              </p>
              <p className="mt-4 text-muted-foreground">
                My craft sits at the intersection of clean architecture and cloud-native engineering — building
                resilient .NET Core backends, expressive Angular front-ends, and Azure-powered pipelines that
                stay fast under load. I care about API ergonomics, data modeling, and writing code that other
                engineers can read a year later.
              </p>
              <p className="mt-4 text-muted-foreground">
                Currently expanding into <span className="text-foreground">AI Engineering</span> — exploring Azure AI,
                LLMs, prompt design, and multi-agent orchestration with Model Context Protocol (MCP).
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                {["Clean Architecture", "Cloud-Native", "REST APIs", "System Design", "Agile", "Mentorship"].map(
                  (t) => (
                    <span key={t} className="rounded-full border border-hairline bg-surface-1 px-3 py-1 text-muted-foreground">
                      {t}
                    </span>
                  ),
                )}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass flex h-full flex-col gap-4 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl gradient-bg text-primary-foreground">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Based in</p>
                  <p className="font-medium">Chennai, India</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-hairline bg-surface-1">
                  <Briefcase className="h-5 w-5 text-accent" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Current</p>
                  <p className="font-medium">Sr. SWE @ Siemens Healthineers</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-hairline bg-surface-1">
                  <GraduationCap className="h-5 w-5 text-accent" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Education</p>
                  <p className="font-medium">B.E., RMK Engineering — GPA 8.96</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-hairline bg-surface-1">
                  <Sparkles className="h-5 w-5 text-accent" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Learning</p>
                  <p className="font-medium">Azure AI · LLMs · AI Engineering</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { value: 5, suffix: "+", label: "Years of Experience" },
    { value: 20, suffix: "+", label: "Technologies" },
    { value: 3, suffix: "", label: "Business Domains" },
    { value: 30, suffix: "%", label: "Avg. Performance Gains" },
  ];
  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass grid grid-cols-2 gap-6 rounded-2xl p-8 md:grid-cols-4">
          {items.map((it) => (
            <div key={it.label} className="text-center">
              <p className="font-display text-4xl font-bold gradient-text sm:text-5xl">
                <Counter to={it.value} suffix={it.suffix} />
              </p>
              <p className="mt-2 text-xs text-muted-foreground sm:text-sm">{it.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Domains() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            kicker="Domain Expertise"
            title="Enterprise software, across industries"
            sub="Shipped production systems that move real business outcomes."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {DOMAINS.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.08}>
              <div className="group glass relative h-full overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1 hover:border-hairline">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.22),transparent)] opacity-0 transition group-hover:opacity-100" />
                <span className="grid h-12 w-12 place-items-center rounded-xl gradient-bg text-primary-foreground shadow-lg shadow-primary/25">
                  <d.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{d.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader kicker="Experience" title="Where I've shipped" />
        </Reveal>
        <div className="relative mt-14">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent md:left-1/2" />
          <div className="space-y-10">
            {EXPERIENCE.map((e, i) => (
              <Reveal key={e.company} delay={i * 0.05}>
                <div className={`relative grid gap-6 md:grid-cols-2 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}>
                  <span className="absolute left-4 top-6 -ml-[5px] grid h-2.5 w-2.5 place-items-center rounded-full bg-accent ring-4 ring-accent/20 md:left-1/2" />
                  <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <p className="font-mono text-xs text-accent">{e.period}</p>
                    <h3 className="mt-1 text-lg font-semibold">{e.role}</h3>
                    <p className="text-muted-foreground">{e.company}</p>
                    <p className="text-xs text-muted-foreground">{e.location}</p>
                  </div>
                  <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:pl-12" : "md:pr-12"}`}>
                    <div className="glass rounded-2xl p-5">
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {e.points.map((p) => (
                          <li key={p} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            kicker="Featured Work"
            title="Selected projects"
            sub="A glimpse of systems I've designed, built, and shipped."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <article className="group glass relative h-full overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1">
                <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div>
                  <p className="font-mono text-xs text-accent">{p.tag}</p>
                  <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.bullets.map((b) => (
                    <span key={b} className="rounded-full border border-hairline bg-surface-1 px-2.5 py-1 text-xs text-muted-foreground">
                      {b}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader kicker="Tech Stack" title="Tools I reach for" />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STACK_GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05}>
              <div className="glass h-full rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl gradient-bg text-primary-foreground">
                    <g.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold">{g.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="rounded-lg border border-hairline bg-surface-1 px-2.5 py-1 text-xs text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Certifications />
      </div>
    </section>
  );
}

function Certifications() {
  const [filter, setFilter] = useState<(typeof CERT_CATEGORIES)[number]>("All");
  const filtered = filter === "All" ? CERTS : CERTS.filter((c) => c.category === filter);

  return (
    <div className="mt-16">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Credentials</p>
            <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">Certifications &amp; Honors</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {CERTS.length} certifications across cloud, AI, and engineering foundations.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CERT_CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    active
                      ? "border-primary/60 bg-primary/15 text-foreground"
                      : "border-hairline bg-surface-1 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c, i) => (
          <Reveal key={c.title} delay={(i % 6) * 0.04}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-hairline bg-surface-1 p-5 transition hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-2">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl opacity-0 transition group-hover:opacity-100" />
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-bg text-primary-foreground shadow-lg shadow-primary/25">
                  <Award className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-hairline bg-surface-1 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                  {c.category}
                </span>
              </div>
              <p className="mt-4 text-sm font-semibold leading-snug">{c.title}</p>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{c.issuer}</span>
                <span className="font-mono">{c.year}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {HONORS.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.05}>
            <div className="flex items-start gap-4 rounded-2xl border border-accent/20 bg-accent/5 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                <h.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{h.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{h.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  return ContactImpl();
}

function Recommendations() {
  return (
    <section id="recommendations" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          kicker="Recommendations"
          title="What colleagues say"
          sub="A few words from people I've had the privilege of building alongside."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {RECOMMENDATIONS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface-1 p-7 transition hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-2">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl opacity-0 transition group-hover:opacity-100" />
                <Quote className="h-8 w-8 text-primary/60" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                  <span className="text-foreground/90">{r.quote}</span>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-hairline pt-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full gradient-bg text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25">
                    {r.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{r.name}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{r.title}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-wider text-primary/70">
                      {r.date} · {r.relation}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactImpl() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            kicker="Get In Touch"
            title="Let's build something great"
            sub="Open to senior engineering roles, consulting, and collaborations."
          />
        </Reveal>
        <Reveal delay={0.05}>
          <div className="relative mt-14 overflow-hidden rounded-3xl">
            {/* Gradient ring */}
            <div className="absolute inset-0 rounded-3xl gradient-bg opacity-60 blur-2xl" aria-hidden />
            <div className="glass relative rounded-3xl p-8 sm:p-12">
              {/* Availability pill */}
              <div className="flex flex-col items-center text-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface-1 px-3 py-1 text-xs text-muted-foreground">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Available for new opportunities
                </span>
                <h3 className="mt-5 max-w-2xl font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  Have a role, project, or idea in mind?{" "}
                  <span className="gradient-text">Let's talk.</span>
                </h3>
                <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                  The fastest way to reach me is email. I usually reply within 24 hours.
                </p>

                {/* Primary CTAs */}
                <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href="mailto:nithish2011@gmail.com"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl gradient-bg px-6 text-sm font-medium text-white shadow-lg shadow-primary/30 transition hover:opacity-90 sm:w-auto"
                  >
                    <Mail className="h-4 w-4" /> nithish2011@gmail.com
                  </a>
                  <a
                    href="/nithish-kumar-resume.pdf"
                    download
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-surface-1 px-6 text-sm font-medium transition hover:border-primary/40 hover:bg-surface-2 sm:w-auto"
                  >
                    <Download className="h-4 w-4" /> Download Resume
                  </a>
                </div>
              </div>

              {/* Divider */}
              <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-hairline to-transparent" />

              {/* Channel grid */}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <ContactTile icon={Phone} label="Phone" value="+91 90032 88009" href="tel:+919003288009" />
                <ContactTile icon={Linkedin} label="LinkedIn" value="/in/nithishkumar11" href="https://www.linkedin.com/in/nithishkumar11/" />
                <ContactTile icon={Github} label="GitHub" value="/nithish1199" href="https://github.com/nithish1199" />
                <ContactTile icon={Mail} label="Location" value="Chennai, India" href="mailto:nithish2011@gmail.com" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactTile({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center gap-3 rounded-xl border border-hairline bg-surface-1 p-3 transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-2"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-hairline bg-surface-1 text-foreground transition group-hover:gradient-bg group-hover:text-white">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </a>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 grid h-11 w-11 place-items-center rounded-full gradient-bg text-white shadow-lg shadow-primary/40"
      aria-label="Back to top"
    >
      <ArrowUp className="h-5 w-5" />
    </motion.button>
  );
}

function Footer() {
  return (
    <footer className="border-t border-hairline py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} Nithish Kumar. All rights reserved.</p>
        <p className="text-xs">
          Designed & built with <span className="text-foreground">React</span>,{" "}
          <span className="text-foreground">TypeScript</span> &{" "}
          <span className="text-foreground">Tailwind</span>.
        </p>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  // Ensure dark theme tokens apply even though we set them on :root.
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Stats />
        <Domains />
        <Experience />
        <Projects />
        <Stack />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}