"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { ArrowRight, Quote, Shield, Award, Users } from "lucide-react";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.div>;
}

export default function DirectorsMessagePage() {
  return (
    <>
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <LinkNext href="/about">About</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Director's Message</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="section-label mb-5" style={{ background: "rgba(255,255,255,0.1)", color: "var(--gold-300)", border: "1px solid rgba(255,255,255,0.2)" }}>
            Message from Leadership
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            From the Director's Desk
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-white/75 text-lg max-w-2xl">
            A message to the aspirants of India: defining the true purpose of administration, service, and leadership.
          </motion.p>
        </div>
      </div>

      <div className="section-py bg-white">
        <div className="container-site">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Column: Portrait & Video */}
              <div className="lg:col-span-5 space-y-6">
                {/* Portrait Placeholder */}
                <div className="relative rounded-3xl overflow-hidden aspect-[3/4] bg-[var(--maroon-50)] border border-[var(--color-border)] flex flex-col items-center justify-center p-6 text-center shadow-lg group">
                  <div className="w-32 h-32 rounded-full bg-[var(--maroon-100)] flex items-center justify-center text-4xl font-bold text-[var(--maroon-800)] mb-4">
                    {siteConfig.director.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <h2 className="text-xl font-bold text-[var(--color-text)] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                    {siteConfig.director.name}
                  </h2>
                  <p className="text-xs text-[var(--maroon-700)] font-semibold uppercase tracking-wider mb-2">
                    {siteConfig.director.designation}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] max-w-xs">
                    {siteConfig.director.qualification}
                  </p>
                  
                  {/* Decorative badge */}
                  <div className="absolute top-4 right-4 bg-[var(--gold-600)] text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-wider uppercase">
                    35+ Yrs Exp
                  </div>
                </div>

                {/* YouTube Shorts Embed Container */}
                <div className="card overflow-hidden p-4 space-y-3">
                  <h3 className="font-bold text-sm text-[var(--color-text)] flex items-center gap-2">
                    <Award className="w-4 h-4 text-[var(--maroon-700)]" /> Video Message
                  </h3>
                  <div className="relative rounded-2xl overflow-hidden aspect-[9/16] max-w-[280px] mx-auto bg-black">
                    {/* YouTube Shorts responsive embed frame */}
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Standard placeholder or target Shorts ID
                      title="Director's Message Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <p className="text-center text-xs text-[var(--color-text-muted)]">
                    Watch the video message (YouTube Shorts)
                  </p>
                </div>
              </div>

              {/* Right Column: Inspirational Letter */}
              <div className="lg:col-span-7 space-y-8">
                <Section className="prose max-w-none space-y-6 text-[var(--color-text-muted)]">
                  <motion.div variants={fadeUp} className="flex gap-2">
                    <Quote className="w-10 h-10 text-[var(--maroon-200)] shrink-0" />
                    <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text)] leading-tight" style={{ fontFamily: "var(--font-playfair)" }}>
                      Dear Aspirants & Future Bureaucrats,
                    </h2>
                  </motion.div>

                  <motion.p variants={fadeUp} className="leading-relaxed text-base">
                    Every year, hundreds of thousands of bright, energetic, and hopeful youth embark on the path of preparing for civil services. For many, it is not simply about securing a stable job; it is a profound desire to serve the motherland, to touch lives at the grassroots, and to contribute to the destiny of our nation.
                  </motion.p>

                  <motion.p variants={fadeUp} className="leading-relaxed">
                    Yet, I have observed with a heavy heart that the best guidance, quality materials, and competitive atmosphere are often reserved for those who can pay exorbitant sums in large metropolis hubs. This creates a massive imbalance. The daughter of a farmer in a remote village is just as sharp, just as hardworking, and possesses perhaps even greater empathy than a candidate from a privileged city background. Why should she be denied?
                  </motion.p>

                  <motion.div variants={fadeUp} className="bg-[var(--maroon-50)] border-l-4 border-[var(--maroon-800)] p-5 rounded-r-2xl">
                    <p className="text-[var(--maroon-900)] font-medium italic">
                      "At Priyadarshi IAS Academy, we operate on a single uncompromising code: Education must never depend upon financial status. If you have the fire, we will provide the fuel."
                    </p>
                  </motion.div>

                  <motion.p variants={fadeUp} className="leading-relaxed">
                    We have designed our static learning structures, daily current affairs engines, and testing schedules to align with the highest standards in the industry. But more than compiling syllabi, we focus on building the character of our candidates. A civil servant with supreme knowledge but zero empathy is a liability to the public. We cultivate values of honesty, constitutionality, and dedication to service.
                  </motion.p>

                  <motion.p variants={fadeUp} className="leading-relaxed">
                    I invite you to join our classroom or hybrid programs. If you are facing severe financial constraints, please apply for our fully-funded EWS scholarship program. We will support you till the very end.
                  </motion.p>

                  <motion.div variants={fadeUp} className="pt-6 border-t border-[var(--color-border)]">
                    <p className="text-sm text-[var(--color-text-light)]">Sincerely,</p>
                    <p className="font-bold text-lg text-[var(--color-text)] mt-1" style={{ fontFamily: "var(--font-playfair)" }}>
                      {siteConfig.director.name}
                    </p>
                    <p className="text-xs text-[var(--maroon-700)] uppercase font-semibold tracking-wider">
                      {siteConfig.director.designation}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">
                      {siteConfig.director.qualification}
                    </p>
                  </motion.div>
                </Section>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <Section className="section-py-sm bg-[var(--color-bg-section)] border-t border-[var(--color-border)] text-center">
        <div className="container-site">
          <motion.h2 variants={fadeUp} className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Book a Free Counseling Session with Dr. Priyadarshi
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[var(--color-text-muted)] mb-6 max-w-lg mx-auto">
            Discuss your exam strategy, choose the right optional subject, and clarify your eligibility.
          </motion.p>
          <motion.div variants={fadeUp} className="flex gap-3 justify-center">
            <LinkNext href="/contact" className="btn btn-primary">Book Free Session <ArrowRight className="w-4 h-4" /></LinkNext>
            <LinkNext href="/admissions" className="btn btn-outline">Apply for Admission</LinkNext>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
