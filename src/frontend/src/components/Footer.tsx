import { Link } from "@tanstack/react-router";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Methodology", to: "/methodology" },
  { label: "IT Solutions", to: "/solutions" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
] as const;

const services = [
  "Shared IT Support",
  "IT Service Management",
  "Cloud Infrastructure",
  "Remote Infrastructure",
  "Network Security",
  "Asset Management",
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer
      className="bg-[oklch(0.07_0.02_270)] border-t border-white/10"
      aria-label="Footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src="/assets/images/zavasi-logo.png"
                alt="Zavasi Technologies"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Enterprise IT Support & Cybersecurity solutions tailored for SMBs.
              Protecting your infrastructure with enterprise-grade expertise.
            </p>

            {/* Directors attribution */}
            <div className="mb-5 p-3 rounded-lg border border-cyan-500/15 bg-cyan-500/5">
              <p className="text-xs text-muted-foreground/70 uppercase tracking-wider mb-1.5 font-medium">
                Directors
              </p>
              <p className="text-sm font-semibold text-foreground/90 leading-snug">
                Nithin KV
                <span className="text-cyan-500/60 mx-1.5">&</span>
                Dilip Kumar
              </p>
              <p className="text-xs text-cyan-400/70 mt-0.5">
                Zavasi Technologies Private Limited
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              24×7 Support Active
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground text-sm hover:text-cyan-400 transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-cyan-500/40 group-hover:bg-cyan-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((svc) => (
                <li key={svc}>
                  <span className="text-muted-foreground text-sm flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-cyan-500/40" />
                    {svc}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <span className="text-muted-foreground text-sm">
                  #30, 2nd Floor, 2nd Main Road,
                  <br />
                  Sheshadripuram,
                  <br />
                  Bangalore – 560020
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href="tel:+919880040554"
                  className="text-muted-foreground text-sm hover:text-cyan-400 transition-colors"
                >
                  +91 98800 40554
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href="mailto:support@zavasi.com"
                  className="text-muted-foreground text-sm hover:text-cyan-400 transition-colors"
                >
                  support@zavasi.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Animated dot separator */}
        <div className="mt-10 mb-4 flex items-center gap-3">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="dot-separator">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {year} Zavasi Technologies Private Limited. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground/60 text-xs hover:text-muted-foreground transition-colors flex items-center gap-1"
          >
            Built with love using caffeine.ai
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
