"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

export default function RefundPolicyPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Refund Policy</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Refund Policy
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-sm max-w-xl">
            Last Updated: June 28, 2026. This page details the terms governing fee refunds at Priyadarshi IAS Academy.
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
                1. General Policy
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                Priyadarshi IAS Academy maintains a fair refund policy. As an institution founded on trust, mission, and accessibility, we seek to balance candidate requirements and administrative prep scheduling.
              </motion.p>

              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                2. Timeline & Eligibility
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                Fees paid towards standard civil service, WBCS, and general government exam coaching programs are refundable based on the following schedule:
              </motion.p>
              <motion.ul variants={fadeUp} className="list-disc pl-6 space-y-2">
                <li><strong>Within 7 days of batch joining:</strong> 100% tuition fee refund (excluding registration fees and GST, if applicable).</li>
                <li><strong>Within 30 days of batch joining:</strong> 50% tuition fee refund.</li>
                <li><strong>Beyond 30 days of batch joining:</strong> Fees are completely non-refundable as class resources are permanently allocated.</li>
              </motion.ul>

              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                3. Scholarship & Materials Deduction
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                Any student who has received subsidised or scholarship admission and seeks to withdraw will not be eligible for a refund on any partial fees paid. Additionally, the cost of printed books and booklets (at market price value) will be deducted if materials have already been issued to the candidate.
              </motion.p>

              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                4. Application Submission
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                Refund requests must be sent via written email application to {siteConfig.contact.email} with matching fee receipt records. The administrative committee reviews and processes refunds within 14 working days of approval.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
