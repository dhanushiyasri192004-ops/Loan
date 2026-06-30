'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoanRequestsPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/staff/dashboard?tab=loan-requests');
  }, [router]);
  return <div className="min-h-screen bg-[#080d1a]" />;
}
