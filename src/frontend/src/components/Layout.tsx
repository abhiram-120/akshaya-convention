import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { FloatingActions } from "./FloatingActions";

const NAV_LINKS = [
  { label: "Venues", href: "#venues" },
  { label: "Gallery", href: "#gallery" },
  { label: "Amenities", href: "#amenities" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-elegant ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border/40 shadow-luxury-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          data-ocid="nav.logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center transition-elegant group-hover:bg-primary/30">
            <span className="font-display text-primary font-bold text-base">
              A
            </span>
          </div>
          <div>
            <p className="font-display text-foreground font-semibold text-sm leading-tight">
              Akshaya
            </p>
            <p className="font-mono text-[10px] text-primary tracking-wider uppercase">
              Convention Center
            </p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              data-ocid={`nav.${link.label.toLowerCase()}_link`}
              onClick={() => scrollTo(link.href)}
              className="font-body text-sm text-muted-foreground hover:text-primary transition-quick"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            data-ocid="nav.book_button"
            onClick={() => scrollTo("#contact")}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-full font-body text-sm font-medium hover:bg-primary/90 transition-elegant shadow-luxury-sm"
          >
            Book Now
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          data-ocid="nav.menu_toggle"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-foreground hover:text-primary transition-quick p-1"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-card/98 backdrop-blur-md border-b border-border/40">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="text-left py-3 px-2 font-body text-base text-muted-foreground hover:text-primary transition-quick border-b border-border/20 last:border-0"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              data-ocid="nav.mobile_book_button"
              onClick={() => scrollTo("#contact")}
              className="mt-3 w-full py-3 bg-primary text-primary-foreground rounded-full font-body font-medium text-sm hover:bg-primary/90 transition-elegant"
            >
              Book Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(
    typeof window !== "undefined"
      ? window.location.hostname
      : "akshaya-convention",
  );

  return (
    <footer className="bg-card border-t border-border/40 py-10 mt-0">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
                <span className="font-display text-primary font-bold text-sm">
                  A
                </span>
              </div>
              <div>
                <p className="font-display text-foreground font-semibold text-sm">
                  Akshaya
                </p>
                <p className="font-mono text-[9px] text-primary tracking-wider uppercase">
                  Convention Center
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Premium event venues crafted for your most cherished celebrations
              and corporate milestones.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.querySelector(link.href);
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-xs text-muted-foreground hover:text-primary transition-quick"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-3">
              Contact
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <a
                  href="tel:+919246651930"
                  className="hover:text-primary transition-quick"
                >
                  +91 92466 51930
                </a>
              </li>
              <li>
                <a
                  href="tel:+919494840088"
                  className="hover:text-primary transition-quick"
                >
                  +91 94948 40088
                </a>
              </li>
              <li>
                <a
                  href="mailto:events@akshayaconvention.com"
                  className="hover:text-primary transition-quick"
                >
                  events@akshayaconvention.com
                </a>
              </li>
              <li className="leading-relaxed">
                NFCL Rd, Krishna Nagar, Ranga Rao Nagar, Vakalapudi, Kakinada —
                533003, Andhra Pradesh
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                data-ocid="footer.instagram_link"
                className="text-muted-foreground hover:text-primary transition-quick"
              >
                <svg
                  role="img"
                  aria-label="Instagram"
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                data-ocid="footer.facebook_link"
                className="text-muted-foreground hover:text-primary transition-quick"
              >
                <svg
                  role="img"
                  aria-label="Facebook"
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                data-ocid="footer.youtube_link"
                className="text-muted-foreground hover:text-primary transition-quick"
              >
                <svg
                  role="img"
                  aria-label="YouTube"
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="divider-gold opacity-30 mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <p>© {year} Akshaya Convention Center. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-quick"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
