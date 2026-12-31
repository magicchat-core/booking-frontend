'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// The CRM has no public home page: start at the inventory (which asks for the login first).
export default function Page() {
  const router = useRouter();
  useEffect(() => { router.replace('/owner/inventory'); }, [router]);
  return null;
}
