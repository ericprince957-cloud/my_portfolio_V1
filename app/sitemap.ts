import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const BASE = "https://www.vectorcodes.com.ng";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "monthly", priority: 1 },
    { url: BASE + "/services", changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/solutions", changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/process", changeFrequency: "yearly", priority: 0.7 },
    { url: BASE + "/company", changeFrequency: "yearly", priority: 0.8 },
    { url: BASE + "/presentation", changeFrequency: "yearly", priority: 0.7 },
    { url: BASE + "/projects", changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/real-estate-platforms", changeFrequency: "monthly", priority: 0.9 },
    { url: BASE + "/fashion-ecommerce", changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/food-business-websites", changeFrequency: "monthly", priority: 0.8 },
    { url: BASE + "/about", changeFrequency: "yearly", priority: 0.7 },
    { url: BASE + "/contact", changeFrequency: "yearly", priority: 0.8 },
    { url: BASE + "/privacy", changeFrequency: "yearly", priority: 0.3 },
  ];
  const projectPages: MetadataRoute.Sitemap = projects.filter((p) => Boolean(p.caseStudy) && p.productStatus !== "paused" && !["vector-codes-growth", "vectorvault"].includes(p.slug)).map((p) => ({
    url: BASE + "/projects/" + p.slug,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...staticPages, ...projectPages];
}
