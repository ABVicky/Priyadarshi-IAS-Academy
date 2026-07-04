"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.div>;
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <span aria-current="page" className="text-white/60">Contact</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            We're Here to Help
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-lg max-w-xl">
            Have questions about admissions, scholarships, or courses? Reach out and our counselors will respond within 24 hours.
          </motion.p>
        </div>
      </div>

      <div className="section-py">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Contact Info */}
            <div className="space-y-5">
              <Section className="space-y-5">
                {[
                  { icon: Phone, title: "Call Us", value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`, desc: "Mon–Sat, 8am – 8pm" },
                  { icon: MessageCircle, title: "WhatsApp", value: "Chat Now", href: `https://wa.me/${siteConfig.contact.whatsapp}`, desc: "Quick responses" },
                  { icon: Mail, title: "Email Us", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, desc: "We reply within 24 hours" },
                  { icon: MapPin, title: "Visit Us", value: siteConfig.contact.address, href: "#map", desc: "Mon–Sat, 8am – 8pm" },
                ].map(({ icon: Icon, title, value, href, desc }) => (
                  <motion.div key={title} variants={fadeUp} className="card p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[var(--maroon-50)] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[var(--maroon-700)]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--color-text)] mb-0.5">{title}</div>
                      <a href={href} className="text-[var(--maroon-700)] font-medium text-sm hover:text-[var(--maroon-900)] transition-colors">{value}</a>
                      <div className="text-xs text-[var(--color-text-light)] mt-0.5">{desc}</div>
                    </div>
                  </motion.div>
                ))}
                <motion.div variants={fadeUp} className="card p-5">
                  <div className="font-semibold text-[var(--color-text)] mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[var(--maroon-700)]" />Office Hours
                  </div>
                  <div className="space-y-1.5 text-sm text-[var(--color-text-muted)]">
                    <div className="flex justify-between"><span>Monday – Friday</span><span className="font-medium">8:00 AM – 8:00 PM</span></div>
                    <div className="flex justify-between"><span>Saturday</span><span className="font-medium">8:00 AM – 6:00 PM</span></div>
                    <div className="flex justify-between"><span>Sunday</span><span className="font-medium text-[var(--maroon-600)]">Closed</span></div>
                  </div>
                </motion.div>
              </Section>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Section>
                <motion.div variants={fadeUp} className="card p-8">
                  <h2 className="text-2xl font-bold text-[var(--color-text)] mb-2" style={{ fontFamily: "var(--font-playfair)" }}>Send Us a Message</h2>
                  <p className="text-[var(--color-text-muted)] mb-6 text-sm">We'll respond within 24 hours.</p>
                  <form action={siteConfig.formspree.contact} method="POST" className="space-y-5" aria-label="Contact Form">
                    <input type="hidden" name="_subject" value="New Contact Enquiry — PIAS" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-name">Full Name <span className="text-red-500" aria-hidden="true">*</span></label>
                        <input id="contact-name" name="name" type="text" className="form-input" placeholder="Your full name" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="contact-phone">Phone Number <span className="text-red-500" aria-hidden="true">*</span></label>
                        <input id="contact-phone" name="phone" type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-email">Email Address</label>
                      <input id="contact-email" name="email" type="email" className="form-input" placeholder="your@email.com" />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-interest">I'm Interested In</label>
                      <select id="contact-interest" name="interest" className="form-input">
                        <option value="">Select an option</option>
                        <option>UPSC Coaching</option>
                        <option>WBCS Coaching</option>
                        <option>SSC Coaching</option>
                        <option>Banking Coaching</option>
                        <option>Railway Coaching</option>
                        <option>Scholarship Program</option>
                        <option>Free Counseling Session</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-message">Your Message <span className="text-red-500" aria-hidden="true">*</span></label>
                      <textarea id="contact-message" name="message" className="form-input" rows={5} placeholder="Tell us how we can help you..." required />
                    </div>
                    <button type="submit" className="btn btn-primary w-full justify-center" id="contact-submit-btn">
                      Send Message <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </motion.div>
              </Section>
            </div>
          </div>

          {/* Map */}
          <Section className="mt-10">
            <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-sm" id="map">
              <iframe
                src={siteConfig.contact.mapEmbed}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${siteConfig.name} location on Google Maps`}
                aria-label={`Map showing location of ${siteConfig.name}`}
              />
            </motion.div>
          </Section>
        </div>
      </div>
    </>
  );
}
