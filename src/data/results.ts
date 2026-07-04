export interface Result {
  id: string;
  name: string;
  rank: string;
  exam: string;
  year: number;
  state?: string;
  photo: string;
  quote: string;
  course: string;
  background?: string;
}

export const results: Result[] = [
  {
    id: "1",
    name: "Aniket Biswas",
    rank: "AIR 12",
    exam: "UPSC Civil Services",
    year: 2023,
    photo: "/images/results/aniket.jpg",
    quote:
      "PIAS didn't just teach me the syllabus — they taught me how to think like a civil servant. The faculty's dedication and the scholarship I received changed my life completely.",
    course: "UPSC CSE Full Course",
    background: "Son of a daily wage worker from Murshidabad",
  },
  {
    id: "2",
    name: "Sneha Chakraborty",
    rank: "AIR 47",
    exam: "UPSC Civil Services",
    year: 2023,
    photo: "/images/results/sneha.jpg",
    quote:
      "The ethics and essay guidance here is phenomenal. My essay score was the highest in my batch — something I credit entirely to Dr. Priyadarshi's mentorship.",
    course: "UPSC CSE Full Course",
    background: "First-generation graduate from Midnapore",
  },
  {
    id: "3",
    name: "Rahul Mondal",
    rank: "AIR 89",
    exam: "UPSC Civil Services",
    year: 2023,
    photo: "/images/results/rahul.jpg",
    quote:
      "I attempted UPSC twice before joining PIAS. The structured approach, personalized feedback, and mock interview sessions made all the difference in my third attempt.",
    course: "UPSC CSE Full Course",
    background: "Engineering graduate from Hooghly",
  },
  {
    id: "4",
    name: "Priyanka Roy",
    rank: "Rank 3",
    exam: "WBCS",
    year: 2023,
    state: "West Bengal",
    photo: "/images/results/priyanka.jpg",
    quote:
      "The WBCS coaching at PIAS is the most comprehensive in Kolkata. The state-specific content and former WBCS officers as mentors gave me a decisive edge.",
    course: "WBCS Full Course",
    background: "Graduate from Kolkata",
  },
  {
    id: "5",
    name: "Sumon Ghosh",
    rank: "AIR 156",
    exam: "UPSC Civil Services",
    year: 2022,
    photo: "/images/results/sumon.jpg",
    quote:
      "100% scholarship recipient. PIAS truly practices what it preaches about education being independent of financial status. Forever grateful.",
    course: "UPSC CSE Full Course (Full Scholarship)",
    background: "From an economically weaker section family",
  },
  {
    id: "6",
    name: "Tanmay Bose",
    rank: "AIR 203",
    exam: "UPSC Civil Services",
    year: 2022,
    photo: "/images/results/tanmay.jpg",
    quote:
      "The daily current affairs sessions and The Hindu editorial analysis were game-changers. My GS scores improved dramatically within 3 months.",
    course: "UPSC CSE Full Course",
    background: "Working professional, Kolkata",
  },
  {
    id: "7",
    name: "Rina Hazra",
    rank: "Rank 7",
    exam: "WBCS",
    year: 2022,
    state: "West Bengal",
    photo: "/images/results/rina.jpg",
    quote:
      "The mock test series and interview preparation at PIAS are unmatched. I walked into the interview with full confidence.",
    course: "WBCS Full Course",
    background: "Government school teacher",
  },
  {
    id: "8",
    name: "Debraj Mukherjee",
    rank: "AIR 312",
    exam: "UPSC Civil Services",
    year: 2023,
    photo: "/images/results/debraj.jpg",
    quote:
      "Geography classes by Dr. Priya Sharma are legendary. She made map-based learning so intuitive that I never got a geography question wrong.",
    course: "UPSC CSE Full Course",
    background: "Medical student turned IAS aspirant",
  },
];

export const resultStats = {
  totalSelections: 847,
  upscSelections: 234,
  stateSelections: 613,
  year2023: 89,
  year2022: 76,
  year2021: 65,
  scholarshipRecipients: 320,
  topRank: "AIR 12",
};
