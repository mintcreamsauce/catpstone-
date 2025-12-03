import { z } from 'zod';

// Auth schemas
export const signupSchema = z.object({
  email: z.string().email('유효한 이메일을 입력하세요'),
  name: z.string().min(1, '이름을 입력하세요').max(50, '이름은 50자 이하여야 합니다'),
  password: z.string().min(6, '비밀번호는 최소 6자 이상이어야 합니다').max(100),
});

export const loginSchema = z.object({
  email: z.string().email('유효한 이메일을 입력하세요'),
  password: z.string().min(1, '비밀번호를 입력하세요'),
});

// Order schemas
export const createOrderSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string().min(1, '상품 ID가 필요합니다'),
      qty: z.number().int().positive('수량은 1 이상이어야 합니다'),
    })
  ).min(1, '최소 1개 이상의 상품이 필요합니다'),
});

// Helper to validate and return typed data or error
export function validate<T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; error: string } {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  const firstError = result.error.issues[0];
  return { success: false, error: firstError?.message || '입력값이 올바르지 않습니다' };
}
