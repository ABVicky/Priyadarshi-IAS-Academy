"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Users, BookOpen, CheckCircle2, ChevronDown, Calendar, Phone, GraduationCap } from "lucide-react";
import { type Course } from "@/data/courses";
import { siteConfig } from "@/data/config";
import { cn } from "@/lib/utils";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="accordion-item">
      <button className="accordion-trigger" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{question}</span>
        <ChevronDown className={cn("w-5 h-5 text-[var(--maroon-500)] transition-transform shrink-0", open && "rotate-180")} />
      </button>
      <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
        <p className="accordion-content">{answer}</p>
      </motion.div>
    </div>
  );
}

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.div>;
}

export default function CourseDetailClient({ course }: { course: Course }) {
  const tabs = ["Overview", "Curriculum", "Fees & Scholarship", "FAQ"];
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/courses">Courses</Link><span>/</span>
            <span aria-current="page" className="text-white/60">{course.shortTitle}</span>
          </nav>
          <div className="flex items-start gap-5">
            <div className="text-5xl hidden sm:block" aria-hidden="true">{course.icon}</div>
            <div>
              {course.badge && <span className="badge badge-gold mb-3">{course.badge}</span>}
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
                {course.title}
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-lg mb-6 max-w-2xl">
                {course.tagline}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex flex-wrap gap-4 text-white/80 text-sm mb-8">
                <div className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[var(--gold-400)]" />{course.duration}</div>
                <div className="flex items-center gap-1.5"><Users className="w-4 h-4 text-[var(--gold-400)]" />{course.batchSize}</div>
                <div className="flex items-center gap-1.5"><BookOpen className="w-4 h-4 text-[var(--gold-400)]" />{course.mode}</div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }} className="flex flex-wrap gap-3">
                <Link href="/admissions" className="btn btn-gold" id={`${course.slug}-apply-cta`}>Apply Now <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/contact" className="btn btn-outline-white"><Phone className="w-4 h-4" />Free Counseling</Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Tab Nav */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white border-b border-[var(--color-border)] shadow-sm">
        <div className="container-site">
          <div className="flex gap-1 overflow-x-auto no-scrollbar" role="tablist" aria-label="Course sections">
            {tabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors",
                  activeTab === tab
                    ? "border-[var(--maroon-800)] text-[var(--maroon-800)]"
                    : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--maroon-700)]"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="section-py">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2">

              {activeTab === "Overview" && (
                <Section className="space-y-10">
                  <motion.div variants={fadeUp}>
                    <h2 className="text-2xl font-bold mb-4 text-[var(--color-text)]">About This Course</h2>
                    <p className="text-[var(--color-text-muted)] leading-relaxed">{course.description}</p>
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <h2 className="text-2xl font-bold mb-5 text-[var(--color-text)]">Course Highlights</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {course.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[var(--maroon-700)] mt-0.5 shrink-0" />
                          <span className="text-sm text-[var(--color-text-muted)]">{h}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <h2 className="text-2xl font-bold mb-4 text-[var(--color-text)]">Eligibility</h2>
                    <div className="card p-5 flex items-start gap-3">
                      <GraduationCap className="w-5 h-5 text-[var(--maroon-700)] mt-0.5 shrink-0" />
                      <p className="text-[var(--color-text-muted)]">{course.eligibility}</p>
                    </div>
                  </motion.div>
                </Section>
              )}

              {activeTab === "Curriculum" && (
                <Section className="space-y-6">
                  <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]">Course Curriculum</motion.h2>
                  {course.curriculum.map((module, i) => (
                    <motion.div key={module.module} variants={fadeUp} className="card p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-7 h-7 rounded-full bg-[var(--maroon-100)] flex items-center justify-center text-sm font-bold text-[var(--maroon-800)]">{i + 1}</span>
                        <h3 className="font-bold text-[var(--color-text)]">{module.module}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2 ml-10">
                        {module.topics.map((topic) => (
                          <span key={topic} className="badge badge-maroon">{topic}</span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </Section>
              )}

              {activeTab === "Fees & Scholarship" && (
                <Section className="space-y-6">
                  <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]">Fees & Financial Aid</motion.h2>
                  <motion.div variants={stagger} className="space-y-4">
                    {[
                      { label: "General Fee", value: course.fees.general, desc: "Standard admission fee" },
                      { label: "Scholarship", value: course.fees.scholarship, desc: "For economically weaker sections" },
                      { label: "EMI Option", value: course.fees.emi, desc: "Zero interest EMI" },
                    ].map(({ label, value, desc }) => (
                      <motion.div key={label} variants={fadeUp} className="card p-5 flex items-center justify-between gap-4">
                        <div>
                          <div className="font-semibold text-[var(--color-text)]">{label}</div>
                          <div className="text-sm text-[var(--color-text-muted)]">{desc}</div>
                        </div>
                        <div className="text-xl font-bold text-[var(--maroon-800)] shrink-0" style={{ fontFamily: "var(--font-playfair)" }}>{value}</div>
                      </motion.div>
                    ))}
                  </motion.div>
                  <motion.div variants={fadeUp} className="bg-[var(--maroon-50)] border border-[var(--maroon-200)] rounded-2xl p-5">
                    <div className="font-bold text-[var(--maroon-800)] mb-2">No Deserving Student Will Be Turned Away</div>
                    <p className="text-sm text-[var(--maroon-700)]">If you can't afford the fees, apply for our scholarship. We have given 320+ full scholarships since 2017. Apply and let us assess your case personally.</p>
                    <Link href="/scholarship" className="btn btn-primary btn-sm mt-4">Apply for Scholarship <ArrowRight className="w-4 h-4" /></Link>
                  </motion.div>
                </Section>
              )}

              {activeTab === "FAQ" && (
                <Section className="space-y-0">
                  <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)] mb-6">Frequently Asked Questions</motion.h2>
                  {course.faqs.length > 0 ? (
                    course.faqs.map((faq) => <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />)
                  ) : (
                    <p className="text-[var(--color-text-muted)]">Contact us for specific questions about this course.</p>
                  )}
                </Section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              {/* Quick Enroll Card */}
              <div className="card p-6 sticky top-36">
                <div className="text-2xl font-bold text-[var(--maroon-800)] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>{course.fees.general}</div>
                <div className="text-xs text-[var(--color-text-muted)] mb-5">Scholarship available up to {course.fees.scholarship}</div>
                <Link href="/admissions" className="btn btn-primary w-full justify-center mb-3" id={`${course.slug}-sidebar-apply-cta`}>
                  Apply Now <ArrowRight className="w-4 h-4" />
                </Link>
                <a href={`https://wa.me/${siteConfig.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full justify-center mb-5">
                  WhatsApp Enquiry
                </a>
                <div className="space-y-3 text-sm text-[var(--color-text-muted)] border-t border-[var(--color-border)] pt-4">
                  <div className="flex gap-2"><Clock className="w-4 h-4 text-[var(--maroon-500)] shrink-0 mt-0.5" /><span>{course.duration}</span></div>
                  <div className="flex gap-2"><Users className="w-4 h-4 text-[var(--maroon-500)] shrink-0 mt-0.5" /><span>{course.batchSize}</span></div>
                  <div className="flex gap-2"><BookOpen className="w-4 h-4 text-[var(--maroon-500)] shrink-0 mt-0.5" /><span>{course.mode}</span></div>
                  <div className="flex gap-2"><Calendar className="w-4 h-4 text-[var(--maroon-500)] shrink-0 mt-0.5" /><span>New batches in Jan & Jul</span></div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
