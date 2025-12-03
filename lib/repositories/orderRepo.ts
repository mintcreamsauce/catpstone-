import prisma from '@/lib/db';

export const orderRepo = {
  async listByUser(userId: string) {
    return prisma.order.findMany({
      where: { userId },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' },
    });
  },
  async create(userId: string, items: { productId: string; qty: number; price: number }[], total: number) {
    const order = await prisma.order.create({
      data: {
        userId,
        total,
        items: {
          create: items.map(it => ({ productId: it.productId, qty: it.qty, price: it.price })),
        },
      },
      include: { items: true },
    });
    return order;
  },
};
