export interface Course {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  description: string;
  duration: string;
  mode: string;
  batchSize: string;
  eligibility: string;
  fees: {
    general: string;
    scholarship: string;
    emi: string;
  };
  highlights: string[];
  curriculum: { module: string; topics: string[] }[];
  faqs: { question: string; answer: string }[];
  icon: string;
  color: string;
  badge?: string;
  popular?: boolean;
}

export const courses: Course[] = [
  {
    id: "upsc",
    slug: "upsc",
    title: "UPSC Civil Services Examination",
    shortTitle: "UPSC CSE",
    category: "Civil Services",
    tagline: "From Aspirant to IAS — A Comprehensive Journey",
    description:
      "Our flagship UPSC CSE program is meticulously designed by retired IAS officers and subject matter experts. We offer the most comprehensive, structured, and personalized UPSC preparation covering Prelims, Mains, and Interview with unlimited doubt-clearing sessions.",
    duration: "12–24 Months",
    mode: "Offline + Online Hybrid",
    batchSize: "Limited to 40 students",
    eligibility: "Any graduate or final year student from a recognized university",
    fees: {
      general: "₹85,000/year",
      scholarship: "Up to 100% (for deserving students)",
      emi: "₹7,500/month (0% interest)",
    },
    highlights: [
      "Daily Current Affairs & Editorial Analysis",
      "500+ hours of classroom teaching",
      "Unlimited doubt-clearing sessions",
      "100+ Full-length mock tests",
      "Personal mentorship by IAS officers",
      "Interview guidance & personality test prep",
      "Free study materials & notes",
      "Online live classes access",
    ],
    curriculum: [
      {
        module: "GS Paper I — Indian Heritage & Culture",
        topics: ["History", "Geography", "Society", "Art & Culture"],
      },
      {
        module: "GS Paper II — Governance & International Relations",
        topics: ["Polity", "Constitution", "Governance", "IR", "Social Issues"],
      },
      {
        module: "GS Paper III — Technology, Economy & Environment",
        topics: ["Economy", "Technology", "Environment", "Security", "Disaster Management"],
      },
      {
        module: "GS Paper IV — Ethics & Integrity",
        topics: ["Ethics", "Integrity", "Aptitude", "Case Studies"],
      },
      {
        module: "CSAT Paper II",
        topics: ["Comprehension", "Reasoning", "Maths", "Decision Making"],
      },
      {
        module: "Essay & Interview",
        topics: ["Essay Writing", "Personality Development", "Mock Interviews"],
      },
    ],
    faqs: [
      {
        question: "How many attempts are allowed for UPSC CSE?",
        answer:
          "General candidates can attempt UPSC CSE up to 6 times until age 32. OBC candidates get 9 attempts until age 35, and SC/ST candidates have unlimited attempts until age 37.",
      },
      {
        question: "Does PIAS provide free education for economically weaker students?",
        answer:
          "Yes! Our scholarship program offers up to 100% fee waiver for deserving students who cannot afford fees. Apply through our scholarship section.",
      },
      {
        question: "What is the batch schedule?",
        answer:
          "New batches start in January and July each year. Weekend batches are also available for working professionals.",
      },
    ],
    icon: "🏛️",
    color: "maroon",
    badge: "Most Popular",
    popular: true,
  },
  {
    id: "wbcs",
    slug: "wbcs",
    title: "West Bengal Civil Service Examination",
    shortTitle: "WBCS",
    category: "State Civil Services",
    tagline: "Serve Bengal, Build the Nation",
    description:
      "Specialized WBCS coaching designed for the unique syllabus and pattern of the West Bengal Civil Services examination. Our faculty includes former WBCS officers who provide insider insight into the selection process.",
    duration: "12–18 Months",
    mode: "Offline + Online Hybrid",
    batchSize: "Limited to 35 students",
    eligibility: "Any graduate from a recognized university, age 21–36 years",
    fees: {
      general: "₹55,000/year",
      scholarship: "Up to 75% (for deserving students)",
      emi: "₹5,000/month (0% interest)",
    },
    highlights: [
      "Exclusive WBCS syllabus coverage",
      "Bengali & English medium options",
      "Former WBCS officers as faculty",
      "State-specific current affairs",
      "50+ WBCS mock tests",
      "Group discussion & interview prep",
      "Study materials in Bengali & English",
    ],
    curriculum: [
      {
        module: "General Studies",
        topics: ["History of Bengal", "Indian & World Geography", "Science & Technology"],
      },
      {
        module: "Indian Polity & Economy",
        topics: ["Indian Constitution", "Bengal Economy", "Economic Development"],
      },
      {
        module: "Language & Comprehension",
        topics: ["English Essay", "Précis Writing", "Bengali/Hindi Translation"],
      },
      {
        module: "Optional Subjects",
        topics: ["History", "Geography", "Political Science", "Economics (choose any)"],
      },
    ],
    faqs: [
      {
        question: "What is the age limit for WBCS exam?",
        answer: "The general age limit is 21–36 years. SC/ST/OBC candidates get age relaxation as per government norms.",
      },
      {
        question: "Can I take both UPSC and WBCS coaching simultaneously?",
        answer:
          "Yes, we have a combined UPSC+WBCS batch where syllabi overlapping is handled efficiently. Ask our counselors.",
      },
    ],
    icon: "🌿",
    color: "green",
    popular: false,
  },
  {
    id: "state-psc",
    slug: "state-psc",
    title: "State Public Service Commission",
    shortTitle: "State PSC",
    category: "State Civil Services",
    tagline: "Every State, Every Opportunity",
    description:
      "Comprehensive coaching for all State PSC examinations including Bihar PSC, UP PSC, Rajasthan PSC, and others. Tailored study plans based on your target state.",
    duration: "10–15 Months",
    mode: "Offline + Online",
    batchSize: "Limited to 40 students",
    eligibility: "Any graduate, age as per respective state PSC norms",
    fees: {
      general: "₹45,000/year",
      scholarship: "Up to 60%",
      emi: "₹4,000/month",
    },
    highlights: [
      "State-specific syllabus coverage",
      "40+ mock tests per state exam",
      "Regional language support",
      "State GK & current affairs",
      "Previous years' papers analysis",
    ],
    curriculum: [
      { module: "General Studies", topics: ["History", "Geography", "Polity", "Economy"] },
      { module: "State Specific", topics: ["State History", "State Economy", "Local Governance"] },
      { module: "Language Papers", topics: ["Hindi/Regional Language", "Essay Writing"] },
    ],
    faqs: [
      {
        question: "Which state PSC exams do you cover?",
        answer:
          "We cover BPSC, UPPSC, RPSC, MPSC, MPPSC, JPSC, and others. Each has dedicated faculty and study materials.",
      },
    ],
    icon: "🗺️",
    color: "blue",
  },
  {
    id: "ssc",
    slug: "ssc",
    title: "Staff Selection Commission",
    shortTitle: "SSC CGL / CHSL",
    category: "Government Exams",
    tagline: "Fast-Track Your Government Career",
    description:
      "Expert coaching for SSC CGL, CHSL, MTS, CPO, and other SSC examinations. Our proven methodology ensures rapid skill development in all four sections.",
    duration: "6–12 Months",
    mode: "Offline + Online",
    batchSize: "Limited to 50 students",
    eligibility: "10+2 or Graduation (varies by post)",
    fees: {
      general: "₹25,000/year",
      scholarship: "Up to 50%",
      emi: "₹2,500/month",
    },
    highlights: [
      "Quantitative Aptitude crash course",
      "English grammar & vocabulary",
      "General Intelligence & Reasoning",
      "General Awareness & Current Affairs",
      "Speed test practice sessions",
      "100+ SSC mock tests",
    ],
    curriculum: [
      { module: "Quantitative Aptitude", topics: ["Arithmetic", "Algebra", "Geometry", "Data Interpretation"] },
      { module: "English Language", topics: ["Grammar", "Vocabulary", "Reading Comprehension", "Cloze Test"] },
      { module: "Reasoning", topics: ["Verbal", "Non-Verbal", "Logical Reasoning"] },
      { module: "General Awareness", topics: ["Static GK", "Current Affairs", "Science"] },
    ],
    faqs: [
      { question: "What is SSC CGL eligibility?", answer: "Graduation from a recognized university. Age 18–32 years for most posts." },
    ],
    icon: "📊",
    color: "orange",
  },
  {
    id: "railway",
    slug: "railway",
    title: "Railway Recruitment Board",
    shortTitle: "RRB NTPC / Group D",
    category: "Government Exams",
    tagline: "India's Largest Employer Awaits You",
    description:
      "Comprehensive coaching for RRB NTPC, Group D, JE, and ALP examinations. Our railway-specific curriculum ensures you clear every stage of recruitment.",
    duration: "4–8 Months",
    mode: "Offline + Online",
    batchSize: "Limited to 50 students",
    eligibility: "10th / 12th / Graduation (varies by post)",
    fees: {
      general: "₹18,000/year",
      scholarship: "Up to 50%",
      emi: "₹1,800/month",
    },
    highlights: [
      "RRB-specific mock tests",
      "Railway GK & Awareness",
      "Computer-based test preparation",
      "Physical fitness guidance",
      "Document verification prep",
    ],
    curriculum: [
      { module: "Mathematics", topics: ["Number System", "Percentage", "Ratio", "Algebra"] },
      { module: "General Intelligence", topics: ["Analogies", "Classification", "Series", "Coding-Decoding"] },
      { module: "General Awareness", topics: ["Railway GK", "Science", "Current Affairs"] },
    ],
    faqs: [
      { question: "How many vacancies are released in RRB annually?", answer: "RRB releases 10,000–40,000+ vacancies annually across various categories." },
    ],
    icon: "🚂",
    color: "indigo",
  },
  {
    id: "banking",
    slug: "banking",
    title: "Banking & Insurance",
    shortTitle: "IBPS / SBI / RBI",
    category: "Government Exams",
    tagline: "Build a Secure Future in Banking",
    description:
      "Expert guidance for IBPS PO, Clerk, SO, SBI PO/Clerk, RBI Grade B, NABARD, and insurance exams. Our banking faculty brings real-world banking experience.",
    duration: "6–10 Months",
    mode: "Offline + Online",
    batchSize: "Limited to 45 students",
    eligibility: "Graduation in any discipline, age 20–30 years",
    fees: {
      general: "₹22,000/year",
      scholarship: "Up to 50%",
      emi: "₹2,200/month",
    },
    highlights: [
      "Quantitative Aptitude speed tricks",
      "Banking awareness & financial literacy",
      "Interview preparation for PO exams",
      "50+ banking mock tests",
      "GD & group exercise coaching",
    ],
    curriculum: [
      { module: "Quantitative Aptitude", topics: ["Data Interpretation", "Arithmetic", "Caselet"] },
      { module: "Reasoning Ability", topics: ["Puzzles", "Seating Arrangement", "Syllogism"] },
      { module: "English Language", topics: ["Reading Comprehension", "Parajumbles", "Error Detection"] },
      { module: "Banking Awareness", topics: ["Banking Concepts", "RBI Policies", "Financial Markets"] },
    ],
    faqs: [
      { question: "Which banking exams do you prepare for?", answer: "IBPS PO, IBPS Clerk, SBI PO, SBI Clerk, RBI Grade B, NABARD, LIC AAO, and insurance exams." },
    ],
    icon: "🏦",
    color: "teal",
  },
  {
    id: "foundation",
    slug: "foundation",
    title: "Foundation Course",
    shortTitle: "Foundation",
    category: "Foundation",
    tagline: "Build the Base, Win the Race",
    description:
      "Designed for students in 11th & 12th grade or early college, this course builds a strong conceptual foundation for all government exams. Start early, stay ahead.",
    duration: "12 Months",
    mode: "Offline + Online",
    batchSize: "Limited to 35 students",
    eligibility: "Class 11, 12 students or 1st year college students",
    fees: {
      general: "₹30,000/year",
      scholarship: "Up to 70%",
      emi: "₹2,800/month",
    },
    highlights: [
      "NCERT-aligned curriculum",
      "Early start advantage",
      "Career counseling sessions",
      "Conceptual clarity focus",
      "Introduction to UPSC/state exams",
      "Personality & leadership development",
    ],
    curriculum: [
      { module: "Core Subjects", topics: ["History", "Geography", "Polity", "Economy", "Science"] },
      { module: "Language Skills", topics: ["English Writing", "Comprehension", "Essay Skills"] },
      { module: "Aptitude Building", topics: ["Maths Fundamentals", "Reasoning Basics", "Current Affairs"] },
    ],
    faqs: [
      { question: "Can a Class 11 student join?", answer: "Absolutely! The foundation course is ideal for Class 11-12 students who want to start UPSC preparation early." },
    ],
    icon: "🌱",
    color: "emerald",
    badge: "Start Early",
  },
  {
    id: "current-affairs",
    slug: "current-affairs",
    title: "Current Affairs Mastery",
    shortTitle: "Current Affairs",
    category: "Supplementary",
    tagline: "Stay Ahead. Stay Updated.",
    description:
      "Daily, weekly, and monthly current affairs program with editorial analysis, newspaper reading sessions, and comprehensive notes. Available standalone or as an add-on.",
    duration: "Ongoing (Monthly Subscription)",
    mode: "Online + Offline",
    batchSize: "Open batch",
    eligibility: "Any government exam aspirant",
    fees: {
      general: "₹500/month",
      scholarship: "Free for scholarship students",
      emi: "N/A",
    },
    highlights: [
      "Daily 1-hour current affairs class",
      "Monthly current affairs booklet",
      "The Hindu & IE editorial analysis",
      "Monthly MCQ test on current affairs",
      "Daily quiz via Telegram",
    ],
    curriculum: [
      { module: "Daily Sessions", topics: ["National News", "International Affairs", "Economy News", "Science & Tech"] },
      { module: "Monthly Compilation", topics: ["Comprehensive Notes", "PIB Highlights", "Government Schemes"] },
    ],
    faqs: [
      { question: "Is this available online?", answer: "Yes, daily sessions are livestreamed and recordings are available for 30 days." },
    ],
    icon: "📰",
    color: "purple",
  },
  {
    id: "mock-tests",
    slug: "mock-tests",
    title: "Mock Test Series",
    shortTitle: "Mock Tests",
    category: "Test Preparation",
    tagline: "Practice Like the Real Exam",
    description:
      "Comprehensive mock test series for UPSC, WBCS, SSC, Banking, and Railway exams. Get detailed performance analytics, rank among aspirants, and targeted feedback.",
    duration: "As per exam schedule",
    mode: "Online (Computer-based)",
    batchSize: "Unlimited",
    eligibility: "Any exam aspirant",
    fees: {
      general: "₹1,500–₹5,000 per series",
      scholarship: "Free for scholarship students",
      emi: "N/A",
    },
    highlights: [
      "Exam-pattern based mock tests",
      "Detailed performance analytics",
      "All-India rank comparison",
      "Personalized weakness analysis",
      "Previous years' papers included",
      "Mobile & desktop compatible",
    ],
    curriculum: [
      { module: "UPSC Series", topics: ["Prelims GS", "Prelims CSAT", "Mains GS I-IV", "Essay"] },
      { module: "WBCS Series", topics: ["Prelims", "Mains GS", "Mains Optional"] },
      { module: "SSC/Banking Series", topics: ["Tier 1", "Tier 2", "Subject-wise tests"] },
    ],
    faqs: [
      { question: "How many tests are in the UPSC Prelims series?", answer: "30 full-length Prelims tests + 15 CSAT tests + 100 subject-wise tests." },
    ],
    icon: "📝",
    color: "rose",
  },
];
