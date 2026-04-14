import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Battery,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Cpu,
  Database,
  HardDrive,
  Headphones,
  Lock,
  Network,
  Package,
  Quote,
  Server,
  Shield,
  Star,
  Ticket,
  TrendingUp,
  Users,
  Wifi,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Headphones,
    title: "Shared IT Support",
    desc: "Enterprise-level IT support for SMEs and startups without dedicated IT teams.",
  },
  {
    icon: Server,
    title: "IT Service Management",
    desc: "ITSM strategy, ITIL process development, tools implementation and operations.",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    desc: "Cloud consulting, virtualization, data center strategy and managed cloud services.",
  },
  {
    icon: Network,
    title: "Remote Infrastructure",
    desc: "24×7 support (L1–L4), patching, upgrades and preventive maintenance.",
  },
];

const methodologyItems = [
  {
    icon: Ticket,
    label: "Ticketing System",
    desc: "Incident & service request handling",
  },
  {
    icon: Shield,
    label: "Security Policy",
    desc: "UTM, network & endpoint protection",
  },
  {
    icon: Database,
    label: "Backup Strategy",
    desc: "Data backup and restore procedures",
  },
  {
    icon: BookOpen,
    label: "Documentation",
    desc: "SOPs and operational checklists",
  },
  {
    icon: Users,
    label: "Vendor Coordination",
    desc: "Vendor management & escalations",
  },
  {
    icon: Package,
    label: "Asset Management",
    desc: "Infrastructure audit & lifecycle",
  },
];

const solutionCategories = [
  { icon: Cpu, label: "Compute", items: "Laptops, Desktops, Servers, Rentals" },
  {
    icon: HardDrive,
    label: "Storage",
    items: "NAS, SAN, Tape, Backup Software",
  },
  {
    icon: Wifi,
    label: "Network & Security",
    items: "Switches, Routers, UTM, Endpoints",
  },
  { icon: Battery, label: "Power Solutions", items: "Online UPS Systems" },
  { icon: Cloud, label: "Cloud", items: "AWS, Microsoft Azure, Sophos" },
  { icon: Zap, label: "Hyperconverged", items: "Nutanix HCI Platforms" },
];

const testimonials = [
  {
    name: "Prashanth Karanth",
    role: "Chartered Accountant",
    initials: "PK",
    stars: 5,
    quote:
      "Zavasi has been instrumental in securing our financial data infrastructure. Their proactive support model means we never worry about IT downtime during critical audit periods. The team's expertise in cybersecurity is genuinely enterprise-class.",
  },
  {
    name: "Sushma DN",
    role: "Founder, IasySolutions",
    initials: "SD",
    stars: 5,
    quote:
      "As a growing startup, having Zavasi as our IT partner gave us enterprise-level capabilities without the overhead. Their response times are exceptional and the team is incredibly knowledgeable. I'd recommend them to any SMB serious about IT security.",
  },
];

const directors = [
  {
    initials: "NK",
    name: "Nithin KV",
    title: "Director",
    company: "Zavasi Technologies Private Limited",
    icon: TrendingUp,
    bio: "Leads IT strategy vision and infrastructure innovation, driving enterprise transformation across diverse client verticals.",
    gradient: "from-cyan-400 via-cyan-500 to-cyan-600",
    delay: 0,
  },
  {
    initials: "DK",
    name: "Dilip Kumar",
    title: "Director",
    company: "Zavasi Technologies Private Limited",
    icon: Briefcase,
    bio: "Drives operations excellence and builds lasting client relationships through deep technical expertise and leadership.",
    gradient: "from-cyan-500 via-cyan-600 to-blue-600",
    delay: 0.15,
  },
];

const stats = [
  { value: "100+", label: "Clients Served" },
  { value: "24×7", label: "Support Coverage" },
  { value: "5+", label: "Years Experience" },
  { value: "99.9%", label: "Uptime SLA" },
];

