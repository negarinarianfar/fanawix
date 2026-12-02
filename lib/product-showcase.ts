import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Product } from './products';

export function withShowcaseAssets(product: Product): Product {
  const directory = `products/${product.slug}`;
  const hasAsset = (filename: string) => existsSync(join(process.cwd(), 'public', directory, filename));

  // Approved artwork can be added under public/products/<slug>/ without changing the catalog.
  const conceptVisual = product.conceptVisual ?? (hasAsset('concept.webp') ? {
    src: `/${directory}/concept.webp`,
    alt: `${product.name} product concept visualization`,
  } : undefined);
  const logo = product.logo ?? (hasAsset('logo.webp') ? {
    src: `/${directory}/logo.webp`,
    alt: product.name,
    width: 256,
    height: 256,
  } : undefined);

  return { ...product, conceptVisual, logo };
}
