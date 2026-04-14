import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart2,
  BookOpen,
  CheckCircle2,
  HardDrive,
  ListChecks,
  ShieldCheck,
  Users,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

/* ─── Data ───────────────────────────────────────────────────── */
const modules = [
  {
    icon: ListChecks,
    step: "01",
    title: "Ticketing Tool",
    highlight: "Incident & Request Tracking",
    description:
      "Structured incident and service request handling via industry-standard ticketing. Every issue is logged, prioritized, tracked, and resolved with full audit trail and SLA enforcement.",
    tags: ["Incident Lifecycle", "SLA Compliance", "Priority Escalation"],
  },
  {
    icon: ShieldCheck,
    step: "02",
    title: "Security",
    highlight: "UTM · AD · Endpoint · Network",
    description:
      "Strong policy configuration across UTM firewalls, network perimeter, Active Directory, and endpoint protection — enforcing zero-trust principles across your entire environment.",
    tags: ["Firewall Policies", "AD Hardening", "Endpoint Defense"],
  },
  {
    icon: HardDrive,
    step: "03",
    title: "Backup & Recovery",
    highlight: "RTO/RPO-Aligned Strategy",
    description:
      "Comprehensive data backup and restore strategy with automated schedules, offsite replication, and regular restore testing — ensuring business continuity objectives are met.",
    tags: ["Automated Backups", "Restore Testing", "Offsite Replication"],
  },
  {
    icon: BookOpen,
    step: "04",
    title: "Documentation & Standards",
    highlight: "Process Independence via SOPs",
    description:
      "Detailed SOPs, runbooks, and operational checklists that create repeatable, auditable, and person-independent IT operations for governance and compliance readiness.",
    tags: ["SOPs & Runbooks", "Checklists", "Audit-Ready Records"],
  },
  {
    icon: Users,
    step: "05",
    title: "Vendor Coordination",
    highlight: "Single Point of Escalation",
    description:
      "Single-window vendor management covering OEM support, third-party escalations, procurement coordination, and contract lifecycle tracking — reducing overhead significantly.",
    tags: ["Vendor SLA Tracking", "OEM Escalation", "Contract Oversight"],
  },
  {
    icon: BarChart2,
    step: "06",
    title: "Asset Management",
    highlight: "Full Lifecycle Visibility",
    description:
      "Full infrastructure audit, live asset registry, warranty and license tracking, and lifecycle management ensuring optimal utilization and proactive refresh planning.",
    tags: ["Asset Registry", "Lifecycle Planning", "Capacity Reports"],
  },
];

const processSteps = [
  {
    step: "01",
    label: "Assessment",
    detail:
      "Comprehensive audit of existing IT landscape, security posture, and operational gaps.",
  },
  {
    step: "02",
    label: "Design",
    detail:
      "Tailored architecture and process blueprints aligned to your business objectives.",
  },
  {
    step: "03",
    label: "Deploy",
    detail:
      "Structured rollout with zero disruption to ongoing business operations.",
  },
  {
    step: "04",
    label: "Monitor",
    detail:
      "24×7 proactive monitoring with real-time alerting and rapid incident response.",
  },
  {
    step: "05",
    label: "Optimize",
    detail:
      "Continuous improvement cycles driven by performance metrics and scheduled reviews.",
  },
];

/* ─── Floating Particles ─────────────────────────────────────── */
const particles = [
  { id: "p1", x: "8%", y: "20%", delay: 0, duration: 4 },
  { id: "p2", x: "18%", y: "65%", delay: 1.2, duration: 5 },
  { id: "p3", x: "35%", y: "12%", delay: 0.4, duration: 3.5 },
  { id: "p4", x: "50%", y: "80%", delay: 2, duration: 4.5 },
  { id: "p5", x: "65%", y: "30%", delay: 0.8, duration: 3.8 },
  { id: "p6", x: "78%", y: "72%", delay: 1.5, duration: 5.2 },
  { id: "p7", x: "88%", y: "18%", delay: 0.2, duration: 4.2 },
  { id: "p8", x: "92%", y: "55%", delay: 2.5, duration: 3.3 },
  { id: "p9", x: "28%", y: "88%", delay: 1.8, duration: 4.8 },
  { id: "p10", x: "55%", y: "48%", delay: 0.6, duration: 3.6 },
  { id: "p11", x: "72%", y: "8%", delay: 1.0, duration: 4.0 },
  { id: "p12", x: "42%", y: "95%", delay: 2.2, duration: 5.5 },
];

