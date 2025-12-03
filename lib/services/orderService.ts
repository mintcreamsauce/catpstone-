import { orderRepo } from '@/lib/repositories/orderRepo';
import prisma from '@/lib/db';
import type { Prisma } from '@prisma/client';

export const orderService = {
  async listByUser(userId: string) {
    return orderRepo.listByUser(userId);
  },

  async create(userId: string, items: { productId: string; qty: number }[]) {
    if (!Array.isArray(items) || items.length === 0) {
      return { error: 'no items' as const };
    }

    // Use transaction to ensure atomicity: check stock, decrement, create order
    try {
      const order = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        const orderItems: { productId: string; qty: number; price: number }[] = [];

        // Validate products and check stock
        for (const it of items) {
          const qty = Math.max(1, Number(it.qty || 1));
          const product = await tx.product.findUnique({ where: { id: it.productId } });
          if (!product) throw new Error(`invalid product ${it.productId}`);
          if (product.stock < qty) throw new Error(`insufficient stock for ${product.name}`);
          
          orderItems.push({ productId: product.id, qty, price: product.price });
        }

        // Decrement stock atomically
        for (const it of orderItems) {
          const updated = await tx.product.updateMany({
            where: { id: it.productId, stock: { gte: it.qty } },
            data: { stock: { decrement: it.qty } },
          });
          if (updated.count === 0) throw new Error(`stock conflict for ${it.productId}`);
        }

        // Create order
        const total = orderItems.reduce((s, it) => s + it.price * it.qty, 0);
        const newOrder = await tx.order.create({
          data: {
            userId,
            total,
            items: {
              create: orderItems.map(it => ({ productId: it.productId, qty: it.qty, price: it.price })),
            },
          },
          include: { items: true },
        });

        return newOrder;
      });

      return { order };
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'order creation failed';
      return { error: msg };
    }
  },
};
