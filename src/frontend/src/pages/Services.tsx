import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Cloud,
  Database,
  Layers,
  Lock,
  Server,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import { motion, useAnimationFrame } from "motion/react";
import { useRef, useState } from "react";

/* ─── Data ─── */
const services = [
  {
    icon: Users,
    title: "Shared Support",
    headline: "Your dedicated IT department — without the overhead",
    desc: "Enterprise-level IT support tailored for SMEs and startups that lack a dedicated in-house IT team. We absorb helpdesk, incident management, and infrastructure oversight so your team stays focused on core business goals.",
    features: [
      "Multi-tier support (L1–L4)",
      "Incident & change management",
      "SLA-driven response times",
      "Regular IT health reports",
    ],
    tag: "Most Popular",
  },
  {
    icon: Layers,
    title: "IT Service Management",
    headline: "ITIL-aligned processes, measurable outcomes",
    desc: "We design, implement, and operate ITSM frameworks aligned with ITIL best practices. From defining service catalogs to tooling rollout and daily operations — we bring structure, visibility, and accountability to your IT function.",
    features: [
      "ITIL process development",
      "ITSM tooling implementation",
      "Service catalog design",
      "KPI & performance tracking",
    ],
    tag: null,
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    headline: "Scalable cloud architecture for growth-ready businesses",
    desc: "Cloud readiness assessments, full migrations, virtualization strategy, and ongoing multi-cloud management — all designed to maximize performance and minimize cost. We specialize in AWS, Microsoft Azure, and hybrid cloud environments.",
    features: [
      "Cloud readiness assessment",
      "Virtualization & data center strategy",
      "Hybrid cloud management",
      "Cost optimization & governance",
    ],
    tag: null,
  },
  {
    icon: Server,
    title: "Remote Infrastructure",
    headline: "24×7 proactive monitoring & maintenance",
    desc: "Our NOC team provides round-the-clock monitoring, patching, and maintenance across your entire IT estate. We detect and resolve issues before they impact your operations — ensuring uptime, performance, and business continuity.",
    features: [
      "24×7 NOC monitoring",
      "Patch & vulnerability management",
      "Scheduled maintenance windows",
      "Capacity planning & upgrades",
    ],
    tag: null,
  },
];

const differentiators = [
  {
    icon: Award,
    title: "Enterprise Expertise at SMB Pricing",
    desc: "We deliver enterprise-grade IT and cybersecurity capabilities at a price point that growing businesses can actually afford. No compromise on quality — just smarter delivery.",
  },
  {
    icon: Clock,
    title: "24×7 Proactive Support",
    desc: "Our team monitors, responds, and resolves around the clock. Proactive issue detection means fewer outages and less business disruption — before you even know there's a problem.",
  },
  {
    icon: Zap,
    title: "ITIL-Aligned Processes",
    desc: "Every engagement follows structured ITIL methodologies with documented SOPs, accountability chains, and measurable SLAs — ensuring consistent, auditable service delivery.",
  },
];

const stats = [
  { value: "500+", label: "Clients Served", icon: Users },
  { value: "99.9%", label: "Uptime Guaranteed", icon: Shield },
  { value: "24/7", label: "Expert Support", icon: Clock },
  { value: "10+", label: "Years Experience", icon: Award },
];

const hexNodes = [
  { cx: 120, cy: 100, id: "n1" },
  { cx: 380, cy: 200, id: "n2" },
  { cx: 650, cy: 120, id: "n3" },
  { cx: 850, cy: 250, id: "n4" },
  { cx: 200, cy: 320, id: "n5" },
  { cx: 500, cy: 300, id: "n6" },
];

const particleDots = [
  { left: "15%", top: "30%", pid: "p1" },
  { left: "25%", top: "70%", pid: "p2" },
  { left: "70%", top: "20%", pid: "p3" },
  { left: "80%", top: "60%", pid: "p4" },
  { left: "45%", top: "85%", pid: "p5" },
];

/* ─── Floating Icon ─── */
function FloatingIcon({
  icon: Icon,
  x,
  y,
  size = 20,
  delay = 0,
}: {
  icon: typeof Shield;
  x: string;
  y: string;
  size?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{ y: [0, -14, 0], opacity: [0.3, 0.7, 0.3] }}
      transition={{
        duration: 4 + delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
        delay,
      }}
    >
      <div
        className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 flex items-center justify-center"
        style={{ width: size + 12, height: size + 12 }}
      >
        <Icon style={{ width: size, height: size }} className="text-cyan-400" />
      </div>
    </motion.div>
  );
}

