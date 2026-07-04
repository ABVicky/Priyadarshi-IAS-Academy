import { MetadataRoute } from "next";
import { siteConfig } from "@/data/config";
import { courses } from "@/data/courses";
import { blogPosts } from "@/data/blog";
import { faculty } from "@/data/faculty";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages = [
    { url: baseUrl, priority: 1.0, changeFrequency: "daily" as const },
    { url: `${baseUrl}/about`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/about/vision-mission`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/about/directors-message`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/courses`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/faculty`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/results`, priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/scholarship`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/social-impact`, priority: 0.75, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/gallery`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/blog`, priority: 0.85, changeFrequency: "daily" as const },
    { url: `${baseUrl}/contact`, priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/admissions`, priority: 0.95, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/events`, priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/privacy-policy`, priority: 0.3, changeFrequency: "yearly" as const },
    { url: `${baseUrl}/terms`, priority: 0.3, changeFrequency: "yearly" as const },
    { url: `${baseUrl}/refund-policy`, priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const coursePages = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    priority: 0.85,
    changeFrequency: "weekly" as const,
  }));

  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    priority: 0.75,
    changeFrequency: "monthly" as const,
  }));

  const facultyPages = faculty.map((f) => ({
    url: `${baseUrl}/faculty/${f.slug}`,
    priority: 0.65,
    changeFrequency: "monthly" as const,
  }));

  return [...staticPages, ...coursePages, ...blogPages, ...facultyPages];
}
