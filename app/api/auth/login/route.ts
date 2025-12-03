import { NextResponse } from 'next/server';
import { signToken, getCookieOptions } from '@/lib/auth';
import { authService } from '@/lib/services/authService';
import { loginSchema, validate } from '@/lib/validation';

export async function POST(req: Request) {
  const body = await req.json();
  const validation = validate(loginSchema, body);
  if (!validation.success) return NextResponse.json({ error: validation.error }, { status: 400 });
  const { email, password } = validation.data;
  const result = await authService.login(email, password);
  if ('error' in result) {
    const status = result.error === '존재하지 않는 계정' ? 404 : 401;
    return NextResponse.json({ error: result.error }, { status });
  }
  const { id, email: userEmail, name } = result.user as { id: string; email: string; name: string };
  const token = signToken(id);
  const res = NextResponse.json({ ok: true, user: { id, email: userEmail, name } });
  res.cookies.set('token', token, getCookieOptions());
  return res;
}
