"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Users, BookOpen, CheckCircle2 } from "lucide-react";
import { courses } from "@/data/courses";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.section ref={ref} id={id} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.section>;
}

export default function CoursesPage() {
  const categories = [...new Set(courses.map((c) => c.category))];

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page" className="text-white/60">Courses</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            All Courses & Programmes
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-lg max-w-2xl">
            From UPSC to Banking — every path to a government career, covered with expert faculty, personalized mentorship, and generous scholarships.
          </motion.p>
        </div>
      </div>

      {/* Courses Grid by Category */}
      {categories.map((category) => {
        const categoryCourses = courses.filter((c) => c.category === category);
        return (
          <Section key={category} className="section-py bg-white even:bg-[var(--color-bg-section)]" id={category.toLowerCase().replace(/\s+/g, "-")}>
            <div className="container-site">
              <div className="mb-8">
                <motion.span variants={fadeUp} className="section-label">{category}</motion.span>
              </div>
              <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryCourses.map((course) => (
                  <motion.div key={course.id} variants={fadeUp}>
                    <Link href={`/courses/${course.slug}`} className="course-card group block h-full">
                      <div className="flex items-start justify-between mb-4">
                        <div className="course-card-icon text-2xl" aria-hidden="true">{course.icon}</div>
                        {course.badge && <span className="badge badge-gold">{course.badge}</span>}
                      </div>
                      <h2 className="font-bold text-lg mb-2 text-[var(--color-text)] group-hover:text-[var(--maroon-800)] transition-colors">{course.title}</h2>
                      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4 line-clamp-2 flex-1">{course.tagline}</p>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                          <Clock className="w-3.5 h-3.5" /><span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                          <Users className="w-3.5 h-3.5" /><span>{course.batchSize}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                          <BookOpen className="w-3.5 h-3.5" /><span>{course.mode}</span>
                        </div>
                      </div>
                      <div className="border-t border-[var(--color-border)] pt-4 mt-auto flex items-center justify-between">
                        <div>
                          <div className="text-xs text-[var(--color-text-light)]">Starting from</div>
                          <div className="text-base font-bold text-[var(--maroon-800)]">{course.fees.general}</div>
                        </div>
                        <span className="flex items-center gap-1 text-[var(--maroon-700)] text-sm font-medium group-hover:gap-2 transition-all">
                          Details <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </Section>
        );
      })}

      {/* Scholarship Banner */}
      <Section className="section-py-sm bg-maroon-gradient" id="course-scholarship">
        <div className="container-site text-center">
          <motion.div variants={fadeUp} className="max-w-2xl mx-auto">
            <div className="text-3xl mb-4" aria-hidden="true">🎓</div>
            <motion.h2 variants={fadeUp} className="text-white mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
              Can't Afford It? We'll Help.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/75 mb-6">
              Our scholarship program offers up to 100% fee waiver for deserving students. No deserving aspirant will be turned away.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/scholarship" className="btn btn-gold" id="courses-scholarship-cta">
                Apply for Scholarship <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
