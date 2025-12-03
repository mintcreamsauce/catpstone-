'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name, password })
    });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j.error || '회원가입 실패');
    } else {
      router.push('/');
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-6">회원가입</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="이메일"
          className="w-full border rounded px-3 py-2" required />
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="이름"
          className="w-full border rounded px-3 py-2" required />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="비밀번호"
          className="w-full border rounded px-3 py-2" required />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button disabled={loading} className="w-full px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-black disabled:opacity-60">
          {loading ? '처리 중...' : '회원가입'}
        </button>
      </form>
      <div className="mt-4 text-sm text-gray-600">
        이미 계정이 있으신가요? <Link className="underline" href="/login">로그인</Link>
      </div>
    </div>
  );
}
