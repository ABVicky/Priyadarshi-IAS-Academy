"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Phone,
  Calendar,
  Star,
  GraduationCap,
  Users,
  Award,
  BookOpen,
  Target,
  Shield,
  Lightbulb,
  Globe,
  ChevronDown,
  Quote,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/data/config";
import { courses } from "@/data/courses";
import { faculty } from "@/data/faculty";
import { testimonials } from "@/data/testimonials";
import { homepageFaqs } from "@/data/faqs";
import { results } from "@/data/results";
import { socialImpact } from "@/data/social-impact";
import { cn } from "@/lib/utils";
import InfiniteMarquee from "@/components/ui/InfiniteMarquee";

/* ============================================================
   ANIMATION VARIANTS
   ============================================================ */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ============================================================
   SECTION WRAPPER
   ============================================================ */
function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ============================================================
   STAT COUNTER
   ============================================================ */
function AnimatedStat({ value, label, suffix = "" }: { value: string; label: string; suffix?: string }) {
  return (
    <motion.div variants={fadeUp} className="text-center px-4">
      <div
        className="text-3xl md:text-4xl font-bold text-white mb-1"
        style={{ fontFamily: "var(--font-playfair)" }}
        aria-label={`${value}${suffix} ${label}`}
      >
        <span className="text-[var(--gold-400)]">{value}</span>
        {suffix && <span className="text-[var(--gold-400)]">{suffix}</span>}
      </div>
      <div className="text-white/70 text-sm font-medium">{label}</div>
    </motion.div>
  );
}

/* ============================================================
   FAQ ACCORDION ITEM
   ============================================================ */
function FaqItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = (function () {
    const { useState } = require("react");
    return useState(index === 0);
  })();

  return (
    <div className="accordion-item">
      <button
        className="accordion-trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <ChevronDown
          className={cn("w-5 h-5 text-[var(--maroon-500)] transition-transform shrink-0", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <p className="accordion-content">{answer}</p>
      </motion.div>
    </div>
  );
}

/* ============================================================
   HOMEPAGE COMPONENT
   ============================================================ */
export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <>
      {/* ====================================================
          HERO SECTION
          ==================================================== */}
      <section
        ref={heroRef}
        className="hero-section"
        aria-label="Hero — Priyadarshi IAS Academy"
      >
        {/* Parallax Background Pattern */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          {/* Decorative circles */}
          <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-[var(--gold-600)]/5 blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-[var(--saffron)]/5 blur-3xl" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </motion.div>

        <div className="container-site relative z-10 py-32 pt-40">
          <div className="max-w-4xl mx-auto text-center">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-8 backdrop-blur-sm"
              aria-label="India's Premier Civil Services Academy"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--gold-400)] animate-pulse" aria-hidden="true" />
              India's Premier Civil Services Academy
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-white font-bold leading-[1.15] mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Education Should{" "}
              <span
                className="relative"
                style={{
                  background: "linear-gradient(135deg, var(--gold-400), var(--saffron))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Never Depend
              </span>{" "}
              Upon Financial Status
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/75 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10"
            >
              Join India's most trusted civil services academy. World-class UPSC, WBCS &
              PSC coaching with full scholarships for deserving students. Creating ethical
              leaders for a Viksit Bharat.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4 mb-16"
            >
              <Link
                href="/admissions"
                className="btn btn-gold btn-lg"
                id="hero-apply-now-cta"
              >
                Apply Now
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn btn-outline-white btn-lg"
                id="hero-counseling-cta"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Book Free Counseling
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden"
              role="list"
              aria-label="Academy statistics"
            >
              {[
                { value: `${siteConfig.stats.selections}+`, label: "Total Selections" },
                { value: `${(siteConfig.stats.students / 1000).toFixed(1)}K+`, label: "Students Trained" },
                { value: `${siteConfig.stats.years}+`, label: "Years of Excellence" },
                { value: `${siteConfig.stats.scholarships}+`, label: "Scholarships Given" },
              ].map(({ value, label }, index) => (
                <div
                  key={label}
                  className={cn(
                    "py-5 px-3 border-white/10",
                    index < 2 ? "border-b md:border-b-0" : "",
                    index % 2 === 0 ? "border-r" : "",
                    index < 3 ? "md:border-r" : ""
                  )}
                  role="listitem"
                >
                  <AnimatedStat value={value} label={label} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5 text-white/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* Endless scroll selections ribbon */}
      <InfiniteMarquee speed={35} />

      {/* ====================================================
          MISSION STATEMENT
          ==================================================== */}
      <Section className="section-py bg-white" id="mission">
        <div className="container-site">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div variants={fadeUp} className="section-label mb-6">
              Our Core Belief
            </motion.div>
            <motion.blockquote
              variants={fadeUp}
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-snug mb-8 text-[var(--color-text)]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              We exist to prove that{" "}
              <span className="text-gradient-premium">financial barriers</span>{" "}
              should never block a brilliant mind from serving the nation.
            </motion.blockquote>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {[
                {
                  icon: Shield,
                  title: "Ethical Leadership",
                  desc: "We don't just prepare candidates — we cultivate ethical, value-driven civil servants who will transform India.",
                },
                {
                  icon: GraduationCap,
                  title: "Affordable Excellence",
                  desc: "World-class coaching at affordable prices, with full scholarships for students who deserve it most.",
                },
                {
                  icon: Globe,
                  title: "Nation Building",
                  desc: "Every selection at PIAS is a step toward building the India our constitution envisions — just, equal, and prosperous.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <motion.div key={title} variants={fadeUp} className="card p-6 text-left">
                  <div className="w-12 h-12 rounded-xl bg-[var(--maroon-50)] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[var(--maroon-700)]" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-[var(--color-text)]">{title}</h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ====================================================
          TRUSTED BY NUMBERS
          ==================================================== */}
      <Section className="section-py bg-maroon-gradient relative overflow-hidden" id="stats">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-white/3 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[var(--gold-600)]/10 blur-3xl" />
        </div>
        <div className="container-site relative z-10">
          <div className="text-center mb-12">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-4">
              Trusted by Thousands
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-white" style={{ fontFamily: "var(--font-playfair)" }}>
              A Decade of Creating Change-Makers
            </motion.h2>
          </div>
          <motion.div variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Award, value: "847+", label: "Total Selections", sub: "UPSC, WBCS & PSC" },
              { icon: Users, value: "12,500+", label: "Students Trained", sub: "Across all exams" },
              { icon: Star, value: "AIR 12", label: "Best UPSC Rank", sub: "UPSC CSE 2023" },
              { icon: GraduationCap, value: "320+", label: "Scholarships", sub: "100% fee waivers" },
            ].map(({ icon: Icon, value, label, sub }) => (
              <motion.div key={label} variants={fadeUp} className="impact-stat-card">
                <Icon className="w-8 h-8 text-[var(--gold-400)] mx-auto mb-3" aria-hidden="true" />
                <div
                  className="text-3xl font-bold text-white mb-1"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {value}
                </div>
                <div className="text-white/90 font-medium text-sm">{label}</div>
                <div className="text-white/50 text-xs mt-1">{sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ====================================================
          FEATURED COURSES
          ==================================================== */}
      <Section className="section-py bg-[var(--color-bg-section)]" id="courses">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-4">
              Our Programmes
            </motion.div>
            <motion.h2 variants={fadeUp}>
              Every Path to Civil Service, Covered
            </motion.h2>
            <motion.p variants={fadeUp}>
              From UPSC to WBCS, SSC to Banking — we prepare India's future administrators with
              world-class curriculum and personalized mentorship.
            </motion.p>
          </div>

          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 6).map((course) => (
              <motion.div key={course.id} variants={fadeUp}>
                <Link href={`/courses/${course.slug}`} className="course-card group block">
                  <div className="flex items-start justify-between mb-3">
                    <div className="course-card-icon text-2xl" aria-hidden="true">{course.icon}</div>
                    {course.badge && (
                      <span className="badge badge-gold text-xs">{course.badge}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-base mb-1 text-[var(--color-text)] group-hover:text-[var(--maroon-800)] transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] mb-4 line-clamp-2 flex-1">
                    {course.tagline}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)] mt-auto">
                    <div>
                      <div className="text-xs text-[var(--color-text-light)]">Duration</div>
                      <div className="text-sm font-semibold text-[var(--color-text)]">{course.duration}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-[var(--color-text-light)]">Starting from</div>
                      <div className="text-sm font-bold text-[var(--maroon-800)]">{course.fees.general}</div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="text-center mt-10">
            <Link href="/courses" className="btn btn-outline" id="view-all-courses-cta">
              View All Courses
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ====================================================
          SCHOLARSHIP CTA
          ==================================================== */}
      <Section className="section-py" id="scholarship">
        <div className="container-site">
          <div className="relative rounded-3xl overflow-hidden bg-maroon-gradient p-8 md:p-14 text-white">
            {/* BG Decoration */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[var(--gold-600)]/10 blur-3xl pointer-events-none" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--gold-600)]/20 border border-[var(--gold-400)]/30 text-[var(--gold-300)] text-sm font-medium mb-5">
                  <Star className="w-3.5 h-3.5" aria-hidden="true" />
                  Scholarship Program — Fully Funded Education
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug" style={{ fontFamily: "var(--font-playfair)" }}>
                  Deserve to Serve India?
                  <br />
                  <span style={{ color: "var(--gold-400)" }}>Fee Should Not Stop You.</span>
                </h2>
                <p className="text-white/75 leading-relaxed mb-6 max-w-lg">
                  Our scholarship program awards up to{" "}
                  <strong className="text-white">100% fee waiver</strong> to students from
                  economically weaker sections. {siteConfig.stats.scholarships}+ students have
                  already benefited. Apply today — your dream is our mission.
                </p>
                <ul className="space-y-2.5 mb-8">
                  {[
                    "Up to 100% fee waiver based on financial need",
                    "Merit scholarships for academic excellence",
                    "Free study materials and notes",
                    "Access to all mock tests at no cost",
                    "Dedicated scholarship mentor",
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-white/80 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[var(--gold-400)] shrink-0" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Link href="/scholarship" className="btn btn-gold" id="scholarship-apply-cta">
                    Apply for Scholarship
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link href="/scholarship" className="btn btn-outline-white">
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Scholarship Card */}
              <div className="shrink-0 w-full lg:w-72">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
                  <div className="text-center mb-5">
                    <div className="text-5xl mb-3" aria-hidden="true">🎓</div>
                    <div className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>
                      320+
                    </div>
                    <div className="text-[var(--gold-300)] text-sm">Students on Full Scholarship</div>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: "General Students", pct: "30–70% Off" },
                      { label: "EWS Students", pct: "Up to 100% Off" },
                      { label: "Merit Scholars", pct: "50% Off" },
                    ].map(({ label, pct }) => (
                      <div key={label} className="flex items-center justify-between">
                        <span className="text-white/70 text-sm">{label}</span>
                        <span className="text-[var(--gold-300)] text-sm font-semibold">{pct}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ====================================================
          SUCCESS STORIES / RESULTS
          ==================================================== */}
      <Section className="section-py bg-white" id="results">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-4">
              Our Pride
            </motion.div>
            <motion.h2 variants={fadeUp}>
              Stories That Inspire India
            </motion.h2>
            <motion.p variants={fadeUp}>
              Every selection at PIAS is a testament to resilience, dedication, and the power
              of education. Meet some of our stars.
            </motion.p>
          </div>

          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {results.slice(0, 4).map((result) => (
              <motion.div key={result.id} variants={fadeUp} className="result-card">
                {/* Avatar placeholder */}
                <div
                  className="w-16 h-16 rounded-full bg-[var(--maroon-100)] flex items-center justify-center text-2xl font-bold text-[var(--maroon-700)] mx-auto mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                  aria-label={result.name}
                >
                  {result.name.charAt(0)}
                </div>
                <div className="rank-badge mb-2" aria-label={`Rank: ${result.rank}`}>{result.rank}</div>
                <div className="font-bold text-[var(--color-text)] mb-0.5">{result.name}</div>
                <div className="text-xs text-[var(--color-text-muted)] mb-3">{result.exam} · {result.year}</div>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed italic line-clamp-3">
                  "{result.quote}"
                </p>
                {result.background && (
                  <div className="mt-3 px-3 py-1.5 bg-[var(--maroon-50)] rounded-lg text-xs text-[var(--maroon-700)] font-medium">
                    {result.background}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="text-center mt-10">
            <Link href="/results" className="btn btn-outline" id="all-results-cta">
              View All Results
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ====================================================
          FACULTY SPOTLIGHT
          ==================================================== */}
      <Section className="section-py bg-[var(--color-bg-section)]" id="faculty">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-4">
              Expert Faculty
            </motion.div>
            <motion.h2 variants={fadeUp}>
              Learn from India's Best
            </motion.h2>
            <motion.p variants={fadeUp}>
              Retired IAS officers, Ph.D. scholars, and subject matter experts who have
              spent decades mastering their fields — and now devote their expertise to your success.
            </motion.p>
          </div>

          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {faculty.filter((f) => f.featured).map((member) => (
              <motion.div key={member.id} variants={fadeUp} className="faculty-card p-6">
                <div className="flex items-start gap-4 mb-4">
                  {/* Avatar */}
                  <div
                    className="faculty-avatar flex-shrink-0 bg-[var(--maroon-100)] flex items-center justify-center text-2xl font-bold text-[var(--maroon-700)]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                    aria-label={member.name}
                  >
                    {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--color-text)] text-base">{member.name}</h3>
                    <p className="text-[var(--maroon-700)] text-xs font-medium">{member.designation}</p>
                    <p className="text-[var(--color-text-light)] text-xs mt-0.5">{member.experience}</p>
                  </div>
                </div>
                <p className="text-sm text-[var(--color-text-muted)] italic leading-relaxed mb-4 line-clamp-3">
                  "{member.philosophy}"
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {member.subjects.slice(0, 3).map((subj) => (
                    <span key={subj} className="badge badge-maroon text-xs">{subj}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="text-center mt-8">
            <Link href="/faculty" className="btn btn-outline" id="all-faculty-cta">
              Meet All Faculty
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ====================================================
          WHY CHOOSE US
          ==================================================== */}
      <Section className="section-py bg-white" id="why-us">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              <motion.div variants={fadeUp} className="section-label mb-5">
                Why Priyadarshi IAS Academy
              </motion.div>
              <motion.h2 variants={fadeUp} className="mb-5">
                The PIAS Difference — Excellence Meets Accessibility
              </motion.h2>
              <motion.p variants={fadeUp} className="text-[var(--color-text-muted)] mb-8">
                We combine the rigor of premier coaching with a mission-driven commitment to
                accessibility. At PIAS, your dream is our responsibility.
              </motion.p>
              <motion.div variants={stagger} className="space-y-4">
                {[
                  {
                    icon: Users,
                    title: "Small Batch Sizes (Max 40)",
                    desc: "Every student gets personalized attention, tracked progress, and direct faculty access.",
                  },
                  {
                    icon: BookOpen,
                    title: "IAS Officers as Faculty",
                    desc: "Learn from those who have lived the process — retired IAS/IPS officers as your mentors.",
                  },
                  {
                    icon: Target,
                    title: "Unlimited Mock Tests",
                    desc: "100+ full-length mock tests with AI-powered analysis and rank tracking.",
                  },
                  {
                    icon: Shield,
                    title: "Scholarship for All Deserving",
                    desc: "Up to 100% fee waiver for EWS students. No deserving student will be turned away.",
                  },
                  {
                    icon: Lightbulb,
                    title: "Hybrid Learning",
                    desc: "Attend offline or access live + recorded classes from anywhere in India.",
                  },
                  {
                    icon: TrendingUp,
                    title: "68% Clear in 2 Attempts",
                    desc: "Versus the national average, our structured approach delivers dramatically better results.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <motion.div key={title} variants={fadeUp} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[var(--maroon-50)] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-[var(--maroon-700)]" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--color-text)] text-sm mb-0.5">{title}</div>
                      <p className="text-[var(--color-text-muted)] text-sm">{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right: Testimonial highlight */}
            <motion.div variants={fadeUp} className="space-y-4">
              {testimonials.filter((t) => t.featured).slice(0, 2).map((t) => (
                <div key={t.id} className="testimonial-card">
                  <div className="flex items-center gap-0.5 mb-3" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--gold-500)] text-[var(--gold-500)]" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4 pt-3">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full bg-[var(--maroon-100)] flex items-center justify-center text-base font-bold text-[var(--maroon-700)] shrink-0"
                      style={{ fontFamily: "var(--font-playfair)" }}
                      aria-label={t.name}
                    >
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[var(--color-text)]">{t.name}</div>
                      <div className="text-xs text-[var(--maroon-600)]">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
              <div className="card p-6 text-center">
                <div className="text-4xl font-bold text-gradient-maroon mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                  4.9/5
                </div>
                <div className="flex items-center justify-center gap-0.5 mb-2" aria-label="Rating: 4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[var(--gold-500)] text-[var(--gold-500)]" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-xs text-[var(--color-text-muted)]">Average rating from 847+ student reviews</p>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ====================================================
          SOCIAL IMPACT
          ==================================================== */}
      <Section className="section-py bg-maroon-gradient relative overflow-hidden" id="social-impact">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-white/3 blur-3xl" />
        </div>
        <div className="container-site relative z-10">
          <div className="text-center mb-12">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-[var(--gold-300)] text-sm font-medium mb-4">
              Beyond Coaching
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-white" style={{ fontFamily: "var(--font-playfair)" }}>
              Education is Our Social Responsibility
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/70 max-w-2xl mx-auto">
              PIAS extends far beyond classrooms. We take education to slums, villages, and
              underserved communities — because the next great civil servant could be anywhere.
            </motion.p>
          </div>

          <motion.div variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {socialImpact.stats.slice(0, 4).map(({ label, value, icon }) => (
              <motion.div key={label} variants={fadeUp} className="impact-stat-card">
                <div className="text-3xl mb-2" aria-hidden="true">{icon}</div>
                <div className="text-xl font-bold text-white mb-0.5" style={{ fontFamily: "var(--font-playfair)" }}>
                  {value}
                </div>
                <div className="text-white/60 text-xs">{label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="text-center">
            <Link href="/social-impact" className="btn btn-outline-white" id="social-impact-cta">
              See Our Impact
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ====================================================
          TESTIMONIALS CAROUSEL
          ==================================================== */}
      <Section className="section-py bg-[var(--color-bg-section)]" id="testimonials">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-4">
              Student Voices
            </motion.div>
            <motion.h2 variants={fadeUp}>
              What Our Students Say
            </motion.h2>
          </div>

          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <motion.div key={t.id} variants={fadeUp} className="testimonial-card flex flex-col">
                <div className="flex items-center gap-0.5 mb-4" aria-label={`${t.rating} stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[var(--gold-500)] text-[var(--gold-500)]" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed flex-1 pt-3">{t.text}</p>
                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-[var(--color-border)]">
                  <div
                    className="w-10 h-10 rounded-full bg-[var(--maroon-100)] flex items-center justify-center text-base font-bold text-[var(--maroon-700)] shrink-0"
                    style={{ fontFamily: "var(--font-playfair)" }}
                    aria-label={t.name}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-[var(--color-text)]">{t.name}</div>
                    <div className="text-xs text-[var(--maroon-600)]">{t.role}</div>
                    <div className="text-xs text-[var(--color-text-light)]">{t.course} · {t.year}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="text-center mt-8">
            <Link href="/results" className="btn btn-outline" id="all-testimonials-cta">
              Read All Stories
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* ====================================================
          FAQ
          ==================================================== */}
      <Section className="section-py bg-white" id="faq">
        <div className="container-site">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <motion.div variants={fadeUp} className="section-label mb-4">
                Frequently Asked Questions
              </motion.div>
              <motion.h2 variants={fadeUp}>
                Everything You Need to Know
              </motion.h2>
            </div>
            <motion.div variants={stagger}>
              {homepageFaqs.map((faq, i) => (
                <motion.div key={faq.id} variants={fadeUp}>
                  <FaqItem question={faq.question} answer={faq.answer} index={i} />
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="text-center mt-8">
              <Link href="/contact" className="text-[var(--maroon-700)] font-medium hover:text-[var(--maroon-900)] underline underline-offset-2 text-sm">
                Have more questions? Contact us →
              </Link>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ====================================================
          FINAL CTA
          ==================================================== */}
      <Section className="section-py" id="final-cta">
        <div className="container-site">
          <motion.div
            variants={fadeUp}
            className="relative rounded-3xl overflow-hidden text-center px-6 py-16 md:py-20"
            style={{
              background: "linear-gradient(135deg, var(--maroon-950) 0%, var(--maroon-800) 50%, var(--maroon-700) 100%)",
            }}
          >
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[var(--gold-600)]/10 blur-3xl pointer-events-none" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="text-5xl mb-5" aria-hidden="true">🇮🇳</div>
              <h2
                className="text-3xl md:text-5xl font-bold text-white mb-4 leading-snug"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Your Journey to Serving India Begins Today
              </h2>
              <p className="text-white/75 text-lg mb-10 max-w-xl mx-auto">
                Join 12,500+ aspirants who chose PIAS. Whether you need a full scholarship or
                just the best coaching — we're here for you.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/admissions"
                  className="btn btn-gold btn-lg"
                  id="final-apply-now-cta"
                >
                  Apply Now — Free Counseling Included
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="btn btn-outline-white btn-lg"
                  id="final-call-cta"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call Now
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
