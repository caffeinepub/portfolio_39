import { useEffect, useRef, useState } from 'react';
import { useSubmitContactForm } from './hooks/useQueries';
import { Github, ExternalLink, Mail, MapPin, ArrowDown, Heart, Menu, X, CheckCircle, Loader2, Send } from 'lucide-react';
import { SiGithub, SiLinkedin, SiX } from 'react-icons/si';

// ─── Data ────────────────────────────────────────────────────────────────────

const SKILLS = [
    'TypeScript', 'React', 'Node.js', 'Python', 'Rust', 'Go',
    'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'GraphQL',
    'Tailwind CSS', 'Next.js', 'Figma', 'CI/CD',
];

const PROJECTS = [
    {
        id: 1,
        title: 'Decentralized Exchange',
        description: 'A high-performance DEX built on the Internet Computer with sub-second finality, supporting token swaps, liquidity pools, and yield farming.',
        tags: ['Motoko', 'React', 'TypeScript', 'ICP'],
        github: 'https://github.com',
        demo: 'https://example.com',
        featured: true,
    },
    {
        id: 2,
        title: 'AI Code Review Bot',
        description: 'An intelligent GitHub bot that performs automated code reviews using LLMs, detecting bugs, security vulnerabilities, and style issues.',
        tags: ['Python', 'FastAPI', 'OpenAI', 'GitHub API'],
        github: 'https://github.com',
        demo: 'https://example.com',
        featured: true,
    },
    {
        id: 3,
        title: 'Real-time Collaboration Suite',
        description: 'A Notion-like collaborative workspace with real-time editing, rich text support, and end-to-end encryption for teams.',
        tags: ['Next.js', 'WebSockets', 'CRDTs', 'PostgreSQL'],
        github: 'https://github.com',
        demo: 'https://example.com',
        featured: false,
    },
    {
        id: 4,
        title: 'Cloud Cost Optimizer',
        description: 'A SaaS tool that analyzes AWS/GCP usage patterns and provides actionable recommendations to reduce cloud spend by up to 40%.',
        tags: ['Go', 'Terraform', 'AWS SDK', 'React'],
        github: 'https://github.com',
        demo: 'https://example.com',
        featured: false,
    },
    {
        id: 5,
        title: 'Open Source Design System',
        description: 'A comprehensive, accessible component library with 80+ components, dark mode support, and full TypeScript coverage.',
        tags: ['React', 'Storybook', 'Radix UI', 'Tailwind'],
        github: 'https://github.com',
        demo: 'https://example.com',
        featured: false,
    },
    {
        id: 6,
        title: 'Blockchain Analytics Dashboard',
        description: 'Real-time analytics platform tracking on-chain metrics, wallet activity, and DeFi protocol health across multiple chains.',
        tags: ['TypeScript', 'Recharts', 'Web3.js', 'Redis'],
        github: 'https://github.com',
        demo: 'https://example.com',
        featured: false,
    },
];

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────

function useScrollReveal() {
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return { ref, visible };
}

// ─── Section Wrapper ──────────────────────────────────────────────────────────

interface RevealSectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

