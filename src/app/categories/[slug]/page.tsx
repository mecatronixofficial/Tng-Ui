import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { FaBoxes, FaStore, FaTruckMoving } from "react-icons/fa";

import PageHero from "@/components/PageHero";
import CategoryProducts, { CategoryProductsView } from "./CategoryProducts";
import {
  loadAllProductsApi,
  loadCategories,
  loadSubcategories,
  mapProduct,
} from "@/lib/data";
import { siteConfig } from "@/data/site";

// Cached (ISR): rendered on the first visit, refreshed at most every 5 minutes.
// The ?sub= filter is applied in the browser so this page can stay static.
export const revalidate = 300;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const categories = await loadCategories();
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) {
    return { title: "Category Not Found", robots: { index: false, follow: false } };
  }

  const description = `${cat.description} Retail and wholesale cloth supply from ${siteConfig.name}.`;

  return {
    title: `${cat.name} Category`,
    description,
    keywords: [cat.name, `${cat.name} wholesale`, `${cat.name} Erode`, "textile category"],
    alternates: { canonical: `/categories/${slug}` },
    openGraph: {
      title: `${cat.name} Category — ${siteConfig.name}`,
      description,
      url: `/categories/${slug}`,
      type: "website",
      images: cat.image ? [{ url: cat.image, alt: cat.name }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cat.name} Category — ${siteConfig.name}`,
      description,
      images: cat.image ? [cat.image] : [],
    },
  };
}

export default async function CategoryDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [categories, allProducts, subcategories] = await Promise.all([
    loadCategories(),
    loadAllProductsApi(),
    loadSubcategories(slug),
  ]);

  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();

  const categoryProducts = allProducts
    .map(mapProduct)
    .filter((p) => p.category === slug);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.thangaveltextile.com" },
      { "@type": "ListItem", position: 2, name: "Categories", item: "https://www.thangaveltextile.com/categories" },
      { "@type": "ListItem", position: 3, name: cat.name, item: `https://www.thangaveltextile.com/categories/${slug}` },
    ],
  };

  const productsProps = {
    category: { name: cat.name, slug: cat.slug, image: cat.image },
    subcategories,
    products: categoryProducts,
    whatsappHref: siteConfig.socials.whatsapp,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero
        eyebrow="Cloth category"
        title={`${cat.name} for retail and wholesale`}
        subtitle={cat.description}
        bgImage={cat.image}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: cat.name },
        ]}
      />

      <section className="border-b border-primary-100 bg-white">
        <div className="container-x grid gap-4 py-6 md:grid-cols-3">
          {[
            { label: "Retail shopping", Icon: FaStore },
            { label: "Wholesale stock", Icon: FaBoxes },
            { label: "Despatch support", Icon: FaTruckMoving },
          ].map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-lg border border-primary-100 bg-primary-50 p-4"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-secondary text-white">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-sm font-extrabold text-primary-950">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <Suspense fallback={<CategoryProductsView {...productsProps} activeSubSlug={null} />}>
        <CategoryProducts {...productsProps} />
      </Suspense>
    </>
  );
}
