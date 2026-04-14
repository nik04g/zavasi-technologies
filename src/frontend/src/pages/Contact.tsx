import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Lock,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
  Shield,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";
import type { Easing } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface ContactFormData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

const contactDetails = [
  {
    icon: MapPin,
    label: "Office Address",
    lines: [
      "#30, 2nd Floor, 2nd Main Road,",
      "Sheshadripuram, Bangalore – 560020",
    ],
    href: null,
  },
  {
    icon: Phone,
    label: "Phone",
    lines: ["+91 9880040554"],
    href: "tel:+919880040554",
  },
  {
    icon: Mail,
    label: "Email",
    lines: ["support@zavasi.com"],
    href: "mailto:support@zavasi.com",
  },
  {
    icon: Clock,
    label: "Support Hours",
    lines: ["Monday – Friday: 9 AM – 6 PM IST", "Emergency Support: 24 × 7"],
    href: null,
  },
];

const auditItems = [
  { icon: Wifi, label: "Network vulnerability scan & perimeter assessment" },
  { icon: Lock, label: "Endpoint security posture review" },
  { icon: Search, label: "Active Directory & access control audit" },
  { icon: Shield, label: "Firewall & UTM configuration check" },
];

const customEase: Easing = [0.4, 0, 0.2, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.09, ease: customEase },
  }),
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  async function onSubmit(data: ContactFormData) {
    setLoading(true);
    try {
      await new Promise<void>((r) => setTimeout(r, 1100));
      console.log("Contact submitted:", data);
      setSubmitted(true);
      reset();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── Hero — data-flow-bg ──────────────────────── */}
      <section className="data-flow-bg relative overflow-hidden py-24 md:py-32">
        {/* Radial glow overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,oklch(0.65_0.22_270_/_0.12),transparent)] z-10" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/8 blur-3xl rounded-full z-10" />

        {/* Shield image */}
        <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[300px] h-[300px] opacity-15 hidden lg:block z-10">
          <img
            src="/assets/generated/contact-security-shield.dim_600x600.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        {/* Particle accents */}
        <span
          className="particle-accent"
          style={{ top: "20%", left: "6%", animationDelay: "0s" }}
        />
        <span
          className="particle-accent"
          style={{
            top: "65%",
            left: "4%",
            animationDelay: "1s",
            width: "6px",
            height: "6px",
          }}
        />
        <span
          className="particle-accent"
          style={{ top: "35%", right: "12%", animationDelay: "0.5s" }}
        />

        <div className="relative z-20 mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-400"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Contact Us
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl"
          >
            Get in{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Touch
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Ready to secure your infrastructure? Reach out for a{" "}
            <span className="font-medium text-cyan-400">free audit</span> — our
            engineers respond within one business day.
          </motion.p>

          {/* Leadership subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-6 text-xs text-muted-foreground/60"
          >
            Led by Directors{" "}
            <span className="text-muted-foreground font-medium">Nithin KV</span>{" "}
            &amp;{" "}
            <span className="text-muted-foreground font-medium">
              Dilip Kumar
            </span>
          </motion.p>
        </div>
      </section>

      {/* ── Two-column layout ────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* ── Left: company details ── */}
          <motion.div
            className="space-y-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div custom={0} variants={fadeUp}>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Zavasi Technologies Private Limited
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                IT Infrastructure &amp; Cybersecurity · Bangalore, India
              </p>
            </motion.div>

            {contactDetails.map((item, i) => (
              <motion.div
                key={item.label}
                custom={i + 1}
                variants={fadeUp}
                className="card-glass flex items-start gap-4 group"
                data-ocid={`contact-card-${item.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                <span className="contact-icon-glow mt-0.5">
                  <item.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="block text-sm font-medium text-cyan-400 transition-smooth hover:text-cyan-300 hover:underline"
                    >
                      {item.lines[0]}
                    </a>
                  ) : (
                    item.lines.map((line) => (
                      <p key={line} className="text-sm text-foreground/80">
                        {line}
                      </p>
                    ))
                  )}
                </div>
              </motion.div>
            ))}

            {/* Map placeholder */}
            <motion.div custom={5} variants={fadeUp}>
              <div className="card-glass overflow-hidden p-0">
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-background/70 via-card/50 to-cyan-950/30">
                  {/* Mini grid */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(oklch(0.65 0.22 270 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.65 0.22 270 / 0.3) 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />
                  <div className="relative flex flex-col items-center gap-3 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-500/40 bg-cyan-500/15 text-cyan-400">
                      <MapPin className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">
                        Sheshadripuram, Bangalore
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Karnataka, India – 560020
                      </p>
                    </div>
                    <a
                      href="https://maps.google.com/?q=Sheshadripuram+Bangalore+560020"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400 transition-smooth hover:bg-cyan-500/20"
                      data-ocid="contact-map-link"
                    >
                      Open in Google Maps <ChevronRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
                <div className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
                  #30, 2nd Floor, 2nd Main Road, Sheshadripuram, Bangalore –
                  560020
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: contact form ── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div custom={0} variants={fadeUp} className="card-glass">
              {submitted ? (
                /* Success state */
                <div
                  className="flex min-h-[460px] flex-col items-center justify-center gap-5 text-center"
                  data-ocid="contact-success"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-cyan-500/40 bg-cyan-500/15 text-cyan-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-display text-xl font-bold text-foreground">
                      Message Sent!
                    </h3>
                    <p className="max-w-xs text-sm text-muted-foreground">
                      Thank you for reaching out. Our team will respond within
                      one business day. For urgent issues, call{" "}
                      <a
                        href="tel:+919880040554"
                        className="text-cyan-400 hover:underline"
                      >
                        +91 9880040554
                      </a>
                      .
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-foreground/70 transition-smooth hover:border-cyan-500/40 hover:text-foreground"
                    data-ocid="contact-send-another"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                /* Form */
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                  noValidate
                  data-ocid="contact-form"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Send Us a Message
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Fill in the form and we'll get back to you promptly.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="fullName"
                        className="text-xs font-semibold uppercase tracking-widest text-muted-foreground"
                      >
                        Full Name <span className="text-cyan-400">*</span>
                      </Label>
                      <Input
                        id="fullName"
                        placeholder="Rajesh Kumar"
                        data-ocid="contact-input-name"
                        className="border-border bg-white/5 text-foreground placeholder:text-muted-foreground/40 transition-all duration-200 focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 focus:shadow-[0_0_12px_oklch(0.65_0.22_270_/_0.15)]"
                        {...register("fullName", {
                          required: "Full name is required",
                        })}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-destructive">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="text-xs font-semibold uppercase tracking-widest text-muted-foreground"
                      >
                        Email Address <span className="text-cyan-400">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="rajesh@company.com"
                        data-ocid="contact-input-email"
                        className="border-border bg-white/5 text-foreground placeholder:text-muted-foreground/40 transition-all duration-200 focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 focus:shadow-[0_0_12px_oklch(0.65_0.22_270_/_0.15)]"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "Enter a valid email address",
                          },
                        })}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="subject"
                      className="text-xs font-semibold uppercase tracking-widest text-muted-foreground"
                    >
                      Subject <span className="text-cyan-400">*</span>
                    </Label>
                    <Input
                      id="subject"
                      placeholder="Request for Free Network Security Audit"
                      data-ocid="contact-input-subject"
                      className="border-border bg-white/5 text-foreground placeholder:text-muted-foreground/40 transition-all duration-200 focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 focus:shadow-[0_0_12px_oklch(0.65_0.22_270_/_0.15)]"
                      {...register("subject", {
                        required: "Subject is required",
                      })}
                    />
                    {errors.subject && (
                      <p className="text-xs text-destructive">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="text-xs font-semibold uppercase tracking-widest text-muted-foreground"
                    >
                      Message <span className="text-cyan-400">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Tell us about your organization, current IT setup, and what you'd like to achieve..."
                      data-ocid="contact-input-message"
                      className="resize-none border-border bg-white/5 text-foreground placeholder:text-muted-foreground/40 transition-all duration-200 focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 focus:shadow-[0_0_12px_oklch(0.65_0.22_270_/_0.15)]"
                      {...register("message", {
                        required: "Message is required",
                      })}
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    data-ocid="contact-submit"
                    className="btn-shimmer w-full gap-2 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 bg-transparent border-0"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900/30 border-t-slate-900" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    We typically respond within 1 business day. Urgent?{" "}
                    <a
                      href="tel:+919880040554"
                      className="text-cyan-400 hover:underline"
                    >
                      Call +91 9880040554
                    </a>
                    .
                  </p>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Free Audit CTA ──────────────────────────── */}
      <section className="border-t border-border bg-card py-20">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="card-glass glow-cyan overflow-hidden text-center"
          >
            {/* Cyan accent bar */}
            <div className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-400">
              <Shield className="h-3.5 w-3.5" />
              No-Cost Assessment
            </span>

            <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Get a Free Network{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">
                Security Audit
              </span>
            </h2>

            <p className="mx-auto mb-10 max-w-2xl text-muted-foreground">
              Our engineers conduct a thorough, no-obligation assessment of your
              IT environment. We identify vulnerabilities before attackers do —
              at zero cost to you.
            </p>

            {/* Audit scope grid with pulsing dots */}
            <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {auditItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex flex-col items-center gap-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4 text-center group hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-smooth"
                  data-ocid={`audit-item-${i}`}
                >
                  {/* Pulsing dot indicator */}
                  <div className="flex items-center justify-center gap-2">
                    <span className="audit-item-dot" />
                    <div className="icon-pulse-glow w-10 h-10">
                      <item.icon className="h-5 w-5 text-cyan-400" />
                    </div>
                  </div>
                  <p className="text-xs font-medium leading-snug text-foreground/80">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <a
              href="mailto:support@zavasi.com?subject=Free%20Network%20Security%20Audit%20Request"
              data-ocid="cta-audit-email"
            >
              <button
                className="btn-shimmer gap-2 px-8 py-3 text-sm font-semibold inline-flex items-center"
                type="button"
              >
                <Mail className="h-4 w-4" />
                Request Free Audit
              </button>
            </a>

            <div className="mb-2 mt-6 h-px w-full bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
            <p className="text-xs text-muted-foreground">
              No vendor lock-in · No obligation · Results delivered within 5
              business days
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Director signature footer ──────────────── */}
      <section className="border-t border-border py-8 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-4xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-6">
            {[
              { name: "Nithin KV", title: "Director, Zavasi Technologies" },
              { name: "Dilip Kumar", title: "Director, Zavasi Technologies" },
            ].map((leader) => (
              <div key={leader.name} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500/30 to-primary/20 border border-cyan-500/25 flex items-center justify-center">
                  <span className="text-xs font-bold text-cyan-400">
                    {leader.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground leading-none">
                    {leader.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {leader.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground text-center sm:text-right">
            Zavasi Technologies Private Limited
            <br />
            Bangalore – 560020, India
          </p>
        </motion.div>
      </section>
    </div>
  );
}
