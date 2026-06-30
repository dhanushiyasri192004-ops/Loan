'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function StaffCatchAll() {
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    const slug = params?.slug;
    const tabName = Array.isArray(slug) ? slug[0] : slug || '';
    if (tabName) {
      router.replace(`/staff/dashboard?tab=${tabName}`);
    } else {
      router.replace('/staff/dashboard');
    }
  }, [router, params]);

  return <div className="min-h-screen bg-[#080d1a]" />;
}
