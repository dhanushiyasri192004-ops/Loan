'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function EmiPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/borrower/dashboard?tab=emi');
  }, [router]);
  return <div className="min-h-screen bg-[#080d1a]" />;
}
