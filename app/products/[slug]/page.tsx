import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Logo from '@/components/landing/Logo';
import LegalLinks from '@/components/landing/LegalLinks';
import ProductMedia from '@/components/landing/ProductMedia';
import { getProduct, products, productStatusLabels } from '@/lib/products';
import { withShowcaseAssets } from '@/lib/product-showcase';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getProduct((await params).slug);
  if (!entry) notFound();
  const product = withShowcaseAssets(entry);

  const title = `${product.name} | Fanawix`;
  const description = product.overview ?? product.description ?? `${product.name}, a Fanawix product.`;
  return {
    title,
    alternates: { canonical: `/products/${product.slug}` },
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: `/products/${product.slug}`,
      images: product.conceptVisual ? [{ url: product.conceptVisual.src, alt: product.conceptVisual.alt }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const entry = getProduct((await params).slug);
  if (!entry) notFound();
  const product = withShowcaseAssets(entry);

  return (
    <div className="relative min-h-screen bg-ink text-zinc-200">
      <div className="noise pointer-events-none fixed inset-0" />
      <header className="relative border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link href="/" aria-label="Fanawix home"><Logo /></Link>
          <a href="/#products" className="inline-flex items-center gap-2 text-sm text-gold outline-offset-4">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All products
          </a>
        </div>
      </header>

      <main className="relative">
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="hero-wave pointer-events-none opacity-50" />
          <div className="relative mx-auto max-w-7xl px-5 py-14 md:py-20 lg:px-8">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {product.logo && <Image src={product.logo.src} alt="" width={product.logo.width} height={product.logo.height} className="h-16 w-16 rounded object-contain" />}
              {product.category && <p className="section-label">{product.category}</p>}
              {product.status && <p className="border border-gold/30 px-3 py-1 text-xs text-gold">{productStatusLabels[product.status]}</p>}
            </div>
            <h1 className="font-display text-5xl text-white sm:text-6xl md:text-7xl">{product.name}</h1>
            {product.tagline && <p className="mt-4 font-display text-2xl text-gold">{product.tagline}</p>}
            {product.description && <p className="mt-4 text-lg text-zinc-300">{product.description}</p>}
            {product.publicUrl && (
              <a href={product.publicUrl} className="mt-5 inline-flex items-center gap-2 text-gold underline underline-offset-4">
                Visit product site <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
            {product.conceptVisual && (
              <figure className="mt-10 overflow-hidden border border-white/10 bg-panel">
                <div className="relative aspect-video">
                  <Image
                    src={product.conceptVisual.src}
                    alt={product.conceptVisual.alt}
                    fill
                    sizes="(min-width: 1280px) 1216px, 95vw"
                    className="object-contain"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs text-zinc-400">
                  Concept visual{product.conceptVisual.caption && ` · ${product.conceptVisual.caption}`}
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        <div className="mx-auto max-w-7xl space-y-12 px-5 py-12 lg:px-8">
          {(product.overview || product.problem || product.audience) && (
            <section className="max-w-3xl space-y-4 leading-7 text-zinc-300">
              <h2 className="font-display text-3xl text-white">Overview</h2>
              {product.problem && <p>{product.problem}</p>}
              {product.overview && <p>{product.overview}</p>}
              {product.audience && <p><strong className="text-white">Who it’s for</strong> · {product.audience}</p>}
            </section>
          )}
          {!!product.features?.length && (
            <section>
              <h2 className="font-display text-3xl text-white">Implemented features</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-zinc-300 marker:text-gold">
                {product.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
          )}
          {!!product.gallery?.length && (
            <section>
              <h2 className="font-display text-3xl text-white">App screenshots</h2>
              <div className="mt-5 grid items-start gap-6 md:grid-cols-2">
                {product.gallery.map((image) => (
                  <figure key={image.src} className="w-fit max-w-full overflow-hidden border border-white/10 bg-panel">
                    <ProductMedia image={image} sizes="(min-width: 1280px) 600px, (min-width: 768px) 48vw, 95vw" />
                    {image.caption && <figcaption className="px-4 py-3 text-sm text-zinc-300">{image.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </section>
          )}
          {!!product.stack?.length && (
            <section>
              <h2 className="font-display text-3xl text-white">Technology</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.stack.map((item) => <li key={item} className="border border-white/15 px-3 py-2 text-sm text-zinc-300">{item}</li>)}
              </ul>
            </section>
          )}
        </div>
      </main>
      <footer className="relative border-t border-white/10 px-5 py-6 text-sm text-zinc-400 lg:px-8">
        <div className="mx-auto max-w-7xl"><LegalLinks /></div>
      </footer>
    </div>
  );
}
