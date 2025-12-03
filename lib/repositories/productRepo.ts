import prisma from '@/lib/db';

export const productRepo = {
  async getAll() {
    return prisma.product.findMany({ orderBy: { id: 'asc' } });
  },
  async getById(id: string) {
    return prisma.product.findUnique({ where: { id } });
  },
};