// Particle positions (deterministic to avoid layout shift)
const particles = [
  {
    top: "18%",
    left: "8%",
    size: "w-1.5 h-1.5",
    delay: "0s",
    duration: "3.2s",
    animName: "float-particle",
  },
  {
    top: "35%",
    left: "92%",
    size: "w-1 h-1",
    delay: "0.8s",
    duration: "4.1s",
    animName: "float-particle-slow",
  },
  {
    top: "72%",
    left: "5%",
    size: "w-1 h-1",
    delay: "1.4s",
    duration: "3.7s",
    animName: "float-particle",
  },
  {
    top: "55%",
    left: "88%",
    size: "w-1.5 h-1.5",
    delay: "0.3s",
    duration: "5.0s",
    animName: "float-particle-slow",
  },
  {
    top: "25%",
    left: "55%",
    size: "w-0.5 h-0.5",
    delay: "2.0s",
    duration: "2.8s",
    animName: "float-particle",
  },
  {
    top: "80%",
    left: "75%",
    size: "w-1 h-1",
    delay: "1.1s",
    duration: "4.5s",
    animName: "float-particle-slow",
  },
  {
    top: "12%",
    left: "72%",
    size: "w-0.5 h-0.5",
    delay: "0.5s",
    duration: "3.5s",
    animName: "float-particle",
  },
  {
    top: "60%",
    left: "20%",
    size: "w-1 h-1",
    delay: "1.8s",
    duration: "4.2s",
    animName: "float-particle-slow",
  },
];

function FadeSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}) {
  const variants = {
    up: { opacity: 0, y: 32 },
    down: { opacity: 0, y: -32 },
    left: { opacity: 0, x: -32 },
    right: { opacity: 0, x: 32 },
  };
  return (
    <motion.div
      initial={variants[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-3">
      <span className="w-4 h-px bg-cyan-500/60" />
      {children}
      <span className="w-4 h-px bg-cyan-500/60" />
    </span>
  );
}

export default function Home() {
  return (
    <div className="bg-background">
      {/* ── Hero ── */}
      <section className="data-flow-bg relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Hero background image layer */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 z-0"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-cyber-grid.dim_1400x800.jpg')",
          }}
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.06_0_0)]/85 via-[oklch(0.08_0.02_270)]/65 to-background z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.06_0_0)]/50 via-transparent to-[oklch(0.06_0_0)]/50 z-[1]" />

        {/* Animated accent line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-cyan-500/25 to-transparent z-[2]" />

        {/* Floating particle accents */}
        {particles.map((p) => (
          <div
            key={`${p.top}-${p.left}`}
            className={`particle-accent ${p.size} z-[2]`}
            style={{
              top: p.top,
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              animationName: p.animName,
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
            }}
          />
        ))}

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-cyan-500/30 text-cyan-400 text-xs font-medium mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Trusted IT Infrastructure Partner · Bangalore, India
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.08] mb-6 tracking-tight"
          >
            Enterprise IT Support
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-400 to-cyan-200 mt-1">
              at SMB Pricing
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-lg sm:text-xl text-white/80 font-medium leading-relaxed mb-3 max-w-2xl mx-auto"
          >
            Get a{" "}
            <span className="text-cyan-400">FREE Network Security Audit</span>{" "}
            for Your Organization
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-base text-white/50 max-w-xl mx-auto mb-10"
          >
            Comprehensive Managed IT &amp; Cybersecurity solutions tailored for
            scalability, resilience, and growth — delivered at enterprise
            standards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="btn-shimmer inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-bold text-slate-900 animate-shimmer"
              data-ocid="hero-cta-audit"
            >
              Get Free Audit
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="btn-glow-pulse inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-slate-900"
              data-ocid="hero-cta-services"
            >
              Explore Services
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Hero trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="mt-10 flex items-center justify-center gap-6 text-white/35 text-xs"
          >
            {["ISO-Ready SOPs", "ITIL-Aligned", "24×7 NOC", "Multi-Vendor"].map(
              (tag) => (
                <span key={tag} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-cyan-500/60" />
                  {tag}
                </span>
              ),
            )}
          </motion.div>
        </div>

        {/* Bottom fade to background */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[3]" />
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-[oklch(0.10_0.02_270)] border-y border-white/8 py-10 relative overflow-hidden">
        {/* Neon scan line accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 relative">
            {/* Vertical dividers */}
            <div className="hidden md:block absolute inset-y-0 left-1/4 w-px bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent" />
            <div className="hidden md:block absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent" />
            <div className="hidden md:block absolute inset-y-0 left-3/4 w-px bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent" />

            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center px-6 py-2 group"
              >
                <div
                  className="text-3xl lg:text-5xl font-display font-black tabular-nums"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.78 0.18 270) 0%, oklch(0.65 0.22 270) 50%, oklch(0.55 0.20 280) 100%)",
                    backgroundSize: "200% auto",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    animation: "stat-shine 4s linear infinite",
                    animationDelay: `${i * 0.5}s`,
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1.5 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Preview ── */}
      <section className="bg-background py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <FadeSection direction="left">
              <SectionLabel>About Zavasi</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-5 leading-tight">
                Your Trusted IT Partner
                <br />
                in Bangalore
              </h2>
              <p className="text-white/70 leading-relaxed mb-4">
                Zavasi Technologies Private Limited is an IT Infrastructure and
                Cybersecurity service provider headquartered in Sheshadripuram,
                Bangalore. We deliver enterprise-grade IT support, security, and
                infrastructure management tailored for SMBs and growing
                enterprises across India.
              </p>
              <p className="text-white/50 leading-relaxed mb-8 text-sm">
                From proactive threat defense to seamless cloud migration and
                24×7 remote support — we ensure your business operations run
                securely, reliably, and efficiently every day of the year.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  "ITIL-Aligned",
                  "ISO-Ready SOPs",
                  "Multi-Vendor",
                  "24×7 NOC",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:text-cyan-300 transition-colors group"
                data-ocid="about-learn-more"
              >
                Learn about our services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeSection>

            <FadeSection direction="right" delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Shield, label: "Security-First Policy" },
                  { icon: Database, label: "Data Backup & Recovery" },
                  { icon: Lock, label: "Endpoint Protection" },
                  { icon: CheckCircle2, label: "SOPs & Documentation" },
                ].map((p) => (
                  <div
                    key={p.label}
                    className="card-glass group hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-3 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 transition-all duration-300">
                      <p.icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <span className="text-sm font-medium text-white/90">
                      {p.label}
                    </span>
                  </div>
                ))}
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── Services Overview ── */}
      <section className="bg-[oklch(0.10_0.02_270)] py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <FadeSection>
              <SectionLabel>What We Do</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mt-1">
                Core Service Offerings
              </h2>
              <p className="text-white/50 max-w-lg mx-auto mt-3 text-sm">
                Four pillars of enterprise IT — delivered with precision and
                24×7 accountability.
              </p>
            </FadeSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card-glass group cursor-pointer hover:border-cyan-500/40 hover:-translate-y-1.5 flex flex-col"
                data-ocid={`service-card-${i}`}
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:border-cyan-400/50 group-hover:bg-cyan-500/20 transition-all duration-300">
                  <svc.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-white font-semibold mb-2 group-hover:text-cyan-300 transition-colors leading-snug">
                  {svc.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                  {svc.desc}
                </p>
                <Link
                  to="/services"
                  className="text-cyan-400/70 text-sm inline-flex items-center gap-1 group-hover:text-cyan-400 transition-colors mt-auto"
                >
                  Learn More <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg font-semibold text-white bg-white/6 border border-white/18 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-200"
              data-ocid="services-view-all"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Methodology Preview ── */}
      <section className="bg-background py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <FadeSection>
              <SectionLabel>Our Process</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mt-1">
                Structured Methodology for Reliable IT
              </h2>
              <p className="text-white/50 max-w-lg mx-auto mt-3 text-sm">
                Our six-pillar methodology ensures every client environment is
                secure, documented, and resilient — from day one.
              </p>
            </FadeSection>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {methodologyItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="card-glass text-center group hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 p-4"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 transition-all duration-300">
                  <item.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="text-sm font-semibold text-white/90 mb-1">
                  {item.label}
                </div>
                <div className="text-xs text-muted-foreground leading-snug">
                  {item.desc}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/methodology"
              className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:text-cyan-300 transition-colors group"
              data-ocid="methodology-learn-more"
            >
              Explore our full methodology
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── IT Solutions Preview ── */}
      <section className="bg-[oklch(0.10_0.02_270)] py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <FadeSection>
              <SectionLabel>IT Solutions</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mt-1">
                End-to-End Technology Procurement
              </h2>
              <p className="text-white/50 max-w-lg mx-auto mt-3 text-sm">
                From compute and storage to cloud and hyperconverged — we
                source, deploy, and manage the full technology stack for your
                business.
              </p>
            </FadeSection>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {solutionCategories.map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link
                  to="/solutions"
                  className="card-glass group flex items-start gap-4 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 block"
                  data-ocid={`solution-tile-${i}`}
                >
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 group-hover:border-cyan-400/50 transition-all duration-300">
                    <cat.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-white font-semibold mb-1 group-hover:text-cyan-300 transition-colors text-sm">
                      {cat.label}
                    </div>
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      {cat.items}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg font-semibold text-white bg-white/6 border border-white/18 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-200"
              data-ocid="solutions-view-all"
            >
              View All IT Solutions <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-background py-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-14">
            <FadeSection>
              <SectionLabel>Client Stories</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mt-1">
                Trusted by Professionals
              </h2>
              <p className="text-white/50 max-w-md mx-auto mt-3 text-sm">
                Real feedback from business owners and professionals who rely on
                Zavasi every day.
              </p>
            </FadeSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="card-glass relative flex flex-col hover:border-cyan-500/30 transition-all duration-300"
                data-ocid={`testimonial-${i}`}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }, (_, si) => `star-${si}`).map(
                    (key) => (
                      <Star
                        key={key}
                        className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400"
                      />
                    ),
                  )}
                </div>
                <Quote className="w-7 h-7 text-cyan-500/25 mb-3 -scale-x-100" />
                <p className="text-white/70 text-sm leading-relaxed mb-6 flex-1 italic">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/30 to-cyan-600/10 border border-cyan-500/30 flex items-center justify-center text-cyan-300 font-bold text-sm shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">
                      {t.name}
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership Section ── */}
      <section className="bg-[oklch(0.10_0.02_270)] py-24 px-4 sm:px-6 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,oklch(0.65_0.22_270/0.04),transparent)] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-14">
            <FadeSection>
              <SectionLabel>Our Team</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mt-1">
                Meet Our Leadership
              </h2>
              <p className="text-cyan-400/80 text-sm font-medium mt-3 max-w-sm mx-auto">
                Experienced directors guiding Zavasi's vision and client success
              </p>
            </FadeSection>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {directors.map((dir, i) => (
              <motion.div
                key={dir.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: dir.delay, duration: 0.65 }}
                className="card-leader"
                data-ocid={`director-card-${i}`}
              >
                {/* Avatar with animated cyan glow */}
                <div className="relative">
                  <div
                    className="leader-avatar text-2xl"
                    aria-label={`${dir.name} - initials avatar`}
                  >
                    {dir.initials}
                  </div>
                  {/* Outer orbit ring */}
                  <div
                    className="absolute -inset-2 rounded-full border border-cyan-500/10 animate-pulse"
                    style={{
                      animationDuration: "3s",
                      animationDelay: `${i * 0.5}s`,
                    }}
                  />
                </div>

                {/* Name & title */}
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {dir.name}
                  </h3>
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-cyan-400 text-sm font-semibold tracking-wide">
                      {dir.title}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {dir.company}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

                {/* Bio */}
                <p className="text-white/60 text-sm leading-relaxed text-center max-w-[22ch] mx-auto">
                  {dir.bio}
                </p>

                {/* Expertise icon badge */}
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/8 border border-cyan-500/15 text-cyan-400/70 text-xs font-medium">
                  <dir.icon className="w-3.5 h-3.5" />
                  {i === 0 ? "Strategy & Innovation" : "Operations & Delivery"}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <section className="bg-background py-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

        <div className="max-w-3xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-cyan-400" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              Ready to Secure Your Infrastructure?
            </h2>
            <p className="text-white/55 mb-8 max-w-md mx-auto leading-relaxed">
              Book a free, no-obligation network security audit with our
              experts. Discover vulnerabilities before attackers do — and fix
              them fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="btn-shimmer inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-bold text-slate-900 animate-shimmer"
                data-ocid="contact-cta-bottom"
              >
                Get Your Free Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-white bg-white/6 border border-white/20 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-200"
                data-ocid="contact-cta-phone"
              >
                Call +91 9880040554
              </Link>
            </div>
            <p className="text-white/30 text-xs mt-5">
              No commitment required · Results delivered within 48 hours
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
