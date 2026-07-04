"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { ArrowRight, CheckCircle2, Shield, Heart, Flag, Landmark, Users } from "lucide-react";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.div>;
}

export default function VisionMissionPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <LinkNext href="/about">About</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Vision & Mission</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="section-label mb-5" style={{ background: "rgba(255,255,255,0.1)", color: "var(--gold-300)", border: "1px solid rgba(255,255,255,0.2)" }}>
            Our Guiding Light
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Vision, Mission & Core Values
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/75 text-lg max-w-2xl">
            Our blueprint for a Viksit Bharat: empowering underprivileged aspirants, instilling constitutional values, and building ethical leaders to guide the nation.
          </motion.p>
        </div>
      </div>

      <div className="section-py bg-white">
        <div className="container-site">
          <div className="max-w-4xl mx-auto space-y-16">
            
            {/* Vision section */}
            <Section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <motion.div variants={fadeUp} className="section-label mb-4">Our Vision</motion.div>
                <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                  Creating Ethical Leaders for a Viksit Bharat
                </motion.h2>
                <motion.p variants={fadeUp} className="text-[var(--color-text-muted)] leading-relaxed">
                  We envision a state and national administration led by individuals of absolute integrity, professional competence, and deep empathy for the marginalized. Our vision is to serve as the ultimate bridge of opportunity for those who have the dedication but lack the financial resources to enter public service.
                </motion.p>
              </div>
              <motion.div variants={fadeUp} className="bg-[var(--maroon-50)] border border-[var(--maroon-100)] rounded-3xl p-8 space-y-4">
                <Shield className="w-10 h-10 text-[var(--maroon-800)]" />
                <h3 className="text-xl font-bold text-[var(--maroon-900)]">Constitutional Values First</h3>
                <p className="text-sm text-[var(--maroon-800)] leading-relaxed">
                  We don't teach students to pass exams; we prepare them to hold power. Our focus is on nurturing democratic temperament, absolute honesty, and dedication to the welfare of every citizen.
                </p>
              </motion.div>
            </Section>

            <hr className="border-[var(--color-border)]" />

            {/* Mission section */}
            <Section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <motion.div variants={fadeUp} className="order-2 md:order-1 bg-[var(--gold-50)] border border-[var(--gold-200)] rounded-3xl p-8 space-y-4">
                <Flag className="w-10 h-10 text-[var(--gold-700)]" />
                <h3 className="text-xl font-bold text-[var(--gold-800)]">Affordable and Inclusive</h3>
                <p className="text-sm text-[var(--gold-800)] leading-relaxed">
                  Through targeted scholarship programs, rural outreach, and subsidized courses, we guarantee that no deserving candidate is excluded from civil service coaching due to their financial standing.
                </p>
              </motion.div>
              <div className="order-1 md:order-2">
                <motion.div variants={fadeUp} className="section-label mb-4">Our Mission</motion.div>
                <motion.h2 variants={fadeUp} className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                  Democratizing Civil Services Education
                </motion.h2>
                <motion.p variants={fadeUp} className="text-[var(--color-text-muted)] leading-relaxed">
                  Our mission is to dismantle the monopoly of expensive coaching hubs. We bring standard-setting study materials, mentorship from veteran administrators, and highly rigorous mock test environments within reach of every tier-2, tier-3, and rural town in West Bengal and beyond.
                </motion.p>
              </div>
            </Section>

            <hr className="border-[var(--color-border)]" />

            {/* Core Values grid */}
            <Section className="text-center">
              <motion.div variants={fadeUp} className="section-label mb-4">Core Values</motion.div>
              <motion.h2 variants={fadeUp} className="mb-10 text-3xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>
                The Pillars of Priyadarshi
              </motion.h2>
              <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                {[
                  { icon: Shield, title: "Integrity", desc: "Absolute commitment to moral and ethical principles, guiding our institution and our future officers." },
                  { icon: Heart, title: "Social Justice", desc: "Standing firmly for underprivileged, marginalized, and rural communities to grant them a voice in administration." },
                  { icon: Landmark, title: "National Development", desc: "Aligning all academic goals with nation-building efforts to create a Viksit and self-reliant Bharat." },
                  { icon: CheckCircle2, title: "Academic Excellence", desc: "Never compromising on quality of study notes, faculty qualifications, or precision of mock testing." },
                  { icon: Users, title: "Inclusivity", desc: "Accepting students of all backgrounds and providing support mechanisms to equalize their preparation journeys." },
                  { icon: Flag, title: "Patriotism", desc: "Cultivating a genuine love for the country and a passion for public welfare over private gain." },
                ].map(({ icon: Icon, title, desc }) => (
                  <motion.div key={title} variants={fadeUp} className="card p-6">
                    <div className="w-10 h-10 rounded-xl bg-[var(--maroon-50)] flex items-center justify-center shrink-0 mb-4">
                      <Icon className="w-5 h-5 text-[var(--maroon-700)]" />
                    </div>
                    <h3 className="font-bold text-[var(--color-text)] mb-2">{title}</h3>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </Section>

          </div>
        </div>
      </div>

      {/* CTA */}
      <Section className="section-py-sm bg-maroon-gradient text-center">
        <div className="container-site">
          <motion.h2 variants={fadeUp} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Let's Build the Nation Together
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/75 mb-6 max-w-xl mx-auto">
            Take the first step towards a prestigious and highly fulfilling career in the civil services. Admissions are open for new sessions.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
            <LinkNext href="/admissions" className="btn btn-gold">Apply Online <ArrowRight className="w-4 h-4" /></LinkNext>
            <LinkNext href="/scholarship" className="btn btn-outline-white">Apply for Scholarship</LinkNext>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
