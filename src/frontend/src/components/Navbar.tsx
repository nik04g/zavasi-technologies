import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Methodology", to: "/methodology" },
  { label: "IT Solutions", to: "/solutions" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const prevPath = useRef(currentPath);

  if (prevPath.current !== currentPath) {
    prevPath.current = currentPath;
    setIsOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[oklch(0.10_0.02_270)]/95 backdrop-blur-xl border-b border-white/10 shadow-elevated"
          : "bg-[oklch(0.08_0_0)]/80 backdrop-blur-md border-b border-white/5",
      )}
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img
              src="/assets/images/zavasi-logo.png"
              alt="Zavasi Technologies"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "nav-link-animated px-3 py-2 rounded-md text-sm font-medium transition-all duration-200",
                  currentPath === link.to
                    ? "text-cyan-400 bg-cyan-500/10"
                    : "text-foreground/70 hover:text-foreground hover:bg-white/5",
                )}
                data-ocid={`nav-${link.label.toLowerCase().replace(" ", "-")}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 btn-shimmer px-5 text-sm rounded-lg"
              data-ocid="nav-cta-audit"
            >
              Get Free Audit
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 rounded-md flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-white/10 transition-all duration-200"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              data-ocid="nav-hamburger"
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-white/10",
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
        data-ocid="nav-mobile-menu"
      >
        <div className="bg-[oklch(0.10_0.02_270)] px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "px-4 py-3 rounded-md text-sm font-medium transition-all duration-200",
                currentPath === link.to
                  ? "text-cyan-400 bg-cyan-500/10"
                  : "text-foreground/70 hover:text-foreground hover:bg-white/5",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="mt-3 btn-shimmer px-4 rounded-lg text-sm text-center"
            data-ocid="nav-mobile-cta"
          >
            Get Free Audit
          </Link>
        </div>
      </div>
    </header>
  );
}
