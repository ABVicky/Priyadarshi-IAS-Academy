export interface FacultyMember {
  id: string;
  slug: string;
  name: string;
  designation: string;
  qualification: string;
  experience: string;
  subjects: string[];
  achievements: string[];
  philosophy: string;
  image: string;
  featured: boolean;
}

export const faculty: FacultyMember[] = [
  {
    id: "1",
    slug: "dr-priyadarshi-kumar",
    name: "Dr. Priyadarshi Kumar",
    designation: "Founder & Director",
    qualification: "IAS (Retd.) | Ph.D. Public Administration, JNU",
    experience: "35+ years in civil services",
    subjects: ["Governance", "Public Administration", "Ethics & Integrity", "Essay"],
    achievements: [
      "Former District Collector, West Bengal",
      "Ph.D. from Jawaharlal Nehru University",
      "National Award for Administrative Excellence",
      "Mentored 500+ successful UPSC candidates",
      "Author of 'Ethics in Civil Services'",
    ],
    philosophy:
      "I believe that a civil servant's greatest qualification is not their rank, but their ability to serve with empathy. I teach not just the syllabus, but the spirit of public service.",
    image: "/images/faculty/director.jpg",
    featured: true,
  },
  {
    id: "2",
    slug: "prof-amrita-sen",
    name: "Prof. Amrita Sen",
    designation: "Senior Faculty — History & Culture",
    qualification: "M.A., M.Phil., Ph.D. in History, Calcutta University",
    experience: "20+ years",
    subjects: ["Indian History", "Art & Culture", "World History", "Heritage"],
    achievements: [
      "Former Head of History Department, Presidency University",
      "Published 8 research papers on Indian History",
      "UPSC topper mentorship — AIR 14 (2022)",
      "Author of comprehensive history notes used across India",
    ],
    philosophy:
      "History is not a collection of dates; it is the story of human civilization. Understanding it deeply gives aspirants a powerful edge in UPSC Mains.",
    image: "/images/faculty/amrita-sen.jpg",
    featured: true,
  },
  {
    id: "3",
    slug: "dr-rajiv-mohan",
    name: "Dr. Rajiv Mohan",
    designation: "Senior Faculty — Indian Polity & IR",
    qualification: "LL.B., M.A. Political Science, M.Phil., Ph.D.",
    experience: "18+ years",
    subjects: ["Indian Polity", "Constitution", "International Relations", "Governance"],
    achievements: [
      "Former Associate Professor, Jadavpur University",
      "Expert commentator on constitutional matters",
      "Produced 12 AIR Top-100 rankers",
      "Visiting faculty at LBSNAA, Mussoorie",
    ],
    philosophy:
      "The Constitution is India's greatest gift to its citizens. Every aspirant must internalize its values — not just memorize its articles.",
    image: "/images/faculty/rajiv-mohan.jpg",
    featured: true,
  },
  {
    id: "4",
    slug: "ca-suresh-gupta",
    name: "CA Suresh Gupta",
    designation: "Senior Faculty — Economy & Budget",
    qualification: "Chartered Accountant | M.A. Economics, Delhi School of Economics",
    experience: "22+ years",
    subjects: ["Indian Economy", "Budget & Finance", "Economic Survey", "Banking"],
    achievements: [
      "Chartered Accountant with Big 4 experience",
      "Simplest economy teaching methodology in India",
      "Students consistently score 90%+ in GS-III economy section",
      "Annual Budget analysis sessions attended by 5,000+ students",
    ],
    philosophy:
      "Economics seems complex but is deeply intuitive. I break down every concept into real-world examples that students never forget.",
    image: "/images/faculty/suresh-gupta.jpg",
    featured: false,
  },
  {
    id: "5",
    slug: "dr-priya-sharma",
    name: "Dr. Priya Sharma",
    designation: "Senior Faculty — Geography & Environment",
    qualification: "M.Sc., Ph.D. Geography, BHU",
    experience: "15+ years",
    subjects: ["Physical Geography", "Human Geography", "Environment & Ecology", "Disaster Management"],
    achievements: [
      "Former scientist at NATMO (National Atlas & Thematic Mapping Organization)",
      "Geospatial data expertise for map-based questions",
      "Trained over 200 successful UPSC candidates",
    ],
    philosophy:
      "Geography shapes civilization. Understanding the landscape of India — physical, human, economic — is key to understanding its governance challenges.",
    image: "/images/faculty/priya-sharma.jpg",
    featured: false,
  },
  {
    id: "6",
    slug: "mr-sanjay-das",
    name: "Mr. Sanjay Das",
    designation: "Faculty — Quantitative Aptitude & Reasoning",
    qualification: "M.Sc. Mathematics | IIT Kharagpur Alumni",
    experience: "12+ years",
    subjects: ["Quantitative Aptitude", "Logical Reasoning", "CSAT", "Data Interpretation"],
    achievements: [
      "IIT Kharagpur Graduate",
      "CAT 99.8 percentile holder",
      "Specialized in speed calculation techniques",
      "SSC/Banking faculty with 1,000+ selections",
    ],
    philosophy:
      "Mathematics is not about fear; it is about logic. I teach students to love numbers, not dread them.",
    image: "/images/faculty/sanjay-das.jpg",
    featured: false,
  },
];