function RevealSection({ children, className = '', id }: RevealSectionProps) {
    const { ref, visible } = useScrollReveal();
    return (
        <section
            ref={ref}
            id={id}
            className={`${visible ? 'section-visible' : 'section-hidden'} ${className}`}
        >
            {children}
        </section>
    );
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact', label: 'Contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = ['home', 'about', 'projects', 'contact'];
            let current = 'home';
            for (const sectionId of sections) {
                const el = document.getElementById(sectionId);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 100) current = sectionId;
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setMobileOpen(false);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-charcoal/95 backdrop-blur-md border-b border-white/5 shadow-lg'
                    : 'bg-transparent'
            }`}
        >
            <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <button
                    onClick={() => scrollTo('home')}
                    className="flex items-center gap-3 group"
                    aria-label="Go to top"
                >
                    <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-gold/40 group-hover:border-gold transition-colors duration-300">
                        <img
                            src="/assets/generated/portfolio-logo.dim_256x256.png"
                            alt="Portfolio Logo"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <span className="font-display font-bold text-lg text-gold hidden sm:block">
                        Alex Morgan
                    </span>
                </button>

                {/* Desktop Nav */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <button
                                onClick={() => scrollTo(link.id)}
                                className={`nav-link text-sm font-medium tracking-wide transition-colors duration-200 pb-0.5 ${
                                    activeSection === link.id
                                        ? 'text-gold active'
                                        : 'text-foreground/70 hover:text-foreground'
                                }`}
                            >
                                {link.label}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <div className="hidden md:flex items-center gap-3">
                    <button
                        onClick={() => scrollTo('contact')}
                        className="btn-gold text-charcoal text-sm font-semibold px-5 py-2 rounded-full"
                    >
                        Hire Me
                    </button>
                </div>

                {/* Mobile toggle */}
                <button
                    className="md:hidden text-foreground/80 hover:text-gold transition-colors"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden bg-charcoal-surface/98 backdrop-blur-md border-b border-white/5">
                    <ul className="flex flex-col px-6 py-4 gap-4">
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <button
                                    onClick={() => scrollTo(link.id)}
                                    className={`text-base font-medium w-full text-left transition-colors ${
                                        activeSection === link.id ? 'text-gold' : 'text-foreground/70'
                                    }`}
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                        <li>
                            <button
                                onClick={() => scrollTo('contact')}
                                className="btn-gold text-charcoal text-sm font-semibold px-5 py-2 rounded-full w-full mt-2"
                            >
                                Hire Me
                            </button>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.png')" }}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-charcoal/75" />
            {/* Radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.78_0.19_68/0.08)_0%,transparent_65%)]" />

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                <div className="animate-fade-in">
                    <span className="inline-block text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-6 border border-gold/30 px-4 py-1.5 rounded-full bg-gold/5">
                        Full-Stack Engineer & Open Source Contributor
                    </span>
                </div>

                <h1 className="animate-fade-in-up animate-delay-100 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
                    <span className="text-foreground">Hi, I'm </span>
                    <span className="text-gradient-gold">Alex Morgan</span>
                </h1>

                <p className="animate-fade-in-up animate-delay-200 text-foreground/70 text-lg sm:text-xl md:text-2xl font-light leading-relaxed mb-10 max-w-2xl mx-auto">
                    I craft elegant, high-performance digital experiences — from scalable backend systems to pixel-perfect interfaces.
                </p>

                <div className="animate-fade-in-up animate-delay-300 flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button
                        onClick={() => scrollTo('projects')}
                        className="btn-gold text-charcoal font-semibold px-8 py-3.5 rounded-full text-base min-w-[160px]"
                    >
                        View My Work
                    </button>
                    <button
                        onClick={() => scrollTo('contact')}
                        className="border border-gold/40 text-gold hover:bg-gold/10 transition-all duration-300 font-semibold px-8 py-3.5 rounded-full text-base min-w-[160px]"
                    >
                        Contact Me
                    </button>
                </div>

                {/* Social links */}
                <div className="animate-fade-in-up animate-delay-400 flex justify-center gap-5 mt-10">
                    {[
                        { icon: SiGithub, href: 'https://github.com', label: 'GitHub' },
                        { icon: SiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                        { icon: SiX, href: 'https://x.com', label: 'X / Twitter' },
                    ].map(({ icon: Icon, href, label }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-foreground/50 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-300"
                        >
                            <Icon size={16} />
                        </a>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <button
                onClick={() => scrollTo('about')}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-foreground/40 hover:text-gold transition-colors animate-bounce"
                aria-label="Scroll down"
            >
                <ArrowDown size={22} />
            </button>
        </section>
    );
}

// ─── About Section ────────────────────────────────────────────────────────────

function AboutSection() {
    return (
        <RevealSection id="about" className="py-24 px-6 bg-charcoal-surface">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Text */}
                    <div>
                        <span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">About Me</span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 mb-6 text-foreground">
                            Passionate about building things that matter
                        </h2>
                        <div className="space-y-4 text-foreground/70 text-base leading-relaxed">
                            <p>
                                I'm a full-stack engineer with 6+ years of experience building products that scale. I specialize in distributed systems, developer tooling, and crafting intuitive user interfaces that delight users.
                            </p>
                            <p>
                                My journey started with a curiosity for how things work under the hood — from compilers to network protocols. Today, I channel that curiosity into building open-source tools and contributing to the developer community.
                            </p>
                            <p>
                                When I'm not coding, you'll find me hiking mountain trails, experimenting with generative art, or mentoring junior developers.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 mt-8">
                            <span className="flex items-center gap-2 text-foreground/60 text-sm">
                                <MapPin size={14} className="text-gold" />
                                San Francisco, CA
                            </span>
                            <span className="flex items-center gap-2 text-foreground/60 text-sm">
                                <Mail size={14} className="text-gold" />
                                alex@example.com
                            </span>
                        </div>
                    </div>

                    {/* Skills */}
                    <div>
                        <h3 className="text-foreground/80 font-semibold text-sm tracking-widest uppercase mb-5">
                            Technologies & Tools
                        </h3>
                        <div className="flex flex-wrap gap-2.5">
                            {SKILLS.map((skill) => (
                                <span key={skill} className="skill-tag text-sm font-medium px-3.5 py-1.5 rounded-full">
                                    {skill}
                                </span>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mt-10">
                            {[
                                { value: '6+', label: 'Years Experience' },
                                { value: '40+', label: 'Projects Shipped' },
                                { value: '12k+', label: 'GitHub Stars' },
                            ].map(({ value, label }) => (
                                <div
                                    key={label}
                                    className="bg-charcoal rounded-xl p-4 border border-white/5 text-center"
                                >
                                    <div className="font-display text-2xl font-bold text-gold">{value}</div>
                                    <div className="text-foreground/50 text-xs mt-1 leading-tight">{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </RevealSection>
    );
}

// ─── Projects Section ─────────────────────────────────────────────────────────

function ProjectCard({ project }: { project: typeof PROJECTS[0] }) {
    return (
        <article className="project-card bg-charcoal-surface rounded-2xl overflow-hidden flex flex-col">
            {/* Card header accent */}
            <div className="h-1 bg-gradient-to-r from-gold/60 via-gold to-gold/60" />

            <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display text-xl font-bold text-foreground">
                        {project.title}
                    </h3>
                    {project.featured && (
                        <span className="text-xs font-semibold text-gold bg-gold/10 border border-gold/20 px-2 py-0.5 rounded-full ml-2 shrink-0">
                            Featured
                        </span>
                    )}
                </div>

                <p className="text-foreground/60 text-sm leading-relaxed flex-1 mb-5">
                    {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs font-medium text-foreground/50 bg-white/5 px-2.5 py-1 rounded-md"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-foreground/60 hover:text-gold transition-colors font-medium"
                    >
                        <Github size={14} />
                        View Code
                    </a>
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-foreground/60 hover:text-gold transition-colors font-medium"
                    >
                        <ExternalLink size={14} />
                        Live Demo
                    </a>
                </div>
            </div>
        </article>
    );
}

function ProjectsSection() {
    return (
        <RevealSection id="projects" className="py-24 px-6 bg-charcoal">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-14">
                    <span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">My Work</span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-foreground">
                        Featured Projects
                    </h2>
                    <p className="text-foreground/60 mt-4 max-w-xl mx-auto text-base">
                        A selection of projects I've built — from open-source tools to production-grade applications.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {PROJECTS.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-gold/30 text-gold hover:bg-gold/10 transition-all duration-300 font-semibold px-7 py-3 rounded-full text-sm"
                    >
                        <SiGithub size={16} />
                        View All on GitHub
                    </a>
                </div>
            </div>
        </RevealSection>
    );
}

// ─── Contact Section ──────────────────────────────────────────────────────────

function ContactSection() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const submitMutation = useSubmitContactForm();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !message.trim()) return;

        try {
            await submitMutation.mutateAsync({ name, email, message });
            setSubmitted(true);
            setName('');
            setEmail('');
            setMessage('');
        } catch {
            // error handled via mutation state
        }
    };

    return (
        <RevealSection id="contact" className="py-24 px-6 bg-charcoal-surface">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-14">
                    <span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">Get In Touch</span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-foreground">
                        Let's Work Together
                    </h2>
                    <p className="text-foreground/60 mt-4 max-w-xl mx-auto text-base">
                        Have a project in mind or just want to say hello? I'd love to hear from you.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-start max-w-4xl mx-auto">
                    {/* Contact info */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="font-semibold text-foreground mb-4 text-lg">Contact Information</h3>
                            <div className="space-y-4">
                                {[
                                    { icon: Mail, label: 'Email', value: 'alex@example.com' },
                                    { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
                                ].map(({ icon: Icon, label, value }) => (
                                    <div key={label} className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                                            <Icon size={16} className="text-gold" />
                                        </div>
                                        <div>
                                            <div className="text-foreground/40 text-xs uppercase tracking-wider">{label}</div>
                                            <div className="text-foreground/80 text-sm font-medium">{value}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Follow Me</h3>
                            <div className="flex gap-3">
                                {[
                                    { icon: SiGithub, href: 'https://github.com', label: 'GitHub' },
                                    { icon: SiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                                    { icon: SiX, href: 'https://x.com', label: 'X' },
                                ].map(({ icon: Icon, href, label }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-foreground/50 hover:text-gold hover:border-gold/40 hover:bg-gold/5 transition-all duration-300"
                                    >
                                        <Icon size={16} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-charcoal rounded-2xl p-8 border border-white/5">
                        {submitted ? (
                            <div className="flex flex-col items-center justify-center py-8 text-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center animate-pulse-gold">
                                    <CheckCircle size={28} className="text-gold" />
                                </div>
                                <h3 className="font-display text-xl font-bold text-foreground">Message Sent!</h3>
                                <p className="text-foreground/60 text-sm max-w-xs">
                                    Thanks for reaching out. I'll get back to you within 24 hours.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="text-gold text-sm hover:underline mt-2"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label htmlFor="name" className="block text-foreground/70 text-sm font-medium mb-1.5">
                                        Your Name
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="John Doe"
                                        required
                                        className="input-gold w-full bg-charcoal-surface border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 text-sm transition-all duration-200"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-foreground/70 text-sm font-medium mb-1.5">
                                        Email Address
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="john@example.com"
                                        required
                                        className="input-gold w-full bg-charcoal-surface border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 text-sm transition-all duration-200"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-foreground/70 text-sm font-medium mb-1.5">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Tell me about your project..."
                                        required
                                        rows={5}
                                        className="input-gold w-full bg-charcoal-surface border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 text-sm transition-all duration-200 resize-none"
                                    />
                                </div>

                                {submitMutation.isError && (
                                    <p className="text-destructive text-sm">
                                        Something went wrong. Please try again.
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={submitMutation.isPending || !name.trim() || !email.trim() || !message.trim()}
                                    className="btn-gold w-full text-charcoal font-semibold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                                >
                                    {submitMutation.isPending ? (
                                        <>
                                            <Loader2 size={16} className="animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={16} />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </RevealSection>
    );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
    const year = new Date().getFullYear();
    const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'portfolio');

    return (
        <footer className="bg-charcoal border-t border-white/5 py-10 px-6">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-foreground/40 text-sm">
                    <span className="font-display font-bold text-gold">Alex Morgan</span>
                    <span>·</span>
                    <span>© {year} All rights reserved</span>
                </div>

                <div className="flex items-center gap-1.5 text-foreground/40 text-sm">
                    <span>Built with</span>
                    <Heart size={13} className="text-gold fill-gold" />
                    <span>using</span>
                    <a
                        href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold hover:text-gold-light transition-colors font-medium"
                    >
                        caffeine.ai
                    </a>
                </div>
            </div>
        </footer>
    );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
    // Force dark mode
    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    return (
        <div className="min-h-screen bg-charcoal text-foreground">
            <Navbar />
            <main>
                <HeroSection />
                <AboutSection />
                <ProjectsSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
}
