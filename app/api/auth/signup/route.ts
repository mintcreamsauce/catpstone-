import { NextResponse } from 'next/server';
import { signToken, getCookieOptions } from '@/lib/auth';
import { authService } from '@/lib/services/authService';
import { signupSchema, validate } from '@/lib/validation';

export async function POST(req: Request) {
  const body = await req.json();
  const validation = validate(signupSchema, body);
  if (!validation.success) return NextResponse.json({ error: validation.error }, { status: 400 });
  const { email, name, password } = validation.data;
  const result = await authService.signup(email, name, password);
  if ('error' in result) return NextResponse.json({ error: result.error }, { status: 409 });
  const { id, email: userEmail, name: userName } = result.user as { id: string; email: string; name: string };

  const token = signToken(id);
  const res = NextResponse.json({ ok: true, user: { id, email: userEmail, name: userName } });
  res.cookies.set('token', token, getCookieOptions());
  return res;
}
