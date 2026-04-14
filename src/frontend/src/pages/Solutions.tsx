import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Cloud,
  Cpu,
  Database,
  GitBranch,
  HardDrive,
  Layers,
  Lock,
  Monitor,
  Network,
  Server,
  Shield,
  Zap,
} from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useState } from "react";

// ── Data ──────────────────────────────────────────────────────────────────────

const categories = [
  {
    icon: Monitor,
    title: "Compute",
    desc: "End-to-end compute solutions from workstations to enterprise servers.",
    items: [
      "Laptops & Desktops",
      "Tower & Rack Servers",
      "Workstations",
      "Peripherals & Accessories",
      "Short & Long-term Rentals",
    ],
    brands: ["Dell", "HP", "Lenovo", "Apple"],
    color: "from-cyan-500/20 to-blue-500/5",
  },
  {
    icon: HardDrive,
    title: "Storage",
    desc: "Scalable storage architectures to protect and manage your critical data.",
    items: [
      "Backup Software Solutions",
      "NAS (Network Attached Storage)",
      "SAN (Storage Area Network)",
      "Tape Libraries & Archiving",
    ],
    brands: ["NetApp", "Synology", "Veeam", "Veritas"],
    color: "from-violet-500/20 to-purple-500/5",
  },
  {
    icon: Shield,
    title: "Network & Security",
    desc: "Comprehensive networking and endpoint security solutions.",
    items: [
      "Managed Switches",
      "Enterprise Routers",
      "Wireless Access Points",
      "UTM / Next-Gen Firewalls",
      "Endpoint Detection & Response",
    ],
    brands: ["Cisco", "Sophos", "Juniper", "Fortinet"],
    color: "from-emerald-500/20 to-teal-500/5",
  },
  {
    icon: Zap,
    title: "Power Solutions",
    desc: "Business-critical power protection for continuous availability.",
    items: [
      "Online UPS (1–120 kVA)",
      "Rack-mount UPS",
      "Line Interactive UPS",
      "Battery Management Systems",
    ],
    brands: ["APC", "Eaton", "Vertiv"],
    color: "from-amber-500/20 to-yellow-500/5",
  },
  {
    icon: Cloud,
    title: "Cloud Platforms",
    desc: "Certified cloud consulting and managed services across leading platforms.",
    items: [
      "AWS — Compute, Storage, Security",
      "Microsoft Azure & M365",
      "Sophos Cloud Security",
      "Cloud Migration & Management",
    ],
    brands: ["AWS", "Microsoft", "Sophos"],
    color: "from-sky-500/20 to-blue-500/5",
  },
  {
    icon: Layers,
    title: "Hyperconverged Systems",
    desc: "Modern HCI for simplified, software-defined data centers.",
    items: [
      "Nutanix HCI Clusters",
      "Nutanix AHV Virtualization",
      "Prism Central Management",
      "Nutanix Licensing & Support",
    ],
    brands: ["Nutanix"],
    color: "from-pink-500/20 to-rose-500/5",
  },
];

const partners = [
  { name: "AWS", category: "Cloud Infrastructure" },
  { name: "Microsoft", category: "Cloud & Productivity" },
  { name: "Sophos", category: "Cybersecurity" },
  { name: "Nutanix", category: "Hyperconverged" },
  { name: "Cisco", category: "Networking" },
  { name: "HP", category: "Compute & Servers" },
  { name: "Dell", category: "Infrastructure" },
  { name: "APC", category: "Power Solutions" },
];

const techStackIcons = [
  { Icon: Server, label: "Servers" },
  { Icon: Cloud, label: "Cloud" },
  { Icon: Shield, label: "Security" },
  { Icon: Database, label: "Storage" },
  { Icon: Network, label: "Network" },
  { Icon: Lock, label: "Zero Trust" },
  { Icon: Cpu, label: "Compute" },
  { Icon: GitBranch, label: "DevOps" },
];

// ── Animation Variants ────────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

// ── Sub-Components ─────────────────────────────────────────────────────────────

/** Blinking server rack indicator dot */
function ServerIndicator({
  cx,
  cy,
  delay,
}: { cx: number; cy: number; delay: number }) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r="3"
      fill="oklch(0.65 0.22 270)"
      animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
      transition={{
        duration: 1.8,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    />
  );
}

