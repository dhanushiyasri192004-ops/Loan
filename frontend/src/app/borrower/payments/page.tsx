'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PaymentsPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/borrower/dashboard?tab=payments');
  }, [router]);
  return <div className="min-h-screen bg-[#080d1a]" />;
}
