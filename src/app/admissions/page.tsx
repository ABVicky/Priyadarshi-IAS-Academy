"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.div>;
}

export default function AdmissionsPage() {
  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Admissions</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--gold-600)]/20 border border-[var(--gold-400)]/30 text-[var(--gold-300)] text-sm font-medium mb-5">
            <ShieldCheck className="w-3.5 h-3.5" /> Start Your Application
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Apply for Admission
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/75 text-lg max-w-2xl">
            Secure your seat in India's most premium civil services batches. Start with our online application today.
          </motion.p>
        </div>
      </div>

      <div className="section-py bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Guidelines */}
            <div className="lg:col-span-5 space-y-6">
              <Section className="space-y-5">
                <motion.div variants={fadeUp} className="card p-6 space-y-4">
                  <h3 className="font-bold text-lg text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>Application Checklist</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">Make sure you have these details ready before applying:</p>
                  <ul className="space-y-3">
                    {[
                      "Correct phone number & email address for verification",
                      "Academic marks details (10th, 12th, graduation)",
                      "Clear photo/scan copy of valid ID proof",
                      "Course selection and batch preference",
                    ].map(point => (
                      <li key={point} className="flex items-start gap-2.5 text-xs text-[var(--color-text-muted)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--maroon-700)] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div variants={fadeUp} className="card p-6 space-y-3">
                  <h3 className="font-bold text-lg text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>Admission Queries?</h3>
                  <p className="text-xs text-[var(--color-text-muted)]">Get in touch directly with our Salt Lake admissions helpline desk:</p>
                  <div className="space-y-2 text-sm">
                    <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-2 text-[var(--maroon-700)] font-semibold">
                      <Phone className="w-4 h-4" /> {siteConfig.contact.phone}
                    </a>
                    <a href={`mailto:${siteConfig.contact.admissionEmail}`} className="block text-xs text-[var(--color-text-muted)] font-semibold hover:text-[var(--maroon-700)] transition-colors">
                      {siteConfig.contact.admissionEmail}
                    </a>
                  </div>
                </motion.div>
              </Section>
            </div>

            {/* Right: Admission form */}
            <div className="lg:col-span-7">
              <Section>
                <motion.form
                  variants={fadeUp}
                  action={siteConfig.formspree.admission}
                  method="POST"
                  className="card p-8 bg-[var(--color-bg-section)] space-y-5"
                  aria-label="Admission Application Form"
                >
                  <input type="hidden" name="_subject" value="New Admission Inquiry — PIAS" />
                  
                  {/* Basic Details */}
                  <h3 className="font-bold text-sm text-[var(--color-text)] uppercase tracking-wider border-b border-[var(--color-border)] pb-2 mb-4">1. Personal Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="form-group">
                      <label className="form-label" htmlFor="adm-name">Full Name <span className="text-red-500" aria-hidden="true">*</span></label>
                      <input id="adm-name" name="name" type="text" className="form-input" placeholder="Your full name" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="adm-phone">Phone Number <span className="text-red-500" aria-hidden="true">*</span></label>
                      <input id="adm-phone" name="phone" type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="adm-email">Email Address <span className="text-red-500" aria-hidden="true">*</span></label>
                    <input id="adm-email" name="email" type="email" className="form-input" placeholder="your@email.com" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="adm-guardian">Parent / Guardian Name <span className="text-red-500" aria-hidden="true">*</span></label>
                    <input id="adm-guardian" name="guardian" type="text" className="form-input" placeholder="Father's or Mother's name" required />
                  </div>

                  {/* Course Details */}
                  <h3 className="font-bold text-sm text-[var(--color-text)] uppercase tracking-wider border-b border-[var(--color-border)] pb-2 mb-4">2. Course Preferences</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="form-group">
                      <label className="form-label" htmlFor="adm-course">Target Programme <span className="text-red-500" aria-hidden="true">*</span></label>
                      <select id="adm-course" name="course" className="form-input" required>
                        <option value="">Select course</option>
                        <option>UPSC CSE Full Course</option>
                        <option>WBCS Exam Course</option>
                        <option>Combined UPSC + WBCS</option>
                        <option>State PSC Specific</option>
                        <option>SSC Government Batch</option>
                        <option>Banking PO/Clerk Batch</option>
                        <option>Railway Prep Batch</option>
                        <option>Foundation Course</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="adm-mode">Preferred Learning Mode <span className="text-red-500" aria-hidden="true">*</span></label>
                      <select id="adm-mode" name="mode" className="form-input" required>
                        <option value="">Select mode</option>
                        <option>Offline (Salt Lake Campus)</option>
                        <option>Online Live Classes</option>
                        <option>Hybrid (Recommended)</option>
                      </select>
                    </div>
                  </div>

                  {/* Academic Details */}
                  <h3 className="font-bold text-sm text-[var(--color-text)] uppercase tracking-wider border-b border-[var(--color-border)] pb-2 mb-4">3. Academic Profile</h3>
                  <div className="form-group">
                    <label className="form-label" htmlFor="adm-qual">Highest Qualification <span className="text-red-500" aria-hidden="true">*</span></label>
                    <select id="adm-qual" name="qualification" className="form-input" required>
                      <option value="">Select qualification</option>
                      <option>Undergraduate Student</option>
                      <option>Postgraduate Student</option>
                      <option>Graduate (Any stream)</option>
                      <option>Class 12 Completed</option>
                      <option>Class 10 Completed</option>
                      <option>Working Professional</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="adm-notes">Additional Remarks / Questions</label>
                    <textarea id="adm-notes" name="notes" className="form-input" rows={4} placeholder="Let us know about past prep attempts, financial scholarship queries, etc..." />
                  </div>

                  <button type="submit" className="btn btn-primary w-full justify-center" id="admissions-submit-btn">
                    Submit Admission Application <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-center text-[var(--color-text-muted)]">
                    Our academic counselor will get in touch on WhatsApp or Call within 24 hours to schedule your onboarding.
                  </p>
                </motion.form>
              </Section>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
