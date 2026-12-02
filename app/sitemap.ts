import type { MetadataRoute } from 'next';
import { products } from '@/lib/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = 'https://fanawix.com';
  return [
    { url: origin },
    ...products.map(({ slug }) => ({ url: `${origin}/products/${slug}` })),
  ];
}
