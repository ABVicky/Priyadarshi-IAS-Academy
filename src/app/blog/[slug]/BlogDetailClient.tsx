"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { ArrowRight, Clock, Calendar, User, Share2, MessageSquare, ChevronRight, BookOpen } from "lucide-react";
import { type BlogPost, blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.div>;
}

export default function BlogDetailClient({ post }: { post: BlogPost }) {
  // Simple relative posts matching category
  const relatedPosts = blogPosts.filter(p => p.category === post.category && p.slug !== post.slug).slice(0, 2);

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <LinkNext href="/blog">Blog</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">{post.title}</span>
          </nav>
          <div className="max-w-3xl space-y-4">
            <span className="badge badge-gold">{post.category}</span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white text-2xl sm:text-3xl md:text-4xl leading-tight font-bold" style={{ fontFamily: "var(--font-playfair)" }}>
              {post.title}
            </motion.h1>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="flex flex-wrap gap-4 text-white/70 text-xs items-center">
              <div className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> <span>{post.author}</span></div>
              <div className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> <span>{post.publishedAt}</span></div>
              <div className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> <span>{post.readingTime} min read</span></div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="section-py bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Article Main content */}
            <div className="lg:col-span-8 space-y-8">
              <article className="prose max-w-none space-y-6 text-[var(--color-text)]">
                {/* Parse Markdown content placeholders */}
                <div className="whitespace-pre-line leading-relaxed text-base text-[var(--color-text-muted)]">
                  {post.content}
                </div>

                {/* FAQ section inside blog if any */}
                {post.faqs && post.faqs.length > 0 && (
                  <div className="mt-10 border-t border-[var(--color-border)] pt-8 space-y-6">
                    <h3 className="text-xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>Frequently Asked Questions</h3>
                    <div className="space-y-4">
                      {post.faqs.map(faq => (
                        <div key={faq.question} className="card p-5 bg-[var(--color-bg-section)]">
                          <h4 className="font-bold text-sm mb-2">{faq.question}</h4>
                          <p className="text-sm text-[var(--color-text-muted)]">{faq.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-6 border-t border-[var(--color-border)]">
                {post.tags.map(tag => (
                  <span key={tag} className="badge badge-maroon text-[10px]">#{tag}</span>
                ))}
              </div>

              {/* Share & Comments Mock */}
              <div className="flex items-center justify-between border-y border-[var(--color-border)] py-4">
                <button className="flex items-center gap-2 text-xs text-[var(--color-text-muted)] hover:text-[var(--maroon-700)] transition-colors">
                  <Share2 className="w-4 h-4" /> Share Article
                </button>
                <button className="flex items-center gap-2 text-xs text-[var(--color-text-muted)] hover:text-[var(--maroon-700)] transition-colors">
                  <MessageSquare className="w-4 h-4" /> Comments (0)
                </button>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-playfair)" }}>Related Articles</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {relatedPosts.map(p => (
                      <LinkNext key={p.slug} href={`/blog/${p.slug}`} className="card p-5 block group">
                        <span className="badge badge-maroon text-[10px] mb-2">{p.category}</span>
                        <h4 className="font-bold text-sm mb-1 group-hover:text-[var(--maroon-800)] transition-colors" style={{ fontFamily: "var(--font-playfair)" }}>{p.title}</h4>
                        <p className="text-xs text-[var(--color-text-muted)] line-clamp-2">{p.excerpt}</p>
                      </LinkNext>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Sidebar widgets */}
            <div className="lg:col-span-4 space-y-6">
              {/* Author Widget */}
              <div className="card p-6 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-[var(--maroon-100)] text-xl font-bold text-[var(--maroon-900)] flex items-center justify-center mx-auto">
                  {post.author.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{post.author}</h4>
                  <p className="text-xs text-[var(--maroon-700)] font-semibold uppercase">{post.authorRole}</p>
                </div>
              </div>

              {/* Admissions CTA */}
              <div className="card-gold p-6 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />
                <h3 className="font-bold text-lg leading-snug" style={{ fontFamily: "var(--font-playfair)" }}>Start Preparing Now</h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  Join our structured classes with top mentors, test modules, and comprehensive resources.
                </p>
                <LinkNext href="/admissions" className="btn btn-gold btn-sm w-full justify-center">
                  Apply Online <ArrowRight className="w-3.5 h-3.5" />
                </LinkNext>
              </div>

              {/* Scholarship Widget */}
              <div className="card p-6 space-y-4">
                <h3 className="font-bold text-base" style={{ fontFamily: "var(--font-playfair)" }}>PIAS Scholarship</h3>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                  We fund up to 100% tuition fee waiver for EWS and deserving merit candidates.
                </p>
                <LinkNext href="/scholarship" className="btn btn-outline btn-sm w-full justify-center">
                  Check Criteria
                </LinkNext>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
