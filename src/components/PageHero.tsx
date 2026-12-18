"use client";

import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import { optimizeImage } from "@/utils";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  bgImage?: string;
  breadcrumbs?: Crumb[];
  /**
   * Heading element for the title. Use "p" on pages that already have their
   * own <h1> lower down (e.g. product details), so there is only one H1.
   */
  titleAs?: "h1" | "p";
}

export default function PageHero({
  title,
  eyebrow,
  bgImage,
  breadcrumbs,
  titleAs: TitleTag = "h1",
}: PageHeroProps) {
  return (
    <section className="relative bg-primary-950 overflow-hidden border-b border-white/10">
      {bgImage && (
        <>
          <img
            src={optimizeImage(bgImage, 1600)}
            srcSet={
              bgImage.includes("res.cloudinary.com")
                ? [640, 1024, 1600].map((w) => `${optimizeImage(bgImage, w)} ${w}w`).join(", ")
                : undefined
            }
            sizes="100vw"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-950/85 to-primary-950/50 sm:via-primary-950/75 md:to-transparent" />
        </>
      )}
      <div className="absolute inset-0 bg-weave-dark opacity-20" />

      <div className="relative container-x py-8 sm:py-10 md:py-14">
        <div className="max-w-full sm:max-w-xl">
          {breadcrumbs && (
            <div className="mb-3">
              <Breadcrumbs items={breadcrumbs} />
            </div>
          )}
          {eyebrow && (
            <span className="inline-flex items-center rounded-full border border-green-400/30 bg-green-400/10 px-2.5 py-1 text-[10px] uppercase tracking-widest-x text-green-400 font-semibold">
              {eyebrow}
            </span>
          )}
          <TitleTag className="display mt-3 text-2xl sm:text-3xl md:text-5xl font-semibold leading-[1.1] sm:leading-[1.05] tracking-tight text-white break-words">
            {title}
          </TitleTag>
        </div>
      </div>
    </section>
  );
}
