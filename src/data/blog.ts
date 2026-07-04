export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  authorRole: string;
  authorImage: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  image: string;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  faqs?: { question: string; answer: string }[];
}

export const blogCategories = [
  { id: "upsc", label: "UPSC" },
  { id: "current-affairs", label: "Current Affairs" },
  { id: "editorial", label: "Editorial Analysis" },
  { id: "polity", label: "Indian Polity" },
  { id: "economy", label: "Economy" },
  { id: "history", label: "History" },
  { id: "geography", label: "Geography" },
  { id: "ethics", label: "Ethics" },
  { id: "essay", label: "Essay" },
  { id: "strategy", label: "Preparation Strategy" },
  { id: "wbcs", label: "WBCS" },
  { id: "ssc", label: "SSC" },
  { id: "career", label: "Career Guidance" },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "upsc-prelims-2024-strategy-complete-guide",
    title: "UPSC Prelims 2024: Complete Strategy Guide for Last 60 Days",
    excerpt:
      "A battle-tested 60-day strategy to maximize your UPSC Prelims score. From revision planning to mock test analysis — everything you need to crack Prelims.",
    content: `
# UPSC Prelims 2024: Complete Strategy Guide for Last 60 Days

The last 60 days before UPSC Prelims are the most critical phase of your preparation. This is not the time to learn new things — it is the time to consolidate, revise, and optimize.

## Week 1-2: Complete Your Syllabus Revision

Start with a rapid revision of all GS subjects. Use your notes, not textbooks...

## Week 3-4: Mock Tests & Analysis

Take at least 2 full-length mock tests every week. The analysis is more important than the score...

## Week 5-6: Current Affairs & Static Revision

Focus on the last 12 months of current affairs. Create a list of important schemes, events, and news...

## Week 7-8: Final Push

Reduce new material to zero. Only revise what you have already studied...
    `,
    category: "strategy",
    tags: ["UPSC", "Prelims", "Strategy", "Study Plan"],
    author: "Dr. Priyadarshi Kumar",
    authorRole: "Founder & Director",
    authorImage: "/images/faculty/director.jpg",
    publishedAt: "2024-02-15",
    updatedAt: "2024-02-20",
    readingTime: 12,
    image: "/images/blog/upsc-prelims-strategy.jpg",
    featured: true,
    seoTitle: "UPSC Prelims 2024 Strategy | 60-Day Complete Plan | Priyadarshi IAS",
    seoDescription:
      "Complete 60-day UPSC Prelims 2024 strategy guide by IAS topper mentors. Subject-wise plan, mock test schedule, and revision tips.",
    faqs: [
      { question: "How many mock tests should I take before UPSC Prelims?", answer: "Minimum 20-25 full-length mock tests in the last 3 months, with detailed analysis of each." },
      { question: "Should I read newspaper daily before UPSC Prelims?", answer: "Yes, read The Hindu and Indian Express for 45-60 minutes daily, focusing on editorials and policy news." },
    ],
  },
  {
    id: "2",
    slug: "wbcs-syllabus-analysis-preparation-tips",
    title: "WBCS Syllabus Analysis 2024: Subject-wise Preparation Tips",
    excerpt:
      "In-depth analysis of the WBCS syllabus with subject-wise preparation tips from former WBCS officers. Understand the pattern and ace the exam.",
    content: `# WBCS Syllabus 2024 Complete Analysis...`,
    category: "wbcs",
    tags: ["WBCS", "Syllabus", "Bengal", "State PSC"],
    author: "Prof. Amrita Sen",
    authorRole: "Senior Faculty — History",
    authorImage: "/images/faculty/amrita-sen.jpg",
    publishedAt: "2024-02-10",
    updatedAt: "2024-02-10",
    readingTime: 10,
    image: "/images/blog/wbcs-syllabus.jpg",
    featured: true,
    seoTitle: "WBCS Syllabus 2024 Analysis | Complete Preparation Guide | PIAS",
    seoDescription: "Complete WBCS syllabus analysis with subject-wise preparation strategy. Expert tips from former WBCS officers.",
    faqs: [
      { question: "What is the WBCS syllabus for 2024?", answer: "WBCS syllabus covers General Studies, Indian Polity, Economy, History, Geography, English, and an Optional subject." },
    ],
  },
  {
    id: "3",
    slug: "essay-writing-upsc-mains-tips",
    title: "How to Write a 250+ Mark Essay in UPSC Mains: A Complete Guide",
    excerpt:
      "Master the art of essay writing for UPSC Mains. Structure, introduction techniques, philosophical dimensions, and examples — everything covered.",
    content: `# Essay Writing for UPSC Mains...`,
    category: "essay",
    tags: ["UPSC", "Mains", "Essay", "Writing Skills"],
    author: "Dr. Priyadarshi Kumar",
    authorRole: "Founder & Director",
    authorImage: "/images/faculty/director.jpg",
    publishedAt: "2024-01-25",
    updatedAt: "2024-01-28",
    readingTime: 15,
    image: "/images/blog/essay-writing.jpg",
    featured: true,
    seoTitle: "UPSC Mains Essay Writing Tips 2024 | How to Score 150+ Marks",
    seoDescription: "Expert guide to UPSC Mains essay writing. Learn structure, philosophical dimensions, and scoring tips from IAS mentors.",
    faqs: [],
  },
  {
    id: "4",
    slug: "indian-economy-upsc-budget-2024",
    title: "Union Budget 2024-25: Key Highlights and UPSC Relevance",
    excerpt:
      "Comprehensive analysis of Union Budget 2024-25 from a UPSC perspective. Important schemes, fiscal policy changes, and likely exam questions.",
    content: `# Union Budget 2024-25 Analysis for UPSC...`,
    category: "economy",
    tags: ["Economy", "Budget 2024", "Current Affairs", "UPSC"],
    author: "CA Suresh Gupta",
    authorRole: "Senior Faculty — Economy",
    authorImage: "/images/faculty/suresh-gupta.jpg",
    publishedAt: "2024-02-02",
    updatedAt: "2024-02-05",
    readingTime: 18,
    image: "/images/blog/budget-2024.jpg",
    featured: false,
    seoTitle: "Union Budget 2024-25 UPSC Analysis | Key Points for Civil Services",
    seoDescription: "Budget 2024-25 analysis for UPSC aspirants. Fiscal policy, key schemes, and important points for UPSC Prelims and Mains.",
    faqs: [],
  },
  {
    id: "5",
    slug: "ethics-integrity-upsc-gs4-complete-guide",
    title: "Ethics, Integrity & Aptitude (GS Paper IV): Complete UPSC Guide",
    excerpt:
      "Master GS Paper IV with this comprehensive guide on ethics, integrity, and aptitude for UPSC. Case studies, philosophical dimensions, and model answers.",
    content: `# Ethics & Integrity: GS Paper IV Complete Guide...`,
    category: "ethics",
    tags: ["Ethics", "UPSC Mains", "GS-IV", "Integrity"],
    author: "Dr. Priyadarshi Kumar",
    authorRole: "Founder & Director",
    authorImage: "/images/faculty/director.jpg",
    publishedAt: "2024-01-15",
    updatedAt: "2024-01-20",
    readingTime: 20,
    image: "/images/blog/ethics-guide.jpg",
    featured: false,
    seoTitle: "UPSC GS Paper IV Ethics Guide | Case Studies & Model Answers 2024",
    seoDescription: "Complete guide to UPSC GS Paper IV Ethics & Integrity. Philosophical frameworks, case studies, and high-scoring answer techniques.",
    faqs: [],
  },
  {
    id: "6",
    slug: "scholarship-upsc-coaching-affordable-ias",
    title: "Free & Subsidized UPSC Coaching: Complete Scholarship Guide 2024",
    excerpt:
      "A comprehensive guide to scholarship programs for UPSC coaching. Who qualifies, how to apply, and how PIAS is making IAS coaching accessible to all.",
    content: `# Scholarship for UPSC Coaching: Complete Guide 2024...`,
    category: "career",
    tags: ["Scholarship", "Free Coaching", "Affordable IAS", "Financial Aid"],
    author: "Dr. Priyadarshi Kumar",
    authorRole: "Founder & Director",
    authorImage: "/images/faculty/director.jpg",
    publishedAt: "2024-02-20",
    updatedAt: "2024-02-20",
    readingTime: 8,
    image: "/images/blog/scholarship-guide.jpg",
    featured: false,
    seoTitle: "Free UPSC Coaching Scholarship 2024 | PIAS Scholarship Program",
    seoDescription: "Complete guide to UPSC coaching scholarships. Learn about PIAS scholarship program offering up to 100% fee waiver for deserving students.",
    faqs: [],
  },
];
