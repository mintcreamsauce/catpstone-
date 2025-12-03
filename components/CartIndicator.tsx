'use client';
import Link from 'next/link';
import useCart from '@/lib/store/cart';

export default function CartIndicator() {
  const count = useCart(s => s.items.reduce((n, i) => n + i.qty, 0));
  return (
    <Link href="/cart" className="relative inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gray-900 text-white hover:bg-black">
      <span>장바구니</span>
      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white/90 text-gray-900 text-xs px-1">
        {count}
      </span>
    </Link>
  );
}
