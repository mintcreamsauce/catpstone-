'use client';
import useCart from '@/lib/store/cart';

export default function AddToCartButton({ productId, className = '' }: { productId: string; className?: string }) {
  const add = useCart(s => s.add);
  return (
    <button onClick={() => add(productId, 1)} className={`px-3 py-2 rounded-md bg-gray-900 text-white hover:bg-black ${className}`}>
      장바구니 담기
    </button>
  );
}
