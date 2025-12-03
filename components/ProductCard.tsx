import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';
import AddToCartButton from './AddToCartButton';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded-lg overflow-hidden bg-white flex flex-col">
      <Link href={`/product/${product.id}`} className="relative aspect-[3/2]">
        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
      </Link>
      <div className="p-4 flex flex-col gap-2">
        <Link href={`/product/${product.id}`} className="font-medium hover:underline">{product.name}</Link>
        <div className="text-gray-600 text-sm line-clamp-2">{product.description}</div>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-semibold">{product.price.toLocaleString()}원</span>
          <AddToCartButton productId={product.id} />
        </div>
      </div>
    </div>
  );
}
