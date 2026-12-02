'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { productStatusLabels, type Product } from '@/lib/products';
import ProductMedia from './ProductMedia';

export default function Products({ products }: { products: readonly Product[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-5 py-24 lg:px-8"
    >
      <span id="projects" aria-hidden="true" className="absolute top-0 scroll-mt-24" />
      <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <h2 id="products-heading" className="font-display text-3xl text-white md:text-4xl">
          Our Products
        </h2>
        <p className="max-w-md text-sm leading-7 text-zinc-400">
          Fanawix products span different stages of development and internal testing.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {products.map(({ slug, name, logo, description, status, conceptVisual, gallery }, index) => {
          const screenshot = gallery?.[0];

          return (
            <motion.article
              key={slug}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduceMotion ? 0 : (index % 2) * 0.07, duration: reduceMotion ? 0 : 0.55 }}
              className="group relative flex flex-col overflow-hidden border border-white/10 bg-[#090a0b] transition hover:border-gold/40 focus-within:border-gold"
            >
              {conceptVisual ? (
                <figure className="border-b border-white/10 bg-panel">
                  <div className="relative aspect-video">
                    <Image src={conceptVisual.src} alt={conceptVisual.alt} fill sizes="(min-width: 1280px) 600px, (min-width: 768px) 48vw, 95vw" className="object-contain" />
                  </div>
                  <figcaption className="px-6 py-2 text-xs text-zinc-400 sm:px-7">Concept visual</figcaption>
                </figure>
              ) : screenshot && (
                <figure className="border-b border-white/10 bg-panel">
                  <div className="aspect-video overflow-hidden [&_img]:h-full [&_img]:object-cover [&_img]:object-top">
                    <ProductMedia image={screenshot} sizes="(min-width: 1280px) 600px, (min-width: 768px) 48vw, 95vw" />
                  </div>
                  <figcaption className="px-6 py-2 text-xs text-zinc-400 sm:px-7">App screenshot</figcaption>
                </figure>
              )}
              <div className="flex flex-1 flex-col items-start gap-4 bg-[radial-gradient(circle_at_85%_15%,rgba(213,164,100,0.12),transparent_55%)] p-6 sm:p-7">
                <div className="flex w-full flex-wrap items-center justify-between gap-3">
                  <h3 className="flex items-center gap-3 font-display text-3xl text-white">
                    {logo && (
                      <Image src={logo.src} alt="" width={logo.width} height={logo.height} className="h-10 w-10 rounded object-contain" />
                    )}
                    {name}
                  </h3>
                  {status && (
                    <span className="border border-gold/30 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-gold">
                      {productStatusLabels[status]}
                    </span>
                  )}
                </div>
                {description && <p className="text-sm leading-7 text-zinc-400">{description}</p>}
                <Link
                  href={`/products/${slug}`}
                  aria-label={`Explore ${name}`}
                  className="mt-auto inline-flex items-center gap-2 pt-2 text-xs font-medium uppercase tracking-[0.15em] text-gold outline-offset-4 after:absolute after:inset-0"
                >
                  Explore product <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
