'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import useCart from '@/lib/store/cart';
import type { Product } from '@/lib/types';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then((data: Product[]) => setProducts(data));
  }, []);

  const view = useMemo(() => {
    const map = new Map<string, Product>(products.map((p) => [p.id, p]));
    const withInfo = items.map((it) => ({ ...it, price: map.get(it.productId)?.price || 0 }));
    const total = withInfo.reduce((s, x) => s + x.price * x.qty, 0);
    return { withInfo, total };
  }, [items, products]);

  const placeOrder = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });
      if (res.status === 401) {
        router.push('/login?from=checkout');
        return;
      }
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || '주문 실패');
      }
      clear();
      router.push('/orders');
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : '주문 실패';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) return (
    <div className="text-center py-16">
      <div className="text-xl mb-4">장바구니가 비었습니다.</div>
      <Link className="underline" href="/">상품 보러가기</Link>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">주문 확인</h1>
      <div className="space-y-3">
        {view.withInfo.map((it) => (
          <div key={it.productId} className="flex items-center justify-between border rounded p-3">
            <div className="text-sm">{it.productId} x {it.qty}</div>
            <div className="font-medium">{(it.price * it.qty).toLocaleString()}원</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-lg font-semibold">
        <span>합계</span>
        <span>{view.total.toLocaleString()}원</span>
      </div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <button onClick={placeOrder} disabled={submitting} className="w-full px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-black disabled:opacity-60">
        {submitting ? '주문 처리 중...' : '주문하기'}
      </button>
    </div>
  );
}
