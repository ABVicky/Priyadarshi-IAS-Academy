"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

export default function TermsOfServicePage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Terms of Service</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Terms of Service
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-sm max-w-xl">
            Last Updated: June 28, 2026. Please read these terms carefully before enrolling in our batches or accessing material.
          </motion.p>
        </div>
      </div>

      <div className="section-py bg-white">
        <div className="container-site">
          <div className="max-w-3xl mx-auto prose text-[var(--color-text-muted)] space-y-6">
            <motion.div
              ref={ref}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
              className="space-y-6"
            >
              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                1. Acceptance of Terms
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                By enrolling at Priyadarshi IAS Academy (offline or online hybrid), you agree to comply with academic guidelines, maintain disciplined classroom conduct, respect our faculty, and represent the values of integrity and ethical behavior expected of a future civil servant.
              </motion.p>

              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                2. Intellectual Property
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                All study booklets, UPSC notes compilations, mock test papers, mock answers sheets, and digital portal elements provided by PIAS are proprietary content. Unauthorized commercial distribution or reselling of these materials will result in immediate termination of admission and legal action.
              </motion.p>

              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                3. Scholarship Code
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                Scholarships (EWS, Merit, or category-based) are non-transferable privileges. If a candidate submits falsified income certificates or exhibits persistent absenteeism in mock tests, the scholarship committee reserves the right to cancel the fee waiver with immediate effect.
              </motion.p>

              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                4. General
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                These terms are governed by the local jurisdiction of Kolkata, West Bengal, India. If you have any questions, you can contact our administration board at {siteConfig.contact.email}.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
