'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SuperAdminRedirects() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/super-admin/dashboard');
  }, [router]);
  return <div className="min-h-screen bg-[#080d1a]" />;
}
