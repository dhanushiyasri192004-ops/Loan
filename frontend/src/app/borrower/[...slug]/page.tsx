'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function BorrowerCatchAll() {
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    const slug = params?.slug;
    const tabName = Array.isArray(slug) ? slug[0] : slug || '';
    if (tabName) {
      router.replace(`/borrower/dashboard?tab=${tabName}`);
    } else {
      router.replace('/borrower/dashboard');
    }
  }, [router, params]);

  return <div className="min-h-screen bg-[#080d1a]" />;
}
