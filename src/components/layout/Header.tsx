"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ChevronDown, BookOpen } from "lucide-react";
import { siteConfig } from "@/data/config";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about" },
      { label: "Vision & Mission", href: "/about/vision-mission" },
      { label: "Director's Message", href: "/about/directors-message" },
    ],
  },
  {
    label: "Courses",
    href: "/courses",
    children: [
      { label: "UPSC Civil Services", href: "/courses/upsc" },
      { label: "WBCS Examination", href: "/courses/wbcs" },
      { label: "State PSC", href: "/courses/state-psc" },
      { label: "SSC Exams", href: "/courses/ssc" },
      { label: "Railway (RRB)", href: "/courses/railway" },
      { label: "Banking & Insurance", href: "/courses/banking" },
      { label: "Foundation Course", href: "/courses/foundation" },
      { label: "Current Affairs", href: "/courses/current-affairs" },
      { label: "Mock Test Series", href: "/courses/mock-tests" },
    ],
  },
  { label: "Faculty", href: "/faculty" },
  { label: "Results", href: "/results" },
  { label: "Scholarship", href: "/scholarship" },
  {
    label: "More",
    href: "#",
    children: [
      { label: "Social Impact", href: "/social-impact" },
      { label: "Gallery", href: "/gallery" },
      { label: "Blog", href: "/blog" },
      { label: "Events", href: "/events" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Close on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-[var(--color-border)]"
            : "bg-transparent"
        )}
        role="banner"
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="Priyadarshi IAS Academy Home">
              <div className="relative w-10 h-10 lg:w-12 lg:h-12 bg-maroon-gradient rounded-xl flex items-center justify-center shadow-md">
                <BookOpen className="w-5 h-5 lg:w-6 lg:h-6 text-white" aria-hidden="true" />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full" />
              </div>
              <div className="flex flex-col">
                <div
                  className={cn(
                    "font-bold text-sm sm:text-base lg:text-lg leading-tight transition-colors",
                    scrolled ? "text-[var(--maroon-900)]" : "text-white"
                  )}
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Priyadarshi IAS
                </div>
                <div
                  className={cn(
                    "text-[8px] sm:text-xs font-medium transition-colors leading-none mt-0.5",
                    scrolled ? "text-[var(--gold-600)]" : "text-[var(--gold-300)]"
                  )}
                >
                  Education For Nation Building
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                      scrolled
                        ? isActive(item.href) && item.href !== "#"
                          ? "text-[var(--maroon-900)] bg-[var(--maroon-50)]"
                          : "text-[var(--color-text)] hover:text-[var(--maroon-800)] hover:bg-[var(--maroon-50)]"
                        : isActive(item.href) && item.href !== "#"
                        ? "text-white bg-white/15"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    )}
                    aria-current={isActive(item.href) && item.href !== "#" ? "page" : undefined}
                    aria-haspopup={item.children ? "true" : undefined}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className={cn("w-3.5 h-3.5 transition-transform", activeDropdown === item.label && "rotate-180")}
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-xl border border-[var(--color-border)] overflow-hidden min-w-52 z-50"
                        role="menu"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={cn(
                              "block px-4 py-2.5 text-sm transition-colors",
                              isActive(child.href)
                                ? "bg-[var(--maroon-50)] text-[var(--maroon-900)] font-semibold"
                                : "text-[var(--color-text)] hover:bg-[var(--maroon-50)] hover:text-[var(--maroon-800)]"
                            )}
                            role="menuitem"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Right CTAs */}
            <div className="flex items-center gap-2 lg:gap-3">
              {/* Phone */}
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className={cn(
                  "hidden md:flex items-center gap-1.5 text-sm font-medium transition-colors",
                  scrolled ? "text-[var(--maroon-800)]" : "text-white/90 hover:text-white"
                )}
                aria-label={`Call us at ${siteConfig.contact.phone}`}
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden lg:inline">{siteConfig.contact.phone}</span>
              </a>

              <Link
                href="/admissions"
                className="btn btn-gold text-[10px] sm:text-sm py-1.5 px-3 sm:py-2 sm:px-4 shrink-0"
                id="header-apply-cta"
              >
                <span className="inline sm:hidden">Apply</span>
                <span className="hidden sm:inline">Apply Now</span>
              </Link>

              {/* Mobile menu button */}
              <button
                className={cn(
                  "lg:hidden p-2 rounded-lg transition-colors",
                  scrolled
                    ? "text-[var(--color-text)] hover:bg-[var(--maroon-50)]"
                    : "text-white hover:bg-white/10"
                )}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
            aria-modal="true"
            role="dialog"
            aria-label="Mobile navigation menu"
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-[min(100vw,360px)] bg-white shadow-2xl flex flex-col h-full overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)] bg-[var(--maroon-950)] shrink-0">
                <div>
                  <div className="text-white font-bold text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                    Priyadarshi IAS Academy
                  </div>
                  <div className="text-[var(--gold-400)] text-xs">Education For Nation Building</div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/10"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav Items */}
              <nav className="flex-1 overflow-y-auto p-4 space-y-1 no-scrollbar">
                {navItems.map((item) => (
                  <div key={item.label}>
                    {item.children ? (
                      <>
                        <button
                          onClick={() =>
                            setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                          }
                          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--color-text)] hover:bg-[var(--maroon-50)] hover:text-[var(--maroon-800)] transition-colors"
                          aria-expanded={mobileExpanded === item.label}
                        >
                          {item.label}
                          <ChevronDown
                            className={cn("w-4 h-4 transition-transform", mobileExpanded === item.label && "rotate-180")}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileExpanded === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="ml-3 mt-1 space-y-0.5 border-l-2 border-[var(--maroon-100)] pl-3">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    className={cn(
                                      "block px-3 py-2 rounded-lg text-sm transition-colors",
                                      isActive(child.href)
                                        ? "text-[var(--maroon-900)] font-semibold bg-[var(--maroon-50)]"
                                        : "text-[var(--color-text-muted)] hover:text-[var(--maroon-800)] hover:bg-[var(--maroon-50)]"
                                    )}
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          "block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                          isActive(item.href)
                            ? "text-[var(--maroon-900)] font-semibold bg-[var(--maroon-50)]"
                            : "text-[var(--color-text)] hover:text-[var(--maroon-800)] hover:bg-[var(--maroon-50)]"
                        )}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              {/* Footer */}
              <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-bg-section)] space-y-3 shrink-0">
                <Link href="/admissions" className="btn btn-primary w-full justify-center" id="mobile-apply-cta">
                  Apply Now
                </Link>
                <Link href="/contact" className="btn btn-outline w-full justify-center bg-white">
                  Book Free Counseling
                </Link>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--maroon-800)] transition-colors mt-2"
                >
                  <Phone className="w-4 h-4" />
                  {siteConfig.contact.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
