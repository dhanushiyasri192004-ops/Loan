'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoanStatusPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/borrower/dashboard?tab=loan-status');
  }, [router]);
  return <div className="min-h-screen bg-[#080d1a]" />;
}
