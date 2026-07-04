"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Users, Clock, Star } from "lucide-react";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.section ref={ref} id={id} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.section>;
}

const eligibilityCriteria = [
  { category: "Economically Weaker Section (EWS)", fee: "Up to 100% waiver", criteria: "Annual family income below ₹3 lakh + EWS certificate" },
  { category: "Below Poverty Line (BPL)", fee: "100% waiver", criteria: "Valid BPL card from state government" },
  { category: "Merit Scholarship", fee: "50% waiver", criteria: "Score 90%+ in qualifying exam + entrance test at PIAS" },
  { category: "Physically Challenged", fee: "Up to 75% waiver", criteria: "Valid disability certificate from competent authority" },
  { category: "Armed Forces Dependent", fee: "50% waiver", criteria: "Parent/spouse serving/retired from armed forces" },
  { category: "Girl Student Scholarship", fee: "30% waiver", criteria: "All female aspirants from low-income families" },
];

const scholarshipProcess = [
  { step: "1", title: "Online Application", desc: "Fill the scholarship application form on our website with required details." },
  { step: "2", title: "Document Submission", desc: "Upload income certificate, academic records, ID proof, and category documents." },
  { step: "3", title: "Assessment", desc: "Our scholarship committee reviews within 7 working days." },
  { step: "4", title: "Interview (if required)", desc: "Shortlisted candidates may be called for a brief interaction with our team." },
  { step: "5", title: "Scholarship Letter", desc: "Receive your scholarship confirmation and join your batch." },
];

const requiredDocuments = [
  "Income certificate from competent authority",
  "Caste certificate (if applicable)",
  "10th and 12th marksheets",
  "Graduation certificate (if applicable)",
  "Aadhaar card / Voter ID",
  "Passport size photographs",
  "BPL card / EWS certificate (if applicable)",
  "Bank account details for scholarship disbursement",
];

