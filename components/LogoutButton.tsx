'use client';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();
  const onClick = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.refresh();
  };
  return (
    <button onClick={onClick} className="px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-50">로그아웃</button>
  );
}