/* ─── Circuit Board SVG ──────────────────────────────────────── */
function CircuitBoardOverlay() {
  return (
    <svg
      role="img"
      aria-label="Circuit board decorative overlay"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.13]"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <style>{`
          .trace { fill: none; stroke: #00D9FF; stroke-width: 1; }
          .node { fill: #00D9FF; }
          .flow-dot {
            fill: #00D9FF;
            filter: drop-shadow(0 0 4px #00D9FF);
          }
          @keyframes flowMove1 {
            0%   { offset-distance: 0%; opacity: 1; }
            80%  { opacity: 1; }
            100% { offset-distance: 100%; opacity: 0; }
          }
          @keyframes flowMove2 {
            0%   { offset-distance: 0%; opacity: 1; }
            80%  { opacity: 1; }
            100% { offset-distance: 100%; opacity: 0; }
          }
          @keyframes flowMove3 {
            0%   { offset-distance: 0%; opacity: 1; }
            80%  { opacity: 1; }
            100% { offset-distance: 100%; opacity: 0; }
          }
          @keyframes nodePulse {
            0%, 100% { opacity: 0.5; r: 3; }
            50% { opacity: 1; r: 5; filter: drop-shadow(0 0 6px #00D9FF); }
          }
          @keyframes nodePulse2 {
            0%, 100% { opacity: 0.3; r: 2; }
            50% { opacity: 0.9; r: 4; }
          }
        `}</style>
        <marker
          id="arrowCyan"
          markerWidth="6"
          markerHeight="6"
          refX="3"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L6,3 L0,6 Z" fill="#00D9FF" opacity="0.7" />
        </marker>
      </defs>

      {/* Horizontal traces */}
      <path
        className="trace"
        d="M0,80 H120 V140 H300 V80 H500"
        strokeDasharray="4 8"
        opacity="0.6"
      />
      <path
        className="trace"
        d="M200,0 V60 H380 V120 H600"
        strokeDasharray="3 6"
        opacity="0.5"
      />
      <path
        className="trace"
        d="M100,200 H240 V160 H420 V200 H700"
        strokeDasharray="5 10"
        opacity="0.4"
      />
      <path
        className="trace"
        d="M0,300 H80 V250 H180 V310 H400 V260 H600 V300 H900"
        strokeDasharray="4 8"
        opacity="0.5"
      />
      <path
        className="trace"
        d="M500,0 V100 H680 V50 H900"
        strokeDasharray="3 6"
        opacity="0.4"
      />
      <path
        className="trace"
        d="M700,150 H820 V220 H1000"
        strokeDasharray="4 6"
        opacity="0.45"
      />
      <path
        className="trace"
        d="M0,380 H160 V340 H320 V380 H500 V420 H800"
        strokeDasharray="5 8"
        opacity="0.4"
      />
      <path
        className="trace"
        d="M600,350 H740 V280 H900 V350 H1200"
        strokeDasharray="3 7"
        opacity="0.35"
      />

      {/* Vertical traces */}
      <path
        className="trace"
        d="M160,0 V80 H200 V200"
        strokeDasharray="4 8"
        opacity="0.5"
      />
      <path
        className="trace"
        d="M380,60 V200 H340 V300"
        strokeDasharray="3 6"
        opacity="0.45"
      />
      <path
        className="trace"
        d="M600,0 V150 H640 V300"
        strokeDasharray="4 6"
        opacity="0.4"
      />
      <path
        className="trace"
        d="M820,50 V200 H860 V350"
        strokeDasharray="5 8"
        opacity="0.35"
      />

      {/* Circuit nodes — pulsing */}
      <circle
        className="node"
        cx="120"
        cy="80"
        r="3"
        style={{ animation: "nodePulse 2.4s ease-in-out infinite" }}
      />
      <circle
        className="node"
        cx="300"
        cy="80"
        r="3"
        style={{ animation: "nodePulse 2.8s ease-in-out infinite 0.5s" }}
      />
      <circle
        className="node"
        cx="380"
        cy="60"
        r="3"
        style={{ animation: "nodePulse 3.2s ease-in-out infinite 1s" }}
      />
      <circle
        className="node"
        cx="240"
        cy="160"
        r="3"
        style={{ animation: "nodePulse2 2.6s ease-in-out infinite 0.3s" }}
      />
      <circle
        className="node"
        cx="420"
        cy="200"
        r="3"
        style={{ animation: "nodePulse 2.4s ease-in-out infinite 0.8s" }}
      />
      <circle
        className="node"
        cx="180"
        cy="310"
        r="3"
        style={{ animation: "nodePulse2 3s ease-in-out infinite 0.6s" }}
      />
      <circle
        className="node"
        cx="400"
        cy="260"
        r="3"
        style={{ animation: "nodePulse 2.8s ease-in-out infinite 1.2s" }}
      />
      <circle
        className="node"
        cx="680"
        cy="50"
        r="3"
        style={{ animation: "nodePulse2 2.5s ease-in-out infinite 0.4s" }}
      />
      <circle
        className="node"
        cx="820"
        cy="220"
        r="3"
        style={{ animation: "nodePulse 3.1s ease-in-out infinite 0.9s" }}
      />
      <circle
        className="node"
        cx="340"
        cy="300"
        r="3"
        style={{ animation: "nodePulse2 2.7s ease-in-out infinite 1.4s" }}
      />
      <circle
        className="node"
        cx="640"
        cy="300"
        r="3"
        style={{ animation: "nodePulse 2.6s ease-in-out infinite 0.2s" }}
      />
      <circle
        className="node"
        cx="740"
        cy="280"
        r="3"
        style={{ animation: "nodePulse2 3.3s ease-in-out infinite 0.7s" }}
      />

      {/* Energy flow dots — moving along paths */}
      <circle
        r="2.5"
        className="flow-dot"
        style={{
          offsetPath: "path('M0,80 H120 V140 H300 V80 H500')",
          animation: "flowMove1 4s ease-in-out infinite",
        }}
      />
      <circle
        r="2"
        className="flow-dot"
        style={{
          offsetPath: "path('M200,0 V60 H380 V120 H600')",
          animation: "flowMove2 5s ease-in-out infinite 1.5s",
        }}
      />
      <circle
        r="2.5"
        className="flow-dot"
        style={{
          offsetPath:
            "path('M0,300 H80 V250 H180 V310 H400 V260 H600 V300 H900')",
          animation: "flowMove3 6s ease-in-out infinite 0.8s",
        }}
      />
      <circle
        r="2"
        className="flow-dot"
        style={{
          offsetPath: "path('M500,0 V100 H680 V50 H900')",
          animation: "flowMove1 4.5s ease-in-out infinite 2s",
        }}
      />
      <circle
        r="2.5"
        className="flow-dot"
        style={{
          offsetPath: "path('M700,150 H820 V220 H1000')",
          animation: "flowMove2 3.8s ease-in-out infinite 0.4s",
        }}
      />
    </svg>
  );
}

/* ─── Process Flow SVG ───────────────────────────────────────── */
function ProcessFlowSVG() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-cyan-500/15 bg-white/[0.03] p-6 mb-16">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-cyan-500/5 blur-3xl rounded-full" />
      </div>
      <p className="text-center text-xs font-mono text-cyan-400/60 uppercase tracking-widest mb-4">
        Infrastructure Operations — Network Flow
      </p>
      <div className="overflow-x-auto">
        <svg
          role="img"
          aria-label="Process flow diagram connecting the six methodology pillars"
          viewBox="0 0 860 160"
          className="w-full min-w-[540px] h-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <style>{`
              .pf-node rect { fill: oklch(0.1 0.025 270); stroke: #00D9FF; stroke-width: 1; rx: 8; }
              .pf-node text { fill: #00D9FF; font-family: monospace; font-size: 11px; text-anchor: middle; }
              .pf-label { fill: rgba(255,255,255,0.55); font-family: monospace; font-size: 9px; text-anchor: middle; }
              .pf-arrow { stroke: #00D9FF; stroke-width: 1.5; fill: none; opacity: 0.6; }
              .pf-dot { fill: #00D9FF; filter: drop-shadow(0 0 4px #00D9FF); }
              @keyframes pfFlow1 {
                0%   { offset-distance: 0%; opacity: 0; }
                10%  { opacity: 1; }
                90%  { opacity: 1; }
                100% { offset-distance: 100%; opacity: 0; }
              }
              @keyframes pfNodeGlow {
                0%, 100% { filter: drop-shadow(0 0 3px rgba(0,217,255,0.3)); }
                50%       { filter: drop-shadow(0 0 10px rgba(0,217,255,0.7)); }
              }
            `}</style>
            <marker
              id="pfArrow"
              markerWidth="7"
              markerHeight="7"
              refX="3.5"
              refY="3.5"
              orient="auto"
            >
              <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#00D9FF" opacity="0.7" />
            </marker>
          </defs>

          {/* Node boxes */}
          {[
            { x: 10, label: "01", sub: "Ticketing" },
            { x: 160, label: "02", sub: "Security" },
            { x: 310, label: "03", sub: "Backup" },
            { x: 460, label: "04", sub: "Docs" },
            { x: 610, label: "05", sub: "Vendors" },
            { x: 760, label: "06", sub: "Assets" },
          ].map((n) => (
            <g
              key={n.x}
              className="pf-node"
              style={{ animation: "pfNodeGlow 3s ease-in-out infinite" }}
            >
              <rect x={n.x} y="55" width="90" height="50" rx="8" />
              <text x={n.x + 45} y="77">
                {n.label}
              </text>
              <text
                x={n.x + 45}
                y="93"
                style={{ fontSize: 10, fill: "rgba(255,255,255,0.7)" }}
              >
                {n.sub}
              </text>
            </g>
          ))}

          {/* Connecting arrows */}
          {[100, 250, 400, 550, 700].map((x) => (
            <line
              key={x}
              x1={x}
              y1="80"
              x2={x + 60}
              y2="80"
              className="pf-arrow"
              markerEnd="url(#pfArrow)"
            />
          ))}

          {/* Flowing energy dots */}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              r="3"
              className="pf-dot"
              style={{
                offsetPath: `path('M${100 + i * 150},80 H${155 + i * 150}')`,
                animation: `pfFlow1 2s linear infinite ${i * 0.4}s`,
              }}
            />
          ))}

          {/* Top labels */}
          {[
            { x: 55, txt: "INCIDENT\nINPUT" },
            { x: 205, txt: "THREAT\nMITIGATION" },
            { x: 355, txt: "DATA\nPROTECTION" },
            { x: 505, txt: "PROCESS\nGOVERNANCE" },
            { x: 655, txt: "PARTNER\nSYNERGY" },
            { x: 805, txt: "FULL\nVISIBILITY" },
          ].map((l) => (
            <text
              key={l.x}
              x={l.x}
              y="28"
              className="pf-label"
              textAnchor="middle"
            >
              {l.txt.split("\n").map((line, j) => (
                <tspan key={line} x={l.x} dy={j === 0 ? 0 : 13}>
                  {line}
                </tspan>
              ))}
            </text>
          ))}

          {/* Bottom connector line */}
          <path
            d="M55,105 Q430,140 805,105"
            stroke="#00D9FF"
            strokeWidth="1"
            fill="none"
            strokeDasharray="4 8"
            opacity="0.2"
          />
        </svg>
      </div>
    </div>
  );
}

/* ─── Pillar Card ────────────────────────────────────────────── */
function PillarCard({ mod, i }: { mod: (typeof modules)[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      custom={i}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.22 } }}
      className="group relative rounded-2xl p-6 border border-white/10 bg-white/5 backdrop-blur-md cursor-default
                 hover:border-cyan-500/50 hover:bg-white/8 hover:shadow-2xl hover:shadow-cyan-500/15 transition-all duration-300"
      data-ocid={`pillar-card-${i}`}
    >
      {/* animated top accent */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyan-500/0 group-hover:via-cyan-500/60 to-transparent transition-all duration-500" />

      {/* step badge */}
      <span className="absolute top-4 right-4 text-[10px] font-mono font-bold text-cyan-500/40 group-hover:text-cyan-500/80 transition-colors duration-300">
        {mod.step}
      </span>

      {/* pulsing icon */}
      <motion.div
        animate={inView ? { scale: [1, 1.1, 1] } : {}}
        transition={{
          duration: 2.2,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 1.5,
          ease: "easeInOut",
        }}
        className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-5
                   group-hover:bg-cyan-500/25 group-hover:border-cyan-500/50 transition-all duration-300"
        style={{ boxShadow: inView ? "0 0 0 0 rgba(0,217,255,0)" : undefined }}
      >
        <mod.icon className="w-5 h-5 text-cyan-400" />
      </motion.div>

      {/* corner glow on hover */}
      <div className="absolute bottom-0 right-0 w-24 h-24 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500/5 blur-2xl transition-all duration-500 pointer-events-none" />

      <h3 className="font-display font-semibold text-white text-base mb-1">
        {mod.title}
      </h3>
      <p className="text-cyan-400/70 text-xs font-medium mb-3">
        {mod.highlight}
      </p>
      <p className="text-foreground/55 text-sm leading-relaxed mb-4">
        {mod.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {mod.tags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] font-mono text-cyan-400/70 bg-cyan-500/8 border border-cyan-500/15 px-2 py-0.5 rounded-full
                       group-hover:border-cyan-500/30 group-hover:text-cyan-400/90 transition-all duration-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Process Step ───────────────────────────────────────────── */
function ProcessStepDesktop({
  s,
  i,
  total,
}: { s: (typeof processSteps)[0]; i: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      custom={i}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: i * 0.12, ease: [0.4, 0, 0.2, 1] }}
      className="flex-1 flex flex-col items-center text-center relative"
      data-ocid={`process-step-${s.label.toLowerCase()}`}
    >
      {/* animated connector line */}
      {i < total - 1 && (
        <div className="absolute top-7 left-1/2 right-0 h-px z-0 overflow-hidden">
          <div className="w-full h-full bg-white/10" />
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: i * 0.12 + 0.3 }}
            className="absolute inset-0 bg-gradient-to-r from-cyan-500/50 to-cyan-500/10 origin-left"
          />
        </div>
      )}

      {/* glowing dot node */}
      <motion.div
        animate={
          inView
            ? {
                boxShadow: [
                  "0 0 0px 0px rgba(0,217,255,0)",
                  "0 0 16px 4px rgba(0,217,255,0.4)",
                  "0 0 8px 2px rgba(0,217,255,0.2)",
                ],
              }
            : {}
        }
        transition={{
          duration: 2.5,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
          delay: i * 0.2,
        }}
        className="relative z-10 w-14 h-14 rounded-full border-2 border-cyan-500/50 bg-[oklch(0.10_0.02_270)]
                   flex flex-col items-center justify-center mb-4"
      >
        <motion.div
          animate={inView ? { scale: [1, 1.3, 1] } : {}}
          transition={{
            duration: 2.5,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.3,
          }}
          className="absolute inset-0 rounded-full border border-cyan-500/20"
        />
        <span className="text-xs font-mono text-cyan-400 font-bold">
          {s.step}
        </span>
      </motion.div>

      <h4 className="font-display font-semibold text-white text-sm mb-2">
        {s.label}
      </h4>
      <p className="text-foreground/50 text-xs leading-relaxed px-2">
        {s.detail}
      </p>

      {i < total - 1 && (
        <div className="hidden lg:block absolute top-[22px] right-0 translate-x-1/2 z-20">
          <ArrowRight className="w-3.5 h-3.5 text-cyan-500/50" />
        </div>
      )}
    </motion.div>
  );
}

/* ─── Main Component ─────────────────────────────────────────── */
export default function Methodology() {
  return (
    <div className="bg-background min-h-screen">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="data-flow-bg relative overflow-hidden pt-24 pb-20 px-4 sm:px-6 border-b border-white/10">
        {/* circuit board overlay */}
        <CircuitBoardOverlay />

        {/* scan line */}
        <motion.div
          animate={{ y: ["0%", "100%"] }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="pointer-events-none absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent z-10"
          aria-hidden="true"
        />

        {/* floating particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="particle-accent"
            style={{ left: p.x, top: p.y }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
            transition={{
              duration: p.duration,
              repeat: Number.POSITIVE_INFINITY,
              delay: p.delay,
              ease: "easeInOut",
            }}
            aria-hidden="true"
          />
        ))}

        {/* radial bloom */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] rounded-full bg-cyan-500/8 blur-3xl" />
          <div className="absolute w-[300px] h-[300px] rounded-full bg-sky-400/5 blur-2xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center z-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            ITIL-Aligned Framework
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-5"
          >
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-500">
              Methodology
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-foreground/60 text-lg max-w-2xl mx-auto leading-relaxed mb-8"
          >
            A systematic, ITIL-aligned approach to IT infrastructure management
            — delivering consistency, security, and operational excellence
            across every engagement.
          </motion.p>

          {/* hero stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="flex flex-wrap justify-center gap-6 sm:gap-10"
          >
            {[
              { val: "6", label: "Core Pillars" },
              { val: "5", label: "Process Stages" },
              { val: "99.9%", label: "Uptime Target" },
              { val: "ITIL v4", label: "Framework" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-2xl font-bold text-cyan-400">
                  {stat.val}
                </p>
                <p className="text-[11px] font-mono text-foreground/45 uppercase tracking-wider mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Six Pillars Grid ──────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 relative overflow-hidden">
        {/* subtle grid bg */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#00D9FF 1px,transparent 1px),linear-gradient(to bottom,#00D9FF 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-3">
              Six Operational Pillars
            </h2>
            <p className="text-foreground/55 max-w-xl mx-auto text-sm">
              Each module addresses a critical dimension of infrastructure
              reliability, security, and governance.
            </p>
          </motion.div>

          {/* Process Flow Visualization */}
          <ProcessFlowSVG />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {modules.map((mod, i) => (
              <PillarCard key={mod.title} mod={mod} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Timeline ──────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-[oklch(0.10_0.02_270)] border-y border-white/8 relative overflow-hidden">
        {/* circuit accent */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#00D9FF 1px,transparent 1px),linear-gradient(to bottom,#00D9FF 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="max-w-5xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-3">
              Our Process
            </h2>
            <p className="text-foreground/55 max-w-lg mx-auto text-sm">
              A proven five-stage engagement model — from first contact to
              continuous optimization.
            </p>
          </motion.div>

          {/* Desktop timeline */}
          <div className="hidden md:flex items-start gap-0 relative">
            {processSteps.map((s, i) => (
              <ProcessStepDesktop
                key={s.step}
                s={s}
                i={i}
                total={processSteps.length}
              />
            ))}
          </div>

          {/* Mobile timeline */}
          <div className="md:hidden space-y-0">
            {processSteps.map((s, i) => (
              <motion.div
                key={s.step}
                custom={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4"
                data-ocid={`process-step-mobile-${s.label.toLowerCase()}`}
              >
                <div className="flex flex-col items-center">
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 0 0 rgba(0,217,255,0)",
                        "0 0 12px 3px rgba(0,217,255,0.35)",
                        "0 0 6px 1px rgba(0,217,255,0.15)",
                      ],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.3,
                    }}
                    className="w-10 h-10 rounded-full border-2 border-cyan-500/50 bg-[oklch(0.10_0.02_270)]
                               flex items-center justify-center shrink-0"
                  >
                    <span className="text-[10px] font-mono text-cyan-400 font-bold">
                      {s.step}
                    </span>
                  </motion.div>
                  {i < processSteps.length - 1 && (
                    <motion.div
                      initial={{ scaleY: 0, originY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
                      className="w-px flex-1 min-h-[28px] bg-gradient-to-b from-cyan-500/40 to-transparent mt-1"
                    />
                  )}
                </div>
                <div className="pb-7">
                  <h4 className="font-display font-semibold text-white text-sm mb-1">
                    {s.label}
                  </h4>
                  <p className="text-foreground/50 text-xs leading-relaxed">
                    {s.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative rounded-2xl border border-cyan-500/20 bg-white/5 backdrop-blur-md p-10 text-center overflow-hidden"
          >
            {/* animated corner blobs */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.12, 0.06] }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-500 blur-3xl"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1.5,
              }}
              className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500 blur-3xl"
            />

            {/* scan line */}
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
                repeatDelay: 2,
              }}
              className="pointer-events-none absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-cyan-400/6 to-transparent z-10"
              aria-hidden="true"
            />

            <div className="relative z-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/25 bg-cyan-500/8 text-cyan-400 text-[10px] font-mono uppercase tracking-widest mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Ready to Deploy
              </div>

              <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-3">
                Ready to implement structured IT operations?
              </h2>
              <p className="text-foreground/55 text-sm mb-8 max-w-xl mx-auto leading-relaxed">
                Let us apply our proven methodology to your organization and
                build a resilient, secure IT environment that scales with your
                business.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="btn-shimmer inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg font-semibold text-slate-900"
                  data-ocid="methodology-cta-audit"
                >
                  Get Free IT Audit
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg font-semibold
                             border border-white/15 bg-white/5 text-white hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-200"
                  data-ocid="methodology-cta-services"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
