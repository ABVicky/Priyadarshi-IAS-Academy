"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { results, resultStats } from "@/data/results";
import { testimonials } from "@/data/testimonials";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.section ref={ref} id={id} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.section>;
}

export default function ResultsPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <span aria-current="page" className="text-white/60">Results</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Our Pride — Their Success
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-lg max-w-2xl">
            847+ students who chose PIAS and went on to serve India. Every rank here is a promise kept.
          </motion.p>
        </div>
      </div>

      {/* Stats Banner */}
      <Section className="section-py-sm bg-white" id="result-stats">
        <div className="container-site">
          <motion.div variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { value: resultStats.totalSelections + "+", label: "Total Selections" },
              { value: resultStats.upscSelections + "+", label: "UPSC Selections" },
              { value: resultStats.topRank, label: "Best UPSC Rank" },
              { value: resultStats.scholarshipRecipients + "+", label: "Scholarship Awardees" },
            ].map(({ value, label }) => (
              <motion.div key={label} variants={fadeUp} className="stat-card card">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Results Cards */}
      <Section className="section-py bg-[var(--color-bg-section)]" id="selections">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-4">UPSC & State Selections</motion.div>
            <motion.h2 variants={fadeUp}>Faces of Success</motion.h2>
          </div>
          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {results.map((result) => (
              <motion.article key={result.id} variants={fadeUp} className="result-card" aria-label={`${result.name}, ${result.rank}`}>
                <div
                  className="w-16 h-16 rounded-full bg-[var(--maroon-100)] flex items-center justify-center text-2xl font-bold text-[var(--maroon-700)] mx-auto mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                  aria-label={result.name}
                >
                  {result.name.charAt(0)}
                </div>
                <div className="rank-badge mb-2">{result.rank}</div>
                <div className="font-bold text-[var(--color-text)] mb-0.5">{result.name}</div>
                <div className="text-xs text-[var(--color-text-muted)] mb-1">{result.exam} · {result.year}</div>
                {result.state && <div className="text-xs text-[var(--maroon-600)] mb-2">{result.state}</div>}
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed italic mb-3">"{result.quote}"</p>
                {result.background && (
                  <div className="px-3 py-1.5 bg-[var(--maroon-50)] rounded-lg text-xs text-[var(--maroon-700)] font-medium">
                    {result.background}
                  </div>
                )}
                {result.course && (
                  <div className="mt-2 text-xs text-[var(--color-text-light)]">{result.course}</div>
                )}
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Video Testimonials */}
      <Section className="section-py bg-white" id="testimonials">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-4">Student Stories</motion.div>
            <motion.h2 variants={fadeUp}>In Their Own Words</motion.h2>
          </div>
          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <motion.div key={t.id} variants={fadeUp} className="testimonial-card flex flex-col">
                <div className="flex items-center gap-0.5 mb-4" aria-label={`Rating: ${t.rating} out of 5 stars`}>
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
        </div>
      </Section>

      {/* CTA */}
      <Section className="section-py-sm bg-maroon-gradient">
        <div className="container-site text-center">
          <motion.h2 variants={fadeUp} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Write Your Own Success Story
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/75 mb-6 max-w-lg mx-auto">
            Join the 12,500+ students who chose PIAS. Your rank card is waiting to be printed.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
            <Link href="/admissions" className="btn btn-gold" id="results-apply-cta">Start Your Journey <ArrowRight className="w-4 h-4" /></Link>
            <Link href="/scholarship" className="btn btn-outline-white">Apply for Scholarship</Link>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
