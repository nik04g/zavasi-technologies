import {
  CheckCircle2,
  ChevronDown,
  CircleCheckBig,
  MonitorCog,
  Network,
  Paperclip,
  Send,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { type Easing, motion } from "motion/react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";

/* ─── Types ─────────────────────────────────────────── */
interface ApplicationForm {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  coverLetter: string;
}

/* ─── Data ───────────────────────────────────────────── */
const roles = [
  {
    id: "network-engineer",
    icon: Network,
    title: "Network Engineer",
    label: "Network Engineer",
    dept: "Infrastructure",
    type: "Full-time",
    color: "from-cyan-500/20 to-blue-500/10",
    description:
      "Design, implement, and maintain enterprise-grade network infrastructure for our growing portfolio of SMB and enterprise clients across Bangalore and beyond.",
    requirements: [
      "CCNA or CCNP certification",
      "2+ years of hands-on networking experience",
      "UTM / firewall configuration expertise",
      "Proficiency with switching, routing, and VLANs",
      "Experience with SD-WAN or MPLS is a plus",
    ],
  },
  {
    id: "it-support",
    icon: MonitorCog,
    title: "IT Support Specialist",
    label: "IT Support Specialist",
    dept: "Client Services",
    type: "Full-time",
    color: "from-purple-500/20 to-cyan-500/10",
    description:
      "Provide responsive L1–L3 support for client infrastructure, resolving incidents, handling service requests, and ensuring high availability of client environments.",
    requirements: [
      "1+ year of IT support experience",
      "Strong Windows Server & Active Directory knowledge",
      "ITIL awareness or certification",
      "Excellent troubleshooting and communication skills",
      "Experience with remote monitoring tools preferred",
    ],
  },
  {
    id: "security-analyst",
    icon: ShieldCheck,
    title: "Security Analyst",
    label: "Security Analyst",
    dept: "Cybersecurity",
    type: "Full-time",
    color: "from-teal-500/20 to-cyan-500/10",
    description:
      "Monitor and protect client endpoints, networks, and cloud assets. Analyze threats, respond to incidents, and help build a stronger security posture for our clients.",
    requirements: [
      "CompTIA Security+ or equivalent certification",
      "Hands-on SIEM platform experience",
      "Threat analysis and incident response skills",
      "Familiarity with UTM, endpoint detection tools",
      "Cloud security awareness (AWS / Azure) is a bonus",
    ],
  },
];

const perks = [
  {
    icon: Users,
    title: "Collaborative Team",
    desc: "Work alongside experienced IT and security professionals in a knowledge-sharing culture.",
    delay: 0,
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    desc: "Structured learning paths, certification support, and clear advancement opportunities.",
    delay: 0.1,
  },
  {
    icon: Zap,
    title: "Real-world Impact",
    desc: "Your work directly secures and empowers Indian businesses every single day.",
    delay: 0.2,
  },
];

const roleOptions = [
  "Network Engineer",
  "IT Support Specialist",
  "Security Analyst",
  "Other",
];

/* ─── Animation helpers ──────────────────────────────── */
const EASE: Easing = "easeOut";
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: EASE, delay },
});

