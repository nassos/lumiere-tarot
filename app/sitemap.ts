import type { MetadataRoute } from "next";
import { ALL_CARDS, cardSlug } from "@/lib/cards";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://lumiere-tarot.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/cards`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/reading/single`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/reading/three`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/diagnose`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  const cardRoutes: MetadataRoute.Sitemap = ALL_CARDS.map((card) => ({
    url: `${BASE_URL}/cards/${cardSlug(card)}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const diagnoseResultRoutes: MetadataRoute.Sitemap = ALL_CARDS.map((card) => ({
    url: `${BASE_URL}/diagnose/result/${cardSlug(card)}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...cardRoutes, ...diagnoseResultRoutes];
}