export default function ScholarshipPage() {
  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <span aria-current="page" className="text-white/60">Scholarship</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--gold-600)]/20 border border-[var(--gold-400)]/30 text-[var(--gold-300)] text-sm font-medium mb-5">
            <Star className="w-3.5 h-3.5" />Fully Funded Education — No Deserving Student Turned Away
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            The PIAS Scholarship Program
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/75 text-lg max-w-2xl mb-8">
            Since 2017, we have provided 320+ full scholarships. If you have the dream and the determination, we have the scholarship. Your financial background will never be a barrier here.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap gap-3">
            <a href="#apply" className="btn btn-gold" id="scholarship-hero-apply-cta">Apply for Scholarship <ArrowRight className="w-4 h-4" /></a>
            <a href="#eligibility" className="btn btn-outline-white">Check Eligibility</a>
          </motion.div>
        </div>
      </div>

      {/* Mission Statement */}
      <Section className="section-py-sm bg-white" id="mission">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center">
            <motion.blockquote variants={fadeUp} className="text-2xl md:text-3xl font-bold leading-snug text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
              "I have met students from the poorest villages of Bengal who had the sharpest minds. They didn't need money — they needed a chance. This scholarship is that chance."
            </motion.blockquote>
            <motion.div variants={fadeUp} className="mt-4">
              <div className="font-semibold text-[var(--maroon-800)]">— {siteConfig.director.name}</div>
              <div className="text-sm text-[var(--color-text-muted)]">{siteConfig.director.designation}</div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Eligibility */}
      <Section className="section-py bg-[var(--color-bg-section)]" id="eligibility">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-4">Who Qualifies</motion.div>
            <motion.h2 variants={fadeUp}>Scholarship Eligibility Criteria</motion.h2>
            <motion.p variants={fadeUp}>Multiple scholarship categories ensure maximum coverage. Check which one applies to you.</motion.p>
          </div>
          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {eligibilityCriteria.map(({ category, fee, criteria }) => (
              <motion.div key={category} variants={fadeUp} className="card p-6">
                <div className="badge badge-gold mb-3">{fee}</div>
                <h3 className="font-bold text-[var(--color-text)] mb-2">{category}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">{criteria}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Process */}
      <Section className="section-py bg-white" id="process">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-4">How to Apply</motion.div>
            <motion.h2 variants={fadeUp}>Simple 5-Step Process</motion.h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <motion.div variants={stagger} className="space-y-6">
              {scholarshipProcess.map(({ step, title, desc }) => (
                <motion.div key={step} variants={fadeUp} className="flex items-start gap-5">
                  <div className="w-10 h-10 rounded-full bg-[var(--maroon-800)] text-white font-bold flex items-center justify-center shrink-0 text-lg" style={{ fontFamily: "var(--font-playfair)" }} aria-label={`Step ${step}`}>{step}</div>
                  <div className="pt-1.5">
                    <div className="font-bold text-[var(--color-text)] mb-1">{title}</div>
                    <p className="text-[var(--color-text-muted)] text-sm">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Documents */}
      <Section className="section-py bg-[var(--color-bg-section)]" id="documents">
        <div className="container-site">
          <div className="max-w-3xl mx-auto">
            <div className="section-header">
              <motion.div variants={fadeUp} className="section-label mb-4">Documents Required</motion.div>
              <motion.h2 variants={fadeUp}>Prepare These Before Applying</motion.h2>
            </div>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {requiredDocuments.map((doc) => (
                <motion.div key={doc} variants={fadeUp} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--maroon-700)] mt-0.5 shrink-0" />
                  <span className="text-sm text-[var(--color-text-muted)]">{doc}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Application Form */}
      <Section className="section-py bg-white" id="apply">
        <div className="container-site">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <motion.div variants={fadeUp} className="section-label mb-4">Scholarship Application</motion.div>
              <motion.h2 variants={fadeUp}>Apply for Scholarship</motion.h2>
              <motion.p variants={fadeUp}>Fill this form and our scholarship committee will contact you within 7 working days.</motion.p>
            </div>
            <motion.form
              variants={fadeUp}
              action={siteConfig.formspree.scholarship}
              method="POST"
              className="card p-8 space-y-5"
              aria-label="Scholarship Application Form"
            >
              <input type="hidden" name="_subject" value="New Scholarship Application — PIAS" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="form-group">
                  <label className="form-label" htmlFor="sch-name">Full Name <span aria-hidden="true" className="text-red-500">*</span></label>
                  <input id="sch-name" name="name" type="text" className="form-input" placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="sch-phone">Phone Number <span aria-hidden="true" className="text-red-500">*</span></label>
                  <input id="sch-phone" name="phone" type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sch-email">Email Address <span aria-hidden="true" className="text-red-500">*</span></label>
                <input id="sch-email" name="email" type="email" className="form-input" placeholder="your@email.com" required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="form-group">
                  <label className="form-label" htmlFor="sch-course">Target Course <span aria-hidden="true" className="text-red-500">*</span></label>
                  <select id="sch-course" name="course" className="form-input" required>
                    <option value="">Select course</option>
                    <option>UPSC Civil Services</option>
                    <option>WBCS</option>
                    <option>State PSC</option>
                    <option>SSC</option>
                    <option>Railway (RRB)</option>
                    <option>Banking & Insurance</option>
                    <option>Foundation Course</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="sch-category">Scholarship Category <span aria-hidden="true" className="text-red-500">*</span></label>
                  <select id="sch-category" name="category" className="form-input" required>
                    <option value="">Select category</option>
                    <option>Economically Weaker Section (EWS)</option>
                    <option>Below Poverty Line (BPL)</option>
                    <option>Merit Scholarship</option>
                    <option>Physically Challenged</option>
                    <option>Armed Forces Dependent</option>
                    <option>Girl Student Scholarship</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sch-income">Annual Family Income <span aria-hidden="true" className="text-red-500">*</span></label>
                <select id="sch-income" name="income" className="form-input" required>
                  <option value="">Select range</option>
                  <option>Below ₹1 Lakh</option>
                  <option>₹1 Lakh – ₹2 Lakh</option>
                  <option>₹2 Lakh – ₹3 Lakh</option>
                  <option>₹3 Lakh – ₹5 Lakh</option>
                  <option>Above ₹5 Lakh</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sch-story">Tell Us Your Story <span aria-hidden="true" className="text-red-500">*</span></label>
                <textarea id="sch-story" name="story" className="form-input" rows={5} placeholder="Share your background, your dream, and why you need financial support..." required />
              </div>
              <button type="submit" className="btn btn-primary w-full justify-center" id="scholarship-submit-btn">
                Submit Scholarship Application
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-center text-[var(--color-text-muted)]">
                Our team reviews all applications within 7 working days. You will receive an email confirmation after submission.
              </p>
            </motion.form>
          </div>
        </div>
      </Section>
    </>
  );
}
