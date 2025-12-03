'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j.error || '로그인 실패');
    } else {
      const from = sp.get('from');
      router.push(from ? `/${from}`.replace(/\/+/, '/') : '/');
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-6">로그인</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="이메일"
          className="w-full border rounded px-3 py-2" required />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="비밀번호"
          className="w-full border rounded px-3 py-2" required />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button disabled={loading} className="w-full px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-black disabled:opacity-60">
          {loading ? '처리 중...' : '로그인'}
        </button>
      </form>
      <div className="mt-4 text-sm text-gray-600">
        계정이 없으신가요? <Link className="underline" href="/signup">회원가입</Link>
      </div>
    </div>
  );
}
