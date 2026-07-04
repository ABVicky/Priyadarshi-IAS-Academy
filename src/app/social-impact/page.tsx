"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { ArrowRight, CheckCircle2, Heart, Award, Users, BookOpen, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/config";
import { socialImpact } from "@/data/social-impact";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.section ref={ref} id={id} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.section>;
}

export default function SocialImpactPage() {
  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Social Impact</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-5">
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 animate-pulse" /> Serving Society, Building the Nation
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Our Social Initiatives & Impact
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/75 text-lg max-w-2xl">
            We believe that education is a powerful tool for social change. We work with slum communities, village groups, and youth circles to spread civil service awareness and support deserving students.
          </motion.p>
        </div>
      </div>

      {/* Stats row */}
      <Section className="section-py bg-white">
        <div className="container-site">
          <div className="text-center mb-10">
            <motion.div variants={fadeUp} className="section-label mb-3">Our Footprint</motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>Impact Statistics</motion.h2>
          </div>
          <motion.div variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {socialImpact.stats.map(({ label, value, icon }) => (
              <motion.div key={label} variants={fadeUp} className="card p-6 text-center space-y-2">
                <div className="text-3xl" aria-hidden="true">{icon}</div>
                <div className="text-2xl font-bold text-[var(--maroon-900)]" style={{ fontFamily: "var(--font-playfair)" }}>{value}</div>
                <div className="text-xs text-[var(--color-text-muted)] font-medium uppercase tracking-wider">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Initiatives */}
      <Section className="section-py bg-[var(--color-bg-section)]" id="initiatives">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-3">What We Do</motion.div>
            <motion.h2 variants={fadeUp}>Core Social Programs</motion.h2>
            <motion.p variants={fadeUp}>We lead six core community initiatives, instilling a sense of duty and patriotism in our students.</motion.p>
          </div>
          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {socialImpact.initiatives.map((item) => (
              <motion.div key={item.id} variants={fadeUp} className="card p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="badge badge-maroon text-[10px]">{item.subtitle}</span>
                  <h3 className="text-lg font-bold text-[var(--color-text)]" style={{ fontFamily: "var(--font-playfair)" }}>{item.title}</h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--maroon-700)]">
                  {item.impact}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="section-py bg-white" id="testimonials">
        <div className="container-site">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <motion.div variants={fadeUp} className="section-label mb-3">Testimonials</motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>Stories of Change</motion.h2>
            </div>
            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {socialImpact.testimonials.map((t) => (
                <motion.div key={t.name} variants={fadeUp} className="testimonial-card">
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4">"{t.text}"</p>
                  <div className="font-semibold text-sm text-[var(--color-text)]">{t.name}</div>
                  <div className="text-xs text-[var(--maroon-600)]">{t.role}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Volunteer Form */}
      <Section className="section-py bg-[var(--color-bg-section)]" id="volunteer">
        <div className="container-site">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <motion.div variants={fadeUp} className="section-label mb-3">Join the Mission</motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>Volunteer Registration</motion.h2>
              <motion.p variants={fadeUp} className="text-sm text-[var(--color-text-muted)] mt-2">
                {socialImpact.volunteerProgram.description}
              </motion.p>
            </div>
            <motion.form
              variants={fadeUp}
              action={siteConfig.formspree.contact}
              method="POST"
              className="card p-8 bg-white space-y-5"
              aria-label="Volunteer Sign Up Form"
            >
              <input type="hidden" name="_subject" value="New Social Impact Volunteer — PIAS" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="form-group">
                  <label className="form-label" htmlFor="vol-name">Full Name <span className="text-red-500" aria-hidden="true">*</span></label>
                  <input id="vol-name" name="name" type="text" className="form-input" placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="vol-phone">Phone Number <span className="text-red-500" aria-hidden="true">*</span></label>
                  <input id="vol-phone" name="phone" type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="vol-email">Email Address <span className="text-red-500" aria-hidden="true">*</span></label>
                <input id="vol-email" name="email" type="email" className="form-input" placeholder="your@email.com" required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="vol-role">Preferred Volunteer Role <span className="text-red-500" aria-hidden="true">*</span></label>
                <select id="vol-role" name="role" className="form-input" required>
                  <option value="">Select a role</option>
                  {socialImpact.volunteerProgram.roles.map((role) => (
                    <option key={role}>{role}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="vol-note">Why Do You Want to Join? <span className="text-red-500" aria-hidden="true">*</span></label>
                <textarea id="vol-note" name="motivation" className="form-input" rows={4} placeholder="Tell us briefly why you want to support our community efforts..." required />
              </div>
              <button type="submit" className="btn btn-primary w-full justify-center" id="volunteer-submit-btn">
                Register as Volunteer <ArrowRight className="w-4 h-4" />
              </button>
            </motion.form>
          </div>
        </div>
      </Section>
    </>
  );
}