/** Datacenter SVG illustration */
function DatacenterIllustration() {
  const serverRows = [0, 1, 2, 3, 4];
  const indicatorCols = [0, 1, 2];

  return (
    <motion.div
      variants={fadeLeft}
      initial="hidden"
      animate="visible"
      className="hidden lg:flex items-center justify-center w-full max-w-sm xl:max-w-md"
    >
      <svg
        viewBox="0 0 380 300"
        className="w-full h-auto opacity-90"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="dcgrid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="oklch(0.65 0.22 270 / 0.08)"
              strokeWidth="0.5"
            />
          </pattern>
          <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop
              offset="0%"
              stopColor="oklch(0.65 0.22 270)"
              stopOpacity="0"
            />
            <stop
              offset="50%"
              stopColor="oklch(0.75 0.18 260)"
              stopOpacity="1"
            />
            <stop
              offset="100%"
              stopColor="oklch(0.65 0.22 270)"
              stopOpacity="0"
            />
          </linearGradient>
          <filter id="svgGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="380" height="300" fill="url(#dcgrid)" />

        {/* Rack 1 */}
        {serverRows.map((row) => (
          <g key={`rack1-${row}`} transform={`translate(30, ${40 + row * 34})`}>
            <rect
              width="120"
              height="26"
              rx="3"
              fill="oklch(0.14 0.03 270)"
              stroke="oklch(0.65 0.22 270 / 0.25)"
              strokeWidth="0.8"
            />
            <rect
              x="6"
              y="7"
              width="72"
              height="12"
              rx="2"
              fill="oklch(0.1 0.02 270)"
              stroke="oklch(0.5 0.12 270 / 0.3)"
              strokeWidth="0.5"
            />
            {indicatorCols.map((b) => (
              <ServerIndicator
                key={`r1-${row}-${b}`}
                cx={93 + b * 10}
                cy={13}
                delay={row * 0.3 + b * 0.2}
              />
            ))}
          </g>
        ))}

        {/* Rack 2 */}
        {serverRows.map((row) => (
          <g
            key={`rack2-${row}`}
            transform={`translate(230, ${40 + row * 34})`}
          >
            <rect
              width="120"
              height="26"
              rx="3"
              fill="oklch(0.14 0.03 270)"
              stroke="oklch(0.65 0.22 270 / 0.25)"
              strokeWidth="0.8"
            />
            <rect
              x="6"
              y="7"
              width="72"
              height="12"
              rx="2"
              fill="oklch(0.1 0.02 270)"
              stroke="oklch(0.5 0.12 270 / 0.3)"
              strokeWidth="0.5"
            />
            {indicatorCols.map((b) => (
              <ServerIndicator
                key={`r2-${row}-${b}`}
                cx={93 + b * 10}
                cy={13}
                delay={row * 0.25 + b * 0.15 + 1}
              />
            ))}
          </g>
        ))}

        {/* Connection lines between racks */}
        {serverRows.map((row) => (
          <line
            key={`conn-${row}`}
            x1="150"
            y1={53 + row * 34}
            x2="230"
            y2={53 + row * 34}
            stroke="oklch(0.65 0.22 270 / 0.18)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
        ))}

        {/* Animated data packets */}
        <motion.circle
          r="3"
          fill="url(#flowGrad)"
          filter="url(#svgGlow)"
          animate={{ cx: [150, 190, 230], cy: [53, 53, 53] }}
          transition={{
            duration: 2.4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.circle
          r="3"
          fill="url(#flowGrad)"
          filter="url(#svgGlow)"
          animate={{ cx: [230, 190, 150], cy: [120, 120, 120] }}
          transition={{
            duration: 2.4,
            delay: 1.2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />

        {/* Bottom network switch */}
        <g transform="translate(130, 215)">
          <rect
            width="120"
            height="22"
            rx="4"
            fill="oklch(0.12 0.04 270)"
            stroke="oklch(0.65 0.22 270 / 0.4)"
            strokeWidth="1"
          />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((p) => (
            <ServerIndicator
              key={`sw-${p}`}
              cx={13 + p * 13}
              cy={11}
              delay={p * 0.18}
            />
          ))}
        </g>

        {/* Vertical lines to switch */}
        <line
          x1="90"
          y1="207"
          x2="150"
          y2="226"
          stroke="oklch(0.65 0.22 270 / 0.2)"
          strokeWidth="1"
        />
        <line
          x1="190"
          y1="207"
          x2="190"
          y2="215"
          stroke="oklch(0.65 0.22 270 / 0.3)"
          strokeWidth="1"
        />
        <line
          x1="290"
          y1="207"
          x2="250"
          y2="226"
          stroke="oklch(0.65 0.22 270 / 0.2)"
          strokeWidth="1"
        />

        {/* Label */}
        <text
          x="190"
          y="282"
          textAnchor="middle"
          fill="oklch(0.65 0.22 270 / 0.5)"
          fontSize="9"
          fontFamily="monospace"
          letterSpacing="3"
        >
          ENTERPRISE DATACENTER
        </text>

        {/* Animated scan line */}
        <motion.rect
          x="30"
          width="320"
          height="1.5"
          fill="oklch(0.65 0.22 270 / 0.25)"
          animate={{ y: [30, 260, 30] }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </svg>
    </motion.div>
  );
}

/** Tech stack floating chip */
function TechChip({
  Icon,
  label,
  index,
}: { Icon: React.ElementType; label: string; index: number }) {
  const delay = index * 0.12;
  const floatDuration = 3 + index * 0.4;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.15 }}
      className="group flex flex-col items-center gap-2 cursor-default"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: floatDuration,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay,
        }}
        className="relative w-14 h-14 rounded-xl flex items-center justify-center bg-card/80 border border-primary/20 backdrop-blur-sm transition-smooth group-hover:border-cyan-500/50 group-hover:shadow-[0_0_20px_oklch(0.65_0.22_270/0.3)]"
      >
        <Icon
          className="w-6 h-6 text-cyan-400 transition-smooth group-hover:scale-110"
          strokeWidth={1.5}
        />
        {/* Scan line on hover */}
        <div className="absolute inset-0 rounded-xl overflow-hidden opacity-0 group-hover:opacity-100 pointer-events-none">
          <motion.div
            className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
            animate={{ top: ["-10%", "110%"] }}
            transition={{
              duration: 0.9,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        </div>
      </motion.div>
      <span className="text-[10px] text-muted-foreground tracking-wider uppercase font-mono group-hover:text-cyan-400 transition-smooth">
        {label}
      </span>
    </motion.div>
  );
}

/** Infrastructure node for hero */
function InfraNode({
  x,
  y,
  icon: Icon,
  label,
  delay,
}: {
  x: number;
  y: number;
  icon: React.ElementType;
  label: string;
  delay: number;
}) {
  return (
    <div
      className="absolute flex flex-col items-center gap-1.5"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: 1,
          scale: 1,
          boxShadow: [
            "0 0 10px oklch(0.65 0.22 270 / 0.3)",
            "0 0 25px oklch(0.65 0.22 270 / 0.7)",
            "0 0 10px oklch(0.65 0.22 270 / 0.3)",
          ],
        }}
        transition={{
          opacity: { duration: 0.5, delay },
          scale: { duration: 0.5, delay },
          boxShadow: {
            duration: 2.4,
            delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          },
        }}
        className="w-12 h-12 rounded-xl flex items-center justify-center bg-card/90 border border-cyan-500/40 backdrop-blur-sm"
      >
        <Icon className="w-5 h-5 text-cyan-400" strokeWidth={1.5} />
      </motion.div>
      <span className="text-[9px] text-cyan-400/70 font-mono tracking-widest uppercase">
        {label}
      </span>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────

export default function Solutions() {
  const [scanCard, setScanCard] = useState<string | null>(null);

  return (
    <div className="bg-background min-h-screen">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="data-flow-bg relative overflow-hidden pt-24 pb-20 px-4 sm:px-6">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, oklch(0.65 0.22 270 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.65 0.22 270 / 0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-400/[0.09] blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/[0.04] rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-violet-500/[0.04] rounded-full blur-[80px] pointer-events-none" />

        <span className="particle-accent" style={{ top: "20%", left: "8%" }} />
        <span className="particle-accent" style={{ top: "60%", left: "3%" }} />
        <span className="particle-accent" style={{ top: "35%", right: "6%" }} />
        <span
          className="particle-accent"
          style={{ top: "75%", right: "12%" }}
        />

        <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          {/* Left text */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 border border-cyan-500/30 bg-cyan-500/[0.08] text-cyan-400"
            >
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
              Technology Portfolio
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl xl:text-7xl font-bold leading-tight mb-5 text-foreground"
            >
              Enterprise{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                IT Solutions
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-8"
            >
              Comprehensive hardware, software, and cloud solutions engineered
              for enterprise reliability — delivered at SMB pricing. Every
              product backed by certified engineers and vendor partnerships.
            </motion.p>

            {/* Animated infra blocks */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="relative h-24 w-full max-w-xs mx-auto lg:mx-0"
            >
              <InfraNode
                x={15}
                y={50}
                icon={Server}
                label="Server"
                delay={0.5}
              />
              <InfraNode x={50} y={50} icon={Cloud} label="Cloud" delay={0.7} />
              <InfraNode
                x={85}
                y={50}
                icon={Network}
                label="Network"
                delay={0.9}
              />

              {/* Connection lines SVG */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 300 96"
                aria-hidden="true"
              >
                <line
                  x1="60"
                  y1="48"
                  x2="145"
                  y2="48"
                  stroke="oklch(0.65 0.22 270 / 0.25)"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                />
                <line
                  x1="155"
                  y1="48"
                  x2="245"
                  y2="48"
                  stroke="oklch(0.65 0.22 270 / 0.25)"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                />
                <motion.circle
                  r="3"
                  fill="oklch(0.65 0.22 270)"
                  animate={{ cx: [60, 145], cy: [48, 48], opacity: [1, 0.4] }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
                <motion.circle
                  r="3"
                  fill="oklch(0.75 0.18 260)"
                  animate={{ cx: [245, 155], cy: [48, 48], opacity: [1, 0.4] }}
                  transition={{
                    duration: 1.5,
                    delay: 0.75,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
              </svg>
            </motion.div>
          </div>

          {/* Right: Datacenter SVG */}
          <DatacenterIllustration />
        </div>
      </section>

      {/* ── Solution Category Cards ──────────────────────────────────────── */}
      <section className="pb-16 pt-20 px-4 sm:px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Our Solution{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Portfolio
              </span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Six core categories covering every layer of your IT infrastructure
              — from the edge to the cloud.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              const isScanning = scanCard === cat.title;
              return (
                <motion.div
                  key={cat.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  onHoverStart={() => setScanCard(cat.title)}
                  onHoverEnd={() => setScanCard(null)}
                  data-ocid={`solution-card-${cat.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                  className="group relative flex flex-col rounded-2xl overflow-hidden transition-smooth bg-card/55 backdrop-blur-[14px] border border-primary/[0.12] shadow-[0_4px_28px_rgba(0,0,0,0.4)]"
                >
                  {/* Gradient tint on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none rounded-2xl`}
                  />
                  {/* Border glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-smooth rounded-2xl border border-cyan-500/30 shadow-[0_0_36px_oklch(0.65_0.22_270/0.10)_inset,0_0_60px_oklch(0.65_0.22_270/0.06)]" />

                  <div className="relative p-6 flex flex-col flex-1">
                    {/* Icon with scan effect */}
                    <div className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-5 overflow-hidden bg-cyan-500/10 border border-cyan-500/20 transition-smooth group-hover:border-cyan-500/50 group-hover:shadow-[0_0_18px_oklch(0.65_0.22_270/0.4)]">
                      <Icon
                        className="w-6 h-6 text-cyan-400 relative z-10 transition-smooth group-hover:scale-110"
                        strokeWidth={1.5}
                      />
                      {isScanning && (
                        <motion.div
                          className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent z-20 pointer-events-none"
                          initial={{ top: "-10%" }}
                          animate={{ top: "110%" }}
                          transition={{
                            duration: 0.7,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear",
                          }}
                        />
                      )}
                    </div>

                    <h3 className="font-display text-xl font-bold mb-2 text-foreground">
                      {cat.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                      {cat.desc}
                    </p>

                    <ul className="space-y-2.5 mb-5 flex-1">
                      {cat.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <CheckCircle
                            className="w-4 h-4 mt-0.5 text-cyan-400 flex-shrink-0"
                            strokeWidth={2}
                          />
                          <span className="text-foreground/80">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Vendor badges with shimmer */}
                    <div className="pt-4 border-t border-white/[0.07]">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-2">
                        Key Vendors
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.brands.map((brand) => (
                          <span
                            key={brand}
                            className="relative overflow-hidden px-2.5 py-0.5 rounded-md text-[11px] font-semibold text-cyan-400 border border-cyan-500/25 bg-cyan-500/[0.07] group/badge cursor-default"
                          >
                            <span className="absolute inset-0 -translate-x-full group-hover/badge:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent pointer-events-none" />
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Technology Stack Band ────────────────────────────────────────── */}
      <section className="py-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-cyan-950/10 to-background pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, oklch(0.65 0.22 270 / 0.03) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.65 0.22 270 / 0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4 border border-cyan-500/25 bg-cyan-500/[0.07] text-cyan-400">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
              Technology Stack
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Powered by{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Industry Leaders
              </span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {techStackIcons.map(({ Icon, label }, index) => (
              <TechChip key={label} Icon={Icon} label={label} index={index} />
            ))}
          </div>

          {/* Animated divider line */}
          <div className="mt-14 relative h-px overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
            <motion.div
              className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent"
              animate={{ left: ["-10%", "110%"] }}
              transition={{
                duration: 3.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>
      </section>

      {/* ── Trusted Partners ──────────────────────────────────────────────── */}
      <section className="py-16 px-4 sm:px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl p-8 md:p-12 bg-card/65 backdrop-blur-[14px] border border-primary/[0.10]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <h2 className="font-display text-3xl font-bold mb-3 text-foreground">
                Trusted{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Technology Partners
                </span>
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto text-sm">
                We source, deploy, and support solutions from industry-leading
                vendors — giving your organization enterprise-grade
                infrastructure with full accountability.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {partners.map((partner, i) => (
                <motion.div
                  key={partner.name}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.18 } }}
                  data-ocid={`partner-${partner.name.toLowerCase()}`}
                  className="group relative flex flex-col items-center justify-center gap-1 rounded-xl py-5 px-4 text-center cursor-default overflow-hidden transition-smooth bg-primary/[0.04] border border-primary/[0.09] hover:border-cyan-500/40"
                >
                  {/* Radial glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-smooth rounded-xl"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 50%, oklch(0.65 0.22 270 / 0.12), transparent 70%)",
                    }}
                  />
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-8 h-px bg-gradient-to-r from-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                  <div className="absolute top-0 left-0 w-px h-8 bg-gradient-to-b from-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                  <div className="absolute bottom-0 right-0 w-8 h-px bg-gradient-to-l from-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                  <div className="absolute bottom-0 right-0 w-px h-8 bg-gradient-to-t from-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />

                  <span className="relative font-display font-bold text-base text-foreground/80 group-hover:text-cyan-400 transition-smooth">
                    {partner.name}
                  </span>
                  <span className="relative text-[11px] text-muted-foreground">
                    {partner.category}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl p-10 md:p-14 text-center overflow-hidden bg-card/85 backdrop-blur-[16px] border border-primary/[0.22] shadow-[0_0_70px_oklch(0.65_0.22_270/0.07),0_8px_48px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-48 bg-cyan-400/[0.12] blur-[70px] rounded-full pointer-events-none" />

            {/* Animated top beam */}
            <motion.div
              className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent pointer-events-none"
              animate={{
                width: ["0%", "100%", "0%"],
                left: ["0%", "0%", "100%"],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />

            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-cyan-500/40 rounded-tl" />
            <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-cyan-500/40 rounded-tr" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyan-500/40 rounded-bl" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-cyan-500/40 rounded-br" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 border border-cyan-500/30 bg-cyan-500/[0.08] text-cyan-400">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                Free Consultation
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Need help choosing the right solution?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                Get a{" "}
                <strong className="text-foreground">free consultation</strong>{" "}
                with our certified IT architects. We'll assess your current
                infrastructure and recommend the optimal technology stack — no
                obligation.
              </p>

              <Link
                to="/contact"
                data-ocid="solutions-cta-contact"
                className="inline-flex items-center gap-2.5 font-semibold rounded-xl px-8 py-4 btn-shimmer hover:scale-105 active:scale-95 transition-smooth"
              >
                Get a Free Consultation
                <ArrowRight className="w-5 h-5" strokeWidth={2} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