/* ─── Team Network SVG ──────────────────────────────── */
function TeamNetworkSVG() {
  const nodes = [
    { cx: 400, cy: 200, r: 22, delay: 0 },
    { cx: 200, cy: 120, r: 14, delay: 0.5 },
    { cx: 600, cy: 120, r: 14, delay: 1.0 },
    { cx: 150, cy: 300, r: 12, delay: 1.5 },
    { cx: 650, cy: 300, r: 12, delay: 0.8 },
    { cx: 300, cy: 340, r: 16, delay: 0.3 },
    { cx: 500, cy: 340, r: 16, delay: 0.7 },
    { cx: 400, cy: 420, r: 10, delay: 1.2 },
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [0, 5],
    [0, 6],
    [1, 3],
    [2, 4],
    [5, 3],
    [6, 4],
    [5, 7],
    [6, 7],
  ];
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor="oklch(0.78 0.18 190)"
            stopOpacity="0.9"
          />
          <stop
            offset="100%"
            stopColor="oklch(0.65 0.22 270)"
            stopOpacity="0.4"
          />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Edges */}
      {edges.map(([a, b]) => (
        <line
          key={`edge-${a}-${b}`}
          x1={nodes[a].cx}
          y1={nodes[a].cy}
          x2={nodes[b].cx}
          y2={nodes[b].cy}
          stroke="oklch(0.65 0.22 270 / 0.25)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        >
          <animate
            attributeName="stroke-opacity"
            values="0.15;0.5;0.15"
            dur={`${2.5 + (a + b) * 0.1}s`}
            repeatCount="indefinite"
          />
        </line>
      ))}
      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={`node-${n.cx}-${n.cy}`} filter="url(#glow)">
          <circle
            cx={n.cx}
            cy={n.cy}
            r={n.r + 8}
            fill="oklch(0.65 0.22 270 / 0.08)"
          >
            <animate
              attributeName="r"
              values={`${n.r + 6};${n.r + 14};${n.r + 6}`}
              dur={`${3 + i * 0.4}s`}
              repeatCount="indefinite"
              begin={`${n.delay}s`}
            />
            <animate
              attributeName="fill-opacity"
              values="0.08;0.18;0.08"
              dur={`${3 + i * 0.4}s`}
              repeatCount="indefinite"
              begin={`${n.delay}s`}
            />
          </circle>
          <circle
            cx={n.cx}
            cy={n.cy}
            r={n.r}
            fill="url(#nodeGrad)"
            stroke="oklch(0.78 0.18 190 / 0.6)"
            strokeWidth="1"
          >
            <animate
              attributeName="cy"
              values={`${n.cy};${n.cy - 6};${n.cy}`}
              dur={`${4 + i * 0.5}s`}
              repeatCount="indefinite"
              begin={`${n.delay}s`}
            />
          </circle>
        </g>
      ))}
    </svg>
  );
}

