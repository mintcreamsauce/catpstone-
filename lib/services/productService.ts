import { productRepo } from '@/lib/repositories/productRepo';

export const productService = {
  async getAll() {
    return productRepo.getAll();
  },
  async getById(id: string) {
    return productRepo.getById(id);
  },
};
