'use client';
import useCart from '@/lib/store/cart';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Product } from '@/lib/types';

export default function CartPage() {
  const { items, setQty, remove } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(setProducts);
  }, []);

  type EnrichedItem = { productId: string; qty: number; product?: Product; subtotal: number };
  const enriched: EnrichedItem[] = useMemo(() => {
    const map = new Map<string, Product>(products.map((p) => [p.id, p]));
    return items.map((it) => ({
      ...it,
      product: map.get(it.productId),
      subtotal: (map.get(it.productId)?.price || 0) * it.qty,
    }));
  }, [items, products]);

  const total = enriched.reduce((s, it) => s + (it.subtotal || 0), 0);

  if (items.length === 0) return (
    <div className="text-center py-16">
      <div className="text-xl mb-4">장바구니가 비었습니다.</div>
      <Link className="underline" href="/">상품 보러가기</Link>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        {enriched.map((it) => (
          <div key={it.productId} className="flex items-center gap-4 border rounded-lg p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.product?.image} alt={it.product?.name} className="w-24 h-24 object-cover rounded" />
            <div className="flex-1">
              <div className="font-medium">{it.product?.name}</div>
              <div className="text-sm text-gray-600">{(it.product?.price || 0).toLocaleString()}원</div>
              <div className="mt-2 flex items-center gap-2">
                <button className="px-2 border" onClick={() => setQty(it.productId, Math.max(1, it.qty - 1))}>-</button>
                <input className="w-12 text-center border rounded" value={it.qty}
                  onChange={(e) => setQty(it.productId, Math.max(1, parseInt(e.target.value||'1')))} />
                <button className="px-2 border" onClick={() => setQty(it.productId, it.qty + 1)}>+</button>
                <button className="ml-4 text-sm text-red-600 underline" onClick={() => remove(it.productId)}>삭제</button>
              </div>
            </div>
            <div className="font-semibold">{it.subtotal.toLocaleString()}원</div>
          </div>
        ))}
      </div>
      <div className="border rounded-lg p-4 h-max">
        <div className="flex items-center justify-between text-lg font-semibold">
          <span>합계</span>
          <span>{total.toLocaleString()}원</span>
        </div>
        <Link href="/checkout" className="mt-4 block text-center px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-black">주문하기</Link>
      </div>
    </div>
  );
}
