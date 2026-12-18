import type { MetadataRoute } from "next";
import { loadCategories, loadBlogs, loadAllProductsApi } from "@/lib/data";

const BASE = "https://www.thangaveltextile.com";

// Cached (ISR) so crawler hits do not re-run the backend queries every time.
export const revalidate = 3600;

function validDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, blogPosts, products] = await Promise.all([
    loadCategories(),
    loadBlogs(),
    loadAllProductsApi(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/categories",
    "/blog",
    "/testimonials",
    "/contact",
    "/faq",
  ].map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.7,
  }));

  // Only real modification dates are listed: Google ignores <lastmod> on
  // sitemaps where it is always "now".
  const productRoutes = products
    .filter((p) => p.slug)
    .map((p) => ({
      url: `${BASE}/products/${p.slug}`,
      lastModified: validDate(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const categoryRoutes = categories.map((c) => ({
    url: `${BASE}/categories/${c.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const blogRoutes = blogPosts.map((b) => ({
    url: `${BASE}/blog/${b.slug}`,
    lastModified: validDate(b.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...productRoutes, ...categoryRoutes, ...blogRoutes];
}
