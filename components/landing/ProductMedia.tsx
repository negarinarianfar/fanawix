import Image from 'next/image';
import type { ProductImage } from '@/lib/products';

export default function ProductMedia({ image, sizes }: { image: ProductImage; sizes: string }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      className="h-auto w-full"
    />
  );
}
