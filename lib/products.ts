import { productRepo } from '@/lib/repositories/productRepo';
import { Product } from './types';

export async function getProducts(): Promise<Product[]> {
  return (await productRepo.getAll()) as unknown as Product[];
}

export async function getProduct(id: string): Promise<Product | undefined> {
  const p = await productRepo.getById(id);
  return p as unknown as Product | undefined;
}
