"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaArrowRight, FaBoxes, FaTags, FaWhatsapp } from "react-icons/fa";

import ProductCard from "@/components/ProductCard";
import type { Category, Product, Subcategory } from "@/types";
import { optimizeImage } from "@/utils";

interface CategoryProductsProps {
  category: Pick<Category, "name" | "slug" | "image">;
  subcategories: Subcategory[];
  /** Products of this category only. */
  products: Product[];
  whatsappHref: string;
}

/**
 * Product list for a category, filtered by the optional `?sub=` query.
 *
 * The filter is read in the browser (useSearchParams) instead of on the
 * server, so the category page itself stays static/cached. The server renders
 * <CategoryProductsView> with no filter as the Suspense fallback, which is the
 * full product list search engines index.
 */
export default function CategoryProducts(props: CategoryProductsProps) {
  const sub = useSearchParams().get("sub");
  return <CategoryProductsView {...props} activeSubSlug={sub} />;
}

export function CategoryProductsView({
  category,
  subcategories,
  products,
  whatsappHref,
  activeSubSlug,
}: CategoryProductsProps & { activeSubSlug: string | null }) {
  const activeSub = subcategories.find((s) => s.slug === activeSubSlug);

  const list = activeSub
    ? products.filter((p) => {
        const pSub = (p.subcategory ?? "").toLowerCase();
        return (
          pSub === activeSub.slug.toLowerCase() ||
          pSub === activeSub.name.toLowerCase()
        );
      })
    : products;

  return (
    <section className="section-y bg-cream-50">
      <div className="container-x">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-secondary/30 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-widest-x text-primary-800 shadow-soft">
              <FaTags className="h-3 w-3 text-secondary" />
              {list.length} {list.length === 1 ? "product" : "products"}{" "}
              {activeSub ? `in ${activeSub.name}` : `in ${category.name}`}
            </div>
            <h2 className="text-3xl font-extrabold leading-tight text-primary-950 md:text-4xl">
              Browse {activeSub ? activeSub.name : category.name} cloth products
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-muted">
              Select a product for details, retail order support, or wholesale
              enquiry through WhatsApp.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-secondary px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-secondary-dark"
            >
              <FaWhatsapp className="h-4 w-4" />
              Ask on WhatsApp
            </a>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-200 bg-white px-5 py-3 text-sm font-bold text-primary-900 transition hover:border-secondary hover:text-secondary"
            >
              All products <FaArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Subcategory filter tabs */}
        {subcategories.length > 0 && (
          <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href={`/categories/${category.slug}`}
              className={`group flex min-h-[92px] items-center gap-3 overflow-hidden rounded-lg border p-3 text-sm font-bold transition ${
                !activeSub
                  ? "border-primary-900 bg-primary-900 text-white shadow-soft"
                  : "border-primary-200 bg-white text-primary-800 hover:border-primary-900 hover:text-primary-900"
              }`}
            >
              <span className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-primary-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={optimizeImage(category.image, 160)}
                  alt=""
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate">All {category.name}</span>
                <span className="mt-1 block text-xs font-semibold opacity-75">
                  {products.length} products
                </span>
              </span>
            </Link>
            {subcategories.map((s) => (
              <Link
                key={s.id}
                href={`/categories/${category.slug}?sub=${s.slug}`}
                className={`group flex min-h-[92px] items-center gap-3 overflow-hidden rounded-lg border p-3 text-sm font-bold transition ${
                  activeSub?.slug === s.slug
                    ? "border-secondary bg-secondary text-white shadow-soft"
                    : "border-primary-200 bg-white text-primary-800 hover:border-secondary hover:text-secondary"
                }`}
              >
                <span className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-primary-50">
                  {s.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={optimizeImage(s.image, 160)}
                      alt=""
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-xs font-black uppercase tracking-widest text-primary-300">
                      {s.name.slice(0, 2)}
                    </span>
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block truncate">{s.name}</span>
                  <span className="mt-1 block text-xs font-semibold opacity-75">
                    {s.productCount} {s.productCount === 1 ? "product" : "products"}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        )}

        {list.length === 0 ? (
          <div className="rounded-lg border border-primary-100 bg-white p-12 text-center shadow-soft">
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-lg bg-primary-50 text-secondary">
              <FaBoxes className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-extrabold text-primary-950">
              Stock update coming soon
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-muted">
              We are updating this category. Message us on WhatsApp for
              current retail and wholesale availability.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:gap-7 lg:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
