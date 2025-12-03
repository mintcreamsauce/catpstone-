import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { orderService } from '@/lib/services/orderService';
import { createOrderSchema, validate } from '@/lib/validation';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const mine = await orderService.listByUser(user.id);
  return NextResponse.json(mine);
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const body = await req.json();
  const validation = validate(createOrderSchema, body);
  if (!validation.success) return NextResponse.json({ error: validation.error }, { status: 400 });
  const { items } = validation.data;
  const result = await orderService.create(user.id, items);
  if ('error' in result) return NextResponse.json({ error: result.error }, { status: 400 });
  return NextResponse.json({ ok: true, orderId: result.order.id });
}
