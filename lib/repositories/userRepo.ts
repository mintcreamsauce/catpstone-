import prisma from '@/lib/db';

export const userRepo = {
  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },
  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },
  async create(data: { email: string; name: string; passwordHash: string }) {
    return prisma.user.create({ data });
  },
};
