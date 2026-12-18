import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsBrowser from "./ProductsBrowser";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { siteConfig } from "@/data/site";
import {
  loadAllProductsApi,
  loadCategoriesApi,
  loadSubcategoriesApi,
  mapProduct,
} from "@/lib/data";

// Static page, refreshed in the background at most every 5 minutes (ISR).
export const revalidate = 300;

const banner = "/banners/products-banner.webp";

export const metadata: Metadata = {
  title: "Retail & Wholesale Cloth Products from Erode",
  description: `Browse ${siteConfig.name} retail and wholesale cloth products — petticoats, lungis, towels, gamcha, bed sheets, handloom and dhotis from Erode.`,
  keywords: [
  "cotton petticoat wholesale",
  "cotton petticoat wholesale Erode",
  "petticoat manufacturer in Erode",
  "lungi wholesale Erode",
  "cotton lungi wholesale",
  "lungi manufacturer in Erode",
  "towel manufacturer in Erode",
  "cotton towel wholesale",
  "cotton towel supplier Erode",
  "inskirt supplier in Erode",
  "cotton inskirt wholesale",
  "inskirts manufacturer in Erode",
  "bed sheet wholesale India",
  "cotton bed sheet wholesale",
  "bed sheet supplier in Erode",
  "dhoti manufacturer in Erode",
  "cotton dhoti wholesale",
  "dhoti supplier Erode",
  "textile wholesale supplier Erode",
  "textile manufacturer and wholesaler in Erode"
],
  alternates: { canonical: "/products" },
  openGraph: {
    title: `Retail & Wholesale Cloth Products — ${siteConfig.name}`,
    description: `Browse ${siteConfig.name} retail and wholesale cloth products — petticoats, lungis, towels, gamcha, bed sheets, handloom and dhotis from Erode.`,
    url: "/products",
    type: "website",
    images: [
      {
        url: "/banners/WhatsApp%20Image%202026-07-21%20at%2023.35.15.jpeg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} products`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Retail & Wholesale Cloth Products — ${siteConfig.name}`,
    description: `Browse ${siteConfig.name} retail and wholesale cloth products — petticoats, lungis, towels, gamcha, bed sheets, handloom and dhotis from Erode.`,
    images: ["/banners/WhatsApp%20Image%202026-07-21%20at%2023.35.15.jpeg"],
  },
};

export default async function ProductsPage() {
  const [products, categories, subcategories] = await Promise.all([
    loadAllProductsApi(),
    loadCategoriesApi(),
    loadSubcategoriesApi(),
  ]);

  // Same default order as the browser ("Featured stock"), first page only.
  const firstPage = [...products]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || String(a.id).localeCompare(String(b.id)))
    .slice(0, 30)
    .map(mapProduct);

  return (
    <Suspense
      fallback={
        // The interactive browser reads the URL's ?category= filter, so it
        // renders in the browser. This fallback is the HTML search engines
        // see: the page heading plus crawlable links to the products.
        <>
          <PageHero
            eyebrow="Cloth catalogue"
            title="Retail and wholesale cloth products."
            bgImage={banner}
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
          />
          <section className="section-y bg-cream-50">
            <div className="container-x">
              <div className="grid grid-cols-2 gap-5 md:gap-7 lg:grid-cols-4">
                {firstPage.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        </>
      }
    >
      <ProductsBrowser
        initialProducts={products}
        initialCategories={categories}
        initialSubcategories={subcategories}
      />
    </Suspense>
  );
}
