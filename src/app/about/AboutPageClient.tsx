"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star, Users, Award, BookOpen, Heart } from "lucide-react";
import { siteConfig } from "@/data/config";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section ref={ref} id={id} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>
      {children}
    </motion.section>
  );
}

const timeline = [
  { year: "2015", event: "Priyadarshi IAS Academy Founded", detail: "Started with 12 students in a single classroom in Kolkata with a simple promise: quality education for all." },
  { year: "2016", event: "First UPSC Selections", detail: "Our first batch produced 3 UPSC selections, validating our teaching methodology." },
  { year: "2017", event: "Scholarship Program Launched", detail: "Introduced India's most generous scholarship program — 100% fee waiver for EWS students." },
  { year: "2018", event: "Slum Education Initiative", detail: "Started free civil services awareness classes in 3 slum communities of Kolkata." },
  { year: "2019", event: "WBCS Coaching Added", detail: "Expanded to WBCS coaching. Produced top 10 rankers in the very first year." },
  { year: "2020", event: "Online Learning Launched", detail: "During COVID, launched hybrid online + offline learning — reaching students across India." },
  { year: "2021", event: "100 Selections Milestone", detail: "Crossed 100 total UPSC+State selections. 50 scholarship students among them." },
  { year: "2022", event: "AIR Top 100 Achievement", detail: "Four students in UPSC Top 100 ranks. Two from full scholarship program." },
  { year: "2023", event: "AIR 12 — Landmark Year", detail: "Aniket Biswas achieved AIR 12 — PIAS's best ever. Scholarship recipient from Murshidabad." },
  { year: "2024", event: "12,500+ Students Strong", detail: "Today, PIAS stands as Bengal's most trusted civil services academy with 320+ scholarship students." },
];

export default function AboutPageClient() {
  return (
    <>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <div className="max-w-3xl">
            <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-white/60">About</span>
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="section-label mb-5"
              style={{ background: "rgba(255,255,255,0.1)", color: "var(--gold-300)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              Our Story
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Why We Started — and Why It Still Matters
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/75 text-lg leading-relaxed"
            >
              A story about a promise made to India's most brilliant minds who were being left behind simply because they couldn't afford the education they deserved.
            </motion.p>
          </div>
        </div>
      </div>

      {/* The Problem We Saw */}
      <Section className="section-py bg-white" id="our-story">
        <div className="container-site">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <motion.div variants={fadeUp} className="section-label mb-5">The Problem We Saw</motion.div>
                <motion.h2 variants={fadeUp} className="mb-5">
                  Brilliant Minds Were Being Left Behind
                </motion.h2>
                <motion.div variants={stagger} className="space-y-4 text-[var(--color-text-muted)]">
                  <motion.p variants={fadeUp} className="leading-relaxed">
                    In 2015, Dr. Priyadarshi Kumar, a retired IAS officer with 35 years of service, noticed something deeply troubling: India's most talented young minds — from villages, slums, and lower-income families — were being systematically excluded from civil services preparation.
                  </motion.p>
                  <motion.p variants={fadeUp} className="leading-relaxed">
                    Top coaching institutes in Delhi charged ₹1.5–2 lakh per year. For a daily wage worker's son in Murshidabad or a farmer's daughter in Birbhum, that was an impossible dream. Yet these were often the very students who understood governance challenges from lived experience — who had the empathy, the grit, and the motivation to truly serve.
                  </motion.p>
                  <motion.p variants={fadeUp} className="leading-relaxed">
                    The system was creating civil servants from privilege, when India's villages and cities needed civil servants who understood struggle.
                  </motion.p>
                </motion.div>
              </div>
              <motion.div variants={fadeUp} className="space-y-4">
                {[
                  { stat: "₹1.5–2L", label: "Average annual fee at Delhi coaching institutes" },
                  { stat: "70%", label: "UPSC selections from metros and affluent families" },
                  { stat: "0.3%", label: "UPSC selections from BPL families nationally" },
                ].map(({ stat, label }) => (
                  <div key={label} className="card p-6 flex items-center gap-5">
                    <div className="text-3xl font-bold text-[var(--maroon-800)]" style={{ fontFamily: "var(--font-playfair)" }}>{stat}</div>
                    <p className="text-[var(--color-text-muted)] text-sm">{label}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </Section>

      {/* Our Answer */}
      <Section className="section-py bg-[var(--color-bg-section)]" id="our-answer">
        <div className="container-site">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div variants={fadeUp} className="section-label mb-5">Our Answer</motion.div>
            <motion.h2 variants={fadeUp} className="mb-6">
              "Education Should Never Depend Upon Financial Status"
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[var(--color-text-muted)] text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
              This wasn't just a tagline. It was a founding promise. Dr. Priyadarshi started PIAS with one rule: every deserving student would get access to world-class coaching, regardless of their financial background.
            </motion.p>
            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
              {[
                { icon: Star, title: "Up to 100% Fee Waiver", desc: "Our scholarship program has given full fee waivers to 320+ students since inception." },
                { icon: BookOpen, title: "Free Study Materials", desc: "Every scholarship student receives the same quality study materials, notes, and resources as paying students." },
                { icon: Users, title: "Small Batches for Everyone", desc: "Capped at 40 students — scholarship or not — every student gets the same personal attention." },
                { icon: Heart, title: "Community Mentorship", desc: "Former PIAS students who cleared UPSC mentor current scholarship students — paying it forward." },
              ].map(({ icon: Icon, title, desc }) => (
                <motion.div key={title} variants={fadeUp} className="card p-6 flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--maroon-50)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[var(--maroon-700)]" />
                  </div>
                  <div>
                    <div className="font-bold text-[var(--color-text)] mb-1">{title}</div>
                    <p className="text-[var(--color-text-muted)] text-sm">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Timeline */}
      <Section className="section-py bg-white" id="milestones">
        <div className="container-site">
          <div className="section-header">
            <motion.div variants={fadeUp} className="section-label mb-4">A Decade of Impact</motion.div>
            <motion.h2 variants={fadeUp}>Our Journey, Year by Year</motion.h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-[15px] md:left-[39px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--maroon-800)] to-[var(--maroon-200)]" aria-hidden="true" />
              <motion.div variants={stagger} className="space-y-8 pl-10 md:pl-16">
                {timeline.map(({ year, event, detail }) => (
                  <motion.div key={year} variants={fadeUp} className="relative">
                    <div className="absolute -left-10 w-8 h-8 rounded-full bg-[var(--maroon-800)] border-2 border-white shadow-md flex items-center justify-center" aria-hidden="true">
                      <div className="w-2 h-2 rounded-full bg-[var(--gold-400)]" />
                    </div>
                    <div className="badge badge-maroon mb-2">{year}</div>
                    <h3 className="font-bold text-base text-[var(--color-text)] mb-1">{event}</h3>
                    <p className="text-[var(--color-text-muted)] text-sm">{detail}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="section-py-sm bg-maroon-gradient" id="about-cta">
        <div className="container-site text-center">
          <motion.h2 variants={fadeUp} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Be Part of the Mission
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/75 mb-8 max-w-xl mx-auto">
            Whether you're an aspirant, a parent, or someone who believes in this mission — there's a place for you at PIAS.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
            <Link href="/admissions" className="btn btn-gold" id="about-apply-cta">Apply Now <ArrowRight className="w-4 h-4" /></Link>
            <Link href="/about/vision-mission" className="btn btn-outline-white">Our Vision & Mission</Link>
            <Link href="/about/directors-message" className="btn btn-outline-white">Director's Message</Link>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
