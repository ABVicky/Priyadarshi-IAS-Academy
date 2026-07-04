"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { faculty } from "@/data/faculty";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.section ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.section>;
}

export default function FacultyPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <span aria-current="page" className="text-white/60">Faculty</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Learn From India's Best
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-lg max-w-2xl">
            Retired IAS/IPS officers, Ph.D. scholars, and subject matter experts who have dedicated their expertise to building India's next generation of civil servants.
          </motion.p>
        </div>
      </div>

      <Section className="section-py bg-white">
        <div className="container-site">
          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {faculty.map((member) => (
              <motion.article key={member.id} variants={fadeUp} className="faculty-card" aria-label={`Faculty: ${member.name}`}>
                {/* Header */}
                <div className="bg-gradient-to-br from-[var(--maroon-950)] to-[var(--maroon-700)] p-6 flex items-center gap-4">
                  <div
                    className="faculty-avatar flex-shrink-0 bg-[var(--maroon-200)] flex items-center justify-center text-2xl font-bold text-[var(--maroon-800)]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                    aria-label={member.name}
                  >
                    {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h2 className="font-bold text-white text-base leading-tight">{member.name}</h2>
                    <p className="text-[var(--gold-300)] text-xs font-medium mt-0.5">{member.designation}</p>
                    <p className="text-white/50 text-xs mt-0.5">{member.experience}</p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="text-xs text-[var(--color-text-light)] mb-1 uppercase tracking-wider font-semibold">Qualification</p>
                  <p className="text-sm text-[var(--color-text-muted)] mb-4">{member.qualification}</p>

                  <p className="text-xs text-[var(--color-text-light)] mb-1 uppercase tracking-wider font-semibold">Subjects</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {member.subjects.map((s) => (
                      <span key={s} className="badge badge-maroon text-xs">{s}</span>
                    ))}
                  </div>

                  <p className="text-xs text-[var(--color-text-light)] mb-1 uppercase tracking-wider font-semibold">Teaching Philosophy</p>
                  <p className="text-sm text-[var(--color-text-muted)] italic leading-relaxed line-clamp-3">"{member.philosophy}"</p>

                  <div className="mt-4 space-y-1.5">
                    <p className="text-xs text-[var(--color-text-light)] uppercase tracking-wider font-semibold">Key Achievements</p>
                    {member.achievements.slice(0, 2).map((a) => (
                      <div key={a} className="flex items-start gap-2 text-xs text-[var(--color-text-muted)]">
                        <Star className="w-3 h-3 text-[var(--gold-500)] mt-0.5 shrink-0 fill-[var(--gold-500)]" />
                        <span>{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Section>

      <Section className="section-py-sm bg-maroon-gradient">
        <div className="container-site text-center">
          <motion.h2 variants={fadeUp} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Ready to Learn from the Best?
          </motion.h2>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
            <Link href="/admissions" className="btn btn-gold" id="faculty-apply-cta">Apply Now <ArrowRight className="w-4 h-4" /></Link>
            <Link href="/contact" className="btn btn-outline-white">Book Free Counseling</Link>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
