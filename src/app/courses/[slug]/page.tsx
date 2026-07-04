import { notFound } from "next/navigation";
import { courses } from "@/data/courses";
import { generateSeoMetadata, courseSchema, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/data/config";
import CourseDetailClient from "./CourseDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return {};

  return generateSeoMetadata({
    title: `${course.title} Coaching`,
    description: `${course.tagline}. Join Priyadarshi IAS Academy for expert ${course.shortTitle} coaching with personalized mentorship, unlimited mock tests, and scholarships.`,
    keywords: [`${course.shortTitle} coaching Kolkata`, `${course.shortTitle} preparation`, `best ${course.shortTitle} institute Bengal`],
    canonical: `${siteConfig.url}/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  const schemas = [
    courseSchema({
      title: course.title,
      description: course.description,
      url: `${siteConfig.url}/courses/${course.slug}`,
      fees: course.fees.general,
      duration: course.duration,
    }),
    faqSchema(course.faqs),
    breadcrumbSchema([
      { name: "Home", url: siteConfig.url },
      { name: "Courses", url: `${siteConfig.url}/courses` },
      { name: course.title, url: `${siteConfig.url}/courses/${course.slug}` },
    ]),
  ];

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <CourseDetailClient course={course} />
    </>
  );
}
