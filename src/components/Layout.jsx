'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import DemoGuide from '@/components/DemoGuide';
import { useAuth } from '@/api/AuthContext';

const nav = [
  { to: '/owner',                 label: 'Running Tables' },
  { to: '/owner/menu',            label: 'Menu' },
  { to: '/owner/inventory',       label: 'Inventory' },
  { to: '/owner/purchase-orders', label: 'Purchase Orders' },
  { to: '/owner/payments',        label: 'Payments' },   // ← New Link
  { to: '/owner/orders',          label: 'Orders' },
  { to: '/owner/customers',       label: 'Customers' },
];

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [round, setRound] = useState(0); // a new round loads the page's data again

  function handleLogout() {
    logout();
    router.push('/login');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link href="/" className="brand" style={{ textDecoration: 'none', color: 'inherit' }}>
          🍛 Ref&nbsp;CRM
        </Link>
        <nav>
          {nav.map((n) => {
            const active = n.to === '/owner' ? pathname === '/owner' : pathname.startsWith(n.to);
            return (
              <Link key={n.to} href={n.to} className={active ? 'nav-link active' : 'nav-link'}>
                {n.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <span className="who">{user?.email} <em>({user?.role})</em></span>
          <Link href="/owner/password" className="btn btn-ghost" style={{ textDecoration: 'none' }}>Change password</Link>
          <button className="btn btn-ghost" onClick={handleLogout}>Log out</button>
        </header>
        <main className="content"><DemoGuide onDecided={() => setRound((r) => r + 1)} /><Fragment key={round}>{children}</Fragment></main>
      </div>
    </div>
  );
}