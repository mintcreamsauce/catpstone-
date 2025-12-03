import Link from 'next/link';
import CartIndicator from './CartIndicator';
import LogoutButton from './LogoutButton';
import { getCurrentUser } from '@/lib/auth';

export default async function Header() {
  const user = await getCurrentUser();
  return (
    <header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold text-lg">N+ Store</Link>
          <nav className="hidden sm:flex gap-3 text-sm text-gray-600">
            <Link href="/" className="hover:text-gray-900">상품목록</Link>
            <Link href="/orders" className="hover:text-gray-900">주문내역</Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <CartIndicator />
          {user ? (
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span className="hidden sm:inline">{user.name}</span>
              <LogoutButton />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-50">로그인</Link>
              <Link href="/signup" className="px-3 py-1.5 rounded-md bg-gray-900 text-white hover:bg-black">회원가입</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
