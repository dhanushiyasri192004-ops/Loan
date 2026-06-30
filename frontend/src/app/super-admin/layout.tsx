import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Super Admin Dashboard – Loan Bridge',
  description: 'Platform-wide monitoring, user management, and system configuration for Super Admin.',
};

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
