"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { ArrowRight, Calendar, MapPin, Clock, Video } from "lucide-react";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.div>;
}

const upcomingEvents = [
  {
    id: 1,
    title: "All Bengal Free UPSC CSE Mock Test Series",
    date: "July 12, 2026",
    time: "10:00 AM – 12:00 PM",
    location: "Offline (Salt Lake Campus) & Online Live",
    type: "Mock Test",
    desc: "Test your UPSC GS Prelims preparation against 5,000+ candidates across West Bengal. Full analytics rank card issued.",
  },
  {
    id: 2,
    title: "How to Choose Optional Subject for UPSC Mains",
    date: "July 19, 2026",
    time: "11:30 AM – 01:30 PM",
    location: "Salt Lake Main Seminar Hall & YouTube Live",
    type: "Seminar",
    desc: "A special mentoring masterclass led by Dr. Priyadarshi Kumar on subject overlaps, scoring trends, and resources selection.",
  },
  {
    id: 3,
    title: "WBCS Mains Answer Writing Masterclass",
    date: "July 26, 2026",
    time: "02:00 PM – 04:00 PM",
    location: "Online (Vercel Live Stream)",
    type: "Workshop",
    desc: "Interactive session on framing answers, structured points allocation, introduction styles, and state-specific analysis.",
  },
];

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Events</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Webinars & Mock Tests Calendar
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-lg max-w-2xl">
            Register for our upcoming offline seminars, free mock tests, and subject masterclasses to supercharge your civil service journey.
          </motion.p>
        </div>
      </div>

      <div className="section-py bg-white">
        <div className="container-site">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="mb-6">
              <span className="section-label">Upcoming Calendar</span>
            </div>
            
            <Section className="space-y-6">
              {upcomingEvents.map((event) => (
                <motion.article key={event.id} variants={fadeUp} className="card p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
                  
                  {/* Left Column: Date & Type */}
                  <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-[var(--color-border)] pb-4 md:pb-0 md:pr-6 space-y-2">
                    <span className="badge badge-gold text-[10px]">{event.type}</span>
                    <div className="flex items-center gap-2 text-sm text-[var(--color-text)] font-semibold mt-1">
                      <Calendar className="w-4 h-4 text-[var(--maroon-700)] shrink-0" />
                      <span>{event.date}</span>
                    </div>
                  </div>

                  {/* Middle Column: Details */}
                  <div className="md:col-span-2 space-y-3">
                    <h2 className="text-lg font-bold text-[var(--color-text)] hover:text-[var(--maroon-800)] transition-colors" style={{ fontFamily: "var(--font-playfair)" }}>
                      {event.title}
                    </h2>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{event.desc}</p>
                    <div className="space-y-1.5 text-xs text-[var(--color-text-light)]">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[var(--maroon-700)] shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[var(--maroon-700)] shrink-0" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: CTA */}
                  <div className="md:col-span-1 pt-2 md:pt-6 flex justify-end">
                    <LinkNext href="/contact" className="btn btn-primary btn-sm w-full md:w-auto justify-center">
                      Register <ArrowRight className="w-3.5 h-3.5" />
                    </LinkNext>
                  </div>

                </motion.article>
              ))}
            </Section>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <Section className="section-py-sm bg-[var(--color-bg-section)] border-t border-[var(--color-border)] text-center">
        <div className="container-site">
          <motion.h2 variants={fadeUp} className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Need Custom Mentoring Session?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[var(--color-text-muted)] mb-6 max-w-lg mx-auto">
            Book a one-on-one personal session at campus or online Zoom call.
          </motion.p>
          <motion.div variants={fadeUp} className="flex gap-3 justify-center">
            <LinkNext href="/contact" className="btn btn-primary">Book counseling <ArrowRight className="w-4 h-4" /></LinkNext>
            <LinkNext href="/admissions" className="btn btn-outline">Apply for Admissions</LinkNext>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
