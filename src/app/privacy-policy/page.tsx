"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

export default function PrivacyPolicyPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Privacy Policy</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Privacy Policy
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-sm max-w-xl">
            Last Updated: June 28, 2026. This policy outlines how Priyadarshi IAS Academy handles and protects student data.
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
                1. Information We Collect
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                When you apply for admission, scholarship, contact form, or register as a volunteer on the Priyadarshi IAS Academy platform, we collect parameters including full name, phone number, email address, academic marks details, family income range, and stories of financial need.
              </motion.p>

              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                2. How We Use Information
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                We use the parameters collected to evaluate scholarship applications, match admission preferences, coordinate volunteer activities, contact you via phone or email for scheduling counseling, and analyze demographic data to enhance local SEO and academic reach.
              </motion.p>

              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                3. Security Measures
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                We implement production-ready security parameters including SSL, strict Content Security Policy headers, and form verification to protect student and parent entries against XSS, CSRF, and data leakage. We do not sell or trade personal information to external commercial agencies.
              </motion.p>

              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>
                4. Contact Details
              </motion.h2>
              <motion.p variants={fadeUp} className="leading-relaxed">
                If you have queries regarding data deletion, access, or corrections, contact us at:
                <br />
                <strong>Email:</strong> {siteConfig.contact.email}
                <br />
                <strong>Address:</strong> {siteConfig.contact.address}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