/* ─── Component ─────────────────────────────────────── */
export default function Careers() {
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplicationForm>({ mode: "onBlur" });

  const scrollToForm = (role?: string) => {
    if (role) setSelectedRole(role);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const onSubmit = async (_data: ApplicationForm) => {
    setSubmitting(true);
    await new Promise((res) => setTimeout(res, 1200));
    setSubmitting(false);
    setSubmitted(true);
    reset();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero ─── data-flow-bg ─────────────────────── */}
      <section className="data-flow-bg relative pt-28 pb-20 overflow-hidden">
        {/* Radial overlays */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-cyan-500/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/8 blur-3xl rounded-full" />
        </div>

        {/* Particle accents */}
        <div
          className="particle-accent"
          style={{ top: "15%", left: "8%", animationDelay: "0s" }}
        />
        <div
          className="particle-accent"
          style={{
            top: "60%",
            left: "5%",
            animationDelay: "1.2s",
            width: "6px",
            height: "6px",
          }}
        />
        <div
          className="particle-accent"
          style={{ top: "25%", right: "10%", animationDelay: "0.6s" }}
        />
        <div
          className="particle-accent"
          style={{
            top: "70%",
            right: "7%",
            animationDelay: "1.8s",
            width: "4px",
            height: "4px",
          }}
        />

        <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              We&apos;re Hiring
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6"
          >
            Join Our{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Team
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="text-muted-foreground text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Be part of a growing IT Infrastructure and Cybersecurity company
            helping Indian businesses scale securely. Build real expertise.
            Create real impact.
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="flex flex-wrap gap-4 justify-center"
          >
            <button
              onClick={() => scrollToForm()}
              className="btn-shimmer text-sm font-semibold px-8 py-3"
              data-ocid="hero-apply-cta"
              type="button"
            >
              Apply Now
            </button>
            <a
              href="#open-roles"
              className="btn-secondary text-sm font-semibold inline-flex items-center gap-2"
              data-ocid="hero-roles-cta"
            >
              View Open Roles
              <ChevronDown className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          {...fadeUp(0.35)}
          className="relative z-20 max-w-3xl mx-auto px-6 mt-16"
        >
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: "3+", label: "Open Roles" },
              { value: "24×7", label: "Support Culture" },
              { value: "100%", label: "Certification Support" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="card-glass text-center py-4 px-3"
              >
                <div className="font-display text-2xl font-bold text-cyan-400">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Team Network Visual ─────────────────────── */}
      <section className="py-16 bg-background overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Our Team
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                A Connected Network of{" "}
                <span className="text-cyan-400">Experts</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Zavasi Technologies, collaboration isn&apos;t just a value —
                it&apos;s how we operate. Every engineer, analyst, and support
                specialist is part of an interconnected team that learns, grows,
                and solves problems together.
              </p>
              <ul className="space-y-3">
                {[
                  "Cross-functional problem solving",
                  "Mentorship from senior engineers",
                  "Weekly knowledge-sharing sessions",
                  "Direct impact on client security posture",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-foreground/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Leadership attribution */}
              <div className="mt-8 p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-2">
                  Leadership
                </p>
                <div className="flex flex-wrap gap-4">
                  {[
                    { name: "Nithin KV", role: "Director" },
                    { name: "Dilip Kumar", role: "Director" },
                  ].map((leader) => (
                    <div key={leader.name} className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500/30 to-primary/30 border border-cyan-500/30 flex items-center justify-center">
                        <span className="text-xs font-bold text-cyan-400">
                          {leader.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {leader.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {leader.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
              className="relative"
            >
              <div className="card-glass p-0 overflow-hidden aspect-[8/5]">
                <img
                  src="/assets/generated/careers-team-network.dim_800x500.png"
                  alt="Team network visualization"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              {/* Floating animated SVG overlay */}
              <div className="absolute inset-0 pointer-events-none opacity-60">
                <TeamNetworkSVG />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Why Zavasi ─────────────────────────────── */}
      <section className="py-16 bg-card/40 border-y border-border">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2
            {...fadeUp(0)}
            className="font-display text-2xl font-bold text-center text-foreground mb-10"
          >
            Why Work With <span className="text-cyan-400">Zavasi</span>
          </motion.h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {perks.map((p) => (
              <motion.div
                key={p.title}
                {...fadeUp(p.delay)}
                className="card-glass text-center group"
              >
                <div className="icon-pulse-glow w-14 h-14 mx-auto mb-5">
                  <p.icon className="w-6 h-6 text-cyan-400 transition-smooth group-hover:scale-110" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Office Image Banner ─────────────────────── */}
      <section className="relative h-48 sm:h-64 overflow-hidden">
        <img
          src="/assets/generated/careers-office-bg.dim_1200x600.jpg"
          alt="Zavasi Technologies office"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-background/90" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="font-display text-xl sm:text-2xl font-bold text-foreground">
              Based in <span className="text-cyan-400">Bangalore, India</span>
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Sheshadripuram — the heart of Karnataka&apos;s tech ecosystem
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Open Roles ─────────────────────────────── */}
      <section id="open-roles" className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Open <span className="text-cyan-400">Positions</span>
            </h2>
            <p className="text-muted-foreground">
              Bangalore-based, full-time roles. Freshers with strong
              certifications are welcome.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {roles.map((role, i) => (
              <motion.div
                key={role.id}
                {...fadeUp(i * 0.12)}
                className="card-role-glow flex flex-col group"
                data-ocid={`role-card-${role.id}`}
              >
                {/* Gradient accent bar */}
                <div
                  className={`h-0.5 w-full rounded-t-xl bg-gradient-to-r ${role.color} mb-4 -mt-6 -mx-6 px-6`}
                  style={{
                    marginLeft: "-1.5rem",
                    marginRight: "-1.5rem",
                    width: "calc(100% + 3rem)",
                  }}
                />

                {/* Icon + badges */}
                <div className="flex items-start justify-between mb-4">
                  <div className="icon-pulse-glow w-12 h-12">
                    <role.icon className="w-5 h-5 text-cyan-400 transition-smooth group-hover:scale-110" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-semibold tracking-widest uppercase text-cyan-400/90 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
                      {role.type}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {role.dept}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-foreground mb-3 group-hover:text-cyan-400 transition-smooth">
                  {role.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {role.description}
                </p>

                {/* Requirements */}
                <ul className="space-y-1.5 mb-6">
                  {role.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => scrollToForm(role.label)}
                  className="btn-shimmer w-full text-sm font-semibold"
                  data-ocid={`role-apply-${role.id}`}
                  type="button"
                >
                  Apply Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Application Form ───────────────────────── */}
      <section
        ref={formRef}
        id="apply"
        className="py-20 bg-card/30 border-t border-border"
      >
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Submit Your{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">
                Application
              </span>
            </h2>
            <p className="text-muted-foreground text-sm">
              Fill in the form below and our HR team will reach out within 3
              business days.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="card-glass text-center py-16"
              data-ocid="application-success"
            >
              <div className="w-16 h-16 rounded-full border border-cyan-500/40 bg-cyan-500/10 flex items-center justify-center mx-auto mb-5">
                <CircleCheckBig className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                Application Received!
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Thank you for your interest in joining Zavasi Technologies.
                We&apos;ll review your application and get back to you within 3
                business days.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-secondary text-sm"
                data-ocid="apply-again-btn"
                type="button"
              >
                Submit Another Application
              </button>
            </motion.div>
          ) : (
            <motion.form
              {...fadeUp(0.1)}
              onSubmit={handleSubmit(onSubmit)}
              className="card-glass space-y-6"
              data-ocid="application-form"
              noValidate
            >
              {/* Full Name + Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="fullName"
                  >
                    Full Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Rahul Sharma"
                    className="input-focus-glow"
                    data-ocid="input-full-name"
                    {...register("fullName", {
                      required: "Full name is required",
                    })}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="email"
                  >
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="rahul@company.com"
                    className="input-focus-glow"
                    data-ocid="input-email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Enter a valid email",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone + Role */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="phone"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="input-focus-glow"
                    data-ocid="input-phone"
                    {...register("phone")}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="role"
                  >
                    Role Applying For <span className="text-cyan-400">*</span>
                  </label>
                  <select
                    id="role"
                    value={selectedRole}
                    className="input-focus-glow appearance-none"
                    data-ocid="select-role"
                    {...register("role", {
                      required: "Please select a role",
                      onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
                        setSelectedRole(e.target.value),
                    })}
                  >
                    <option value="" disabled>
                      Select a position…
                    </option>
                    {roleOptions.map((r) => (
                      <option key={r} value={r} className="bg-background">
                        {r}
                      </option>
                    ))}
                  </select>
                  {errors.role && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.role.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Cover Letter */}
              <div>
                <label
                  className="block text-sm font-medium text-foreground mb-1.5"
                  htmlFor="coverLetter"
                >
                  Cover Letter / Message
                </label>
                <textarea
                  id="coverLetter"
                  rows={5}
                  placeholder="Tell us about your experience, certifications, and why you'd like to join Zavasi Technologies..."
                  className="input-focus-glow resize-none"
                  data-ocid="textarea-cover-letter"
                  {...register("coverLetter")}
                />
              </div>

              {/* Resume notice */}
              <div className="flex items-start gap-3 p-4 rounded-lg bg-cyan-500/5 border border-cyan-500/15">
                <Paperclip className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <span className="text-foreground font-medium">
                    Attach your resume
                  </span>{" "}
                  by emailing it directly to{" "}
                  <a
                    href="mailto:careers@zavasi.com"
                    className="text-cyan-400 hover:underline"
                    data-ocid="careers-email-link"
                  >
                    careers@zavasi.com
                  </a>{" "}
                  with your name and desired role in the subject line.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-shimmer w-full flex items-center justify-center gap-2 text-sm font-semibold disabled:opacity-70 disabled:cursor-not-allowed"
                data-ocid="submit-application-btn"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-900/40 border-t-slate-900 rounded-full animate-spin" />
                    Submitting…
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Application
                  </>
                )}
              </button>
            </motion.form>
          )}
        </div>
      </section>

      {/* ── Footer Banner ───────────────────────────── */}
      <section className="py-10 bg-background border-t border-border">
        <motion.div
          {...fadeUp(0)}
          className="max-w-2xl mx-auto px-6 text-center space-y-3"
        >
          <p className="text-muted-foreground text-sm">
            Prefer email?{" "}
            <a
              href="mailto:careers@zavasi.com"
              className="text-cyan-400 font-medium hover:underline"
              data-ocid="footer-careers-email"
            >
              careers@zavasi.com
            </a>{" "}
            — include your resume and preferred role in the subject line.
          </p>
          <p className="text-xs text-muted-foreground/60 border-t border-border/40 pt-3">
            Zavasi Technologies Private Limited · Directed by{" "}
            <span className="text-muted-foreground">Nithin KV</span> &amp;{" "}
            <span className="text-muted-foreground">Dilip Kumar</span>
          </p>
        </motion.div>
      </section>
    </div>
  );
}
