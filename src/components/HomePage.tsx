import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Menu,
  X,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Code2,
  Database,
  Globe,
  Server,
  Layers,
  Terminal,
  GraduationCap,
  Briefcase,
  Download,
  Send,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import Reveal from './Reveal';

/* ---------------- 3D rotating tech cube ---------------- */
const cubeFaces = [
  { icon: <Layers className="w-10 h-10" />, label: 'React', transform: 'translateZ(90px)' },
  { icon: <Server className="w-10 h-10" />, label: 'Node.js', transform: 'rotateY(90deg) translateZ(90px)' },
  { icon: <Database className="w-10 h-10" />, label: 'SQL', transform: 'rotateY(180deg) translateZ(90px)' },
  { icon: <Globe className="w-10 h-10" />, label: 'Web', transform: 'rotateY(-90deg) translateZ(90px)' },
  { icon: <Code2 className="w-10 h-10" />, label: 'TypeScript', transform: 'rotateX(90deg) translateZ(90px)' },
  { icon: <Terminal className="w-10 h-10" />, label: 'CLI', transform: 'rotateX(-90deg) translateZ(90px)' },
];

function TechCube() {
  return (
    <div className="perspective-1000 flex items-center justify-center py-10">
      <div className="relative">
        {/* glow behind */}
        <div className="absolute inset-0 bg-teal-500/10 blur-3xl rounded-full animate-drift" />
        <div className="animate-float-y">
          <div className="animate-cube preserve-3d relative w-[180px] h-[180px]">
            {cubeFaces.map((face, i) => (
              <div
                key={i}
                style={{ transform: face.transform }}
                className="absolute inset-0 flex flex-col items-center justify-center gap-2
                  border border-teal-500/25 bg-slate-900/70 backdrop-blur-sm
                  text-teal-300 shadow-[inset_0_0_40px_rgba(45,212,191,0.08)]"
              >
                {face.icon}
                <span className="text-xs font-medium tracking-widest uppercase text-teal-400/80">
                  {face.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* orbit ring */}
        <div className="absolute -inset-10 pointer-events-none">
          <div className="animate-ring w-full h-full rounded-full border border-dashed border-teal-500/15" />
        </div>
      </div>
    </div>
  );
}

/* ---------------- 3D tilt card ---------------- */
function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(6px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
  };

  return (
    <div className="perspective-600">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`tilt-card ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

/* ---------------- data ---------------- */
const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const profilePhoto = '/images/Sharp-Dressed-Youth-in-Navy-Suit.webp';

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5 & CSS3', 'Vite'],
    blurb: 'Responsive, accessible interfaces with modern tooling and clean component architecture.',
    icon: <Globe className="w-6 h-6" />,
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Python', 'C++', 'Java', 'REST APIs'],
    blurb: 'Secure server-side logic, API design and third-party integrations built to scale.',
    icon: <Server className="w-6 h-6" />,
  },
  {
    title: 'Databases',
    skills: ['MySQL (XAMPP)', 'PostgreSQL', 'Supabase', 'SQL', 'Data Modelling'],
    blurb: 'Well-structured schemas, safe migrations and performant queries.',
    icon: <Database className="w-6 h-6" />,
  },
  {
    title: 'Tools & Practices',
    skills: ['Git & GitHub', 'Agile / Scrum', 'Testing', 'Debugging', 'Deployment'],
    blurb: 'Professional workflow from version control to shipping production releases.',
    icon: <Terminal className="w-6 h-6" />,
  },
];

const projects = [
  {
    title: 'SmaRta — AI Notes Platform',
    stack: ['React', 'TypeScript', 'Supabase', 'Edge Functions'],
    description:
      'A full-stack AI note-taking app with voice transcription, smart summarisation and semantic search. Built the frontend, database schema and serverless AI endpoints end to end.',
    highlights: ['Auth & secure data', 'AI-powered summaries', 'Cloud sync'],
  },
  {
    title: 'E-Commerce Platform',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    description:
      'An online store with product catalogues, cart and checkout flows, order management and an admin dashboard for inventory and sales.',
    highlights: ['Cart & checkout flow', 'Admin dashboard', 'Secure payments ready'],
  },
  {
    title: 'YouTube Downloader Tool',
    stack: ['Python', 'Node.js', 'CLI'],
    description:
      'A utility that fetches and downloads videos and audio at chosen quality levels, with progress feedback and batch processing.',
    highlights: ['Quality selection', 'Batch downloads', 'Progress feedback'],
  },
  {
    title: 'Automation Bots',
    stack: ['Python', 'APIs', 'Node.js'],
    description:
      'Scheduled bots that automate repetitive workflows — data scraping, message notifications and file processing — saving hours of manual work.',
    highlights: ['Scheduled jobs', 'API integrations', 'Error resilience'],
  },
];

const experience = [
  {
    title: 'Software Engineering Diploma',
    org: 'Software Engineering Program',
    period: 'In Progress',
    points: [
      'Full-stack development: frontend, backend and databases',
      'Data structures, algorithms and software design principles',
      'Team-based agile projects using Git and code reviews',
    ],
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    title: 'Full-Stack Developer (Projects & Freelance)',
    org: 'Self-directed',
    period: 'Ongoing',
    points: [
      'Shipped multiple full-stack web applications from concept to deployment',
      'Built secure REST APIs and integrated third-party services',
      'Practised responsive, accessible UI development',
    ],
    icon: <Briefcase className="w-6 h-6" />,
  },
];

/* ---------------- sections ---------------- */
function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (window.scrollY >= offsetTop - 120 && window.scrollY < offsetTop + offsetHeight - 120) {
            setActive(item.id);
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0f0f]/85 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => go('home')} className="font-semibold tracking-tight text-lg">
          <span className="text-teal-400">{'<'}</span>Takunda Dzowa
          <span className="text-teal-400">{'/>'}</span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`px-5 py-2 rounded-full text-sm transition-colors ${
                active === item.id
                  ? 'text-teal-300 bg-teal-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); go('contact'); }}
          className="hidden md:inline-flex items-center gap-2 text-sm font-medium px-5 py-2 rounded-full
            border border-teal-500/40 text-teal-300 hover:bg-teal-500/10 transition-colors"
        >
          Hire Me <ArrowRight className="w-4 h-4" />
        </a>

        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-slate-300">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0a0f0f]/95 backdrop-blur-md border-t border-white/5 px-6 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-full text-sm ${
                active === item.id ? 'text-teal-300 bg-teal-500/10' : 'text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-grid animate-grid pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-teal-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-slate-800/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-14 items-center w-full">
        <div>
          <p className="text-teal-400 font-mono text-sm mb-4 tracking-wide">
            Hello, I'm
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
            Takunda Dzowa
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gradient mt-3">
            Full-Stack Developer
          </h2>
          <p className="mt-6 text-slate-400 leading-relaxed max-w-lg">
            Software engineering diploma student building complete web applications — from
            responsive React frontends to secure Node.js backends and well-structured databases.
            I turn ideas into working, production-ready products.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-teal-600 hover:bg-teal-500
                text-white font-medium transition-all hover:shadow-lg hover:shadow-teal-900/40"
            >
              View My Work <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/Takunda Dzowa Cv.pdf"
              download
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-slate-700
                text-slate-200 hover:border-teal-500/50 hover:text-teal-300 transition-colors"
            >
              <Download className="w-4 h-4" /> Download CV
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <a href="https://github.com/dzowa008" target="_blank" rel="noreferrer" aria-label="GitHub"
              className="p-2 rounded-lg text-slate-400 hover:text-teal-300 hover:bg-white/5 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"
              className="p-2 rounded-lg text-slate-400 hover:text-teal-300 hover:bg-white/5 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:takundadzowa3@gmail.com" aria-label="Email"
              className="p-2 rounded-lg text-slate-400 hover:text-teal-300 hover:bg-white/5 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="absolute inset-0 bg-teal-500/20 blur-2xl rounded-full" />
            <img
              src={profilePhoto}
              alt="Takunda Dzowa"
              className="relative w-32 h-32 rounded-full object-cover border-2 border-teal-500/40 shadow-lg"
            />
            <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-[#0a0f0f] rounded-full" />
          </div>
          <TechCube />
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center mb-14">
      <p className="text-teal-400 font-mono text-sm mb-2">{kicker}</p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading kicker="// about me" title="Who I Am" />
        </Reveal>
        <div className="grid lg:grid-cols-3 gap-8">
          <Reveal delay={0} className="lg:col-span-2">
            <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-8 h-full">
              <p className="text-slate-300 leading-relaxed">
                I'm a full-stack developer currently completing a Diploma in Software Engineering.
                I enjoy every layer of the stack: designing a clean database schema, wiring up a
                reliable API, and polishing the interface users actually touch.
              </p>
              <p className="text-slate-400 leading-relaxed mt-4">
                My studies have given me strong foundations in software design, algorithms and
                agile teamwork, and I reinforce them by building real projects — like an AI notes
                platform and a task management API. I'm looking for opportunities where I can
                contribute to production systems and keep growing as an engineer.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mt-8">
                {[
                  { label: 'Frontend', value: 'React · TS' },
                  { label: 'Backend', value: 'Node · APIs' },
                  { label: 'Database', value: 'SQL · Supabase' },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl bg-slate-800/40 border border-white/5 p-4">
                    <p className="text-xs uppercase tracking-widest text-teal-400/80">{s.label}</p>
                    <p className="text-slate-200 mt-1">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="perspective-600 h-full">
              <div className="flip-card h-full" tabIndex={0}>
                <div className="flip-inner relative h-full min-h-[260px]">
                  <div className="backface-hidden absolute inset-0 bg-gradient-to-br from-teal-900/40 to-slate-900
                    border border-teal-500/20 rounded-2xl p-8 flex flex-col justify-center">
                    <GraduationCap className="w-12 h-12 text-teal-400 mb-4" />
                    <h3 className="text-xl font-semibold">Diploma in Software Engineering</h3>
                    <p className="text-slate-400 text-sm mt-2">Hover to see focus areas</p>
                  </div>
                  <div className="flip-back backface-hidden absolute inset-0 bg-slate-900 border border-teal-500/20
                    rounded-2xl p-6 flex flex-col justify-center gap-3">
                    {['Full-stack web development', 'Data structures & algorithms', 'Agile team projects', 'Secure application design'].map((t) => (
                      <div key={t} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" /> {t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900/30">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading kicker="// expertise" title="Skills & Technologies" />
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 100}>
              <TiltCard className="bg-slate-900/70 border border-white/5 rounded-2xl p-6 h-full">
                <div className="text-teal-400 mb-4">{group.icon}</div>
                <h3 className="font-semibold text-lg mb-3">{group.title}</h3>
                <ul className="space-y-2 mb-4">
                  {group.skills.map((s) => (
                    <li key={s} className="text-sm text-slate-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500/70" /> {s}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-500 leading-relaxed">{group.blurb}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading kicker="// portfolio" title="Featured Projects" />
        </Reveal>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120}>
              <TiltCard className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <Code2 className="w-5 h-5 text-teal-400/70 shrink-0" />
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.stack.map((t) => (
                    <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-md bg-teal-500/10 text-teal-300 border border-teal-500/20">
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="mt-auto space-y-1.5">
                  {p.highlights.map((h) => (
                    <li key={h} className="text-xs text-slate-500 flex items-center gap-2">
                      <ChevronRight className="w-3 h-3 text-teal-500" /> {h}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-900/30">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading kicker="// journey" title="Education & Experience" />
        </Reveal>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500/50 via-teal-500/20 to-transparent" />
          <div className="space-y-10">
            {experience.map((e, i) => (
              <Reveal key={e.title} delay={i * 120}>
                <div className="relative pl-16">
                  <div className="absolute left-0 top-0 w-12 h-12 rounded-xl bg-slate-900 border border-teal-500/25
                    flex items-center justify-center text-teal-400 shadow-[0_0_24px_rgba(45,212,191,0.12)]">
                    {e.icon}
                  </div>
                  <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="font-semibold text-lg">{e.title}</h3>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-teal-500/10 text-teal-300 border border-teal-500/20">
                        {e.period}
                      </span>
                    </div>
                    <p className="text-sm text-teal-400/80 mb-3">{e.org}</p>
                    <ul className="space-y-1.5">
                      {e.points.map((pt) => (
                        <li key={pt} className="text-sm text-slate-400 flex items-start gap-2">
                          <ChevronRight className="w-3.5 h-3.5 text-teal-500 mt-0.5 shrink-0" /> {pt}
                        </li>
                      ))}
                    </ul>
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

function Contact() {
  const [sent, setSent] = useState(false);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setError('');

    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/contact-form`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          subject: data.get('subject'),
          message: data.get('message'),
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || `Request failed (${response.status})`);
      }

      setSent(true);
      form.reset();
      setTimeout(() => setSent(false), 6000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong — please email me directly at takundadzowa3@gmail.com.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading kicker="// contact" title="Let's Work Together" />
        </Reveal>
        <div className="grid lg:grid-cols-2 gap-12">
          <Reveal>
            <div className="space-y-6">
              <p className="text-slate-400 leading-relaxed">
                I'm open to internships, junior developer roles and freelance projects.
                Whether you have a question or an opportunity, my inbox is always open.
              </p>
              {[
                { icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'takundadzowa3@gmail.com' },
                { icon: <Phone className="w-5 h-5" />, label: 'Phone', value: '+263 78 763 2090' },
                { icon: <MapPin className="w-5 h-5" />, label: 'Location', value: 'Mufaose 14 Murungu, Zimbabwe' },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-900 border border-teal-500/25 flex items-center justify-center text-teal-400">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">{c.label}</p>
                    <p className="text-slate-200">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={handleSubmit} className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <input required name="name" type="text" placeholder="Your name"
                  className="px-4 py-3 rounded-2xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500
                    focus:outline-none focus:border-teal-500/60 transition-colors" />
                <input required name="email" type="email" placeholder="Your email"
                  className="px-4 py-3 rounded-2xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500
                    focus:outline-none focus:border-teal-500/60 transition-colors" />
              </div>
              <input name="subject" type="text" placeholder="Subject"
                className="w-full px-4 py-3 rounded-2xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500
                  focus:outline-none focus:border-teal-500/60 transition-colors" />
              <textarea required name="message" rows={5} placeholder="Your message"
                className="w-full px-4 py-3 rounded-2xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500
                  focus:outline-none focus:border-teal-500/60 transition-colors resize-none" />
              <button type="submit" disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-500
                  disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium transition-all hover:shadow-lg hover:shadow-teal-900/40">
                <Send className="w-4 h-4" /> {sending ? 'Sending…' : 'Send Message'}
              </button>
              {sent && (
                <p className="text-teal-400 text-sm text-center">Thanks for reaching out — I'll get back to you soon.</p>
              )}
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm">
          <span className="text-teal-400 font-mono">{'<'}</span> Takunda Dzowa <span className="text-teal-400 font-mono">{'/>'}</span>
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"
            className="text-slate-500 hover:text-teal-300 transition-colors"><Github className="w-4 h-4" /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"
            className="text-slate-500 hover:text-teal-300 transition-colors"><Linkedin className="w-4 h-4" /></a>
        </div>
        <p className="text-slate-600 text-sm">© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0f0f] text-slate-100 overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
