import Link from "next/link";
import { BookOpen, Phone, Mail, MapPin, PlayCircle, Camera, Users, MessageCircle, AtSign, Heart } from "lucide-react";
import { siteConfig } from "@/data/config";

const footerLinks = {
  courses: [
    { label: "UPSC Civil Services", href: "/courses/upsc" },
    { label: "WBCS Examination", href: "/courses/wbcs" },
    { label: "State PSC", href: "/courses/state-psc" },
    { label: "SSC Exams", href: "/courses/ssc" },
    { label: "Railway (RRB)", href: "/courses/railway" },
    { label: "Banking & Insurance", href: "/courses/banking" },
    { label: "Foundation Course", href: "/courses/foundation" },
    { label: "Mock Test Series", href: "/courses/mock-tests" },
  ],
  quickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Our Faculty", href: "/faculty" },
    { label: "Success Stories", href: "/results" },
    { label: "Scholarship Program", href: "/scholarship" },
    { label: "Social Impact", href: "/social-impact" },
    { label: "Gallery", href: "/gallery" },
    { label: "Blog & Resources", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Admissions", href: "/admissions" },
  ],
};

const socialLinks = [
  { icon: PlayCircle, href: siteConfig.social.youtube, label: "YouTube" },
  { icon: Camera, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: Users, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: MessageCircle, href: siteConfig.social.telegram, label: "Telegram" },
  { icon: AtSign, href: siteConfig.social.twitter, label: "Twitter/X" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--maroon-950)] text-white" role="contentinfo">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="container-site py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2
                className="text-2xl md:text-3xl font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Ready to Begin Your IAS Journey?
              </h2>
              <p className="text-white/70 text-sm md:text-base">
                Join 12,500+ aspirants who trust Priyadarshi IAS Academy.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <Link href="/admissions" className="btn btn-gold" id="footer-apply-cta">
                Apply Now
              </Link>
              <Link href="/contact" className="btn btn-outline-white">
                Free Counseling
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-site py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5" aria-label="Priyadarshi IAS Academy Home">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--maroon-700)] to-[var(--maroon-500)] rounded-xl flex items-center justify-center shadow-lg border border-white/10">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                  Priyadarshi IAS Academy
                </div>
                <div className="text-[var(--gold-400)] text-xs">Est. {siteConfig.foundedYear}</div>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              "{siteConfig.tagline}" — Our mission since {siteConfig.foundedYear}. Creating ethical civil servants for a Viksit Bharat.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${label}`}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[var(--gold-600)] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4 text-white" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Courses Column */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Our Courses
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.courses.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/60 hover:text-[var(--gold-400)] text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/60 hover:text-[var(--gold-400)] text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--gold-400)] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-white/60 text-sm leading-relaxed">
                  {siteConfig.contact.address}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-white/60 hover:text-[var(--gold-400)] text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--gold-400)] shrink-0" aria-hidden="true" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 text-white/60 hover:text-[var(--gold-400)] text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--gold-400)] shrink-0" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>

            {/* Trust Badges */}
            <div className="mt-6 grid grid-cols-2 gap-2">
              {[
                { value: "847+", label: "Selections" },
                { value: "10+", label: "Years" },
                { value: "AIR 12", label: "Top Rank" },
                { value: "320+", label: "Scholarships" },
              ].map(({ value, label }) => (
                <div key={label} className="bg-white/5 rounded-xl p-2.5 text-center border border-white/10">
                  <div className="text-[var(--gold-400)] font-bold text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                    {value}
                  </div>
                  <div className="text-white/50 text-xs">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-site py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs text-center md:text-left">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-1 text-white/40 text-xs">
              <span>Built with</span>
              <Heart className="w-3 h-3 text-red-400 fill-red-400" aria-hidden="true" />
              <span>for India's Civil Service Aspirants by</span>
              <a
                href="https://abvicky.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--gold-400)] hover:underline font-semibold"
              >
                Vicky Prasad Mahato
              </a>
            </div>
            <div className="flex items-center gap-4">
              {footerLinks.legal.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-white/40 hover:text-white/70 text-xs transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
