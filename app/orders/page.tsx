import { getCurrentUser } from '@/lib/auth';
import Link from 'next/link';
import { orderService } from '@/lib/services/orderService';

type OrderItemView = { productId: string; qty: number; price: number; product?: { name: string } | null };
type OrderView = { id: string; total: number; createdAt: string | Date; items: OrderItemView[] };

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <div className="text-center py-16">
        <div className="text-xl mb-4">로그인이 필요합니다.</div>
        <Link className="underline" href="/login?from=orders">로그인하러 가기</Link>
      </div>
    );
  }

  const mine = (await orderService.listByUser(user.id)) as unknown as OrderView[];

  if (mine.length === 0)
    return (
      <div className="text-center py-16">
        <div className="text-xl mb-4">주문 내역이 없습니다.</div>
        <Link className="underline" href="/">상품 보러가기</Link>
      </div>
    );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">주문 내역</h1>
      <div className="space-y-4">
        {mine.map((o) => (
          <div key={o.id} className="border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">{new Date(o.createdAt).toLocaleString()}</div>
              <div className="font-semibold">총 {o.total.toLocaleString()}원</div>
            </div>
            <ul className="mt-3 text-sm text-gray-700 list-disc pl-5">
              {o.items.map((it, idx: number) => {
                const name = it.product?.name ?? it.productId;
                return (
                  <li key={idx}>
                    {name} x {it.qty} — {(it.price * it.qty).toLocaleString()}원
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
