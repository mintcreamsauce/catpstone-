import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import prisma from '@/lib/db';
import { User } from './types';

const COOKIE_NAME = 'token';

function secret() {
  return process.env.JWT_SECRET || 'dev-secret';
}

export function signToken(userId: string) {
  return jwt.sign({ uid: userId }, secret(), { expiresIn: '7d' });
}

export function verifyToken(token: string): { uid: string } | null {
  try {
    const decoded = jwt.verify(token, secret());
    if (typeof decoded === 'string') return null;
    const rec = decoded as Record<string, unknown>;
    if (typeof rec.uid === 'string') return { uid: rec.uid };
    return null;
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;
  const user = await prisma.user.findUnique({ where: { id: payload.uid } });
  return (user as unknown as User) || null;
}

export async function setAuthCookie(token: string) {
  const cookieStore = await cookies();
  const isProd = process.env.NODE_ENV === 'production';
  cookieStore.set(COOKIE_NAME, token, { 
    httpOnly: true, 
    sameSite: 'lax', 
    secure: isProd,
    path: '/', 
    maxAge: 60 * 60 * 24 * 7 
  });
}

export function getCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: isProd,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  };
}

export async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
