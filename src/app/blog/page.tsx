"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { ArrowRight, BookOpen, Clock, Calendar, Search, Loader2 } from "lucide-react";
import { siteConfig } from "@/data/config";
import { blogPosts, blogCategories } from "@/data/blog";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.div>;
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(4);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "all" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Reset page size when query or category resets
  useEffect(() => {
    setVisibleCount(4);
  }, [activeCategory, searchQuery]);

  // Infinite Scroll Trigger via Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && filteredPosts.length > visibleCount) {
          setIsLoadingMore(true);
          // Simulate slight network delay for a smooth premium UX
          setTimeout(() => {
            setVisibleCount((prev) => prev + 4);
            setIsLoadingMore(false);
          }, 600);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = loadMoreRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [filteredPosts.length, visibleCount]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Blog & Resources</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Blog & Strategy Resources
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-lg max-w-2xl">
            Our search engine and resource core: curated daily news analyses, editorials, syllabus breakdowns, and UPSC study plans.
          </motion.p>
        </div>
      </div>

      <div className="section-py bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Sidebar Filters & Search (Desktop Only) */}
            <div className="hidden lg:block lg:col-span-4 space-y-6">
              {/* Search Widget */}
              <div className="card p-5 space-y-3">
                <h3 className="font-bold text-sm text-[var(--color-text)] uppercase tracking-wider">Search Resources</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="form-input pl-10"
                    aria-label="Search articles"
                  />
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-light)]" />
                </div>
              </div>

              {/* Categories Widget */}
              <div className="card p-5 space-y-3">
                <h3 className="font-bold text-sm text-[var(--color-text)] uppercase tracking-wider">Filter Categories</h3>
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => setActiveCategory("all")}
                    className={`text-left px-3 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider transition-colors ${
                      activeCategory === "all"
                        ? "bg-[var(--maroon-50)] text-[var(--maroon-800)]"
                        : "text-[var(--color-text-muted)] hover:bg-[var(--color-bg-section)]"
                    }`}
                  >
                    All Categories
                  </button>
                  {blogCategories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setActiveCategory(c.id)}
                      className={`text-left px-3 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider transition-colors ${
                        activeCategory === c.id
                          ? "bg-[var(--maroon-50)] text-[var(--maroon-800)]"
                          : "text-[var(--color-text-muted)] hover:bg-[var(--color-bg-section)]"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Posts Grid & Mobile Filters */}
            <div className="lg:col-span-8">
              {/* Mobile Search & Categories (Mobile Only) */}
              <div className="block lg:hidden mb-6 space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="form-input pl-10 bg-[var(--color-bg-section)] border-transparent focus:bg-white"
                    aria-label="Search articles"
                  />
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-light)]" />
                </div>

                <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
                  <button
                    onClick={() => setActiveCategory("all")}
                    className={`px-4 py-2 text-xs font-semibold rounded-full uppercase tracking-wider transition-colors whitespace-nowrap ${
                      activeCategory === "all"
                        ? "bg-[var(--maroon-900)] text-white"
                        : "bg-[var(--color-bg-section)] text-[var(--color-text-muted)] hover:bg-[var(--maroon-50)]"
                    }`}
                  >
                    All
                  </button>
                  {blogCategories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setActiveCategory(c.id)}
                      className={`px-4 py-2 text-xs font-semibold rounded-full uppercase tracking-wider transition-colors whitespace-nowrap ${
                        activeCategory === c.id
                          ? "bg-[var(--maroon-900)] text-white"
                          : "bg-[var(--color-bg-section)] text-[var(--color-text-muted)] hover:bg-[var(--maroon-50)]"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <Section>
                {visiblePosts.length > 0 ? (
                  <div className="space-y-8">
                    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {visiblePosts.map((post) => (
                        <motion.article layout key={post.id} variants={fadeUp} className="card p-6 flex flex-col justify-between h-full">
                          <div className="space-y-3">
                            <span className="badge badge-maroon text-[10px]">{post.category}</span>
                            <h2 className="font-bold text-lg text-[var(--color-text)] leading-snug hover:text-[var(--maroon-800)] transition-colors" style={{ fontFamily: "var(--font-playfair)" }}>
                              <LinkNext href={`/blog/${post.slug}`}>{post.title}</LinkNext>
                            </h2>
                            <p className="text-sm text-[var(--color-text-muted)] line-clamp-3 leading-relaxed">{post.excerpt}</p>
                          </div>
                          <div className="mt-5 pt-4 border-t border-[var(--color-border)] flex items-center justify-between text-xs text-[var(--color-text-light)]">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" /> <span>{post.readingTime} min read</span>
                            </div>
                            <LinkNext href={`/blog/${post.slug}`} className="flex items-center gap-1 font-semibold text-[var(--maroon-700)] hover:gap-2 transition-all">
                              Read Post <ArrowRight className="w-3.5 h-3.5" />
                            </LinkNext>
                          </div>
                        </motion.article>
                      ))}
                    </motion.div>

                    {/* Infinite Scroll Indicator */}
                    <div
                      ref={loadMoreRef}
                      className="w-full py-8 flex justify-center items-center text-sm text-[var(--color-text-light)] min-h-[50px]"
                    >
                      {isLoadingMore ? (
                        <div className="flex items-center gap-2">
                          <Loader2 className="w-5 h-5 animate-spin text-[var(--maroon-800)]" />
                          <span>Loading more resources...</span>
                        </div>
                      ) : filteredPosts.length > visibleCount ? (
                        <span>Scroll down to see more</span>
                      ) : (
                        <span className="text-[10px] uppercase font-bold tracking-wider">All resources loaded</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-10 text-[var(--color-text-muted)]">
                    No articles found matching search criteria.
                  </div>
                )}
              </Section>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
