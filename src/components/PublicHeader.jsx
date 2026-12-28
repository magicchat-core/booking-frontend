'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/api/AuthContext';

export default function PublicHeader() {
  const { user, loaded, logout } = useAuth();
  const pathname = usePathname();

  return (
    <header className="topbar demos-top">
      <a href="/" className="brand">🍛 Ref&nbsp;CRM</a>
      {loaded && user && (
        <>
          <span className="who">{user.email}</span>
          <button className="btn btn-ghost" onClick={logout}>Log out</button>
        </>
      )}
      {loaded && !user && (
        <Link href={`/login?redirect=${encodeURIComponent(pathname)}`} className="btn btn-primary">Sign in</Link>
      )}
    </header>
  );
}