/* ─── Cyber Lock Decoration ─── */
function CyberLock() {
  return (
    <motion.div
      className="relative flex items-center justify-center select-none"
      animate={{ rotate: [0, 1, -1, 0] }}
      transition={{
        duration: 8,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      {/* Outer ring glow */}
      <motion.div
        className="absolute rounded-full border border-cyan-500/30"
        style={{ width: 300, height: 300 }}
        animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute rounded-full border border-cyan-400/15"
        style={{ width: 370, height: 370 }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      {/* Hero image */}
      <motion.img
        src="/assets/generated/cyber-lock-hero-transparent.dim_600x600.png"
        alt="Futuristic cybersecurity shield illustration"
        className="relative w-64 h-64 sm:w-72 sm:h-72 drop-shadow-2xl"
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{
          filter:
            "drop-shadow(0 0 20px oklch(0.65 0.22 200 / 0.5)) drop-shadow(0 0 60px oklch(0.65 0.22 200 / 0.2))",
        }}
      />

      {/* Orbiting dot wrapper */}
      <motion.div
        className="absolute"
        style={{ top: "50%", left: "50%", width: 0, height: 0 }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 6,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        <div
          className="absolute w-2.5 h-2.5 rounded-full bg-cyan-400"
          style={{
            boxShadow: "0 0 10px oklch(0.65 0.22 200 / 0.9)",
            transform: "translate(-50%, -50%) translateX(140px)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ─── Animated Data Stream SVG ─── */
function DataStreamSVG() {
  const _ref = useRef<SVGSVGElement>(null);
  const [offset, setOffset] = useState(0);

  useAnimationFrame((t) => {
    setOffset((t / 30) % 200);
  });

  return (
    <svg
      ref={_ref}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
      role="presentation"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <title>Data stream background decoration</title>
      <defs>
        <linearGradient id="streamGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.65 0.22 200)" stopOpacity="0" />
          <stop
            offset="50%"
            stopColor="oklch(0.65 0.22 200)"
            stopOpacity="0.6"
          />
          <stop
            offset="100%"
            stopColor="oklch(0.65 0.22 200)"
            stopOpacity="0"
          />
        </linearGradient>
        <linearGradient id="streamGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.55 0.2 260)" stopOpacity="0" />
          <stop
            offset="50%"
            stopColor="oklch(0.55 0.2 260)"
            stopOpacity="0.5"
          />
          <stop offset="100%" stopColor="oklch(0.55 0.2 260)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Data stream paths */}
      <path
        d="M -50 150 Q 200 80 450 200 T 950 130"
        stroke="url(#streamGrad1)"
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="8 12"
        strokeDashoffset={-offset}
      />
      <path
        d="M -30 300 Q 300 220 550 350 T 1000 280"
        stroke="url(#streamGrad1)"
        strokeWidth="1"
        fill="none"
        strokeDasharray="5 15"
        strokeDashoffset={-offset * 0.7}
        opacity="0.6"
      />
      <path
        d="M 1050 100 Q 750 200 500 100 T -50 200"
        stroke="url(#streamGrad2)"
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="10 8"
        strokeDashoffset={offset}
      />
      <path
        d="M 1020 380 Q 700 280 400 380 T -80 300"
        stroke="url(#streamGrad2)"
        strokeWidth="1"
        fill="none"
        strokeDasharray="6 14"
        strokeDashoffset={offset * 0.8}
        opacity="0.5"
      />

      {/* Glowing hex nodes */}
      {hexNodes.map((node, i) => (
        <motion.circle
          key={node.id}
          cx={node.cx}
          cy={node.cy}
          r={3}
          fill="oklch(0.65 0.22 200)"
          opacity={0}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

/* ─── Stats Strip ─── */
function StatsStrip() {
  return (
    <section className="relative py-10 overflow-hidden border-y border-cyan-500/15">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, oklch(0.65 0.22 200 / 0.04) 50%, transparent 100%)",
        }}
      />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-2 relative"
              data-ocid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {/* Glowing separator */}
              {i > 0 && (
                <div
                  className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent, oklch(0.65 0.22 200 / 0.4), transparent)",
                  }}
                />
              )}

              <motion.div
                className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-1"
                animate={{
                  boxShadow: [
                    "0 0 0px oklch(0.65 0.22 200 / 0)",
                    "0 0 14px oklch(0.65 0.22 200 / 0.4)",
                    "0 0 0px oklch(0.65 0.22 200 / 0)",
                  ],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.4,
                }}
              >
                <stat.icon className="w-5 h-5 text-cyan-400" />
              </motion.div>

              <span
                className="text-3xl font-display font-bold"
                style={{
                  color: "oklch(0.75 0.2 200)",
                  textShadow: "0 0 20px oklch(0.65 0.22 200 / 0.6)",
                }}
              >
                {stat.value}
              </span>
              <span className="text-xs font-medium text-foreground/50 uppercase tracking-widest">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Page ─── */
export default function Services() {
  return (
    <div className="bg-background min-h-screen">
      {/* ── Hero ── */}
      <section className="data-flow-bg relative overflow-hidden border-b border-white/10 pt-24 pb-24 px-4 sm:px-6">
        <DataStreamSVG />

        {/* Grid overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.65 0.22 200 / 0.04) 1px, transparent 1px), linear-gradient(90deg, oklch(0.65 0.22 200 / 0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Radial glow */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/4 w-[700px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(0.65 0.22 200 / 0.1) 0%, transparent 70%)",
          }}
        />

        {/* Floating icons */}
        <FloatingIcon icon={Shield} x="5%" y="20%" size={18} delay={0} />
        <FloatingIcon icon={Lock} x="8%" y="65%" size={16} delay={1.5} />
        <FloatingIcon icon={Zap} x="3%" y="45%" size={14} delay={0.8} />
        <FloatingIcon icon={Database} x="92%" y="30%" size={16} delay={1.2} />
        <FloatingIcon icon={Shield} x="88%" y="70%" size={18} delay={0.3} />
        <FloatingIcon icon={Lock} x="95%" y="55%" size={14} delay={2} />

        {/* Particle accent dots */}
        {particleDots.map((pos, i) => (
          <motion.div
            key={pos.pid}
            className="particle-accent"
            style={{ left: pos.left, top: pos.top }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.6,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Content: text left + cyber lock right */}
        <div className="relative max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            {/* Text */}
            <motion.div
              className="flex-1 text-center lg:text-left"
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <motion.span
                className="inline-block text-cyan-400 text-xs font-semibold uppercase tracking-[0.2em] mb-5 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10"
                animate={{
                  boxShadow: [
                    "0 0 0px oklch(0.65 0.22 200 / 0)",
                    "0 0 12px oklch(0.65 0.22 200 / 0.4)",
                    "0 0 0px oklch(0.65 0.22 200 / 0)",
                  ],
                }}
                transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
              >
                What We Offer
              </motion.span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
                Managed IT &{" "}
                <span
                  className="relative"
                  style={{
                    color: "oklch(0.75 0.2 200)",
                    textShadow: "0 0 30px oklch(0.65 0.22 200 / 0.5)",
                  }}
                >
                  Cybersecurity
                  <motion.span
                    className="absolute bottom-0 left-0 h-px w-full"
                    style={{ background: "oklch(0.65 0.22 200 / 0.8)" }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                </span>{" "}
                Services
              </h1>

              <p className="text-foreground/60 text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
                Comprehensive managed IT and cybersecurity services designed to
                give your organization enterprise capabilities — without the
                enterprise price tag.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/contact"
                  className="btn-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-semibold text-slate-900"
                  data-ocid="hero-cta-primary"
                >
                  Get Free Audit <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/methodology"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-semibold text-cyan-400 border border-cyan-500/40 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
                  data-ocid="hero-cta-secondary"
                >
                  Our Methodology
                </Link>
              </div>
            </motion.div>

            {/* Cyber lock — desktop only */}
            <motion.div
              className="hidden lg:flex flex-shrink-0 items-center justify-center w-80 h-80"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <CyberLock />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <StatsStrip />

      {/* ── Service Cards 2×2 Grid ── */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-[0.2em] mb-3 block">
              Core Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              Service Portfolio
            </h2>
            <p className="text-foreground/50 max-w-lg mx-auto text-sm sm:text-base">
              Four pillars of managed IT excellence — tailored to your scale.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.4, 0, 0.2, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col gap-5 rounded-xl p-6 transition-all duration-300 overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.12 0.02 270 / 0.95), oklch(0.09 0.01 270 / 0.9))",
                  border: "1px solid oklch(0.22 0.02 270 / 0.6)",
                }}
                data-ocid={`service-card-${svc.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {/* Animated border glow on hover */}
                <div
                  className="absolute inset-0 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    boxShadow:
                      "inset 0 0 0 1px oklch(0.65 0.22 200 / 0.5), 0 0 30px oklch(0.65 0.22 200 / 0.1)",
                  }}
                />

                {/* Top gradient accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, oklch(0.65 0.22 200 / 0.8), transparent)",
                  }}
                />

                {/* Badge */}
                {svc.tag && (
                  <span className="absolute top-5 right-5 px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                    {svc.tag}
                  </span>
                )}

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:border-cyan-500/60 group-hover:bg-cyan-500/20 group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all duration-300">
                  <svc.icon className="w-7 h-7 text-cyan-400" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h2 className="text-white font-display font-bold text-xl mb-1">
                    {svc.title}
                  </h2>
                  <p className="text-cyan-400/80 text-sm font-medium mb-3">
                    {svc.headline}
                  </p>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    {svc.desc}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-2 pt-3 border-t border-white/8">
                  {svc.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2.5 text-sm text-foreground/70"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Zavasi? ── */}
      <section
        className="border-y border-white/10 py-20 px-4 sm:px-6 relative overflow-hidden"
        style={{ background: "oklch(0.09 0.025 260)" }}
      >
        {/* Background hex grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.65 0.22 200 / 0.03) 1px, transparent 1px), linear-gradient(90deg, oklch(0.65 0.22 200 / 0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-[0.2em] mb-3 block">
              Our Differentiators
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              Why Zavasi?
            </h2>
            <p className="text-foreground/55 max-w-xl mx-auto text-sm sm:text-base">
              We combine enterprise-grade methodology with the agility and
              cost-efficiency your business actually needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {differentiators.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="relative flex flex-col items-start gap-4 rounded-xl p-6 overflow-hidden transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(145deg, oklch(0.12 0.03 270 / 0.9), oklch(0.1 0.02 270 / 0.85))",
                  border: "1px solid oklch(0.25 0.04 270 / 0.5)",
                }}
                data-ocid={`differentiator-${d.title.toLowerCase().replace(/\s+/g, "-").slice(0, 20)}`}
              >
                {/* Gradient bg accent */}
                <div
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.22 200 / 0.08) 0%, transparent 60%)",
                  }}
                />

                {/* Top edge gradient */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, oklch(0.65 0.22 200 / 0.5) 50%, transparent 100%)",
                  }}
                />

                {/* Animated icon */}
                <motion.div
                  className="relative w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center"
                  animate={{
                    boxShadow: [
                      "0 0 0px oklch(0.65 0.22 200 / 0)",
                      "0 0 18px oklch(0.65 0.22 200 / 0.4)",
                      "0 0 0px oklch(0.65 0.22 200 / 0)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: i * 0.8,
                  }}
                >
                  <d.icon className="w-7 h-7 text-cyan-400" />
                </motion.div>

                <div className="relative">
                  <h3 className="text-white font-display font-semibold text-base mb-2 leading-snug">
                    {d.title}
                  </h3>
                  <p className="text-foreground/55 text-sm leading-relaxed">
                    {d.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, oklch(0.65 0.22 200 / 0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/8 mb-6"
              animate={{
                boxShadow: [
                  "0 0 0 oklch(0.65 0.22 200 / 0)",
                  "0 0 20px oklch(0.65 0.22 200 / 0.3)",
                  "0 0 0 oklch(0.65 0.22 200 / 0)",
                ],
              }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            >
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">
                Free Consultation
              </span>
            </motion.div>

            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mb-5">
              Not sure which service fits your needs?
            </h2>
            <p className="text-foreground/55 mb-10 text-sm sm:text-base leading-relaxed">
              Book a free consultation and our experts will recommend the right
              IT support model for your organization — at no cost.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="btn-shimmer inline-flex items-center gap-2 px-9 py-4 rounded-lg font-semibold text-slate-900"
                data-ocid="services-cta-primary"
              >
                Book Free Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/methodology"
                className="inline-flex items-center gap-2 px-9 py-4 rounded-lg font-semibold text-cyan-400 border border-cyan-500/40 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-500/70 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
                data-ocid="services-cta-secondary"
              >
                Our Methodology
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
