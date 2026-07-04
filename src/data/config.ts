// Site-wide configuration — edit this file to update contact info, social links, etc.

export const siteConfig = {
  name: "Priyadarshi IAS Academy",
  shortName: "PIAS",
  tagline: "Education Should Never Depend Upon Financial Status",
  description:
    "Priyadarshi IAS Academy is India's premier civil services coaching institute committed to affordable, world-class UPSC, WBCS & PSC preparation. We believe every deserving student deserves a chance to serve the nation.",
  url: process.env.NEXT_PUBLIC_SITE_URL || (process.env.NEXT_PUBLIC_VERCEL_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` : "https://priyadarshiias.com"),
  ogImage: (process.env.NEXT_PUBLIC_SITE_URL || (process.env.NEXT_PUBLIC_VERCEL_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` : "https://priyadarshiias.com")) + "/og-image.jpg",
  foundedYear: 2015,

  contact: {
    phone: "+91 98765 43210",
    whatsapp: "+919876543210",
    email: "info@priyadarshiias.com",
    admissionEmail: "admissions@priyadarshiias.com",
    address: "123, Education Hub, Salt Lake Sector V, Kolkata, West Bengal 700091",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700091",
    country: "India",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.0!2d88.43!3d22.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM0JzEyLjAiTiA4OMKwMjUnNDguMCJF!5e0!3m2!1sen!2sin!4v1234567890",
  },

  social: {
    youtube: "https://youtube.com/@priyadarshiias",
    instagram: "https://instagram.com/priyadarshiias",
    facebook: "https://facebook.com/priyadarshiias",
    telegram: "https://t.me/priyadarshiias",
    twitter: "https://twitter.com/priyadarshiias",
  },

  director: {
    name: "Dr. Priyadarshi Kumar",
    designation: "Founder & Director",
    qualification: "IAS (Retd.), Ph.D. Public Administration",
    message:
      "I started this academy with one simple belief — that the inability to afford quality education should never be a barrier to serving the nation. Every child who dreams of becoming an IAS officer deserves the same opportunity, regardless of their financial background. At Priyadarshi IAS Academy, we don't just prepare civil servants; we build ethical leaders who will carry India forward.",
    youtubeShorts: "https://www.youtube.com/shorts/placeholder", // Replace with real URL
    signatureText: "With Purpose & Pride,",
  },

  stats: {
    selections: 847,
    students: 12500,
    years: 10,
    scholarships: 320,
    topRank: "AIR 12",
    stateRanks: 156,
    freeSeats: 50,
  },

  formspree: {
    contact: process.env.NEXT_PUBLIC_FORMSPREE_CONTACT || "https://formspree.io/f/placeholder",
    admission: process.env.NEXT_PUBLIC_FORMSPREE_ADMISSION || "https://formspree.io/f/placeholder",
    scholarship: process.env.NEXT_PUBLIC_FORMSPREE_SCHOLARSHIP || "https://formspree.io/f/placeholder",
    newsletter: process.env.NEXT_PUBLIC_FORMSPREE_NEWSLETTER || "https://formspree.io/f/placeholder",
  },

  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "G-XXXXXXXXXX", // Replace with real GA4 ID
};

export type SiteConfig = typeof siteConfig;
