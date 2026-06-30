'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoanApplicationPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/borrower/dashboard?tab=loan-application');
  }, [router]);
  return <div className="min-h-screen bg-[#080d1a]" />;
}
