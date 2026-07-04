export interface Testimonial {
  id: string;
  name: string;
  role: string;
  course: string;
  year: number;
  rating: number;
  text: string;
  photo: string;
  video?: string;
  featured: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Aniket Biswas",
    role: "IAS Officer, AIR 12",
    course: "UPSC CSE",
    year: 2023,
    rating: 5,
    text: "The scholarship program at PIAS literally changed my destiny. Coming from a family where my father earned ₹300 a day, a world-class IAS coaching was beyond imagination. PIAS made it possible. Today I am an IAS officer because Dr. Priyadarshi believed in me.",
    photo: "/images/results/aniket.jpg",
    featured: true,
  },
  {
    id: "2",
    name: "Sneha Chakraborty",
    role: "IAS Officer, AIR 47",
    course: "UPSC CSE",
    year: 2023,
    rating: 5,
    text: "The faculty quality here is at par with the best institutes in Delhi. The difference is the personal attention. Every student is known by name, every weakness is tracked. I cannot imagine my selection without PIAS.",
    photo: "/images/results/sneha.jpg",
    featured: true,
  },
  {
    id: "3",
    name: "Ratan Kumar Singh",
    role: "WBCS Officer, Rank 5",
    course: "WBCS",
    year: 2023,
    rating: 5,
    text: "I tried two other institutes in Kolkata before coming to PIAS. The difference in teaching quality and mentorship is night and day. The state-specific content is incredibly detailed and the mock tests are of higher quality than the actual exam.",
    photo: "/images/testimonials/ratan.jpg",
    featured: true,
  },
  {
    id: "4",
    name: "Debasmita Roy",
    role: "SSC CGL Officer",
    course: "SSC CGL",
    year: 2023,
    rating: 5,
    text: "The quantitative aptitude shortcuts taught by Mr. Das increased my speed by 40%. I cleared SSC CGL in my first attempt with a top rank. Highly recommend to anyone serious about government exams.",
    photo: "/images/testimonials/debasmita.jpg",
    featured: false,
  },
  {
    id: "5",
    name: "Subhrajit Pal",
    role: "Bank PO (SBI)",
    course: "Banking",
    year: 2022,
    rating: 5,
    text: "The mock tests are incredibly realistic. I felt like I had already given the SBI PO exam before the actual day. The interview preparation sessions were thorough and confidence-building.",
    photo: "/images/testimonials/subhrajit.jpg",
    featured: false,
  },
  {
    id: "6",
    name: "Chandrani Dutta",
    role: "IAS Officer, AIR 89",
    course: "UPSC CSE",
    year: 2022,
    rating: 5,
    text: "Dr. Priyadarshi's ethics sessions are transformative. He doesn't just teach case studies — he teaches you how to be a better human being. That is what sets PIAS apart from every other coaching in India.",
    photo: "/images/testimonials/chandrani.jpg",
    featured: false,
  },
  {
    id: "7",
    name: "Mrityunjay Sarkar",
    role: "UPSC Aspirant (Appeared 2024)",
    course: "UPSC CSE",
    year: 2024,
    rating: 5,
    text: "Even though my result is awaited, I feel extremely prepared. The systematic approach, unlimited doubt-clearing, and personal mentorship have given me complete confidence. Best institute in Bengal, no doubt.",
    photo: "/images/testimonials/mrityunjay.jpg",
    featured: false,
  },
  {
    id: "8",
    name: "Nilufar Khatun",
    role: "Foundation Batch Student",
    course: "Foundation",
    year: 2024,
    rating: 5,
    text: "I am in Class 12 and attending the foundation batch. The way concepts are explained here — connecting NCERT to UPSC syllabus — is brilliant. Starting early is the best decision I've made for my career.",
    photo: "/images/testimonials/nilufar.jpg",
    featured: false,
  },
];

export const parentTestimonials = [
  {
    id: "p1",
    name: "Bijay Biswas",
    role: "Father of Aniket Biswas (IAS, AIR 12)",
    text: "We are a family of daily labourers. The thought of IAS coaching for my son was a dream. PIAS gave him a 100% scholarship and treated him like their own. This institute doesn't just make IAS officers — it changes destinies.",
    photo: "/images/testimonials/bijay.jpg",
  },
  {
    id: "p2",
    name: "Rekha Mondal",
    role: "Mother of Rahul Mondal (IAS, AIR 89)",
    text: "I worried about my son spending years preparing for UPSC. But the faculty at PIAS kept us informed, motivated, and hopeful at every stage. Today my son is an IAS officer. I have tears of joy every time I say that.",
    photo: "/images/testimonials/rekha.jpg",
  },
];
