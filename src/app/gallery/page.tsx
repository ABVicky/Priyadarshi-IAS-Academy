"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import LinkNext from "next/link";
import { ArrowRight, Image as ImageIcon, Loader2 } from "lucide-react";
import { siteConfig } from "@/data/config";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };

function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className={className}>{children}</motion.div>;
}

const galleryCategories = [
  { id: "all", label: "All Photos" },
  { id: "classroom", label: "Classrooms" },
  { id: "library", label: "Library" },
  { id: "seminars", label: "Seminars" },
  { id: "events", label: "National Events" },
  { id: "social", label: "Social Impact" },
];

const galleryItems = [
  { id: 1, category: "classroom", title: "Modern UPSC Batch Class", image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=600&q=80" },
  { id: 2, category: "library", title: "Study Desk and Library", image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80" },
  { id: 3, category: "seminars", title: "IAS Strategy Seminar", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80" },
  { id: 4, category: "events", title: "Independence Day Celebration", image: "https://images.unsplash.com/photo-1596116306509-3ab3b3b4f995?auto=format&fit=crop&w=600&q=80" },
  { id: 5, category: "social", title: "Slum Children Literacy Camp", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80" },
  { id: 6, category: "classroom", title: "WBCS Mains Discussion", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80" },
  { id: 7, category: "library", title: "Reference Book Archive", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80" },
  { id: 8, category: "seminars", title: "Mock Interview Panel Board", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80" },
  { id: 9, category: "events", title: "Republic Day Commemoration", image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80" },
  { id: 10, category: "social", title: "Village Career Guidance Drive", image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const filteredItems = activeCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  // Reset page size when category resets
  useEffect(() => {
    setVisibleCount(6);
  }, [activeCategory]);

  // Infinite scroll logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && filteredItems.length > visibleCount) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) => prev + 3);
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
  }, [filteredItems.length, visibleCount]);

  const visibleItems = filteredItems.slice(0, visibleCount);

  return (
    <>
      {/* Hero */}
      <div className="page-hero">
        <div className="container-site relative z-10">
          <nav className="breadcrumb mb-5" aria-label="Breadcrumb">
            <LinkNext href="/">Home</LinkNext><span>/</span>
            <span aria-current="page" className="text-white/60">Gallery</span>
          </nav>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Life at the Academy
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="text-white/75 text-lg max-w-2xl">
            A glimpse into our classrooms, seminars, celebrations, and social programs. See how we balance learning and service.
          </motion.p>
        </div>
      </div>

      {/* Filter Options */}
      <div className="bg-white border-b border-[var(--color-border)] py-4 sticky top-16 lg:top-20 z-30 shadow-sm">
        <div className="container-site">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {galleryCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-full uppercase tracking-wider transition-colors ${
                  activeCategory === c.id
                    ? "bg-[var(--maroon-900)] text-white"
                    : "bg-[var(--color-bg-section)] text-[var(--color-text-muted)] hover:bg-[var(--maroon-50)] hover:text-[var(--maroon-800)]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Photos Grid */}
      <div className="section-py bg-white">
        <div className="container-site">
          <Section>
            <div className="space-y-8">
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {visibleItems.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    variants={fadeUp}
                    className="card overflow-hidden group relative aspect-[4/3] bg-[var(--maroon-50)] flex flex-col justify-end"
                  >
                    {/* Image Background */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {/* Caption */}
                    <div className="relative z-10 p-5 text-white">
                      <span className="badge badge-gold text-[10px] mb-2">{item.category}</span>
                      <h2 className="font-bold text-base leading-snug drop-shadow-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                        {item.title}
                      </h2>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Scroll Trigger */}
              <div
                ref={loadMoreRef}
                className="w-full py-8 flex justify-center items-center text-sm text-[var(--color-text-light)] min-h-[50px]"
              >
                {isLoadingMore ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin text-[var(--maroon-800)]" />
                    <span>Loading more photos...</span>
                  </div>
                ) : filteredItems.length > visibleCount ? (
                  <span>Scroll down to see more</span>
                ) : (
                  <span className="text-[10px] uppercase font-bold tracking-wider">All photos loaded</span>
                )}
              </div>
            </div>
          </Section>
        </div>
      </div>

      {/* Final CTA */}
      <Section className="section-py-sm bg-maroon-gradient text-center">
        <div className="container-site">
          <motion.h2 variants={fadeUp} className="text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Experience Life at Priyadarshi
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/75 mb-6 max-w-xl mx-auto">
            Admissions for the current academic session are active. Schedule a visit to salt lake campus.
          </motion.p>
          <motion.div variants={fadeUp} className="flex gap-3 justify-center">
            <LinkNext href="/admissions" className="btn btn-gold">Apply Now <ArrowRight className="w-4 h-4" /></LinkNext>
            <LinkNext href="/contact" className="btn btn-outline-white">Get Campus Map</LinkNext>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
