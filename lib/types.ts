export type Product = { id: string; name: string; price: number; image: string; description: string; stock: number };
export type CartItem = { productId: string; qty: number };
export type OrderItem = { productId: string; qty: number; price: number };
export type Order = { id: string; userId: string; items: OrderItem[]; total: number; createdAt: string };
export type User = { id: string; email: string; name: string; passwordHash: string };
