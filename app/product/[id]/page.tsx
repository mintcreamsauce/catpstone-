import { getProduct } from '@/lib/products';
import AddToCartButton from '@/components/AddToCartButton';
import { notFound } from 'next/navigation';
import Image from 'next/image';

export default async function ProductDetail({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);
  if (!product) return notFound();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="relative aspect-[3/2] w-full">
        <Image src={product.image} alt={product.name} fill className="object-cover rounded-lg border" />
      </div>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <div className="text-gray-600">{product.description}</div>
        <div className="text-xl font-bold">{product.price.toLocaleString()}원</div>
        <AddToCartButton productId={product.id} className="w-full md:w-auto" />
      </div>
    </div>
  );
}
