import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Loan Bridge AI – Property-Based Loan Management Platform',
  description:
    'AI-powered property loan platform connecting borrowers and lenders. Get property-backed loans with instant AI eligibility assessment, CIBIL verification, and real-time tracking.',
  keywords: 'property loan, loan management, AI loan eligibility, CIBIL score, mortgage, fintech, India',
  authors: [{ name: 'Loan Bridge AI' }],
  openGraph: {
    title: 'Loan Bridge AI – Property-Based Loan Management Platform',
    description: 'AI-powered property loan platform with instant eligibility assessment.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
