'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import * as XLSX from 'xlsx';
import DashboardLayout from '@/components/DashboardLayout';
import {
  Users, Building2, CreditCard, DollarSign, TrendingUp, Shield,
  Brain, AlertTriangle, CheckCircle, Clock, ArrowUpRight, ArrowDownRight, BarChart3, Calendar,
  Activity, Globe, Zap, FileText, User, Settings, ClipboardList, Plus,
  Trash, Search, ShieldAlert, Mail, Phone, Info, Check, LogOut, Lock,
  CheckCircle2, ChevronRight, X, UserX, UserCheck, ShieldCheck, Play, Key,
  Upload, Eye, Edit, Printer, FileSpreadsheet, Download, AlertCircle, Filter, ChevronLeft,
  Database, RefreshCw
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, ComposedChart } from 'recharts';

// ---- Mock Data ----

const STATS = [
  { label: 'Total Admins', value: '12', change: '+2', trend: 'up', icon: Shield, color: 'from-violet-500 to-purple-600', glow: 'rgba(139,92,246,0.3)', tab: 'admins' },
  { label: 'Total Borrowers', value: '4,821', change: '+342', trend: 'up', icon: Users, color: 'from-sky-500 to-blue-600', glow: 'rgba(14,165,233,0.3)', tab: 'borrowers' },
  { label: 'Total Lenders', value: '348', change: '+18', trend: 'up', icon: Building2, color: 'from-emerald-500 to-teal-600', glow: 'rgba(16,185,129,0.3)', tab: 'lenders' },
  { label: 'Total Applications', value: '9,204', change: '+621', trend: 'up', icon: FileText, color: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,0.3)', tab: 'loans' },
  { label: 'Approved Loans', value: '6,102', change: '+415', trend: 'up', icon: CheckCircle, color: 'from-green-500 to-emerald-600', glow: 'rgba(34,197,94,0.3)', tab: 'loans' },
  { label: 'Platform Revenue', value: '₹2.4Cr', change: '+₹18L', trend: 'up', icon: DollarSign, color: 'from-pink-500 to-rose-600', glow: 'rgba(236,72,153,0.3)', tab: 'revenue' },
  { label: 'Active Loans', value: '3,841', change: '+201', trend: 'up', icon: CreditCard, color: 'from-indigo-500 to-violet-600', glow: 'rgba(99,102,241,0.3)', tab: 'loans' },
  { label: 'Disbursed Amount', value: '₹542Cr', change: '+₹62Cr', trend: 'up', icon: TrendingUp, color: 'from-teal-500 to-cyan-600', glow: 'rgba(20,184,166,0.3)', tab: 'loans' },
];

const LOAN_TREND = [
  { month: 'Jan', applications: 420, approved: 312, disbursed: 280 },
  { month: 'Feb', applications: 510, approved: 380, disbursed: 340 },
  { month: 'Mar', applications: 620, approved: 480, disbursed: 430 },
  { month: 'Apr', applications: 580, approved: 440, disbursed: 400 },
  { month: 'May', applications: 710, approved: 560, disbursed: 510 },
  { month: 'Jun', applications: 850, approved: 680, disbursed: 620 },
  { month: 'Jul', applications: 780, approved: 610, disbursed: 560 },
  { month: 'Aug', applications: 920, approved: 740, disbursed: 680 },
  { month: 'Sep', applications: 860, approved: 690, disbursed: 630 },
  { month: 'Oct', applications: 1040, approved: 820, disbursed: 760 },
  { month: 'Nov', applications: 980, approved: 790, disbursed: 720 },
  { month: 'Dec', applications: 1120, approved: 890, disbursed: 820 },
];

const REVENUE_DATA = [
  { month: 'Jan', revenue: 1200000 },
  { month: 'Feb', revenue: 1580000 },
  { month: 'Mar', revenue: 1900000 },
  { month: 'Apr', revenue: 1750000 },
  { month: 'May', revenue: 2100000 },
  { month: 'Jun', revenue: 2450000 },
  { month: 'Jul', revenue: 2280000 },
  { month: 'Aug', revenue: 2680000 },
  { month: 'Sep', revenue: 2420000 },
  { month: 'Oct', revenue: 2950000 },
  { month: 'Nov', revenue: 2810000 },
  { month: 'Dec', revenue: 3200000 },
];

const LOAN_STATUS_PIE = [
  { name: 'Active', value: 3841, color: '#10b981' },
  { name: 'Pending', value: 1204, color: '#f59e0b' },
  { name: 'Approved', value: 892, color: '#6366f1' },
  { name: 'Rejected', value: 1267, color: '#ef4444' },
  { name: 'Closed', value: 2000, color: '#64748b' },
];

const RECENT_AUDITS_DATA = [
  { id: '1', action: 'Loan Approved', user: 'Admin Priya', role: 'Admin', module: 'Loan', time: '2 min ago', status: 'success', ip: '192.168.1.104' },
  { id: '2', action: 'User Suspended', user: 'Admin Raj', role: 'Admin', module: 'User', time: '15 min ago', status: 'warning', ip: '192.168.1.108' },
  { id: '3', action: 'Settings Updated', user: 'Super Admin', role: 'Super Admin', module: 'Settings', time: '1 hr ago', status: 'success', ip: '10.0.0.15' },
  { id: '4', action: 'Loan Rejected – Low CIBIL', user: 'System Auto', role: 'System', module: 'AI', time: '2 hr ago', status: 'error', ip: 'localhost' },
  { id: '5', action: 'Property Verified', user: 'Admin Meera', role: 'Admin', module: 'Property', time: '3 hr ago', status: 'success', ip: '192.168.1.115' },
  { id: '6', action: 'New Lender Added', user: 'Admin Priya', role: 'Admin', module: 'User', time: '5 hr ago', status: 'success', ip: '192.168.1.104' },
];

const TOP_LENDERS = [
  { name: 'SBI Capital Finance', loans: 842, amount: '₹48Cr', rate: '9.5%', status: 'active' },
  { name: 'Bajaj Home Finance', loans: 721, amount: '₹39Cr', rate: '10.2%', status: 'active' },
  { name: 'HDFC Mortgage', loans: 650, amount: '₹34Cr', rate: '9.8%', status: 'active' },
  { name: 'LIC Housing Finance', loans: 512, amount: '₹28Cr', rate: '10.5%', status: 'active' },
  { name: 'Tata Capital', loans: 490, amount: '₹25Cr', rate: '11.0%', status: 'active' },
];

const BORROWERS_BY_STATE = [
  { name: 'Maharashtra', value: 742, color: '#6366f1' },
  { name: 'Karnataka', value: 521, color: '#10b981' },
  { name: 'Delhi NCR', value: 489, color: '#0ea5e9' },
  { name: 'Tamil Nadu', value: 412, color: '#f59e0b' },
  { name: 'Others', value: 288, color: '#64748b' },
];

const CIBIL_DISTRIBUTION = [
  { range: 'Excellent (750+)', count: 980 },
  { range: 'Good (700-749)', count: 709 },
  { range: 'Fair (600-699)', count: 342 },
  { range: 'Poor (<600)', count: 421 },
];

const LOAN_PURPOSE = [
  { name: 'Home Purchase', value: 1102, color: '#10b981' },
  { name: 'Education Loan', value: 654, color: '#6366f1' },
  { name: 'Business Expansion', value: 412, color: '#0ea5e9' },
  { name: 'Debt Consolidation', value: 284, color: '#f59e0b' },
];
const SETTINGS_CATEGORIES = [
  {
    id: 'general',
    title: 'General Settings',
    desc: 'Basic platform information and configuration',
    icon: Globe,
    iconColor: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
    btnColor: 'border-violet-500/30 text-violet-400 hover:bg-violet-600 hover:text-white',
    items: ['Platform Name', 'Company Logo', 'Support Email', 'Time Zone', 'Language & Currency']
  },
  {
    id: 'loans',
    title: 'Loan Settings',
    desc: 'Configure loan parameters and eligibility rules',
    icon: ClipboardList,
    iconColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    btnColor: 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-600 hover:text-white',
    items: ['Minimum CIBIL Score', 'Loan Amount Limits', 'LTV Ratio & Duration', 'Interest Rate Range', 'Auto Approval Settings']
  },
  {
    id: 'commission',
    title: 'Commission Settings',
    desc: 'Manage fees, commission and other charges',
    icon: DollarSign,
    iconColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    btnColor: 'border-orange-500/30 text-orange-400 hover:bg-orange-600 hover:text-white',
    items: ['Platform Commission', 'GST / Tax Settings', 'Processing Fee', 'Late Payment Penalty', 'Pre-Closure Charges']
  },
  {
    id: 'ai',
    title: 'System Settings',
    desc: 'Configure automated models and automation preferences',
    icon: Brain,
    iconColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    btnColor: 'border-sky-500/30 text-sky-400 hover:bg-sky-600 hover:text-white',
    items: ['Risk Assessment', 'Property Valuation', 'Fraud Detection', 'Underwriting Recommendations', 'Auto Eligibility Check']
  },
  {
    id: 'notifications',
    title: 'Notification Settings',
    desc: 'Configure email, SMS and push notification preferences',
    icon: Mail,
    iconColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    btnColor: 'border-rose-500/30 text-rose-400 hover:bg-rose-600 hover:text-white',
    items: ['Email Notifications', 'SMS Notifications', 'Push Notifications', 'Admin Alerts', 'Loan Status Alerts']
  },
  {
    id: 'security',
    title: 'Security Settings',
    desc: 'Manage security and access control settings',
    icon: Lock,
    iconColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    btnColor: 'border-purple-500/30 text-purple-400 hover:bg-purple-600 hover:text-white',
    items: ['Two-Factor Authentication', 'Password Policy', 'Session Timeout', 'Login Attempt Limit', 'IP Whitelist']
  },
  {
    id: 'roles',
    title: 'User & Role Settings',
    desc: 'Manage roles, permissions and access control',
    icon: Users,
    iconColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
    btnColor: 'border-teal-500/30 text-teal-400 hover:bg-teal-600 hover:text-white',
    items: ['Manage Roles', 'Permission Management', 'Default Role Settings', 'Role Access Control', 'User Restrictions']
  },
  {
    id: 'documents',
    title: 'Document Settings',
    desc: 'Configure document upload and verification rules',
    icon: FileText,
    iconColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    btnColor: 'border-amber-500/30 text-amber-400 hover:bg-amber-600 hover:text-white',
    items: ['Required Documents', 'Allowed File Types', 'Maximum File Size', 'Auto Verification', 'Document Expiry']
  },
  {
    id: 'audits',
    title: 'Audit & Logs',
    desc: 'Configure audit logs and activity tracking',
    icon: Activity,
    iconColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    btnColor: 'border-indigo-500/30 text-indigo-400 hover:bg-indigo-600 hover:text-white',
    items: ['Enable Audit Logs', 'Log Retention Period', 'Download Logs', 'Delete Old Logs', 'Activity Tracking']
  },
  {
    id: 'payments',
    title: 'Payment Settings',
    desc: 'Configure payment gateways and settlement rules',
    icon: CreditCard,
    iconColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    btnColor: 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-600 hover:text-white',
    items: ['Bank Account Details', 'Payment Gateway', 'Settlement Schedule', 'Auto Settlement', 'Transaction Limits']
  },
  {
    id: 'backup',
    title: 'Backup & Recovery',
    desc: 'Manage system backups and data recovery',
    icon: Database,
    iconColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    btnColor: 'border-purple-500/30 text-purple-400 hover:bg-purple-600 hover:text-white',
    items: ['Auto Backup', 'Backup Frequency', 'Restore Backup', 'Download Backup', 'Backup History']
  },
  {
    id: 'api',
    title: 'API & Integration',
    desc: 'Manage API keys and third-party integrations',
    icon: Key,
    iconColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    btnColor: 'border-blue-500/30 text-blue-400 hover:bg-blue-600 hover:text-white',
    items: ['API Keys', 'Webhooks', 'Third-Party Integrations', 'SMS Provider', 'Email Provider']
  }
];

const BORROWER_REGISTRATIONS = [
  { month: 'Jan', count: 180 },
  { month: 'Feb', count: 210 },
  { month: 'Mar', count: 290 },
  { month: 'Apr', count: 340 },
  { month: 'May', count: 390 },
  { month: 'Jun', count: 440 },
];

const APPROVAL_VS_REJECTION = [
  { name: 'Approved', value: 1689, color: '#10b981' },
  { name: 'Rejected/Suspended', value: 763, color: '#ef4444' },
];

const INCOME_DISTRIBUTION = [
  { range: '< ₹50k', count: 420 },
  { range: '₹50k-100k', count: 980 },
  { range: '₹100k-150k', count: 680 },
  { range: '> ₹150k', count: 372 },
];

const LENDER_FUNDING_DIST = [
  { name: 'SBI Cap', value: 48, color: '#6366f1' },
  { name: 'Bajaj Finance', value: 39, color: '#10b981' },
  { name: 'HDFC Mortgage', value: 34, color: '#0ea5e9' },
  { name: 'LIC Housing', value: 28, color: '#f59e0b' },
  { name: 'Tata Capital', value: 25, color: '#ec4899' },
];

const LENDER_MONTHLY_TREND = [
  { month: 'Jan', amount: 98 },
  { month: 'Feb', amount: 112 },
  { month: 'Mar', amount: 125 },
  { month: 'Apr', amount: 140 },
  { month: 'May', amount: 158 },
  { month: 'Jun', amount: 174 },
];

const LENDER_RATE_COMPARE = [
  { name: 'SBI Cap', rate: 9.5 },
  { name: 'HDFC Mort', rate: 9.8 },
  { name: 'Bajaj Home', rate: 10.2 },
  { name: 'LIC Housing', rate: 10.5 },
  { name: 'Tata Cap', rate: 11.0 },
];

const LENDER_APPROVAL_OUTCOMES = [
  { name: 'Approved', value: 1420, color: '#10b981' },
  { name: 'Rejected', value: 210, color: '#ef4444' },
  { name: 'Pending', value: 85, color: '#f59e0b' },
];

const LOAN_STATUS_SPLIT = [
  { name: 'Active', value: 1632, color: '#0ea5e9' },
  { name: 'Approved', value: 1784, color: '#6366f1' },
  { name: 'Pending', value: 324, color: '#f59e0b' },
  { name: 'Rejected', value: 81, color: '#ef4444' },
  { name: 'Closed', value: 421, color: '#64748b' },
];

const LOAN_TYPE_SPLIT = [
  { name: 'Home Loan', value: 38.5, color: '#6366f1' },
  { name: 'Personal Loan', value: 28.7, color: '#10b981' },
  { name: 'Business Loan', value: 16.4, color: '#0ea5e9' },
  { name: 'Education Loan', value: 8.3, color: '#f59e0b' },
  { name: 'Vehicle Loan', value: 4.6, color: '#ec4899' },
  { name: 'Others', value: 3.5, color: '#64748b' },
];

const MONTHLY_DISBURSEMENT_DATA = [
  { month: 'Jan', amount: 42 },
  { month: 'Feb', amount: 55 },
  { month: 'Mar', amount: 62 },
  { month: 'Apr', amount: 73 },
  { month: 'May', amount: 68 },
  { month: 'Jun', amount: 78 },
];

const EMI_COLLECTION_DATA = [
  { name: 'Total Collected', value: 68.4, color: '#10b981' },
  { name: 'Pending Collection', value: 6.8, color: '#f59e0b' },
  { name: 'Overdue Collection', value: 2.1, color: '#ef4444' },
];

const LENDER_PORTFOLIO_LEADERBOARD = [
  { name: 'SBI Capital Finance', amount: 48.5 },
  { name: 'HDFC Mortgage', amount: 38.2 },
  { name: 'Bajaj Home Finance', amount: 27.6 },
  { name: 'LIC Housing Finance', amount: 21.8 },
  { name: 'Tata Capital', amount: 18.4 },
  { name: 'Others', amount: 20.0 },
];

const REVENUE_SOURCE_SPLIT = [
  { name: 'Processing Fee', value: 46, color: '#6366f1' },
  { name: 'Platform Commission', value: 31, color: '#10b981' },
  { name: 'Late Fee', value: 12, color: '#ef4444' },
  { name: 'Documentation Fee', value: 6, color: '#f59e0b' },
  { name: 'Service Charges', value: 5, color: '#ec4899' },
];

const MONTHLY_REVENUE_CHART_DATA = [
  { month: 'Jan', amount: 18.2 },
  { month: 'Feb', amount: 20.5 },
  { month: 'Mar', amount: 22.8 },
  { month: 'Apr', amount: 24.1 },
  { month: 'May', amount: 28.6 },
  { month: 'Jun', amount: 30.7 },
  { month: 'Jul', amount: 32.4 },
];

const LENDER_REVENUE_LEADERBOARD = [
  { name: 'SBI Capital Finance', amount: 52.4 },
  { name: 'HDFC Mortgage', amount: 41.2 },
  { name: 'LIC Housing Finance', amount: 28.6 },
  { name: 'Bajaj Home Finance', amount: 22.1 },
  { name: 'Tata Capital', amount: 15.7 },
  { name: 'Others', amount: 12.4 },
];

const PAYMENT_BREAKDOWN_DATA = [
  { name: 'Bank Transfer', value: 62, color: '#0ea5e9' },
  { name: 'UPI', value: 22, color: '#6366f1' },
  { name: 'Net Banking', value: 10, color: '#10b981' },
  { name: 'Credit Card', value: 4, color: '#f59e0b' },
  { name: 'Cash', value: 2, color: '#64748b' },
];

// ---- Sub-components ----

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-4 py-3 text-xs space-y-1">
      <p className="text-slate-400 font-semibold mb-2">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: <span className="font-bold text-white">{typeof entry.value === 'number' && entry.value > 100000 ? '₹' + (entry.value / 100000).toFixed(1) + 'L' : entry.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
};

export default function SuperAdminDashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080d1a] flex items-center justify-center text-slate-400">Loading Dashboard...</div>}>
      <SuperAdminDashboardContent />
    </Suspense>
  );
}

function SuperAdminDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTab = searchParams.get('tab') || 'dashboard';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Sync tab state with URL query parameters
  useEffect(() => {
    const tab = searchParams.get('tab');
    setActiveTab(tab || 'dashboard');
  }, [searchParams]);

  const handleGenerateExcelReport = () => {
    const wb = XLSX.utils.book_new();

    // 1. Overview summary data
    const overviewRows = STATS.map(s => ({
      Metric: s.label,
      Value: s.value,
      Change: s.change
    }));
    const wsOverview = XLSX.utils.json_to_sheet(overviewRows);
    XLSX.utils.book_append_sheet(wb, wsOverview, 'Overview Summary');

    // 2. Admins data
    const wsAdmins = XLSX.utils.json_to_sheet(adminsList.map(a => ({
      ID: a.id,
      Name: a.name,
      Email: a.email,
      Role: a.role,
      Joined: a.joined,
      Status: a.status
    })));
    XLSX.utils.book_append_sheet(wb, wsAdmins, 'Administrators');

    // 3. Users data
    const wsUsers = XLSX.utils.json_to_sheet(usersList.map(u => ({
      ID: u.id,
      Name: u.name,
      Email: u.email,
      Role: u.role,
      Joined: u.joined,
      Status: u.status
    })));
    XLSX.utils.book_append_sheet(wb, wsUsers, 'Registered Users');

    // 4. Borrowers data
    const wsBorrowers = XLSX.utils.json_to_sheet(borrowersList.map(b => ({
      ID: b.id,
      Name: b.name,
      Email: b.email,
      'CIBIL Score': b.cibil,
      'Risk Status': b.status,
      'Annual Income': b.income,
      'Active Loans': b.activeLoansCount
    })));
    XLSX.utils.book_append_sheet(wb, wsBorrowers, 'Borrowers');

    // 5. Lenders data
    const wsLenders = XLSX.utils.json_to_sheet(lendersList.map(l => ({
      ID: l.id,
      'Lender Organization': l.name,
      Email: l.email,
      'Configured Rate (%)': l.interestRate,
      'Available Capacity (Cr)': l.availableFunds,
      'Funded Volume (Cr)': l.loansFunded,
      'Approval Rate (%)': l.approvalRate,
      'Recovery Rate (%)': l.recoveryRate,
      Status: l.status
    })));
    XLSX.utils.book_append_sheet(wb, wsLenders, 'Lenders');

    // 6. Loans data
    const wsLoans = XLSX.utils.json_to_sheet(loansList.map(l => ({
      ID: l.id,
      Borrower: l.borrower,
      'CIBIL Score': l.borrowerCibil,
      Lender: l.lender,
      'Loan Type': l.loanType,
      'Requested Amount': l.loanAmount,
      'Approved Amount': l.approvedAmount,
      'Interest Rate': l.interestRate,
      EMI: l.emi,
      Tenure: l.tenure,
      Outstanding: l.outstanding,
      'Due Date': l.dueDate,
      'Disbursement Date': l.disbursementDate,
      'Risk Tier': l.aiRisk,
      State: l.state,
      'EMI Status': l.emiStatus,
      Status: l.status
    })));
    XLSX.utils.book_append_sheet(wb, wsLoans, 'Loans Book');

    // 7. Revenue data
    const wsRevenue = XLSX.utils.json_to_sheet(revenueList.map(r => ({
      ID: r.id,
      'Loan ID': r.loanId,
      Borrower: r.borrower,
      Lender: r.lender,
      Type: r.type,
      Amount: r.amount,
      GST: r.gst,
      'Net Revenue': r.netRevenue,
      'Payment Method': r.paymentMethod,
      Date: r.date,
      Status: r.status
    })));
    XLSX.utils.book_append_sheet(wb, wsRevenue, 'Revenue Ledger');

    // 8. Audits data
    const wsAudits = XLSX.utils.json_to_sheet(auditList.map(a => ({
      ID: a.id,
      Timestamp: a.time,
      Action: a.action,
      Actor: a.user,
      Role: a.role,
      Module: a.module,
      'IP Address': a.ip,
      Status: a.status
    })));
    XLSX.utils.book_append_sheet(wb, wsAudits, 'Audit Logs');

    // Write file
    XLSX.writeFile(wb, 'Loan_Bridge_Platform_Report.xlsx');
    setToastConfig({ message: '📊 Excel platform report downloaded successfully!', type: 'success' });
  };

  // Toast & Notifications State
  const [toastConfig, setToastConfig] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Auto-dismiss toast
  useEffect(() => {
    if (toastConfig) {
      const t = setTimeout(() => setToastConfig(null), 4000);
      return () => clearTimeout(t);
    }
  }, [toastConfig]);

  // Upgraded Admins List with Complete Mock Dossiers
  const [adminsList, setAdminsList] = useState([
    { 
      id: '1', 
      name: 'Priya Nair', 
      email: 'priya@loanbridge.in', 
      phone: '+91 98765 43210',
      role: 'Admin', 
      joined: '2026-01-10', 
      status: 'active',
      branch: 'Mumbai Corporate',
      lastLogin: '2026-06-26 10:45 AM',
      empId: 'LB-ADM-001',
      permissions: ['Manage Users', 'Approve Loans', 'Audit Logs', 'System Settings'],
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
      activityLog: [
        { action: 'Approved Loan LBL000042', time: '2026-06-26 10:45 AM' },
        { action: 'Updated Minimum CIBIL parameter to 650', time: '2026-06-25 03:20 PM' },
        { action: 'Onboarded Credit Partner HDFC Mortgage', time: '2026-06-23 11:15 AM' }
      ]
    },
    { 
      id: '2', 
      name: 'Rajesh Kumar', 
      email: 'rajesh@loanbridge.in', 
      phone: '+91 87654 32109',
      role: 'Admin', 
      joined: '2026-02-15', 
      status: 'active',
      branch: 'Delhi Branch',
      lastLogin: '2026-06-25 04:30 PM',
      empId: 'LB-ADM-002',
      permissions: ['Manage Users', 'Approve Loans', 'Audit Logs'],
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      activityLog: [
        { action: 'Suspended Borrower Sunita Patel', time: '2026-06-25 04:22 PM' },
        { action: 'Assigned Loan LBL000045 to Bajaj Home Finance', time: '2026-06-24 02:10 PM' }
      ]
    },
    { 
      id: '3', 
      name: 'Vikram Malhotra', 
      email: 'vikram@loanbridge.in', 
      phone: '+91 76543 21098',
      role: 'Staff', 
      joined: '2026-03-01', 
      status: 'active',
      branch: 'Bangalore Hub',
      lastLogin: '2026-06-26 09:15 AM',
      empId: 'LB-STF-001',
      permissions: ['Verify Documents', 'KYC Review'],
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      activityLog: [
        { action: 'Completed KYC Check for Arjun Sharma', time: '2026-06-26 09:12 AM' },
        { action: 'Verified Property Collateral Valuation for LBL000042', time: '2026-06-25 11:30 AM' }
      ]
    },
    { 
      id: '4', 
      name: 'Suresh Sharma', 
      email: 'suresh@loanbridge.in', 
      phone: '+91 65432 10987',
      role: 'Staff', 
      joined: '2026-04-12', 
      status: 'active',
      branch: 'Chennai Branch',
      lastLogin: '2026-06-24 11:20 AM',
      empId: 'LB-STF-002',
      permissions: ['Verify Documents', 'KYC Review'],
      photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
      activityLog: [
        { action: 'Reviewed and Approved Income Declarations for Amit Kumar', time: '2026-06-24 11:15 AM' }
      ]
    },
    { 
      id: '5', 
      name: 'Meera Joshi', 
      email: 'meera@loanbridge.in', 
      phone: '+91 54321 09876',
      role: 'Admin', 
      joined: '2025-11-20', 
      status: 'suspended',
      branch: 'Mumbai Corporate',
      lastLogin: '2026-05-18 02:10 PM',
      empId: 'LB-ADM-003',
      permissions: ['Manage Users', 'System Settings'],
      photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
      activityLog: [
        { action: 'Updated LTV settings threshold', time: '2026-05-18 02:08 PM' }
      ]
    },
  ]);

  const [usersList, setUsersList] = useState([
    { 
      id: 'USR-2026-001', 
      name: 'Arjun Sharma', 
      email: 'arjun@example.com', 
      phone: '+91 98765 43210', 
      role: 'borrower', 
      status: 'active', 
      joined: '2026-03-10', 
      lastLogin: '2026-06-25 10:30 AM',
      kycStatus: 'Verified',
      emailVerified: 'Verified',
      phoneVerified: 'Verified',
      address: '45, Prestige Residency, MG Road, Bangalore - 560001',
      activeLoansCount: 1,
      totalLoanAmount: '₹50L',
      photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      activityLog: [
        { action: 'Logged in to borrower portal', time: '2026-06-25 10:30 AM' },
        { action: 'Paid EMI of ₹45,000', time: '2026-06-15 04:12 PM' },
        { action: 'Submitted Collateral Property Documents', time: '2026-03-12 11:00 AM' }
      ]
    },
    { 
      id: 'USR-2026-002', 
      name: 'SBI Capital Finance', 
      email: 'sbi@lender.com', 
      phone: '+91 22 2284 1000', 
      role: 'lender', 
      status: 'active', 
      joined: '2026-02-01', 
      lastLogin: '2026-06-26 09:15 AM',
      kycStatus: 'Verified',
      emailVerified: 'Verified',
      phoneVerified: 'Verified',
      address: 'SBI Corporate Centre, Madame Cama Road, Nariman Point, Mumbai - 400021',
      activeLoansCount: 2,
      totalLoanAmount: '₹95L',
      photo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150',
      activityLog: [
        { action: 'Funded Loan LBL000042', time: '2026-03-15 11:30 AM' },
        { action: 'Approved Application for Amit Kumar', time: '2026-06-24 11:15 AM' }
      ]
    },
    { 
      id: 'USR-2026-003', 
      name: 'Amit Kumar', 
      email: 'amit@example.com', 
      phone: '+91 99999 88888', 
      role: 'borrower', 
      status: 'active', 
      joined: '2026-06-20', 
      lastLogin: '2026-06-26 11:20 AM',
      kycStatus: 'Verified',
      emailVerified: 'Verified',
      phoneVerified: 'Pending',
      address: 'Flat 102, Shanti Kunj, Sector 15, Noida - 201301',
      activeLoansCount: 0,
      totalLoanAmount: '₹0',
      photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150',
      activityLog: [
        { action: 'Logged in', time: '2026-06-26 11:20 AM' },
        { action: 'Completed KYC Verification', time: '2026-06-22 02:45 PM' },
        { action: 'Submitted Loan Application', time: '2026-06-21 09:00 AM' }
      ]
    },
    { 
      id: 'USR-2026-004', 
      name: 'Bajaj Home Finance', 
      email: 'bajaj@lender.com', 
      phone: '+91 20 6602 6666', 
      role: 'lender', 
      status: 'active', 
      joined: '2026-02-10', 
      lastLogin: '2026-06-24 04:45 PM',
      kycStatus: 'Verified',
      emailVerified: 'Verified',
      phoneVerified: 'Verified',
      address: 'Cerebrum IT Park, B-3, Kalyani Nagar, Pune - 411014',
      activeLoansCount: 1,
      totalLoanAmount: '₹25L',
      photo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150',
      activityLog: [
        { action: 'Funded Loan LBL000045', time: '2026-02-15 02:30 PM' },
        { action: 'Updated Lending Portfolio Cap', time: '2026-05-10 10:15 AM' }
      ]
    },
    { 
      id: 'USR-2026-005', 
      name: 'Sunita Patel', 
      email: 'sunita@example.com', 
      phone: '+91 77777 66666', 
      role: 'borrower', 
      status: 'suspended', 
      joined: '2026-04-05', 
      lastLogin: '2026-05-10 12:00 PM',
      kycStatus: 'Rejected',
      emailVerified: 'Verified',
      phoneVerified: 'Pending',
      address: 'C-402, Green Valley Apartments, Vasundhara, Ghaziabad - 201012',
      activeLoansCount: 0,
      totalLoanAmount: '₹0',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      activityLog: [
        { action: 'KYC Rejected: Invalid Pan Details', time: '2026-04-10 03:00 PM' },
        { action: 'Submitted KYC documents', time: '2026-04-06 11:30 AM' }
      ]
    },
    { 
      id: 'USR-2026-006', 
      name: 'HDFC Mortgage Partners', 
      email: 'hdfc@lender.com', 
      phone: '+91 22 6631 6000', 
      role: 'lender', 
      status: 'active', 
      joined: '2026-02-15', 
      lastLogin: '2026-06-25 03:20 PM',
      kycStatus: 'Verified',
      emailVerified: 'Verified',
      phoneVerified: 'Verified',
      address: 'HDFC House, HT Parekh Marg, Backbay Reclamation, Churchgate, Mumbai - 400020',
      activeLoansCount: 1,
      totalLoanAmount: '₹1.5Cr',
      photo: 'https://images.unsplash.com/photo-1549813069-f95e44d7f498?w=150',
      activityLog: [
        { action: 'Funded Loan LBL000048', time: '2026-02-20 01:15 PM' }
      ]
    },
    { 
      id: 'USR-2026-007', 
      name: 'Rohan Mehta', 
      email: 'rohan@example.com', 
      phone: '+91 88888 77777', 
      role: 'borrower', 
      status: 'pending', 
      joined: '2026-06-25', 
      lastLogin: 'Never logged in',
      kycStatus: 'Pending',
      emailVerified: 'Pending',
      phoneVerified: 'Pending',
      address: '78-A, Walkeshwar Road, Malabar Hill, Mumbai - 400006',
      activeLoansCount: 0,
      totalLoanAmount: '₹0',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      activityLog: [
        { action: 'User Registered on Platform', time: '2026-06-25 06:12 PM' }
      ]
    }
  ]);

  const [borrowersList, setBorrowersList] = useState([
    { 
      id: 'LB-10001', 
      name: 'Arjun Sharma', 
      email: 'arjun@example.com', 
      phone: '+91 98765 43210', 
      cibil: 742, 
      cibilStatus: 'Good',
      riskGrade: 'Low Risk',
      riskScore: '21/100',
      kycStatus: 'Verified',
      employment: 'Salaried',
      employer: 'Infosys Ltd.',
      income: 125000,
      loanAmount: 1500000,
      activeLoansCount: 1,
      status: 'active',
      photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      address: '45, Prestige Residency, MG Road, Bangalore - 560001',
      lastLogin: '2026-06-25 10:30 AM',
      joined: '2026-03-10'
    },
    { 
      id: 'LB-10002', 
      name: 'Amit Kumar', 
      email: 'amit@example.com', 
      phone: '+91 91234 56789', 
      cibil: 780, 
      cibilStatus: 'Excellent',
      riskGrade: 'Low Risk',
      riskScore: '18/100',
      kycStatus: 'Verified',
      employment: 'Salaried',
      employer: 'TCS Pvt. Ltd.',
      income: 180000,
      loanAmount: 2000000,
      activeLoansCount: 0,
      status: 'active',
      photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150',
      address: 'Flat 102, Shanti Kunj, Sector 15, Noida - 201301',
      lastLogin: '2026-06-26 11:20 AM',
      joined: '2026-06-20'
    },
    { 
      id: 'LB-10003', 
      name: 'Sunita Patel', 
      email: 'sunita@example.com', 
      phone: '+91 99887 76655', 
      cibil: 580, 
      cibilStatus: 'Poor',
      riskGrade: 'High Risk',
      riskScore: '68/100',
      kycStatus: 'Pending',
      employment: 'Self Employed',
      employer: 'Business',
      income: 60000,
      loanAmount: 800000,
      activeLoansCount: 0,
      status: 'pending',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      address: 'C-402, Green Valley Apartments, Vasundhara, Ghaziabad - 201012',
      lastLogin: '2026-05-10 12:00 PM',
      joined: '2026-04-05'
    },
    { 
      id: 'LB-10004', 
      name: 'Rohit Mehta', 
      email: 'rohit@example.com', 
      phone: '+91 88990 11223', 
      cibil: 712, 
      cibilStatus: 'Good',
      riskGrade: 'Medium Risk',
      riskScore: '41/100',
      kycStatus: 'Verified',
      employment: 'Salaried',
      employer: 'Wipro Ltd.',
      income: 110000,
      loanAmount: 1200000,
      activeLoansCount: 1,
      status: 'active',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      address: '78-A, Walkeshwar Road, Malabar Hill, Mumbai - 400006',
      lastLogin: '2026-06-24 04:45 PM',
      joined: '2026-02-15'
    },
    { 
      id: 'LB-10005', 
      name: 'Neha Singh', 
      email: 'neha@example.com', 
      phone: '+91 77665 44332', 
      cibil: 645, 
      cibilStatus: 'Fair',
      riskGrade: 'Medium Risk',
      riskScore: '49/100',
      kycStatus: 'Pending',
      employment: 'Salaried',
      employer: 'HDFC Bank',
      income: 95000,
      loanAmount: 1000000,
      activeLoansCount: 0,
      status: 'pending',
      photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
      address: 'Flat 503, High-Rise Apts, Sector 62, Gurgaon - 122001',
      lastLogin: '2026-06-25 09:30 AM',
      joined: '2026-05-18'
    }
  ]);

  const [lendersList, setLendersList] = useState([
    {
      id: 'LND-10001',
      name: 'SBI Capital Finance',
      licenseId: 'RBI-N-13.12345',
      contactPerson: 'Ravi Kumar',
      phone: '+91 98765 43210',
      email: 'sbi@lender.com',
      interestRate: 9.5,
      availableFunds: 11.2, // represented in Cr
      loansFunded: 48,      // in Cr
      approvalRate: 87,
      recoveryRate: 98.6,
      status: 'active',
      partnerSince: '12 Apr 2022',
      state: 'Maharashtra',
      photo: 'https://images.unsplash.com/photo-1549813069-f95e44d7f498?w=150'
    },
    {
      id: 'LND-10002',
      name: 'Bajaj Home Finance',
      licenseId: 'RBI-N-14.67890',
      contactPerson: 'Anita Verma',
      phone: '+91 91234 56789',
      email: 'bajaj@lender.com',
      interestRate: 10.2,
      availableFunds: 7.8,
      loansFunded: 39,
      approvalRate: 84,
      recoveryRate: 97.9,
      status: 'active',
      partnerSince: '18 Aug 2022',
      state: 'Delhi NCR',
      photo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150'
    },
    {
      id: 'LND-10003',
      name: 'HDFC Mortgage',
      licenseId: 'RBI-N-07.54321',
      contactPerson: 'Suresh Iyer',
      phone: '+91 99887 66554',
      email: 'hdfc@lender.com',
      interestRate: 9.8,
      availableFunds: 5.6,
      loansFunded: 34,
      approvalRate: 89,
      recoveryRate: 98.1,
      status: 'active',
      partnerSince: '05 Jan 2022',
      state: 'Karnataka',
      photo: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=150'
    },
    {
      id: 'LND-10004',
      name: 'LIC Housing Finance',
      licenseId: 'RBI-N-11.33445',
      contactPerson: 'Meena Joshi',
      phone: '+91 88990 11223',
      email: 'lic@lender.com',
      interestRate: 10.5,
      availableFunds: 4.3,
      loansFunded: 28,
      approvalRate: 82,
      recoveryRate: 96.4,
      status: 'active',
      partnerSince: '22 Feb 2023',
      state: 'Tamil Nadu',
      photo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150'
    },
    {
      id: 'LND-10005',
      name: 'Tata Capital',
      licenseId: 'RBI-N-06.99887',
      contactPerson: 'Vikram Singh',
      phone: '+91 77665 44332',
      email: 'tata@lender.com',
      interestRate: 11.0,
      availableFunds: 2.1,
      loansFunded: 25,
      approvalRate: 78,
      recoveryRate: 95.6,
      status: 'pending',
      partnerSince: '10 May 2023',
      state: 'Maharashtra',
      photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
    }
  ]);

  const [loansList, setLoansList] = useState([
    { 
      id: 'LBL000042', 
      borrower: 'Arjun Sharma', 
      borrowerCibil: 742,
      borrowerPhoto: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      lender: 'SBI Capital Finance', 
      lenderLogo: 'https://images.unsplash.com/photo-1549813069-f95e44d7f498?w=150',
      loanType: 'Home Loan',
      loanAmount: 5000000, 
      approvedAmount: 4800000, 
      interestRate: 9.8, 
      emi: 48250, 
      tenure: 240, 
      outstanding: 3120000, 
      dueDate: '25 Jun 2024', 
      disbursementDate: '12 May 2024',
      aiRisk: 'Low',
      status: 'active',
      state: 'Maharashtra',
      emiStatus: 'Paid'
    },
    { 
      id: 'LBL000045', 
      borrower: 'Priya Nair', 
      borrowerCibil: 780,
      borrowerPhoto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
      lender: 'Bajaj Home Finance', 
      lenderLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150',
      loanType: 'Personal Loan',
      loanAmount: 2500000, 
      approvedAmount: 2500000, 
      interestRate: 10.2, 
      emi: 22380, 
      tenure: 120, 
      outstanding: 1832000, 
      dueDate: '12 Jun 2024', 
      disbursementDate: '18 Jan 2024',
      aiRisk: 'Medium',
      status: 'active',
      state: 'Delhi NCR',
      emiStatus: 'Paid'
    },
    { 
      id: 'LBL000048', 
      borrower: 'Rajesh Gupta', 
      borrowerCibil: 712,
      borrowerPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      lender: 'HDFC Mortgage', 
      lenderLogo: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=150',
      loanType: 'Home Loan',
      loanAmount: 15000000, 
      approvedAmount: 14500000, 
      interestRate: 11.0, 
      emi: 145612, 
      tenure: 240, 
      outstanding: 10245000, 
      dueDate: '05 Jul 2024', 
      disbursementDate: '22 Feb 2024',
      aiRisk: 'Low',
      status: 'active',
      state: 'Karnataka',
      emiStatus: 'Unpaid'
    },
    { 
      id: 'LBL000051', 
      borrower: 'Amit Kumar', 
      borrowerCibil: 712,
      borrowerPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      lender: 'SBI Capital Finance', 
      lenderLogo: 'https://images.unsplash.com/photo-1549813069-f95e44d7f498?w=150',
      loanType: 'Business Loan',
      loanAmount: 4500000, 
      approvedAmount: 4500000, 
      interestRate: 9.5, 
      emi: 41753, 
      tenure: 84, 
      outstanding: 2675000, 
      dueDate: '20 Jun 2024', 
      disbursementDate: '10 Apr 2024',
      aiRisk: 'Low',
      status: 'approved',
      state: 'Maharashtra',
      emiStatus: 'Paid'
    },
    { 
      id: 'LBL000055', 
      borrower: 'Rohan Mehta', 
      borrowerCibil: 588,
      borrowerPhoto: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
      lender: 'Pending Allocation', 
      lenderLogo: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=150',
      loanType: 'Personal Loan',
      loanAmount: 8000000, 
      approvedAmount: 0, 
      interestRate: 10.5, 
      emi: 0, 
      tenure: 180, 
      outstanding: 0, 
      dueDate: 'N/A', 
      disbursementDate: 'N/A',
      aiRisk: 'High',
      status: 'pending',
      state: 'Tamil Nadu',
      emiStatus: 'Unpaid'
    },
    { 
      id: 'LBL000058', 
      borrower: 'Sonia Sharma', 
      borrowerCibil: 765,
      borrowerPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      lender: 'LIC Housing Finance', 
      lenderLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150',
      loanType: 'Home Loan',
      loanAmount: 3500000, 
      approvedAmount: 3500000, 
      interestRate: 9.2, 
      emi: 32000, 
      tenure: 180, 
      outstanding: 0, 
      dueDate: 'N/A', 
      disbursementDate: '15 Jan 2022',
      aiRisk: 'Low',
      status: 'closed',
      state: 'Maharashtra',
      emiStatus: 'Paid'
    },
    { 
      id: 'LBL000060', 
      borrower: 'Karan Malhotra', 
      borrowerCibil: 550,
      borrowerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      lender: 'Tata Capital', 
      lenderLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150',
      loanType: 'Business Loan',
      loanAmount: 6000000, 
      approvedAmount: 0, 
      interestRate: 11.5, 
      emi: 0, 
      tenure: 120, 
      outstanding: 0, 
      dueDate: 'N/A', 
      disbursementDate: 'N/A',
      aiRisk: 'High',
      status: 'rejected',
      state: 'Delhi NCR',
      emiStatus: 'Unpaid'
    }
  ]);

  const [revenueList, setRevenueList] = useState([
    { id: 'REV000145', loanId: 'LBL000042', borrower: 'Arjun Sharma', lender: 'SBI Capital Finance', type: 'Processing Fee', amount: 50000, gst: 9000, netRevenue: 41000, paymentMethod: 'Bank Transfer', date: '12 Jun 2025', status: 'Paid' },
    { id: 'REV000146', loanId: 'LBL000045', borrower: 'Priya Nair', lender: 'Bajaj Home Finance', type: 'Processing Fee', amount: 25000, gst: 4500, netRevenue: 20500, paymentMethod: 'UPI', date: '14 Jun 2025', status: 'Paid' },
    { id: 'REV000147', loanId: 'LBL000048', borrower: 'Rajesh Gupta', lender: 'HDFC Mortgage', type: 'Processing Fee', amount: 150000, gst: 27000, netRevenue: 123000, paymentMethod: 'Bank Transfer', date: '16 Jun 2025', status: 'Paid' },
    { id: 'REV000148', loanId: 'LBL000051', borrower: 'Amit Kumar', lender: 'SBI Capital Finance', type: 'Platform Commission', amount: 1250000, gst: 225000, netRevenue: 1025000, paymentMethod: 'Bank Transfer', date: '18 Jun 2025', status: 'Paid' },
    { id: 'REV000149', loanId: 'LBL000053', borrower: 'Sunita Patel', lender: 'LIC Housing Finance', type: 'Processing Fee', amount: 35000, gst: 6300, netRevenue: 28700, paymentMethod: 'UPI', date: '20 Jun 2025', status: 'Pending' },
    { id: 'REV000150', loanId: 'LBL000054', borrower: 'Rohan Mehta', lender: 'HDFC Mortgage', type: 'Platform Commission', amount: 800000, gst: 144000, netRevenue: 656000, paymentMethod: 'Bank Transfer', date: '21 Jun 2025', status: 'Pending' }
  ]);

  const [auditList, setAuditList] = useState(RECENT_AUDITS_DATA);
  const [auditSearch, setAuditSearch] = useState('');
  const [auditRoleFilter, setAuditRoleFilter] = useState('all');
  const [auditModuleFilter, setAuditModuleFilter] = useState('all');
  const [auditActionFilter, setAuditActionFilter] = useState('all');
  const [auditDateFilter, setAuditDateFilter] = useState('');
  const [auditCurrentPage, setAuditCurrentPage] = useState(1);
  const auditPerPage = 10;
  const [settingsForm, setSettingsForm] = useState({
    minCibil: 650,
    maxLtv: 70,
    platformFee: 1.0,
    aiAutoApproval: true,
    emailNotifications: true,
  });
  const [settingsSubTab, setSettingsSubTab] = useState('all');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [activeManageCategory, setActiveManageCategory] = useState<string | null>(null);

  // States & Filter Rules
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  
  const [adminSearch, setAdminSearch] = useState('');
  const [adminRoleFilter, setAdminRoleFilter] = useState('all');
  const [adminStatusFilter, setAdminStatusFilter] = useState('all');
  const [adminSortOrder, setAdminSortOrder] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // User Registry States
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [userStatusFilter, setUserStatusFilter] = useState('all');
  const [userDateFilter, setUserDateFilter] = useState('');
  const [userCurrentPage, setUserCurrentPage] = useState(1);
  const usersPerPage = 5;
  const [selectedUserDetails, setSelectedUserDetails] = useState<any>(null);
  const [isUserDetailsOpen, setIsUserDetailsOpen] = useState(false);
  const [isEditUserOpen, setIsEditUserOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [userConfirmModal, setUserConfirmModal] = useState<{
    isOpen: boolean;
    type: 'suspend' | 'activate' | 'delete' | 'resetPassword' | '';
    user: any;
    onConfirm: () => void;
  }>({
    isOpen: false,
    type: '',
    user: null,
    onConfirm: () => {}
  });
  // Borrower Registry States
  const [borrowerSearch, setBorrowerSearch] = useState('');
  const [borrowerCibilFilter, setBorrowerCibilFilter] = useState('all');
  const [borrowerRiskFilter, setBorrowerRiskFilter] = useState('all');
  const [borrowerStatusFilter, setBorrowerStatusFilter] = useState('all');
  const [borrowerEmploymentFilter, setBorrowerEmploymentFilter] = useState('all');
  const [borrowerIncomeFilter, setBorrowerIncomeFilter] = useState('all');
  const [borrowerCurrentPage, setBorrowerCurrentPage] = useState(1);
  const borrowersPerPage = 10;

  const [selectedBorrowerIds, setSelectedBorrowerIds] = useState<string[]>([]);
  const [selectedBorrowerDetails, setSelectedBorrowerDetails] = useState<any>(null);
  const [isBorrowerDetailsOpen, setIsBorrowerDetailsOpen] = useState(false);
  const [isEditBorrowerOpen, setIsEditBorrowerOpen] = useState(false);
  const [editingBorrower, setEditingBorrower] = useState<any>(null);
  const [isAddBorrowerOpen, setIsAddBorrowerOpen] = useState(false);
  const [newBorrowerForm, setNewBorrowerForm] = useState({
    name: '',
    email: '',
    phone: '',
    cibil: 700,
    employment: 'Salaried',
    employer: '',
    income: 80000,
    loanAmount: 1000000,
    address: ''
  });

  const [borrowerConfirmModal, setBorrowerConfirmModal] = useState<{
    isOpen: boolean;
    type: 'suspend' | 'activate' | 'delete' | '';
    borrower: any;
    onConfirm: () => void;
  }>({
    isOpen: false,
    type: '',
    borrower: null,
    onConfirm: () => {}
  });

  // Lender Registry States
  const [lenderSearch, setLenderSearch] = useState('');
  const [lenderStatusFilter, setLenderStatusFilter] = useState('all');
  const [lenderRateFilter, setLenderRateFilter] = useState('all');
  const [lenderCapacityFilter, setLenderCapacityFilter] = useState('all');
  const [lenderSinceFilter, setLenderSinceFilter] = useState('all');
  const [lenderStateFilter, setLenderStateFilter] = useState('all');
  const [lenderCurrentPage, setLenderCurrentPage] = useState(1);
  const lendersPerPage = 10;

  const [selectedLenderIds, setSelectedLenderIds] = useState<string[]>([]);
  const [selectedLenderDetails, setSelectedLenderDetails] = useState<any>(null);
  const [isLenderDetailsOpen, setIsLenderDetailsOpen] = useState(false);
  const [isEditLenderOpen, setIsEditLenderOpen] = useState(false);
  const [editingLender, setEditingLender] = useState<any>(null);
  const [isAddLenderOpen, setIsAddLenderOpen] = useState(false);
  const [newLenderForm, setNewLenderForm] = useState({
    name: '',
    licenseId: '',
    contactPerson: '',
    phone: '',
    email: '',
    interestRate: 10.0,
    availableFunds: 5.0,
    loansFunded: 0,
    status: 'pending',
    state: 'Maharashtra'
  });

  const [lenderConfirmModal, setLenderConfirmModal] = useState<{
    isOpen: boolean;
    type: 'suspend' | 'activate' | 'delete' | '';
    lender: any;
    onConfirm: () => void;
  }>({
    isOpen: false,
    type: '',
    lender: null,
    onConfirm: () => {}
  });

  // Loans Registry States
  const [loanSearch, setLoanSearch] = useState('');
  const [loanLenderFilter, setLoanLenderFilter] = useState('all');
  const [loanTypeFilter, setLoanTypeFilter] = useState('all');
  const [loanStatusFilter, setLoanStatusFilter] = useState('all');
  const [loanRiskFilter, setLoanRiskFilter] = useState('all');
  const [loanAmountFilter, setLoanAmountFilter] = useState('all');
  const [loanRateFilter, setLoanRateFilter] = useState('all');
  const [loanEmiFilter, setLoanEmiFilter] = useState('all');
  const [loanTenureFilter, setLoanTenureFilter] = useState('all');
  const [loanStateFilter, setLoanStateFilter] = useState('all');
  const [loanCurrentPage, setLoanCurrentPage] = useState(1);
  const loansPerPage = 10;

  const [selectedLoanIds, setSelectedLoanIds] = useState<string[]>([]);
  const [selectedLoanDetails, setSelectedLoanDetails] = useState<any>(null);
  const [isLoanDetailsOpen, setIsLoanDetailsOpen] = useState(false);
  const [isEditLoanOpen, setIsEditLoanOpen] = useState(false);
  const [editingLoan, setEditingLoan] = useState<any>(null);
  const [isAddLoanOpen, setIsAddLoanOpen] = useState(false);
  const [newLoanForm, setNewLoanForm] = useState({
    borrower: '',
    borrowerCibil: 700,
    lender: 'SBI Capital Finance',
    loanType: 'Home Loan',
    loanAmount: 1000000,
    approvedAmount: 1000000,
    interestRate: 10.0,
    emi: 15000,
    tenure: 180,
    outstanding: 1000000,
    dueDate: '25 Jun 2024',
    disbursementDate: '12 May 2024',
    aiRisk: 'Low',
    status: 'active',
    state: 'Maharashtra',
    emiStatus: 'Paid'
  });

  const [loanConfirmModal, setLoanConfirmModal] = useState<{
    isOpen: boolean;
    type: 'suspend' | 'activate' | 'delete' | 'close' | '';
    loan: any;
    onConfirm: () => void;
  }>({
    isOpen: false,
    type: '',
    loan: null,
    onConfirm: () => {}
  });

  // Revenue Control States
  const [revenueSearch, setRevenueSearch] = useState('');
  const [revenueTypeFilter, setRevenueTypeFilter] = useState('all');
  const [revenueLenderFilter, setRevenueLenderFilter] = useState('all');
  const [revenueStatusFilter, setRevenueStatusFilter] = useState('all');
  const [revenueDateFilter, setRevenueDateFilter] = useState('all'); // range preset or search
  const [revenueLoanIdFilter, setRevenueLoanIdFilter] = useState('all');
  const [revenueBorrowerFilter, setRevenueBorrowerFilter] = useState('all');
  const [revenueAmountFilter, setRevenueAmountFilter] = useState('all');
  const [revenueMethodFilter, setRevenueMethodFilter] = useState('all');
  const [revenueCurrentPage, setRevenueCurrentPage] = useState(1);
  const revenuePerPage = 10;

  const [selectedRevenueDetails, setSelectedRevenueDetails] = useState<any>(null);
  const [isRevenueDetailsOpen, setIsRevenueDetailsOpen] = useState(false);
  const [selectedInvoiceDetails, setSelectedInvoiceDetails] = useState<any>(null);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);

  // Analytics States
  const [isAnalyticsFilterOpen, setIsAnalyticsFilterOpen] = useState(false);
  const [analyticsLoanType, setAnalyticsLoanType] = useState('all');
  const [analyticsRiskTier, setAnalyticsRiskTier] = useState('all');
  const [analyticsDateRange, setAnalyticsDateRange] = useState('01 May 2024 - 31 May 2024');

  const [newAdminForm, setNewAdminForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Admin',
    branch: 'Mumbai Corporate',
    permissions: ['Manage Users', 'Approve Loans'] as string[]
  });

  const [editingAdmin, setEditingAdmin] = useState<any>(null);
  const [selectedAdminDetails, setSelectedAdminDetails] = useState<any>(null);

  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: 'suspend' | 'activate' | 'delete' | 'resetPassword' | '';
    admin: any;
    onConfirm: () => void;
  }>({
    isOpen: false,
    type: '',
    admin: null,
    onConfirm: () => {}
  });

  // KPI Calculations
  const totalAdminsCount = adminsList.filter(a => a.role === 'Admin').length;
  const activeAdminsCount = adminsList.filter(a => a.status === 'active' && a.role === 'Admin').length;
  const suspendedAdminsCount = adminsList.filter(a => a.status === 'suspended' && a.role === 'Admin').length;
  const totalStaffCount = adminsList.filter(a => a.role === 'Staff').length;

  // Filtered & Sorted admin list
  const filteredAdmins = adminsList
    .filter((admin) => admin.role === 'Admin')
    .filter((admin) => {
      const matchesSearch = 
        admin.name.toLowerCase().includes(adminSearch.toLowerCase()) ||
        admin.email.toLowerCase().includes(adminSearch.toLowerCase()) ||
        admin.phone.toLowerCase().includes(adminSearch.toLowerCase()) ||
        admin.empId.toLowerCase().includes(adminSearch.toLowerCase()) ||
        admin.branch.toLowerCase().includes(adminSearch.toLowerCase());

      const matchesStatus = adminStatusFilter === 'all' || admin.status === adminStatusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (adminSortOrder === 'alpha') {
        return a.name.localeCompare(b.name);
      }
      const dateA = new Date(a.joined).getTime();
      const dateB = new Date(b.joined).getTime();
      return adminSortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

  // Paginated List
  const totalPages = Math.ceil(filteredAdmins.length / itemsPerPage);
  const paginatedAdmins = filteredAdmins.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Trigger page index correction if list shrinks
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [filteredAdmins.length, totalPages, currentPage]);

  // Actions
  const handleAddAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminForm.name || !newAdminForm.email || !newAdminForm.phone) {
      setToastConfig({ message: '⚠️ Please fill out all required fields.', type: 'error' });
      return;
    }
    const added = {
      id: String(Date.now()),
      name: newAdminForm.name,
      email: newAdminForm.email,
      phone: newAdminForm.phone,
      role: newAdminForm.role,
      joined: new Date().toISOString().split('T')[0],
      status: 'active',
      branch: newAdminForm.branch,
      lastLogin: 'Never logged in',
      empId: `LB-${newAdminForm.role.toUpperCase().slice(0,3)}-${Math.floor(100 + Math.random() * 900)}`,
      permissions: newAdminForm.permissions,
      photo: '',
      activityLog: [
        { action: 'Account Created by Super Admin', time: new Date().toLocaleString() }
      ]
    };
    setAdminsList([added, ...adminsList]);
    setIsAdminModalOpen(false);
    setToastConfig({ message: `🎉 ${newAdminForm.role} "${newAdminForm.name}" added successfully.`, type: 'success' });
    setNewAdminForm({
      name: '',
      email: '',
      phone: '',
      role: 'Admin',
      branch: 'Mumbai Corporate',
      permissions: ['Manage Users', 'Approve Loans']
    });
  };

  const handleEditAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAdmin.name || !editingAdmin.email || !editingAdmin.phone) {
      setToastConfig({ message: '⚠️ Please fill out all required fields.', type: 'error' });
      return;
    }
    setAdminsList(adminsList.map(a => a.id === editingAdmin.id ? editingAdmin : a));
    setIsEditModalOpen(false);
    setToastConfig({ message: `🎉 Profile details for "${editingAdmin.name}" updated successfully.`, type: 'success' });
    
    // Add audit log
    const newLog = {
      id: String(Date.now()),
      action: `Modified details for Admin ${editingAdmin.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'User',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
  };

  const handleDeleteAdmin = (id: string) => {
    const admin = adminsList.find(a => a.id === id);
    setAdminsList(adminsList.filter(a => a.id !== id));
    setToastConfig({ message: `🗑️ Admin "${admin?.name}" permanently removed from roster.`, type: 'success' });
    
    // Add audit log
    const newLog = {
      id: String(Date.now()),
      action: `Admin Account DELETED: ${admin?.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'User',
      time: 'Just now',
      status: 'error',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setConfirmModal({ isOpen: false, type: '', admin: null, onConfirm: () => {} });
  };

  const handleToggleStatus = (id: string, current: string) => {
    const nextStatus = current === 'active' ? 'suspended' : 'active';
    setAdminsList(adminsList.map(a => a.id === id ? { ...a, status: nextStatus } : a));
    const admin = adminsList.find(a => a.id === id);
    setToastConfig({ 
      message: `Account status for "${admin?.name}" set to ${nextStatus.toUpperCase()}.`, 
      type: 'success' 
    });

    // Add audit log
    const newLog = {
      id: String(Date.now()),
      action: `Admin account status for ${admin?.name} toggled to ${nextStatus}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'User',
      time: 'Just now',
      status: nextStatus === 'active' ? 'success' : 'warning',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setConfirmModal({ isOpen: false, type: '', admin: null, onConfirm: () => {} });
  };

  const handleResetPassword = (admin: any) => {
    setToastConfig({ 
      message: `🔑 Password reset link dispatched to ${admin.email}.`, 
      type: 'success' 
    });

    // Add audit log
    const newLog = {
      id: String(Date.now()),
      action: `Dispatched password reset instructions to ${admin.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'User',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setConfirmModal({ isOpen: false, type: '', admin: null, onConfirm: () => {} });
  };

  const triggerConfirmation = (type: 'suspend' | 'activate' | 'delete' | 'resetPassword', admin: any, onConfirm: () => void) => {
    setConfirmModal({
      isOpen: true,
      type,
      admin,
      onConfirm
    });
  };

  const handleViewAdminDetails = (admin: any) => {
    setSelectedAdminDetails(admin);
    setIsDetailsOpen(true);
  };

  const handleEditAdminTrigger = (admin: any) => {
    setEditingAdmin({ ...admin });
    setIsEditModalOpen(true);
  };

  // Excel Excel Roster Export
  const handleExportAdminsExcel = () => {
    try {
      const exportData = filteredAdmins.map((a) => ({
        'Employee ID': a.empId,
        'Name': a.name,
        'Email': a.email,
        'Phone Number': a.phone,
        'Role': a.role,
        'Branch': a.branch,
        'Joined Date': a.joined,
        'Last Login': a.lastLogin,
        'Status': a.status,
        'Assigned Permissions': a.permissions.join(', ')
      }));
      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Admins Roster');
      XLSX.writeFile(wb, 'Loan_Bridge_Admins_Roster.xlsx');
      setToastConfig({ message: '📊 Admins list exported to Excel successfully!', type: 'success' });
    } catch (err) {
      console.error(err);
      setToastConfig({ message: '❌ Export failed.', type: 'error' });
    }
  };

  // Excel Roster Import parser
  const handleImportExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        if (data.length === 0) {
          setToastConfig({ message: '⚠️ Imported file contains no data.', type: 'error' });
          return;
        }

        const newAdmins = data.map((row: any, idx: number) => {
          const name = row.Name || row.name || `Imported User ${idx + 1}`;
          const email = row.Email || row.email || `imported_${idx}@loanbridge.in`;
          const phone = row.Phone || row.phone || row['Phone Number'] || '+91 99999 88888';
          const role = (row.Role || row.role || 'Staff').toLowerCase() === 'admin' ? 'Admin' : 'Staff';
          const branch = row.Branch || row.branch || 'Head Office';
          const joined = row.Joined || row.joined || row['Joined Date'] || new Date().toISOString().split('T')[0];
          const empId = row.ID || row.id || row['Employee ID'] || `LB-${role.toUpperCase().slice(0,3)}-${Math.floor(100 + Math.random() * 900)}`;
          
          return {
            id: String(Date.now() + idx),
            name,
            email,
            phone,
            role,
            joined,
            status: 'active',
            branch,
            lastLogin: 'Never logged in',
            empId,
            permissions: role === 'Admin' 
              ? ['Manage Users', 'Approve Loans', 'Audit Logs', 'System Settings']
              : ['Verify Documents', 'KYC Review'],
            photo: '',
            activityLog: [
              { action: 'Account Onboarded via Excel Import', time: new Date().toLocaleString() }
            ]
          };
        });

        setAdminsList([...newAdmins, ...adminsList]);
        setToastConfig({ message: `🎉 Successfully imported ${newAdmins.length} admin accounts from Excel.`, type: 'success' });
      } catch (err) {
        console.error(err);
        setToastConfig({ message: '❌ Error reading Excel file. Check headers.', type: 'error' });
      }
    };
    reader.readAsBinaryString(file);
    e.target.value = '';
  };

  // User Summary Cards KPI calculations
  const totalUsersCount = usersList.length;
  const lendersCount = usersList.filter(u => u.role === 'lender').length;
  const borrowersCount = usersList.filter(u => u.role === 'borrower').length;
  const activeUsersCount = usersList.filter(u => u.status === 'active').length;
  const suspendedUsersCount = usersList.filter(u => u.status === 'suspended').length;
  const newUsersThisMonthCount = usersList.filter(u => {
    if (!u.joined) return false;
    const date = new Date(u.joined);
    return date.getFullYear() === 2026 && date.getMonth() === 5; // June is month index 5
  }).length;

  // Borrower Summary Cards KPI calculations
  const dynamicTotalB = borrowersList.length + 2447;
  const dynamicApprovedB = borrowersList.filter(b => b.status === 'active').length + 1686;
  const dynamicPendingB = borrowersList.filter(b => b.kycStatus === 'Pending').length + 339;
  const dynamicRejectedB = borrowersList.filter(b => b.kycStatus === 'Rejected').length + 419;
  const dynamicTotalLoan = (borrowersList.reduce((acc, curr) => acc + curr.loanAmount, 0) + 242000000) / 10000000; // in Cr
  const dynamicAvgCib = Math.round(borrowersList.reduce((acc, curr) => acc + curr.cibil, 0) / borrowersList.length) || 732;

  // Filtered and Sorted users list
  const filteredUsers = usersList
    .filter(u => {
      const matchQuery = 
        u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
        u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
        u.phone.toLowerCase().includes(userSearch.toLowerCase());
      
      const matchRole = userRoleFilter === 'all' || u.role === userRoleFilter;
      const matchStatus = userStatusFilter === 'all' || u.status === userStatusFilter;
      
      let matchDate = true;
      if (userDateFilter) {
        const userJoinedDate = new Date(u.joined).getTime();
        const filterDate = new Date(userDateFilter).getTime();
        matchDate = userJoinedDate >= filterDate;
      }
      
      return matchQuery && matchRole && matchStatus && matchDate;
    });

  const totalUserPages = Math.ceil(filteredUsers.length / usersPerPage);
  const paginatedUsers = filteredUsers.slice(
    (userCurrentPage - 1) * usersPerPage,
    userCurrentPage * usersPerPage
  );

  // Trigger page index correction if user list shrinks
  useEffect(() => {
    if (userCurrentPage > totalUserPages && totalUserPages > 0) {
      setUserCurrentPage(totalUserPages);
    }
  }, [filteredUsers.length, totalUserPages, userCurrentPage]);

  // ==================== BORROWERS FILTER LOGIC ====================
  const filteredBorrowers = borrowersList.filter(b => {
    const matchesSearch = 
      b.name.toLowerCase().includes(borrowerSearch.toLowerCase()) ||
      b.email.toLowerCase().includes(borrowerSearch.toLowerCase()) ||
      b.phone.toLowerCase().includes(borrowerSearch.toLowerCase()) ||
      b.id.toLowerCase().includes(borrowerSearch.toLowerCase()) ||
      (b.employer && b.employer.toLowerCase().includes(borrowerSearch.toLowerCase()));

    // CIBIL Category matches cibilStatus (Excellent, Good, Fair, Poor)
    const matchesCibil = borrowerCibilFilter === 'all' || b.cibilStatus.toLowerCase() === borrowerCibilFilter.toLowerCase();

    // Risk assessment matching (Low Risk, Medium Risk, High Risk)
    const matchesRisk = borrowerRiskFilter === 'all' || b.riskGrade.toLowerCase() === borrowerRiskFilter.toLowerCase();

    // Status matching
    const matchesStatus = borrowerStatusFilter === 'all' || b.status.toLowerCase() === borrowerStatusFilter.toLowerCase();

    // Employment matching
    const matchesEmployment = borrowerEmploymentFilter === 'all' || b.employment.toLowerCase() === borrowerEmploymentFilter.toLowerCase();

    // Income range matching
    let matchesIncome = true;
    if (borrowerIncomeFilter !== 'all') {
      const inc = b.income;
      if (borrowerIncomeFilter === 'under_50k') {
        matchesIncome = inc < 50000;
      } else if (borrowerIncomeFilter === '50k_100k') {
        matchesIncome = inc >= 50000 && inc <= 100000;
      } else if (borrowerIncomeFilter === '100k_150k') {
        matchesIncome = inc >= 100000 && inc <= 150000;
      } else if (borrowerIncomeFilter === 'over_150k') {
        matchesIncome = inc > 150000;
      }
    }

    return matchesSearch && matchesCibil && matchesRisk && matchesStatus && matchesEmployment && matchesIncome;
  });

  const totalBorrowerPages = Math.ceil(filteredBorrowers.length / borrowersPerPage);
  const paginatedBorrowers = filteredBorrowers.slice(
    (borrowerCurrentPage - 1) * borrowersPerPage,
    borrowerCurrentPage * borrowersPerPage
  );

  useEffect(() => {
    if (borrowerCurrentPage > totalBorrowerPages && totalBorrowerPages > 0) {
      setBorrowerCurrentPage(totalBorrowerPages);
    }
  }, [filteredBorrowers.length, totalBorrowerPages, borrowerCurrentPage]);

  // ==================== LENDERS FILTER LOGIC ====================
  const dynamicTotalL = lendersList.length + 23;
  const dynamicActiveL = lendersList.filter(l => l.status === 'active').length + 20;
  const dynamicPendingL = lendersList.filter(l => l.status === 'pending').length + 2;
  const dynamicSuspendedL = lendersList.filter(l => l.status === 'suspended').length + 1;
  const dynamicTotalFundedL = lendersList.reduce((acc, curr) => acc + curr.loansFunded, 0); // Total Cr
  const dynamicAvgRateL = (lendersList.reduce((acc, curr) => acc + curr.interestRate, 0) / lendersList.length) || 9.8;

  const filteredLenders = lendersList.filter(l => {
    const matchesSearch = 
      l.name.toLowerCase().includes(lenderSearch.toLowerCase()) ||
      l.licenseId.toLowerCase().includes(lenderSearch.toLowerCase()) ||
      l.contactPerson.toLowerCase().includes(lenderSearch.toLowerCase()) ||
      l.email.toLowerCase().includes(lenderSearch.toLowerCase());

    const matchesStatus = lenderStatusFilter === 'all' || l.status.toLowerCase() === lenderStatusFilter.toLowerCase();

    let matchesRate = true;
    if (lenderRateFilter !== 'all') {
      const rate = l.interestRate;
      if (lenderRateFilter === 'under_10') {
        matchesRate = rate < 10.0;
      } else if (lenderRateFilter === '10_11') {
        matchesRate = rate >= 10.0 && rate <= 11.0;
      } else if (lenderRateFilter === 'over_11') {
        matchesRate = rate > 11.0;
      }
    }

    let matchesCapacity = true;
    if (lenderCapacityFilter !== 'all') {
      const cap = l.availableFunds;
      if (lenderCapacityFilter === 'under_5') {
        matchesCapacity = cap < 5.0;
      } else if (lenderCapacityFilter === '5_10') {
        matchesCapacity = cap >= 5.0 && cap <= 10.0;
      } else if (lenderCapacityFilter === 'over_10') {
        matchesCapacity = cap > 10.0;
      }
    }

    let matchesSince = true;
    if (lenderSinceFilter !== 'all') {
      const year = l.partnerSince.split(' ').pop() || '';
      matchesSince = year === lenderSinceFilter;
    }

    const matchesState = lenderStateFilter === 'all' || l.state.toLowerCase() === lenderStateFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesRate && matchesCapacity && matchesSince && matchesState;
  });

  const totalLenderPages = Math.ceil(filteredLenders.length / lendersPerPage);
  const paginatedLenders = filteredLenders.slice(
    (lenderCurrentPage - 1) * lendersPerPage,
    lenderCurrentPage * lendersPerPage
  );

  useEffect(() => {
    if (lenderCurrentPage > totalLenderPages && totalLenderPages > 0) {
      setLenderCurrentPage(totalLenderPages);
    }
  }, [filteredLenders.length, totalLenderPages, lenderCurrentPage]);

  // ==================== LOANS FILTER LOGIC ====================
  const dynamicTotalLoans = loansList.length + 2451;
  const dynamicActiveLoans = loansList.filter(l => l.status === 'active').length + 1630;
  const dynamicPendingLoans = loansList.filter(l => l.status === 'pending').length + 323;
  const dynamicApprovedLoans = loansList.filter(l => l.status === 'approved').length + 1780;
  const dynamicClosedLoans = loansList.filter(l => l.status === 'closed').length + 420;
  const dynamicRejectedLoans = loansList.filter(l => l.status === 'rejected').length + 80;
  const dynamicTotalPortfolio = (loansList.reduce((acc, curr) => acc + curr.loanAmount, 0) / 10000000) + 173.8; // Cr

  const filteredLoans = loansList.filter(loan => {
    const matchesSearch = 
      loan.id.toLowerCase().includes(loanSearch.toLowerCase()) ||
      loan.borrower.toLowerCase().includes(loanSearch.toLowerCase()) ||
      loan.lender.toLowerCase().includes(loanSearch.toLowerCase()) ||
      loan.loanType.toLowerCase().includes(loanSearch.toLowerCase());

    const matchesLender = loanLenderFilter === 'all' || loan.lender.toLowerCase().includes(loanLenderFilter.toLowerCase());

    const matchesType = loanTypeFilter === 'all' || loan.loanType.toLowerCase() === loanTypeFilter.toLowerCase();

    const matchesStatus = loanStatusFilter === 'all' || loan.status.toLowerCase() === loanStatusFilter.toLowerCase();

    const matchesRisk = loanRiskFilter === 'all' || loan.aiRisk.toLowerCase() === loanRiskFilter.toLowerCase();

    let matchesAmount = true;
    if (loanAmountFilter !== 'all') {
      const amt = loan.loanAmount;
      if (loanAmountFilter === 'under_10') {
        matchesAmount = amt < 1000000;
      } else if (loanAmountFilter === '10_50') {
        matchesAmount = amt >= 1000000 && amt <= 5000000;
      } else if (loanAmountFilter === 'over_50') {
        matchesAmount = amt > 5000000;
      }
    }

    let matchesRate = true;
    if (loanRateFilter !== 'all') {
      const rate = loan.interestRate;
      if (loanRateFilter === 'under_10') {
        matchesRate = rate < 10.0;
      } else if (loanRateFilter === '10_11') {
        matchesRate = rate >= 10.0 && rate <= 11.0;
      } else if (loanRateFilter === 'over_11') {
        matchesRate = rate > 11.0;
      }
    }

    const matchesEmi = loanEmiFilter === 'all' || loan.emiStatus.toLowerCase() === loanEmiFilter.toLowerCase();

    let matchesTenure = true;
    if (loanTenureFilter !== 'all') {
      const ten = loan.tenure;
      if (loanTenureFilter === 'under_120') {
        matchesTenure = ten < 120;
      } else if (loanTenureFilter === '120_240') {
        matchesTenure = ten >= 120 && ten <= 240;
      } else if (loanTenureFilter === 'over_240') {
        matchesTenure = ten > 240;
      }
    }

    const matchesState = loanStateFilter === 'all' || loan.state.toLowerCase() === loanStateFilter.toLowerCase();

    return matchesSearch && matchesLender && matchesType && matchesStatus && matchesRisk && matchesAmount && matchesRate && matchesEmi && matchesTenure && matchesState;
  });

  const totalLoanPages = Math.ceil(filteredLoans.length / loansPerPage);
  const paginatedLoans = filteredLoans.slice(
    (loanCurrentPage - 1) * loansPerPage,
    loanCurrentPage * loansPerPage
  );

  useEffect(() => {
    if (loanCurrentPage > totalLoanPages && totalLoanPages > 0) {
      setLoanCurrentPage(totalLoanPages);
    }
  }, [filteredLoans.length, totalLoanPages, loanCurrentPage]);

  // ==================== REVENUE FILTER LOGIC & METRICS ====================
  const dynamicTotalRevenue = revenueList.reduce((acc, curr) => acc + curr.amount, 0) + 24280000 - 2315000;
  const dynamicTodayRevenue = revenueList.filter(r => r.date.includes('Jun')).reduce((acc, curr) => acc + curr.amount, 0) * 0.2 + 480250 - 450000;
  const dynamicMonthlyRevenue = revenueList.reduce((acc, curr) => acc + curr.amount, 0) + 2860450 - 2315000;
  const dynamicProcessingFees = revenueList.filter(r => r.type === 'Processing Fee').reduce((acc, curr) => acc + curr.amount, 0) + 112340000 - 265000;
  const dynamicCommissionEarned = revenueList.filter(r => r.type === 'Platform Commission').reduce((acc, curr) => acc + curr.amount, 0) + 13046000 - 2050000;
  const dynamicPendingRevenue = revenueList.filter(r => r.status === 'Pending').reduce((acc, curr) => acc + curr.amount, 0) + 1850000 - 835000;

  const filteredRevenue = revenueList.filter(r => {
    const matchesSearch = 
      r.id.toLowerCase().includes(revenueSearch.toLowerCase()) ||
      r.loanId.toLowerCase().includes(revenueSearch.toLowerCase()) ||
      r.borrower.toLowerCase().includes(revenueSearch.toLowerCase()) ||
      r.lender.toLowerCase().includes(revenueSearch.toLowerCase()) ||
      r.type.toLowerCase().includes(revenueSearch.toLowerCase());

    const matchesType = revenueTypeFilter === 'all' || r.type === revenueTypeFilter;
    const matchesLender = revenueLenderFilter === 'all' || r.lender.toLowerCase().includes(revenueLenderFilter.toLowerCase());
    const matchesStatus = revenueStatusFilter === 'all' || r.status === revenueStatusFilter;

    let matchesDate = true;
    if (revenueDateFilter !== 'all') {
      if (revenueDateFilter === 'may_2025') {
        matchesDate = r.date.includes('May') || r.date.includes('2025-05');
      } else if (revenueDateFilter === 'jun_2025') {
        matchesDate = r.date.includes('Jun') || r.date.includes('2025-06');
      }
    }

    const matchesLoanId = revenueLoanIdFilter === 'all' || r.loanId === revenueLoanIdFilter;
    const matchesBorrower = revenueBorrowerFilter === 'all' || r.borrower === revenueBorrowerFilter;

    let matchesAmount = true;
    if (revenueAmountFilter !== 'all') {
      const amt = r.amount;
      if (revenueAmountFilter === 'under_30k') {
        matchesAmount = amt < 30000;
      } else if (revenueAmountFilter === '30k_100k') {
        matchesAmount = amt >= 30000 && amt <= 100000;
      } else if (revenueAmountFilter === 'over_100k') {
        matchesAmount = amt > 100000;
      }
    }

    const matchesMethod = revenueMethodFilter === 'all' || r.paymentMethod === revenueMethodFilter;

    return matchesSearch && matchesType && matchesLender && matchesStatus && matchesDate && matchesLoanId && matchesBorrower && matchesAmount && matchesMethod;
  });

  const totalRevenuePages = Math.ceil(filteredRevenue.length / revenuePerPage);
  const paginatedRevenue = filteredRevenue.slice(
    (revenueCurrentPage - 1) * revenuePerPage,
    revenueCurrentPage * revenuePerPage
  );

  useEffect(() => {
    if (revenueCurrentPage > totalRevenuePages && totalRevenuePages > 0) {
      setRevenueCurrentPage(totalRevenuePages);
    }
  }, [filteredRevenue.length, totalRevenuePages, revenueCurrentPage]);
  // ==================== AUDIT LOGS FILTER LOGIC & PAGINATION ====================
  const filteredAudits = auditList.filter(log => {
    const matchesSearch = 
      log.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.user.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.ip.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.id.toLowerCase().includes(auditSearch.toLowerCase());
      
    const matchesRole = auditRoleFilter === 'all' || log.role === auditRoleFilter;
    const matchesModule = auditModuleFilter === 'all' || log.module === auditModuleFilter;
    const matchesAction = auditActionFilter === 'all' || log.action === auditActionFilter;
    
    let matchesDate = true;
    if (auditDateFilter) {
      matchesDate = log.time.toLowerCase().includes(auditDateFilter.toLowerCase());
    }
    
    return matchesSearch && matchesRole && matchesModule && matchesAction && matchesDate;
  });

  const totalAuditPages = Math.ceil(filteredAudits.length / auditPerPage);
  const paginatedAudits = filteredAudits.slice(
    (auditCurrentPage - 1) * auditPerPage,
    auditCurrentPage * auditPerPage
  );

  useEffect(() => {
    if (auditCurrentPage > totalAuditPages && totalAuditPages > 0) {
      setAuditCurrentPage(totalAuditPages);
    }
  }, [filteredAudits.length, totalAuditPages, auditCurrentPage]);

  const handleExportAuditsExcel = () => {
    const wb = XLSX.utils.book_new();
    const wsAudits = XLSX.utils.json_to_sheet(filteredAudits.map(a => ({
      ID: a.id,
      Timestamp: a.time,
      Action: a.action,
      Actor: a.user,
      Role: a.role,
      Module: a.module,
      'IP Address': a.ip,
      Status: a.status
    })));
    XLSX.utils.book_append_sheet(wb, wsAudits, 'Audit Logs');
    XLSX.writeFile(wb, 'Audit_Logs_Report.xlsx');
    setToastConfig({ message: '📊 Audit logs Excel report downloaded successfully!', type: 'success' });
  };

  const handleExportAuditsPDF = () => {
    setToastConfig({ message: '📄 Audit Logs PDF export initiated. PDF generated successfully.', type: 'success' });
  };
  // Actions for User registry
  const handleResetUserPassword = (user: any) => {
    setToastConfig({ 
      message: `🔑 Password reset link dispatched to ${user.email}.`, 
      type: 'success' 
    });

    const newLog = {
      id: String(Date.now()),
      action: `Dispatched password reset instructions to user ${user.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'User',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setUserConfirmModal({ isOpen: false, type: '', user: null, onConfirm: () => {} });
  };

  const handleDeleteUser = (id: string) => {
    const user = usersList.find(u => u.id === id);
    setUsersList(usersList.filter(u => u.id !== id));
    setToastConfig({ message: `🗑️ User "${user?.name}" permanently removed from registry.`, type: 'success' });
    
    const newLog = {
      id: String(Date.now()),
      action: `User Account DELETED: ${user?.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'User',
      time: 'Just now',
      status: 'error',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setUserConfirmModal({ isOpen: false, type: '', user: null, onConfirm: () => {} });
    setSelectedUserIds(selectedUserIds.filter(x => x !== id));
  };

  const handleToggleUserStatus = (id: string, current: string) => {
    const nextStatus = current === 'active' ? 'suspended' : 'active';
    setUsersList(usersList.map(u => u.id === id ? { ...u, status: nextStatus } : u));
    const user = usersList.find(u => u.id === id);
    setToastConfig({ 
      message: `Account status for "${user?.name}" set to ${nextStatus.toUpperCase()}.`, 
      type: 'success' 
    });

    const newLog = {
      id: String(Date.now()),
      action: `User account status for ${user?.name} toggled to ${nextStatus}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'User',
      time: 'Just now',
      status: nextStatus === 'active' ? 'success' : 'warning',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setUserConfirmModal({ isOpen: false, type: '', user: null, onConfirm: () => {} });
  };

  const handleBulkUserStatus = (nextStatus: 'active' | 'suspended') => {
    if (selectedUserIds.length === 0) return;
    setUsersList(usersList.map(u => selectedUserIds.includes(u.id) ? { ...u, status: nextStatus } : u));
    setToastConfig({ 
      message: `🎉 Selected ${selectedUserIds.length} user accounts ${nextStatus === 'active' ? 'activated' : 'suspended'} in bulk.`, 
      type: 'success' 
    });
    
    const newLog = {
      id: String(Date.now()),
      action: `Bulk ${nextStatus} operation on ${selectedUserIds.length} users`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'User',
      time: 'Just now',
      status: nextStatus === 'active' ? 'success' : 'warning',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setSelectedUserIds([]);
  };

  const handleEditUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser.name || !editingUser.email || !editingUser.phone) {
      setToastConfig({ message: '⚠️ Please fill out all required fields.', type: 'error' });
      return;
    }
    setUsersList(usersList.map(u => u.id === editingUser.id ? editingUser : u));
    setIsEditUserOpen(false);
    setToastConfig({ message: `🎉 Details for user "${editingUser.name}" updated successfully.`, type: 'success' });
    
    const newLog = {
      id: String(Date.now()),
      action: `Modified details for User ${editingUser.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'User',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
  };

  const handleExportUsersExcel = () => {
    try {
      const exportData = filteredUsers.map(u => ({
        'User ID': u.id,
        'Full Name': u.name,
        'Email': u.email,
        'Mobile Number': u.phone,
        'Role': u.role,
        'Registration Date': u.joined,
        'Last Login': u.lastLogin,
        'KYC Status': u.kycStatus,
        'Email Verification': u.emailVerified,
        'Phone Verification': u.phoneVerified,
        'Address': u.address,
        'Active Loans': u.activeLoansCount,
        'Total Loan Volume': u.totalLoanAmount,
        'Account Status': u.status
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Platform Users');
      XLSX.writeFile(wb, 'LoanBridge_Platform_Users.xlsx');
      setToastConfig({ message: '📊 Excel spreadsheet downloaded successfully.', type: 'success' });
    } catch (err) {
      console.error(err);
      setToastConfig({ message: '❌ Excel export failed.', type: 'error' });
    }
  };

  const handleImportUsersExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        if (data.length === 0) {
          setToastConfig({ message: '⚠️ Selected Excel file is empty.', type: 'error' });
          return;
        }

        const newUsers = data.map((row: any, index) => {
          return {
            id: row['User ID'] || `USR-IMP-${Math.floor(1000 + Math.random() * 9000)}`,
            name: row['Full Name'] || row['Name'] || `Imported User ${index + 1}`,
            email: row['Email'] || `imported_${index}@example.com`,
            phone: row['Mobile Number'] || row['Phone'] || '+91 99999 00000',
            role: String(row['Role'] || 'borrower').toLowerCase(),
            status: String(row['Account Status'] || row['Status'] || 'active').toLowerCase(),
            joined: row['Registration Date'] || row['Joined'] || new Date().toISOString().split('T')[0],
            lastLogin: row['Last Login'] || 'Never logged in',
            kycStatus: row['KYC Status'] || 'Pending',
            emailVerified: row['Email Verification'] || 'Verified',
            phoneVerified: row['Phone Verification'] || 'Pending',
            address: row['Address'] || 'Not specified',
            activeLoansCount: parseInt(row['Active Loans']) || 0,
            totalLoanAmount: row['Total Loan Volume'] || '₹0',
            photo: '',
            activityLog: [
              { action: 'Account imported via Excel', time: new Date().toLocaleString() }
            ]
          };
        });

        setUsersList([...newUsers, ...usersList]);
        setToastConfig({ message: `🎉 Successfully imported ${newUsers.length} users from Excel.`, type: 'success' });
      } catch (err) {
        console.error(err);
        setToastConfig({ message: '❌ Failed to parse Excel sheet. Ensure headers match.', type: 'error' });
      }
    };
    reader.readAsBinaryString(file);
    e.target.value = '';
  };

  const triggerUserConfirmation = (type: 'suspend' | 'activate' | 'delete' | 'resetPassword', user: any, onConfirm: () => void) => {
    setUserConfirmModal({
      isOpen: true,
      type,
      user,
      onConfirm
    });
  };

  const handleViewUserDetails = (user: any) => {
    setSelectedUserDetails(user);
    setIsUserDetailsOpen(true);
  };

  const handleEditUserTrigger = (user: any) => {
    setEditingUser({ ...user });
    setIsEditUserOpen(true);
  };

  // ==================== BORROWER HANDLER FUNCTIONS ====================
  const handleAddBorrowerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBorrowerForm.name || !newBorrowerForm.email || !newBorrowerForm.phone) {
      setToastConfig({ message: '⚠️ Please fill out all required fields.', type: 'error' });
      return;
    }
    
    // auto-calculate CIBIL status and Risk Grade/Score for demo
    const score = Number(newBorrowerForm.cibil) || 700;
    let cStatus = 'Good';
    let rGrade = 'Medium Risk';
    let rScore = '45/100';
    if (score >= 750) {
      cStatus = 'Excellent';
      rGrade = 'Low Risk';
      rScore = `${Math.floor(10 + Math.random() * 10)}/100`;
    } else if (score >= 700) {
      cStatus = 'Good';
      rGrade = 'Low Risk';
      rScore = `${Math.floor(20 + Math.random() * 15)}/100`;
    } else if (score >= 600) {
      cStatus = 'Fair';
      rGrade = 'Medium Risk';
      rScore = `${Math.floor(40 + Math.random() * 20)}/100`;
    } else {
      cStatus = 'Poor';
      rGrade = 'High Risk';
      rScore = `${Math.floor(65 + Math.random() * 25)}/100`;
    }

    const newBorrower = {
      id: `LB-${Math.floor(10005 + Math.random() * 90000)}`,
      name: newBorrowerForm.name,
      email: newBorrowerForm.email,
      phone: newBorrowerForm.phone,
      cibil: score,
      cibilStatus: cStatus,
      riskGrade: rGrade,
      riskScore: rScore,
      kycStatus: 'Pending',
      employment: newBorrowerForm.employment,
      employer: newBorrowerForm.employer || 'Not Specified',
      income: Number(newBorrowerForm.income) || 0,
      loanAmount: Number(newBorrowerForm.loanAmount) || 0,
      activeLoansCount: 0,
      status: 'pending',
      photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', // placeholder
      address: newBorrowerForm.address || 'Not specified',
      joined: new Date().toISOString().split('T')[0],
      lastLogin: 'Never logged in'
    };

    setBorrowersList([newBorrower, ...borrowersList]);
    setIsAddBorrowerOpen(false);
    setNewBorrowerForm({
      name: '',
      email: '',
      phone: '',
      cibil: 700,
      employment: 'Salaried',
      employer: '',
      income: 80000,
      loanAmount: 1000000,
      address: ''
    });
    setToastConfig({ message: `🎉 Borrower "${newBorrower.name}" registered successfully.`, type: 'success' });
    
    const newLog = {
      id: String(Date.now()),
      action: `Created Borrower ${newBorrower.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Borrower',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
  };

  const handleEditBorrowerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBorrower.name || !editingBorrower.email || !editingBorrower.phone) {
      setToastConfig({ message: '⚠️ Please fill out all required fields.', type: 'error' });
      return;
    }
    
    // Recalculate CIBIL status / Risk grade based on updated score
    const score = Number(editingBorrower.cibil) || 700;
    let cStatus = 'Good';
    let rGrade = 'Medium Risk';
    if (score >= 750) {
      cStatus = 'Excellent';
      rGrade = 'Low Risk';
    } else if (score >= 700) {
      cStatus = 'Good';
      rGrade = 'Low Risk';
    } else if (score >= 600) {
      cStatus = 'Fair';
      rGrade = 'Medium Risk';
    } else {
      cStatus = 'Poor';
      rGrade = 'High Risk';
    }
    const updatedBorrower = {
      ...editingBorrower,
      cibil: score,
      cibilStatus: cStatus,
      riskGrade: rGrade
    };

    setBorrowersList(borrowersList.map(b => b.id === updatedBorrower.id ? updatedBorrower : b));
    setIsEditBorrowerOpen(false);
    setToastConfig({ message: `🎉 Borrower "${updatedBorrower.name}" updated successfully.`, type: 'success' });

    const newLog = {
      id: String(Date.now()),
      action: `Modified Borrower ${updatedBorrower.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Borrower',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
  };

  const handleDeleteBorrower = (id: string) => {
    const b = borrowersList.find(borrower => borrower.id === id);
    if (!b) return;
    setBorrowersList(borrowersList.filter(borrower => borrower.id !== id));
    setToastConfig({ message: `🗑️ Borrower "${b.name}" deleted successfully.`, type: 'success' });
    
    const newLog = {
      id: String(Date.now()),
      action: `Deleted Borrower ${b.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Borrower',
      time: 'Just now',
      status: 'error',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setBorrowerConfirmModal({ isOpen: false, type: '', borrower: null, onConfirm: () => {} });
    setSelectedBorrowerIds(selectedBorrowerIds.filter(x => x !== id));
  };

  const handleToggleBorrowerStatus = (id: string, nextStatus: 'active' | 'suspended') => {
    const b = borrowersList.find(borrower => borrower.id === id);
    if (!b) return;
    
    setBorrowersList(borrowersList.map(borrower => 
      borrower.id === id ? { ...borrower, status: nextStatus } : borrower
    ));
    
    setToastConfig({ 
      message: `🎉 Borrower "${b.name}" status updated to ${nextStatus}.`, 
      type: 'success' 
    });

    const newLog = {
      id: String(Date.now()),
      action: `Updated Borrower ${b.name} status to ${nextStatus}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Borrower',
      time: 'Just now',
      status: nextStatus === 'active' ? 'success' : 'warning',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setBorrowerConfirmModal({ isOpen: false, type: '', borrower: null, onConfirm: () => {} });
  };

  const handleBulkBorrowerStatus = (nextStatus: 'active' | 'suspended') => {
    if (selectedBorrowerIds.length === 0) {
      setToastConfig({ message: '⚠️ No borrowers selected for bulk update.', type: 'error' });
      return;
    }
    
    setBorrowersList(borrowersList.map(b => 
      selectedBorrowerIds.includes(b.id) ? { ...b, status: nextStatus } : b
    ));
    
    setToastConfig({ 
      message: `🎉 Selected ${selectedBorrowerIds.length} borrower accounts ${nextStatus === 'active' ? 'activated' : 'suspended'} in bulk.`, 
      type: 'success' 
    });
    
    const newLog = {
      id: String(Date.now()),
      action: `Bulk ${nextStatus} operation on ${selectedBorrowerIds.length} borrowers`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Borrower',
      time: 'Just now',
      status: nextStatus === 'active' ? 'success' : 'warning',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setSelectedBorrowerIds([]);
  };

  const handleExportBorrowersExcel = () => {
    try {
      const exportData = filteredBorrowers.map(b => ({
        'Borrower ID': b.id,
        'Full Name': b.name,
        'Email': b.email,
        'Mobile Number': b.phone,
        'CIBIL Score': b.cibil,
        'CIBIL Category': b.cibilStatus,
        'Risk Rating': b.riskScore,
        'Risk Grade': b.riskGrade,
        'KYC Status': b.kycStatus,
        'Employment': b.employment,
        'Employer': b.employer,
        'Monthly Income': b.income,
        'Loan Requested': b.loanAmount,
        'Active Loans': b.activeLoansCount,
        'Address': b.address,
        'Joined Date': b.joined,
        'Last Login': b.lastLogin,
        'Account Status': b.status
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Borrowers');
      XLSX.writeFile(wb, 'LoanBridge_Borrowers.xlsx');
      setToastConfig({ message: '📊 Borrowers Excel spreadsheet downloaded successfully.', type: 'success' });
    } catch (err) {
      console.error(err);
      setToastConfig({ message: '❌ Excel export failed.', type: 'error' });
    }
  };

  const handleImportBorrowersExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        if (data.length === 0) {
          setToastConfig({ message: '⚠️ Selected Excel file is empty.', type: 'error' });
          return;
        }

        const newBorrowers = data.map((row: any, index) => {
          const score = parseInt(row['CIBIL Score']) || 700;
          let cStatus = row['CIBIL Category'] || 'Good';
          let rGrade = row['Risk Grade'] || 'Low Risk';
          let rScore = row['Risk Rating'] || '20/100';

          return {
            id: row['Borrower ID'] || `LB-IMP-${Math.floor(1000 + Math.random() * 9000)}`,
            name: row['Full Name'] || row['Name'] || `Imported Borrower ${index + 1}`,
            email: row['Email'] || `imported_b_${index}@example.com`,
            phone: row['Mobile Number'] || row['Phone'] || '+91 99999 00000',
            cibil: score,
            cibilStatus: cStatus,
            riskGrade: rGrade,
            riskScore: rScore,
            kycStatus: row['KYC Status'] || 'Pending',
            employment: row['Employment'] || 'Salaried',
            employer: row['Employer'] || 'Company',
            income: parseInt(row['Monthly Income']) || 50000,
            loanAmount: parseInt(row['Loan Requested']) || 500000,
            activeLoansCount: parseInt(row['Active Loans']) || 0,
            address: row['Address'] || 'Not specified',
            joined: row['Joined Date'] || row['Joined'] || new Date().toISOString().split('T')[0],
            lastLogin: row['Last Login'] || 'Never logged in',
            status: String(row['Account Status'] || row['Status'] || 'active').toLowerCase(),
            photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
          };
        });

        setBorrowersList([...newBorrowers, ...borrowersList]);
        setToastConfig({ message: `🎉 Successfully imported ${newBorrowers.length} borrowers from Excel.`, type: 'success' });
      } catch (err) {
        console.error(err);
        setToastConfig({ message: '❌ Failed to parse Excel sheet. Ensure headers match.', type: 'error' });
      }
    };
    reader.readAsBinaryString(file);
    e.target.value = '';
  };

  const triggerBorrowerConfirmation = (type: 'suspend' | 'activate' | 'delete', borrower: any, onConfirm: () => void) => {
    setBorrowerConfirmModal({
      isOpen: true,
      type,
      borrower,
      onConfirm
    });
  };

  const handleViewBorrowerDetails = (borrower: any) => {
    setSelectedBorrowerDetails(borrower);
    setIsBorrowerDetailsOpen(true);
  };

  const handleEditBorrowerTrigger = (borrower: any) => {
    setEditingBorrower({ ...borrower });
    setIsEditBorrowerOpen(true);
  };

  // ==================== LENDER HANDLER FUNCTIONS ====================
  const handleAddLenderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLenderForm.name || !newLenderForm.licenseId || !newLenderForm.contactPerson || !newLenderForm.email || !newLenderForm.phone) {
      setToastConfig({ message: '⚠️ Please fill out all required fields.', type: 'error' });
      return;
    }

    const addedLender = {
      id: `LND-${Math.floor(10006 + Math.random() * 90000)}`,
      name: newLenderForm.name,
      licenseId: newLenderForm.licenseId,
      contactPerson: newLenderForm.contactPerson,
      phone: newLenderForm.phone,
      email: newLenderForm.email,
      interestRate: Number(newLenderForm.interestRate) || 10.0,
      availableFunds: Number(newLenderForm.availableFunds) || 5.0,
      loansFunded: 0,
      approvalRate: 85, // default
      recoveryRate: 98.0, // default
      status: newLenderForm.status,
      partnerSince: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      state: newLenderForm.state || 'Maharashtra',
      photo: 'https://images.unsplash.com/photo-1549813069-f95e44d7f498?w=150'
    };

    setLendersList([addedLender, ...lendersList]);
    setIsAddLenderOpen(false);
    setNewLenderForm({
      name: '',
      licenseId: '',
      contactPerson: '',
      phone: '',
      email: '',
      interestRate: 10.0,
      availableFunds: 5.0,
      loansFunded: 0,
      status: 'pending',
      state: 'Maharashtra'
    });
    setToastConfig({ message: `🎉 Lender "${addedLender.name}" onboarded successfully.`, type: 'success' });

    const newLog = {
      id: String(Date.now()),
      action: `Onboarded Lender ${addedLender.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Lender',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
  };

  const handleEditLenderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLender.name || !editingLender.contactPerson || !editingLender.email || !editingLender.phone) {
      setToastConfig({ message: '⚠️ Please fill out all required fields.', type: 'error' });
      return;
    }

    setLendersList(lendersList.map(l => l.id === editingLender.id ? editingLender : l));
    setIsEditLenderOpen(false);
    setToastConfig({ message: `🎉 Lender details for "${editingLender.name}" updated.`, type: 'success' });

    const newLog = {
      id: String(Date.now()),
      action: `Modified Lender details for ${editingLender.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Lender',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
  };

  const handleDeleteLender = (id: string) => {
    const l = lendersList.find(lender => lender.id === id);
    if (!l) return;
    setLendersList(lendersList.filter(lender => lender.id !== id));
    setToastConfig({ message: `🗑️ Lender "${l.name}" removed from registry.`, type: 'success' });

    const newLog = {
      id: String(Date.now()),
      action: `Deleted Lender ${l.name}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Lender',
      time: 'Just now',
      status: 'error',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setLenderConfirmModal({ isOpen: false, type: '', lender: null, onConfirm: () => {} });
    setSelectedLenderIds(selectedLenderIds.filter(x => x !== id));
  };

  const handleToggleLenderStatus = (id: string, nextStatus: 'active' | 'suspended') => {
    const l = lendersList.find(lender => lender.id === id);
    if (!l) return;

    setLendersList(lendersList.map(lender =>
      lender.id === id ? { ...lender, status: nextStatus } : lender
    ));

    setToastConfig({
      message: `🎉 Lender "${l.name}" account set to ${nextStatus}.`,
      type: 'success'
    });

    const newLog = {
      id: String(Date.now()),
      action: `Updated status of Lender ${l.name} to ${nextStatus}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Lender',
      time: 'Just now',
      status: nextStatus === 'active' ? 'success' : 'warning',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setLenderConfirmModal({ isOpen: false, type: '', lender: null, onConfirm: () => {} });
  };

  const handleBulkLenderStatus = (nextStatus: 'active' | 'suspended') => {
    if (selectedLenderIds.length === 0) {
      setToastConfig({ message: '⚠️ No lenders selected.', type: 'error' });
      return;
    }

    setLendersList(lendersList.map(l =>
      selectedLenderIds.includes(l.id) ? { ...l, status: nextStatus } : l
    ));

    setToastConfig({
      message: `🎉 Status for ${selectedLenderIds.length} lenders set to ${nextStatus} in bulk.`,
      type: 'success'
    });

    const newLog = {
      id: String(Date.now()),
      action: `Bulk status update (${nextStatus}) on ${selectedLenderIds.length} lenders`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Lender',
      time: 'Just now',
      status: nextStatus === 'active' ? 'success' : 'warning',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setSelectedLenderIds([]);
  };

  const handleExportLendersExcel = () => {
    try {
      const exportData = filteredLenders.map(l => ({
        'Lender ID': l.id,
        'Organization': l.name,
        'RBI License ID': l.licenseId,
        'Contact Person': l.contactPerson,
        'Mobile Number': l.phone,
        'Email Address': l.email,
        'Configured Rate (%)': l.interestRate,
        'Available Funds (Cr)': l.availableFunds,
        'Loans Funded (Cr)': l.loansFunded,
        'Approval Rate (%)': l.approvalRate,
        'Recovery Rate (%)': l.recoveryRate,
        'Partner Since': l.partnerSince,
        'Base State': l.state,
        'Account Status': l.status
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Lenders');
      XLSX.writeFile(wb, 'LoanBridge_Lenders.xlsx');
      setToastConfig({ message: '📊 Lenders Excel sheet exported successfully.', type: 'success' });
    } catch (err) {
      console.error(err);
      setToastConfig({ message: '❌ Excel export failed.', type: 'error' });
    }
  };

  const handleImportLendersExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        if (data.length === 0) {
          setToastConfig({ message: '⚠️ Selected Excel file is empty.', type: 'error' });
          return;
        }

        const newLenders = data.map((row: any, index) => {
          return {
            id: row['Lender ID'] || `LND-IMP-${Math.floor(1000 + Math.random() * 9000)}`,
            name: row['Organization'] || row['Name'] || `Imported Lender ${index + 1}`,
            licenseId: row['RBI License ID'] || 'RBI-N-00.00000',
            contactPerson: row['Contact Person'] || 'Manager',
            phone: row['Mobile Number'] || row['Phone'] || '+91 99999 88888',
            email: row['Email Address'] || row['Email'] || `imported_l_${index}@example.com`,
            interestRate: parseFloat(row['Configured Rate (%)']) || 10.0,
            availableFunds: parseFloat(row['Available Funds (Cr)']) || 5.0,
            loansFunded: parseFloat(row['Loans Funded (Cr)']) || 0,
            approvalRate: parseInt(row['Approval Rate (%)']) || 80,
            recoveryRate: parseFloat(row['Recovery Rate (%)']) || 95.0,
            partnerSince: row['Partner Since'] || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            state: row['Base State'] || 'Maharashtra',
            status: String(row['Account Status'] || row['Status'] || 'active').toLowerCase(),
            photo: 'https://images.unsplash.com/photo-1549813069-f95e44d7f498?w=150',
          };
        });

        setLendersList([...newLenders, ...lendersList]);
        setToastConfig({ message: `🎉 Successfully imported ${newLenders.length} lenders from Excel.`, type: 'success' });
      } catch (err) {
        console.error(err);
        setToastConfig({ message: '❌ Failed to parse Excel sheet.', type: 'error' });
      }
    };
    reader.readAsBinaryString(file);
    e.target.value = '';
  };

  const triggerLenderConfirmation = (type: 'suspend' | 'activate' | 'delete', lender: any, onConfirm: () => void) => {
    setLenderConfirmModal({
      isOpen: true,
      type,
      lender,
      onConfirm
    });
  };

  const handleViewLenderDetails = (lender: any) => {
    setSelectedLenderDetails(lender);
    setIsLenderDetailsOpen(true);
  };

  const handleEditLenderTrigger = (lender: any) => {
    setEditingLender({ ...lender });
    setIsEditLenderOpen(true);
  };

  // ==================== LOANS HANDLER FUNCTIONS ====================
  const handleAddLoanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLoanForm.borrower || !newLoanForm.loanAmount) {
      setToastConfig({ message: '⚠️ Please fill out all required fields.', type: 'error' });
      return;
    }

    const addedLoan = {
      id: `LBL0000${Math.floor(61 + Math.random() * 90)}`,
      borrower: newLoanForm.borrower,
      borrowerCibil: Number(newLoanForm.borrowerCibil) || 700,
      borrowerPhoto: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      lender: newLoanForm.lender,
      lenderLogo: 'https://images.unsplash.com/photo-1549813069-f95e44d7f498?w=150',
      loanType: newLoanForm.loanType,
      loanAmount: Number(newLoanForm.loanAmount),
      approvedAmount: Number(newLoanForm.approvedAmount) || Number(newLoanForm.loanAmount),
      interestRate: Number(newLoanForm.interestRate) || 10.0,
      emi: Number(newLoanForm.emi) || 15000,
      tenure: Number(newLoanForm.tenure) || 180,
      outstanding: Number(newLoanForm.outstanding) || Number(newLoanForm.loanAmount),
      dueDate: newLoanForm.dueDate || '25 Jun 2024',
      disbursementDate: newLoanForm.disbursementDate || '12 May 2024',
      aiRisk: newLoanForm.aiRisk || 'Low',
      status: newLoanForm.status || 'active',
      state: newLoanForm.state || 'Maharashtra',
      emiStatus: newLoanForm.emiStatus || 'Paid'
    };

    setLoansList([addedLoan, ...loansList]);
    setIsAddLoanOpen(false);
    setNewLoanForm({
      borrower: '',
      borrowerCibil: 700,
      lender: 'SBI Capital Finance',
      loanType: 'Home Loan',
      loanAmount: 1000000,
      approvedAmount: 1000000,
      interestRate: 10.0,
      emi: 15000,
      tenure: 180,
      outstanding: 1000000,
      dueDate: '25 Jun 2024',
      disbursementDate: '12 May 2024',
      aiRisk: 'Low',
      status: 'active',
      state: 'Maharashtra',
      emiStatus: 'Paid'
    });
    setToastConfig({ message: `🎉 Loan portfolio "${addedLoan.id}" registered successfully.`, type: 'success' });

    const newLog = {
      id: String(Date.now()),
      action: `Onboarded Loan Portfolio ${addedLoan.id} for ${addedLoan.borrower}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Loan',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
  };

  const handleEditLoanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLoan.borrower || !editingLoan.loanAmount) {
      setToastConfig({ message: '⚠️ Please fill out all required fields.', type: 'error' });
      return;
    }

    setLoansList(loansList.map(l => l.id === editingLoan.id ? editingLoan : l));
    setIsEditLoanOpen(false);
    setToastConfig({ message: `🎉 Loan details for "${editingLoan.id}" updated.`, type: 'success' });

    const newLog = {
      id: String(Date.now()),
      action: `Modified Loan portfolio details for ${editingLoan.id}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Loan',
      time: 'Just now',
      status: 'success',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
  };

  const handleDeleteLoan = (id: string) => {
    const l = loansList.find(loan => loan.id === id);
    if (!l) return;
    setLoansList(loansList.filter(loan => loan.id !== id));
    setToastConfig({ message: `🗑️ Loan "${l.id}" removed from global registry.`, type: 'success' });

    const newLog = {
      id: String(Date.now()),
      action: `Deleted Loan Portfolio ${l.id}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Loan',
      time: 'Just now',
      status: 'error',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setLoanConfirmModal({ isOpen: false, type: '', loan: null, onConfirm: () => {} });
    setSelectedLoanIds(selectedLoanIds.filter(x => x !== id));
  };

  const handleToggleLoanStatus = (id: string, nextStatus: 'active' | 'closed' | 'rejected') => {
    const l = loansList.find(loan => loan.id === id);
    if (!l) return;

    setLoansList(loansList.map(loan =>
      loan.id === id ? { ...loan, status: nextStatus, outstanding: nextStatus === 'closed' ? 0 : loan.outstanding } : loan
    ));

    setToastConfig({
      message: `🎉 Loan portfolio "${l.id}" account status set to ${nextStatus}.`,
      type: 'success'
    });

    const newLog = {
      id: String(Date.now()),
      action: `Updated status of Loan Portfolio ${l.id} to ${nextStatus}`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Loan',
      time: 'Just now',
      status: nextStatus === 'active' ? 'success' : 'warning',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setLoanConfirmModal({ isOpen: false, type: '', loan: null, onConfirm: () => {} });
  };

  const handleBulkLoanStatus = (nextStatus: 'active' | 'closed') => {
    if (selectedLoanIds.length === 0) {
      setToastConfig({ message: '⚠️ No loans selected.', type: 'error' });
      return;
    }

    setLoansList(loansList.map(l =>
      selectedLoanIds.includes(l.id) ? { ...l, status: nextStatus, outstanding: nextStatus === 'closed' ? 0 : l.outstanding } : l
    ));

    setToastConfig({
      message: `🎉 Status for ${selectedLoanIds.length} loan portfolios set to ${nextStatus} in bulk.`,
      type: 'success'
    });

    const newLog = {
      id: String(Date.now()),
      action: `Bulk status update (${nextStatus}) on ${selectedLoanIds.length} loans`,
      user: 'Super Admin',
      role: 'Super Admin',
      module: 'Loan',
      time: 'Just now',
      status: nextStatus === 'active' ? 'success' : 'warning',
      ip: '10.0.0.15'
    };
    setAuditList([newLog, ...auditList]);
    setSelectedLoanIds([]);
  };

  const handleExportLoansExcel = () => {
    try {
      const exportData = filteredLoans.map(l => ({
        'Loan ID': l.id,
        'Borrower': l.borrower,
        'CIBIL Score': l.borrowerCibil,
        'Lender': l.lender,
        'Loan Type': l.loanType,
        'Requested Amount (₹)': l.loanAmount,
        'Approved Amount (₹)': l.approvedAmount,
        'Interest Rate (%)': l.interestRate,
        'Monthly EMI (₹)': l.emi,
        'Tenure (Months)': l.tenure,
        'Outstanding (₹)': l.outstanding,
        'Next Due Date': l.dueDate,
        'Disbursement Date': l.disbursementDate,
        'Risk Tier Tier': l.aiRisk,
        'Base State': l.state,
        'EMI Payment Status': l.emiStatus,
        'Account Status': l.status
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'LoanBook');
      XLSX.writeFile(wb, 'LoanBridge_GlobalLoanBook.xlsx');
      setToastConfig({ message: '📊 Global Loan Book Excel sheet exported successfully.', type: 'success' });
    } catch (err) {
      console.error(err);
      setToastConfig({ message: '❌ Excel export failed.', type: 'error' });
    }
  };

  const triggerLoanConfirmation = (type: 'suspend' | 'activate' | 'delete' | 'close', loan: any, onConfirm: () => void) => {
    setLoanConfirmModal({
      isOpen: true,
      type: type === 'suspend' ? 'suspend' : type === 'activate' ? 'activate' : type === 'delete' ? 'delete' : 'close',
      loan,
      onConfirm
    });
  };

  const handleViewLoanDetails = (loan: any) => {
    setSelectedLoanDetails(loan);
    setIsLoanDetailsOpen(true);
  };

  const handleEditLoanTrigger = (loan: any) => {
    setEditingLoan({ ...loan });
    setIsEditLoanOpen(true);
  };

  const handleExportRevenueExcel = () => {
    try {
      const exportData = filteredRevenue.map(r => ({
        'Transaction ID': r.id,
        'Loan ID': r.loanId,
        'Borrower': r.borrower,
        'Lender': r.lender,
        'Revenue Type': r.type,
        'Amount (₹)': r.amount,
        'GST (18%)(₹)': r.gst,
        'Net Revenue (₹)': r.netRevenue,
        'Payment Method': r.paymentMethod,
        'Date': r.date,
        'Status': r.status
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'RevenueBook');
      XLSX.writeFile(wb, 'LoanBridge_GlobalRevenueBook.xlsx');
      setToastConfig({ message: '📊 Global Revenue Book Excel sheet exported successfully.', type: 'success' });
    } catch (err) {
      console.error(err);
      setToastConfig({ message: '❌ Excel export failed.', type: 'error' });
    }
  };

  const handleExportRevenuePDF = () => {
    setToastConfig({ message: '📄 Revenue Ledger PDF export initiated. PDF generated successfully.', type: 'success' });
  };

  const handleViewRevenueDetails = (rev: any) => {
    setSelectedRevenueDetails(rev);
    setIsRevenueDetailsOpen(true);
  };

  const handleViewInvoice = (rev: any) => {
    setSelectedInvoiceDetails(rev);
    setIsInvoiceOpen(true);
  };

  return (
    <DashboardLayout role="super-admin">
      <div className="space-y-6">
        {/* Toast */}
        {toastConfig && (
          <div className={`fixed bottom-6 right-6 z-50 glass-card p-4 rounded-2xl flex items-center gap-3 animate-slide-up shadow-2xl ${
            toastConfig.type === 'success' ? 'bg-emerald-500/15 border-emerald-500/30' : 'bg-rose-500/15 border-rose-500/30'
          }`}>
            {toastConfig.type === 'success' ? (
              <CheckCircle2 size={20} className="text-emerald-400" />
            ) : (
              <AlertTriangle size={20} className="text-rose-400" />
            )}
            <p className="text-xs font-semibold text-white">{toastConfig.message}</p>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-white capitalize" style={{ fontFamily: 'Outfit' }}>
              {activeTab === 'dashboard' ? 'Super Admin Dashboard' : `${activeTab.replace('-', ' ')} Control`}
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              {activeTab === 'dashboard' && 'Platform overview & system monitoring'}
              {activeTab === 'admins' && 'Manage high-level administrators and staff roles'}
              {activeTab === 'users' && 'Search and directory of all registered platform accounts'}
              {activeTab === 'borrowers' && 'Track credit status, incomes, and loan applications'}
              {activeTab === 'lenders' && 'Review funding configurations and lender accounts'}
              {activeTab === 'loans' && 'Platform-wide active, approved, and pending portfolios'}
              {activeTab === 'revenue' && 'Processing fees log and lender commission adjustments'}
              {activeTab === 'analytics' && 'Dynamic statistics, default indicators, and growth charts'}
              {activeTab === 'audit-logs' && 'Immutable system log records and admin tracing'}
              {activeTab === 'settings' && 'Configure automatic AI assessment models and parameters'}
              {activeTab === 'profile' && 'View your administrator account and credentials'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
              <Activity size={13} className="text-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-semibold">All Systems Operational</span>
            </div>
            {activeTab === 'admins' && (
              <button onClick={() => setIsAdminModalOpen(true)} className="btn-primary text-sm px-4 py-2 flex items-center gap-1.5"><Plus size={15} /> Add Admin</button>
            )}
            {activeTab === 'borrowers' && (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsAddBorrowerOpen(true)} 
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-indigo-400 hover:text-white border border-indigo-500/30 bg-indigo-500/15 hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                >
                  <Plus size={14} /> Add Borrower
                </button>
                <button 
                  onClick={handleExportBorrowersExcel}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white border border-slate-800 bg-white/5 hover:bg-white/10 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={14} /> Export
                </button>
              </div>
            )}
            {activeTab === 'lenders' && (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsAddLenderOpen(true)} 
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-indigo-400 hover:text-white border border-indigo-500/30 bg-indigo-500/15 hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                >
                  <Plus size={14} /> Add Lender
                </button>
                <button 
                  onClick={handleExportLendersExcel}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white border border-slate-800 bg-white/5 hover:bg-white/10 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={14} /> Export
                </button>
              </div>
            )}
            {activeTab === 'loans' && (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsAddLoanOpen(true)} 
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-indigo-400 hover:text-white border border-indigo-500/30 bg-indigo-500/15 hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                >
                  <Plus size={14} /> Add Loan
                </button>
                <button 
                  onClick={handleExportLoansExcel}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white border border-slate-800 bg-white/5 hover:bg-white/10 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={14} /> Export
                </button>
              </div>
            )}
            {activeTab === 'dashboard' && (
              <button onClick={handleGenerateExcelReport} className="btn-primary text-sm px-4 py-2 animate-pulse hover:animate-none">Generate Report</button>
            )}
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {STATS.map(({ label, value, change, trend, icon: Icon, color, glow, tab }) => (
                <div 
                  key={label} 
                  onClick={() => router.push(`/super-admin/dashboard?tab=${tab}`)}
                  className="stat-card group cursor-pointer hover:scale-[1.02] hover:border-indigo-500/40 active:scale-[0.99] transition-all duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center transition-all duration-300 group-hover:scale-110`} style={{ boxShadow: `0 0 15px ${glow}` }}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
                      <ArrowUpRight size={12} />{change}
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-white mt-2" style={{ fontFamily: 'Outfit' }}>{value}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-3 gap-5">
              {/* Loan Trend */}
              <div className="glass-card p-5 lg:col-span-2">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-white font-bold">Loan Applications Trend</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Monthly applications vs approvals vs disbursements</p>
                  </div>
                  <select className="form-select text-xs px-3 py-1.5">
                    <option>2025</option><option>2024</option>
                  </select>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={LOAN_TREND}>
                    <defs>
                      <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                      <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.08)" />
                    <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="applications" name="Applications" stroke="#6366f1" fill="url(#colorApps)" strokeWidth={2} />
                    <Area type="monotone" dataKey="approved" name="Approved" stroke="#10b981" fill="url(#colorApproved)" strokeWidth={2} />
                    <Area type="monotone" dataKey="disbursed" name="Disbursed" stroke="#0ea5e9" fill="none" strokeWidth={2} strokeDasharray="4 4" />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="flex gap-5 mt-3">
                  {[['Applications','#6366f1'],['Approved','#10b981'],['Disbursed','#0ea5e9']].map(([l,c])=>(
                    <div key={l} className="flex items-center gap-1.5 text-xs text-slate-500">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />{l}
                    </div>
                  ))}
                </div>
              </div>

              {/* Loan Status Pie */}
              <div className="glass-card p-5 animate-fade-in">
                <h3 className="text-white font-bold mb-1">Loan Status Split</h3>
                <p className="text-xs text-slate-500 mb-4">Current portfolio distribution</p>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={LOAN_STATUS_PIE} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                      {LOAN_STATUS_PIE.map(({ color }, i) => <Cell key={i} fill={color} />)}
                    </Pie>
                    <Tooltip formatter={(v: any) => [v?.toLocaleString() || '', '']} contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-2">
                  {LOAN_STATUS_PIE.map(({ name, value, color }) => (
                    <div key={name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
                        <span className="text-slate-400">{name}</span>
                      </div>
                      <span className="text-white font-semibold">{value.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Revenue Chart + Top Lenders */}
            <div className="grid lg:grid-cols-5 gap-5">
              <div className="glass-card p-5 lg:col-span-3">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-white font-bold">Platform Revenue</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Monthly revenue from processing fees</p>
                  </div>
                  <div className="badge-success">+₹62L YoY</div>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={REVENUE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.08)" />
                    <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => '₹' + (v / 100000).toFixed(0) + 'L'} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="revenue" name="Revenue" fill="url(#barGrad)" radius={[4, 4, 0, 0]}>
                      <defs>
                        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6366f1" />
                          <stop offset="100%" stopColor="#0ea5e9" />
                        </linearGradient>
                      </defs>
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="glass-card p-5 lg:col-span-2">
                <h3 className="text-white font-bold mb-1">Top Lenders</h3>
                <p className="text-xs text-slate-500 mb-4">By loan volume</p>
                <div className="space-y-3">
                  {TOP_LENDERS.map(({ name, loans, amount, rate }, i) => (
                    <div key={name} className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: `linear-gradient(135deg,#6366f1,#0ea5e9)` }}>{i + 1}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-xs font-semibold truncate">{name}</div>
                        <div className="text-slate-500 text-xs">{loans} loans • {rate}</div>
                      </div>
                      <div className="text-indigo-400 text-xs font-bold">{amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Audit Logs */}
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-white font-bold">Recent Audit Logs</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Last 24 hours system activity</p>
                </div>
                <button onClick={() => router.push('/super-admin/dashboard?tab=audit-logs')} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">View All <ArrowUpRight size={12} /></button>
              </div>
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Action</th>
                      <th>Performed By</th>
                      <th>Role</th>
                      <th>Module</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditList.slice(0, 4).map((log, i) => (
                      <tr key={log.id}>
                        <td className="text-white font-medium">{log.action}</td>
                        <td>{log.user}</td>
                        <td>{log.role}</td>
                        <td>
                          <span className="badge-purple">{log.module}</span>
                        </td>
                        <td className="text-slate-500 text-xs">{log.time}</td>
                        <td>
                          {log.status === 'success' && <span className="badge-success">Success</span>}
                          {log.status === 'warning' && <span className="badge-warning">Warning</span>}
                          {log.status === 'error' && <span className="badge-danger">Error</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 2. ADMINS MANAGEMENT TAB ==================== */}
        {activeTab === 'admins' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="stat-card">
                <span className="text-[10px] text-slate-500 font-semibold">Total Admins</span>
                <p className="text-xl font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>{totalAdminsCount}</p>
                <span className="text-[9px] text-indigo-400 mt-0.5 block">Owner level clearance</span>
              </div>
              <div className="stat-card">
                <span className="text-[10px] text-slate-500 font-semibold">Active Admins</span>
                <p className="text-xl font-black text-emerald-400 mt-1" style={{ fontFamily: 'Outfit' }}>{activeAdminsCount}</p>
                <span className="text-[9px] text-emerald-400 mt-0.5 block">Operational now</span>
              </div>
              <div className="stat-card">
                <span className="text-[10px] text-slate-500 font-semibold">Suspended Admins</span>
                <p className="text-xl font-black text-rose-400 mt-1" style={{ fontFamily: 'Outfit' }}>{suspendedAdminsCount}</p>
                <span className="text-[9px] text-slate-500 mt-0.5 block">Access temporarily revoked</span>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-white/1 p-4 rounded-2xl border border-slate-800/80">
              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                <div className="relative flex-1 sm:w-60 min-w-[200px]">
                  <Search size={14} className="absolute left-3.5 top-3 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search name, email, branch, employee ID..."
                    value={adminSearch}
                    onChange={(e) => setAdminSearch(e.target.value)}
                    className="form-input text-xs pl-9 pr-4 py-2.5"
                  />
                </div>
                <select
                  value={adminStatusFilter}
                  onChange={(e) => setAdminStatusFilter(e.target.value)}
                  className="form-select text-xs px-3.5 py-2.5"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                </select>
                <select
                  value={adminSortOrder}
                  onChange={(e) => setAdminSortOrder(e.target.value)}
                  className="form-select text-xs px-3.5 py-2.5"
                >
                  <option value="newest">Join Date: Newest First</option>
                  <option value="oldest">Join Date: Oldest First</option>
                  <option value="alpha">Name: A-Z</option>
                </select>
              </div>

              {/* Excel Import/Export/Print */}
              <div className="flex items-center gap-2 w-full lg:w-auto justify-end">
                <label className="text-xs px-3.5 py-2.5 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-slate-800 cursor-pointer transition-all flex items-center gap-1.5 hover:bg-white/10">
                  <Upload size={13} />
                  <span>Import Excel</span>
                  <input
                    type="file"
                    accept=".xlsx, .xls"
                    onChange={handleImportExcel}
                    className="hidden"
                  />
                </label>
                <button
                  onClick={handleExportAdminsExcel}
                  className="text-xs px-3.5 py-2.5 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-slate-800 transition-all flex items-center gap-1.5 hover:bg-white/10 cursor-pointer"
                >
                  <FileSpreadsheet size={13} />
                  <span>Export Excel</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="text-xs px-3.5 py-2.5 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-slate-800 transition-all flex items-center gap-1.5 hover:bg-white/10 cursor-pointer"
                >
                  <Printer size={13} />
                  <span>Print Roster</span>
                </button>
              </div>
            </div>

            {/* List Table */}
            <div className="glass-card p-5 space-y-4">
              <h3 className="text-white font-bold text-base">Administrative Accounts</h3>
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Profile</th>
                      <th>Name & ID</th>
                      <th>Contact Info</th>
                      <th>Role & Permissions</th>
                      <th>Office Branch</th>
                      <th>Join Date / Last Activity</th>
                      <th>Status</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedAdmins.length > 0 ? (
                      paginatedAdmins.map((admin) => (
                        <tr key={admin.id} className="hover:bg-white/[0.01] transition-colors">
                          <td>
                            {admin.photo ? (
                              <img src={admin.photo} alt={admin.name} className="w-10 h-10 rounded-full object-cover border border-indigo-500/20" />
                            ) : (
                              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white bg-gradient-to-br from-indigo-500 to-sky-600">
                                {admin.name.split(' ').map(n => n[0]).join('')}
                              </div>
                            )}
                          </td>
                          <td>
                            <div className="text-white font-bold text-xs">{admin.name}</div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">{admin.empId}</div>
                          </td>
                          <td>
                            <div className="text-slate-300 text-xs flex items-center gap-1">
                              <Mail size={11} className="text-slate-500" />
                              {admin.email}
                            </div>
                            <div className="text-slate-500 text-[10px] mt-0.5 flex items-center gap-1">
                              <Phone size={11} className="text-slate-500" />
                              {admin.phone}
                            </div>
                          </td>
                          <td>
                            <div className="flex flex-col gap-1 items-start">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${admin.role === 'Admin' ? 'bg-violet-500/10 text-violet-400' : 'bg-blue-500/10 text-blue-400'}`}>
                                {admin.role}
                              </span>
                              <span className="text-[9px] text-slate-500 max-w-[150px] truncate" title={admin.permissions.join(', ')}>
                                {admin.permissions.join(', ')}
                              </span>
                            </div>
                          </td>
                          <td className="text-slate-300 text-xs">{admin.branch}</td>
                          <td>
                            <div className="text-slate-300 text-xs">{admin.joined}</div>
                            <div className="text-[10px] text-slate-500 mt-0.5">Active: {admin.lastLogin}</div>
                          </td>
                          <td>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${admin.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                              {admin.status}
                            </span>
                          </td>
                          <td>
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleViewAdminDetails(admin)}
                                title="View Dossier"
                                className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                              >
                                <Eye size={13} />
                              </button>
                              <button
                                onClick={() => handleEditAdminTrigger(admin)}
                                title="Edit Account"
                                className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                              >
                                <Edit size={13} />
                              </button>
                              <button
                                onClick={() => triggerConfirmation(
                                  admin.status === 'active' ? 'suspend' : 'activate',
                                  admin,
                                  () => handleToggleStatus(admin.id, admin.status)
                                )}
                                title={admin.status === 'active' ? 'Suspend Account' : 'Activate Account'}
                                className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                  admin.status === 'active' 
                                    ? 'border-amber-500/20 text-amber-500 hover:text-amber-400 hover:bg-amber-500/10' 
                                    : 'border-emerald-500/20 text-emerald-500 hover:text-emerald-400 hover:bg-emerald-500/10'
                                }`}
                              >
                                {admin.status === 'active' ? <UserX size={13} /> : <UserCheck size={13} />}
                              </button>
                              <button
                                onClick={() => triggerConfirmation(
                                  'resetPassword',
                                  admin,
                                  () => handleResetPassword(admin)
                                )}
                                title="Reset Password"
                                className="p-1.5 rounded-lg border border-slate-800 text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-all cursor-pointer"
                              >
                                <Key size={13} />
                              </button>
                              <button
                                onClick={() => triggerConfirmation(
                                  'delete',
                                  admin,
                                  () => handleDeleteAdmin(admin.id)
                                )}
                                title="Delete Account"
                                className="p-1.5 rounded-lg border border-red-500/20 text-red-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                              >
                                <Trash size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-xs text-slate-500">
                          No matching administrators or staff profiles found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-3 border-t border-slate-900">
                  <span className="text-xs text-slate-500">
                    Showing {Math.min((currentPage - 1) * itemsPerPage + 1, filteredAdmins.length)} to {Math.min(currentPage * itemsPerPage, filteredAdmins.length)} of {filteredAdmins.length} entries
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(currentPage - 1)}
                      className="px-3 py-1.5 rounded-lg text-xs border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-50 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      Previous
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => setCurrentPage(p)}
                        className={`px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                          currentPage === p 
                            ? 'bg-indigo-600 text-white font-bold' 
                            : 'border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(currentPage + 1)}
                      className="px-3 py-1.5 rounded-lg text-xs border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 disabled:opacity-50 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== 3. ALL USERS TAB ==================== */}
        {activeTab === 'users' && (
          <div className="glass-card p-5 space-y-5 animate-fade-in text-left">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Platform User Registry</h3>
                <p className="text-xs text-slate-500 mt-0.5">Search and manage borrow, lending, and administrative credentials</p>
              </div>
              <span className="text-[10px] px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full font-bold border border-indigo-500/20">
                Live State Tracking
              </span>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-550 dark:text-slate-400 font-bold">Total Users</span>
                  <Users size={16} className="text-indigo-400" />
                </div>
                <p className="text-2xl font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>{totalUsersCount}</p>
                <span className="text-[11px] text-slate-500 block font-medium">Registered accounts</span>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-550 dark:text-slate-400 font-bold">Total Lenders</span>
                  <Building2 size={16} className="text-emerald-400" />
                </div>
                <p className="text-2xl font-black text-emerald-400 mt-1" style={{ fontFamily: 'Outfit' }}>{lendersCount}</p>
                <span className="text-[11px] text-slate-500 block font-medium">Credit partners</span>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-550 dark:text-slate-400 font-bold">Total Borrowers</span>
                  <CreditCard size={16} className="text-amber-400" />
                </div>
                <p className="text-2xl font-black text-amber-400 mt-1" style={{ fontFamily: 'Outfit' }}>{borrowersCount}</p>
                <span className="text-[11px] text-slate-500 block font-medium">Loan seekers</span>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-550 dark:text-slate-400 font-bold">Active Users</span>
                  <UserCheck size={16} className="text-green-400" />
                </div>
                <p className="text-2xl font-black text-green-400 mt-1" style={{ fontFamily: 'Outfit' }}>{activeUsersCount}</p>
                <span className="text-[11px] text-slate-500 block font-medium">Unrestricted access</span>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-550 dark:text-slate-400 font-bold">Suspended Users</span>
                  <UserX size={16} className="text-rose-400" />
                </div>
                <p className="text-2xl font-black text-rose-400 mt-1" style={{ fontFamily: 'Outfit' }}>{suspendedUsersCount}</p>
                <span className="text-[11px] text-slate-500 block font-medium">Access revoked</span>
              </div>
              <div className="stat-card">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-550 dark:text-slate-400 font-bold">New Users</span>
                  <Clock size={16} className="text-sky-400" />
                </div>
                <p className="text-2xl font-black text-sky-400 mt-1" style={{ fontFamily: 'Outfit' }}>{newUsersThisMonthCount}</p>
                <span className="text-[11px] text-slate-500 block font-medium">Registered this month</span>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col xl:flex-row gap-4 items-center justify-between bg-white/1 p-4 rounded-2xl border border-slate-800/80">
              <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
                {/* Search Input */}
                <div className="relative flex-1 sm:w-60 min-w-[200px]">
                  <Search size={14} className="absolute left-3.5 top-3 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search name, email, or mobile..."
                    value={userSearch}
                    onChange={(e) => { setUserSearch(e.target.value); setUserCurrentPage(1); }}
                    className="form-input text-xs pl-9 pr-4 py-2.5"
                  />
                </div>
                {/* Role Filter */}
                <select
                  value={userRoleFilter}
                  onChange={(e) => { setUserRoleFilter(e.target.value); setUserCurrentPage(1); }}
                  className="form-select text-xs px-3.5 py-2.5"
                >
                  <option value="all">All Roles</option>
                  <option value="borrower">Borrower</option>
                  <option value="lender">Lender</option>
                  <option value="admin">Admin</option>
                </select>
                {/* Status Filter */}
                <select
                  value={userStatusFilter}
                  onChange={(e) => { setUserStatusFilter(e.target.value); setUserCurrentPage(1); }}
                  className="form-select text-xs px-3.5 py-2.5"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                  <option value="pending">Pending</option>
                </select>
                {/* Date Filter */}
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 text-xs font-semibold whitespace-nowrap">Registered After:</span>
                  <input
                    type="date"
                    value={userDateFilter}
                    onChange={(e) => { setUserDateFilter(e.target.value); setUserCurrentPage(1); }}
                    className="form-input text-xs px-3 py-2"
                  />
                </div>
                {/* Clear Filters */}
                {(userSearch || userRoleFilter !== 'all' || userStatusFilter !== 'all' || userDateFilter) && (
                  <button 
                    onClick={() => { setUserSearch(''); setUserRoleFilter('all'); setUserStatusFilter('all'); setUserDateFilter(''); setUserCurrentPage(1); }}
                    className="text-xs text-rose-400 hover:text-rose-300 font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <X size={12} />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              {/* Excel Import/Export */}
              <div className="flex items-center gap-2 w-full xl:w-auto justify-end">
                <label className="text-xs px-3.5 py-2.5 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-slate-800 cursor-pointer transition-all flex items-center gap-1.5 hover:bg-white/10">
                  <Upload size={13} />
                  <span>Import Excel</span>
                  <input
                    type="file"
                    accept=".xlsx, .xls"
                    onChange={handleImportUsersExcel}
                    className="hidden"
                  />
                </label>
                <button
                  onClick={handleExportUsersExcel}
                  className="text-xs px-3.5 py-2.5 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-slate-800 transition-all flex items-center gap-1.5 hover:bg-white/10 cursor-pointer"
                >
                  <FileSpreadsheet size={13} />
                  <span>Export Excel</span>
                </button>
              </div>
            </div>

            {/* Bulk Operations Alert */}
            {selectedUserIds.length > 0 && (
              <div className="flex items-center justify-between bg-indigo-500/10 border border-indigo-500/30 p-3 rounded-xl animate-fade-in">
                <div className="flex items-center gap-2 text-xs text-indigo-300 font-semibold">
                  <CheckCircle size={14} className="text-indigo-400" />
                  <span>Selected {selectedUserIds.length} user accounts</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleBulkUserStatus('active')}
                    className="text-[10px] px-2.5 py-1.5 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-400 font-bold transition-all cursor-pointer"
                  >
                    Bulk Activate
                  </button>
                  <button
                    onClick={() => handleBulkUserStatus('suspended')}
                    className="text-[10px] px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 font-bold transition-all cursor-pointer"
                  >
                    Bulk Suspend
                  </button>
                  <button
                    onClick={() => setSelectedUserIds([])}
                    className="text-[10px] px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition-all cursor-pointer"
                  >
                    Deselect All
                  </button>
                </div>
              </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th className="w-8">
                      <input
                        type="checkbox"
                        checked={paginatedUsers.length > 0 && paginatedUsers.every(u => selectedUserIds.includes(u.id))}
                        onChange={(e) => {
                          if (e.target.checked) {
                            const idsToAdd = paginatedUsers.map(u => u.id);
                            setSelectedUserIds(Array.from(new Set([...selectedUserIds, ...idsToAdd])));
                          } else {
                            const idsToRemove = paginatedUsers.map(u => u.id);
                            setSelectedUserIds(selectedUserIds.filter(id => !idsToRemove.includes(id)));
                          }
                        }}
                        className="accent-indigo-500 rounded cursor-pointer"
                      />
                    </th>
                    <th>User ID & Profile</th>
                    <th>Full Name</th>
                    <th>Contact Details</th>
                    <th>Joined & Last Login</th>
                    <th>Verification Badges</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-6 text-slate-500 text-xs">
                        No user accounts match the search or active filters.
                      </td>
                    </tr>
                  ) : (
                    paginatedUsers.map((user) => {
                      const isSelected = selectedUserIds.includes(user.id);
                      return (
                        <tr key={user.id} className={isSelected ? 'bg-indigo-500/5' : ''}>
                          <td>
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => {
                                if (isSelected) {
                                  setSelectedUserIds(selectedUserIds.filter(id => id !== user.id));
                                } else {
                                  setSelectedUserIds([...selectedUserIds, user.id]);
                                }
                              }}
                              className="accent-indigo-500 rounded cursor-pointer"
                            />
                          </td>
                          <td>
                            <div className="flex items-center gap-3">
                              {user.photo ? (
                                <img src={user.photo} alt={user.name} className="w-8 h-8 rounded-full object-cover border border-slate-700" />
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs">
                                  {user.name.split(' ').map(n => n[0]).join('')}
                                </div>
                              )}
                              <span className="font-mono text-xs text-slate-550 dark:text-slate-400">{user.id}</span>
                            </div>
                           </td>
                           <td>
                             <div className="flex flex-col">
                               <span className="text-white font-bold text-base">{user.name}</span>
                               <span className={`capitalize text-[11px] w-fit px-2 py-0.5 rounded-full font-bold mt-1 ${
                                 user.role === 'borrower' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                                 user.role === 'lender' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                                 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                               }`}>{user.role}</span>
                             </div>
                           </td>
                           <td>
                             <div className="flex flex-col text-sm text-slate-400 gap-1">
                               <span className="flex items-center gap-1.5"><Mail size={12} className="text-slate-500" /> {user.email}</span>
                               <span className="flex items-center gap-1.5"><Phone size={12} className="text-slate-500" /> {user.phone}</span>
                             </div>
                           </td>
                           <td>
                             <div className="flex flex-col text-xs text-slate-500 gap-1">
                               <span>Joined: {user.joined}</span>
                               <span>Active: {user.lastLogin}</span>
                             </div>
                           </td>
                           <td>
                             <div className="flex flex-wrap items-center gap-1.5">
                               <span className={`text-[11px] px-2 py-0.5 rounded font-bold ${
                                 user.kycStatus === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                 user.kycStatus === 'Rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                                 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                               }`}>
                                 KYC: {user.kycStatus}
                               </span>
                               <span className={`text-[11px] px-2 py-0.5 rounded font-bold flex items-center gap-1 ${
                                 user.emailVerified === 'Verified' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                                 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                               }`}>
                                 <Mail size={10} /> Email
                               </span>
                               <span className={`text-[11px] px-2 py-0.5 rounded font-bold flex items-center gap-1 ${
                                 user.phoneVerified === 'Verified' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                                 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                               }`}>
                                 <Phone size={10} /> Phone
                               </span>
                             </div>
                           </td>
                           <td>
                             <span className={`badge-success text-[11px] px-2 py-0.5 ${
                               user.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                               user.status === 'suspended' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                               'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                             }`}>{user.status}</span>
                           </td>
                          <td className="text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleViewUserDetails(user)}
                                className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                                title="View Details"
                              >
                                <Eye size={13} />
                              </button>
                              <button
                                onClick={() => handleEditUserTrigger(user)}
                                className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                                title="Edit User"
                              >
                                <Edit size={13} />
                              </button>
                              <button
                                onClick={() => triggerUserConfirmation(
                                  user.status === 'active' ? 'suspend' : 'activate',
                                  user,
                                  () => handleToggleUserStatus(user.id, user.status)
                                )}
                                className={`p-1.5 hover:bg-white/5 rounded-lg transition-colors cursor-pointer ${
                                  user.status === 'active' ? 'text-rose-400 hover:text-rose-300' : 'text-emerald-400 hover:text-emerald-300'
                                }`}
                                title={user.status === 'active' ? 'Suspend Account' : 'Activate Account'}
                              >
                                <Lock size={13} />
                              </button>
                              <button
                                onClick={() => triggerUserConfirmation('resetPassword', user, () => handleResetUserPassword(user))}
                                className="p-1.5 hover:bg-white/5 rounded-lg text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                                title="Reset Password"
                              >
                                <Key size={13} />
                              </button>
                              <button
                                onClick={() => triggerUserConfirmation('delete', user, () => handleDeleteUser(user.id))}
                                className="p-1.5 hover:bg-white/5 rounded-lg text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                                title="Delete User"
                              >
                                <Trash size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {totalUserPages > 1 && (
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-500">
                  Showing Page {userCurrentPage} of {totalUserPages} ({filteredUsers.length} total users)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={userCurrentPage === 1}
                    onClick={() => setUserCurrentPage(userCurrentPage - 1)}
                    className="p-2 rounded-lg bg-white/5 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  {Array.from({ length: totalUserPages }, (_, i) => i + 1).map(pageNum => (
                    <button
                      key={pageNum}
                      onClick={() => setUserCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        userCurrentPage === pageNum
                          ? 'bg-indigo-500 border-indigo-500 text-white'
                          : 'bg-white/5 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                  <button
                    disabled={userCurrentPage === totalUserPages}
                    onClick={() => setUserCurrentPage(userCurrentPage + 1)}
                    className="p-2 rounded-lg bg-white/5 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== 4. BORROWERS TAB ==================== */}
        {activeTab === 'borrowers' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">👥 Total Borrowers</span>
                <p className="text-2xl font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicTotalB.toLocaleString()}</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 mt-0.5 block flex items-center gap-0.5 font-semibold">
                  <ArrowUpRight size={12} /> +12% this month
                </span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🟢 Approved</span>
                <p className="text-2xl font-black text-emerald-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicApprovedB.toLocaleString()}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">68.8% of portfolio</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block"> 🟡 Pending KYC</span>
                <p className="text-2xl font-black text-amber-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicPendingB.toLocaleString()}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">Awaiting documents</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🔴 Rejected / Suspended</span>
                <p className="text-2xl font-black text-rose-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicRejectedB.toLocaleString()}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">Auto risk rejection</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">💼 Requested Portfolio</span>
                <p className="text-2xl font-black text-indigo-400 mt-1" style={{ fontFamily: 'Outfit' }}>₹{dynamicTotalLoan.toFixed(2)} Cr</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">Total active requested</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">⭐ Avg CIBIL Score</span>
                <p className="text-2xl font-black text-sky-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicAvgCib}</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 block mt-0.5 font-semibold">Prime credit grade</span>
              </div>
            </div>

            {/* Filter Panel */}
            <div className="glass-card p-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {/* Search Bar */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={14} className="text-slate-500" />
                  </span>
                  <input
                    type="text"
                    value={borrowerSearch}
                    onChange={(e) => setBorrowerSearch(e.target.value)}
                    placeholder="Search Borrower..."
                    className="form-input pl-9 w-full text-xs"
                  />
                </div>

                {/* CIBIL Filter */}
                <div>
                  <select
                    value={borrowerCibilFilter}
                    onChange={(e) => setBorrowerCibilFilter(e.target.value)}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">CIBIL Category: All</option>
                    <option value="excellent">Excellent (750+)</option>
                    <option value="good">Good (700-749)</option>
                    <option value="fair">Fair (600-699)</option>
                    <option value="poor">Poor (&lt;600)</option>
                  </select>
                </div>

                {/* Risk Filter */}
                <div>
                  <select
                    value={borrowerRiskFilter}
                    onChange={(e) => setBorrowerRiskFilter(e.target.value)}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Risk Level: All</option>
                    <option value="low risk">Low Risk</option>
                    <option value="medium risk">Medium Risk</option>
                    <option value="high risk">High Risk</option>
                  </select>
                </div>

                {/* Status Filter */}
                <div>
                  <select
                    value={borrowerStatusFilter}
                    onChange={(e) => setBorrowerStatusFilter(e.target.value)}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Status: All</option>
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>

                {/* Employment Filter */}
                <div>
                  <select
                    value={borrowerEmploymentFilter}
                    onChange={(e) => setBorrowerEmploymentFilter(e.target.value)}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Employment: All</option>
                    <option value="salaried">Salaried</option>
                    <option value="self employed">Self Employed</option>
                  </select>
                </div>

                {/* Income Filter */}
                <div>
                  <select
                    value={borrowerIncomeFilter}
                    onChange={(e) => setBorrowerIncomeFilter(e.target.value)}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Monthly Income: All</option>
                    <option value="under_50k">Under ₹50k</option>
                    <option value="50k_100k">₹50k - ₹100k</option>
                    <option value="100k_150k">₹100k - ₹150k</option>
                    <option value="over_150k">Over ₹150k</option>
                  </select>
                </div>
              </div>

              {/* Bulk operations and actions bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-900/50">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500 font-semibold">Bulk Actions ({selectedBorrowerIds.length} Selected):</span>
                  <button
                    onClick={() => handleBulkBorrowerStatus('active')}
                    disabled={selectedBorrowerIds.length === 0}
                    className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    Activate Selected
                  </button>
                  <button
                    onClick={() => handleBulkBorrowerStatus('suspended')}
                    disabled={selectedBorrowerIds.length === 0}
                    className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    Suspend Selected
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setBorrowerSearch('');
                      setBorrowerCibilFilter('all');
                      setBorrowerRiskFilter('all');
                      setBorrowerStatusFilter('all');
                      setBorrowerEmploymentFilter('all');
                      setBorrowerIncomeFilter('all');
                      setSelectedBorrowerIds([]);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white border border-slate-800 bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                  >
                    Clear Filters
                  </button>
                  <label className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white border border-slate-800 bg-white/5 hover:bg-white/10 transition-all flex items-center gap-1.5 cursor-pointer">
                    <Upload size={12} /> Import Excel
                    <input type="file" accept=".xlsx, .xls" onChange={handleImportBorrowersExcel} className="hidden" />
                  </label>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="glass-card p-5 space-y-4">
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th className="w-8">
                        <input
                          type="checkbox"
                          checked={paginatedBorrowers.length > 0 && paginatedBorrowers.every(b => selectedBorrowerIds.includes(b.id))}
                          onChange={(e) => {
                            if (e.target.checked) {
                              const idsToAdd = paginatedBorrowers.map(b => b.id);
                              setSelectedBorrowerIds(Array.from(new Set([...selectedBorrowerIds, ...idsToAdd])));
                            } else {
                              const idsToRemove = paginatedBorrowers.map(b => b.id);
                              setSelectedBorrowerIds(selectedBorrowerIds.filter(id => !idsToRemove.includes(id)));
                            }
                          }}
                          className="accent-indigo-500 rounded cursor-pointer"
                        />
                      </th>
                      <th>Borrower & ID</th>
                      <th>Contact Info</th>
                      <th>CIBIL Score</th>
                      <th>Risk Tier Rating</th>
                      <th>KYC Status</th>
                      <th>Employment & Org</th>
                      <th>Monthly Income</th>
                      <th>Requested Loan</th>
                      <th>Active Loans</th>
                      <th>Account Status</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedBorrowers.length === 0 ? (
                      <tr>
                        <td colSpan={12} className="text-center py-8 text-slate-500 text-xs">
                          No borrower records match the active filtering rules.
                        </td>
                      </tr>
                    ) : (
                      paginatedBorrowers.map((b) => {
                        const isSelected = selectedBorrowerIds.includes(b.id);
                        return (
                          <tr key={b.id} className={isSelected ? 'bg-indigo-500/5' : ''}>
                            <td>
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => {
                                  if (isSelected) {
                                    setSelectedBorrowerIds(selectedBorrowerIds.filter(id => id !== b.id));
                                  } else {
                                    setSelectedBorrowerIds([...selectedBorrowerIds, b.id]);
                                  }
                                }}
                                className="accent-indigo-500 rounded cursor-pointer"
                              />
                            </td>
                            <td>
                              <div className="flex items-center gap-3">
                                {b.photo ? (
                                  <img src={b.photo} alt={b.name} className="w-8 h-8 rounded-full object-cover border border-slate-700" />
                                ) : (
                                  <div className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs">
                                    {b.name.split(' ').map(n => n[0]).join('')}
                                  </div>
                                )}
                                <div className="flex flex-col">
                                  <span className="text-white font-bold text-base">{b.name}</span>
                                  <span className="font-mono text-xs text-slate-550 dark:text-slate-400">{b.id}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className="flex flex-col text-sm text-slate-400 gap-1">
                                <span className="flex items-center gap-1.5"><Mail size={12} className="text-slate-500" /> {b.email}</span>
                                <span className="flex items-center gap-1.5"><Phone size={12} className="text-slate-500" /> {b.phone}</span>
                              </div>
                            </td>
                            <td>
                              <div className="flex items-center gap-2">
                                <span className={`font-mono font-bold text-sm ${
                                  b.cibil >= 750 ? 'text-emerald-400' :
                                  b.cibil >= 700 ? 'text-sky-400' :
                                  b.cibil >= 600 ? 'text-amber-400' : 'text-rose-400'
                                }`}>
                                  {b.cibil}
                                </span>
                                <span className={`text-[11px] px-2 py-0.5 rounded font-bold ${
                                  b.cibilStatus === 'Excellent' ? 'bg-emerald-500/10 text-emerald-400' :
                                  b.cibilStatus === 'Good' ? 'bg-sky-500/10 text-sky-400' :
                                  b.cibilStatus === 'Fair' ? 'bg-amber-500/10 text-amber-400' : 'bg-rose-500/10 text-rose-400'
                                }`}>
                                  {b.cibilStatus}
                                </span>
                              </div>
                            </td>
                            <td>
                              <div className="flex items-center gap-2">
                                <Shield size={14} className={
                                  b.riskGrade === 'Low Risk' ? 'text-emerald-400' :
                                  b.riskGrade === 'Medium Risk' ? 'text-amber-400' : 'text-rose-400'
                                } />
                                <div className="flex flex-col">
                                  <span className="text-xs text-white font-bold">{b.riskGrade}</span>
                                  <span className="text-[10px] text-slate-500">{b.riskScore}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className={`text-[11px] px-2 py-0.5 rounded font-bold ${
                                b.kycStatus === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                b.kycStatus === 'Rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {b.kycStatus}
                              </span>
                            </td>
                            <td>
                              <div className="flex flex-col text-sm">
                                <span className="text-white font-semibold">{b.employment}</span>
                                <span className="text-[11px] text-slate-500">{b.employer}</span>
                              </div>
                            </td>
                            <td className="text-white font-mono font-semibold text-sm">
                              ₹{b.income.toLocaleString('en-IN')}
                            </td>
                            <td className="text-indigo-400 font-mono font-semibold text-sm">
                              ₹{b.loanAmount.toLocaleString('en-IN')}
                            </td>
                            <td className="text-center text-sm text-slate-300 font-semibold">
                              {b.activeLoansCount}
                            </td>
                            <td>
                              <span className={`badge-success text-[11px] px-2 py-0.5 ${
                                b.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                                b.status === 'suspended' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>{b.status}</span>
                            </td>
                            <td className="text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => handleViewBorrowerDetails(b)}
                                  className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                                  title="View Details"
                                >
                                  <Eye size={13} />
                                </button>
                                <button
                                  onClick={() => handleEditBorrowerTrigger(b)}
                                  className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                                  title="Edit Borrower"
                                >
                                  <Edit size={13} />
                                </button>
                                <button
                                  onClick={() => triggerBorrowerConfirmation(
                                    b.status === 'active' ? 'suspend' : 'activate',
                                    b,
                                    () => handleToggleBorrowerStatus(b.id, b.status === 'active' ? 'suspended' : 'active')
                                  )}
                                  className={`p-1.5 hover:bg-white/5 rounded-lg transition-colors cursor-pointer ${
                                    b.status === 'active' ? 'text-rose-400 hover:text-rose-300' : 'text-emerald-400 hover:text-emerald-300'
                                  }`}
                                  title={b.status === 'active' ? 'Suspend Account' : 'Activate Account'}
                                >
                                  <Lock size={13} />
                                </button>
                                <button
                                  onClick={() => triggerBorrowerConfirmation('delete', b, () => handleDeleteBorrower(b.id))}
                                  className="p-1.5 hover:bg-white/5 rounded-lg text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                                  title="Delete Borrower"
                                >
                                  <Trash size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              {totalBorrowerPages > 1 && (
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-500">
                    Showing Page {borrowerCurrentPage} of {totalBorrowerPages} ({filteredBorrowers.length} total borrowers)
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      disabled={borrowerCurrentPage === 1}
                      onClick={() => setBorrowerCurrentPage(borrowerCurrentPage - 1)}
                      className="p-2 rounded-lg bg-white/5 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    {Array.from({ length: totalBorrowerPages }, (_, i) => i + 1).map(pageNum => (
                      <button
                        key={pageNum}
                        onClick={() => setBorrowerCurrentPage(pageNum)}
                        className={`w-8 h-8 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          borrowerCurrentPage === pageNum
                            ? 'bg-indigo-500 border-indigo-500 text-white'
                            : 'bg-white/5 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                    <button
                      disabled={borrowerCurrentPage === totalBorrowerPages}
                      onClick={() => setBorrowerCurrentPage(borrowerCurrentPage + 1)}
                      className="p-2 rounded-lg bg-white/5 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Borrower Analytics Visuals Section */}
            <div className="space-y-4 pt-4">
              <div className="flex flex-col">
                <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Borrower Demographics & Credit Risk Analytics</h4>
                <p className="text-slate-500 text-xs mt-0.5">Real-time charts mapping default indicators, registration volumes, CIBIL metrics, and regional distributions.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* 1. State Distribution (Donut) */}
                <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <h5 className="text-white font-semibold text-xs mb-1">Borrowers by State</h5>
                    <p className="text-[10px] text-slate-500 mb-2">Regional borrower concentrations</p>
                  </div>
                  <div className="h-40 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={BORROWERS_BY_STATE}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={65}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {BORROWERS_BY_STATE.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center pt-2">
                    {BORROWERS_BY_STATE.map((entry, idx) => (
                      <div key={idx} className="flex items-center gap-1 text-[9px] text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                        <span>{entry.name} ({entry.value})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. CIBIL Score Distribution (Bar) */}
                <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <h5 className="text-white font-semibold text-xs mb-1">CIBIL Score Distribution</h5>
                    <p className="text-[10px] text-slate-500 mb-2">Borrower credit score buckets</p>
                  </div>
                  <div className="h-44">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={CIBIL_DISTRIBUTION} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                        <XAxis dataKey="range" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(v: any) => [v, 'Borrowers']} contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12, fontSize: 10 }} />
                        <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* 3. Loan Purpose Distribution (Donut) */}
                <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <h5 className="text-white font-semibold text-xs mb-1">Loan Purpose Split</h5>
                    <p className="text-[10px] text-slate-500 mb-2">Distribution of application intent</p>
                  </div>
                  <div className="h-40 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={LOAN_PURPOSE}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={65}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {LOAN_PURPOSE.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center pt-2">
                    {LOAN_PURPOSE.map((entry, idx) => (
                      <div key={idx} className="flex items-center gap-1 text-[9px] text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                        <span>{entry.name} ({entry.value})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Monthly Registrations (Area/Line) */}
                <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <h5 className="text-white font-semibold text-xs mb-1">Monthly Borrower Registrations</h5>
                    <p className="text-[10px] text-slate-500 mb-2">Registration growth trend (2026)</p>
                  </div>
                  <div className="h-44">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={BORROWER_REGISTRATIONS} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                        <defs>
                          <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                        <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(v: any) => [v, 'New Users']} contentStyle={{ background: '#0f172a', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, fontSize: 10 }} />
                        <Area type="monotone" dataKey="count" stroke="#10b981" fillOpacity={1} fill="url(#colorReg)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* 5. Approval vs Rejection (Donut) */}
                <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <h5 className="text-white font-semibold text-xs mb-1">Application Outcome Split</h5>
                    <p className="text-[10px] text-slate-500 mb-2">Approval vs rejection ratios</p>
                  </div>
                  <div className="h-40 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={APPROVAL_VS_REJECTION}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={65}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {APPROVAL_VS_REJECTION.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center pt-2">
                    {APPROVAL_VS_REJECTION.map((entry, idx) => (
                      <div key={idx} className="flex items-center gap-1 text-[9px] text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                        <span>{entry.name} ({entry.value})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6. Income Distribution (Bar) */}
                <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <h5 className="text-white font-semibold text-xs mb-1">Income Buckets</h5>
                    <p className="text-[10px] text-slate-500 mb-2">Monthly borrower earnings distribution</p>
                  </div>
                  <div className="h-44">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={INCOME_DISTRIBUTION} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                        <XAxis dataKey="range" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                        <Tooltip formatter={(v: any) => [v, 'Borrowers']} contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12, fontSize: 10 }} />
                        <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 5. LENDERS TAB ==================== */}
        {activeTab === 'lenders' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">👥 Total Lenders</span>
                <p className="text-2xl font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicTotalL}</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 mt-0.5 block flex items-center gap-0.5 font-semibold">
                  <ArrowUpRight size={12} /> +8% this Q
                </span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🟢 Active Partners</span>
                <p className="text-2xl font-black text-emerald-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicActiveL}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">85.7% active rate</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🟡 Pending RBI Verification</span>
                <p className="text-2xl font-black text-amber-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicPendingL}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">Awaiting compliance</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🔴 Suspended Accounts</span>
                <p className="text-2xl font-black text-rose-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicSuspendedL}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">Breached covenants</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">💰 Funded Volume</span>
                <p className="text-2xl font-black text-indigo-400 mt-1" style={{ fontFamily: 'Outfit' }}>₹{dynamicTotalFundedL} Cr</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">Across active loans</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">📈 Avg Interest Rate</span>
                <p className="text-2xl font-black text-sky-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicAvgRateL.toFixed(2)}%</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 block mt-0.5 font-semibold">Highly competitive</span>
              </div>
            </div>

            {/* Advanced Filter Panel */}
            <div className="glass-card p-4 space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {/* Search Bar */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={14} className="text-slate-500" />
                  </span>
                  <input
                    type="text"
                    value={lenderSearch}
                    onChange={(e) => {
                      setLenderSearch(e.target.value);
                      setLenderCurrentPage(1);
                    }}
                    placeholder="Search Lender / License..."
                    className="form-input pl-9 w-full text-xs"
                  />
                </div>

                {/* Status Filter */}
                <div>
                  <select
                    value={lenderStatusFilter}
                    onChange={(e) => {
                      setLenderStatusFilter(e.target.value);
                      setLenderCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>

                {/* Interest Rate Filter */}
                <div>
                  <select
                    value={lenderRateFilter}
                    onChange={(e) => {
                      setLenderRateFilter(e.target.value);
                      setLenderCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">All Interest Rates</option>
                    <option value="under_10">Under 10.0%</option>
                    <option value="10_11">10.0% - 11.0%</option>
                    <option value="over_11">Over 11.0%</option>
                  </select>
                </div>

                {/* Capacity Filter */}
                <div>
                  <select
                    value={lenderCapacityFilter}
                    onChange={(e) => {
                      setLenderCapacityFilter(e.target.value);
                      setLenderCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">All Capacities</option>
                    <option value="under_5">Under ₹5 Cr</option>
                    <option value="5_10">₹5 Cr - ₹10 Cr</option>
                    <option value="over_10">Over ₹10 Cr</option>
                  </select>
                </div>

                {/* Partner Since Year */}
                <div>
                  <select
                    value={lenderSinceFilter}
                    onChange={(e) => {
                      setLenderSinceFilter(e.target.value);
                      setLenderCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">All Partner Years</option>
                    <option value="2022">Joined 2022</option>
                    <option value="2023">Joined 2023</option>
                    <option value="2024">Joined 2024</option>
                  </select>
                </div>

                {/* Base State */}
                <div>
                  <select
                    value={lenderStateFilter}
                    onChange={(e) => {
                      setLenderStateFilter(e.target.value);
                      setLenderCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">All States</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                </div>
              </div>

              {/* Utility Clear Row */}
              {(lenderSearch || lenderStatusFilter !== 'all' || lenderRateFilter !== 'all' || lenderCapacityFilter !== 'all' || lenderSinceFilter !== 'all' || lenderStateFilter !== 'all') && (
                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => {
                      setLenderSearch('');
                      setLenderStatusFilter('all');
                      setLenderRateFilter('all');
                      setLenderCapacityFilter('all');
                      setLenderSinceFilter('all');
                      setLenderStateFilter('all');
                      setLenderCurrentPage(1);
                    }}
                    className="text-[10px] font-bold text-rose-400 hover:text-rose-300 transition-all flex items-center gap-1 cursor-pointer bg-rose-500/10 px-3 py-1 rounded-lg border border-rose-500/20"
                  >
                    <X size={10} /> Clear Filters
                  </button>
                </div>
              )}
            </div>

            {/* Bulk Actions alert bar */}
            {selectedLenderIds.length > 0 && (
              <div className="bg-indigo-600/15 border border-indigo-500/30 px-4 py-3 rounded-2xl flex items-center justify-between text-left animate-slide-up">
                <div className="flex items-center gap-2">
                  <AlertCircle size={16} className="text-indigo-400" />
                  <span className="text-xs font-semibold text-slate-300">
                    <strong className="text-white">{selectedLenderIds.length}</strong> Credit Partner accounts selected
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleBulkLenderStatus('active')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCircle size={12} /> Activate Selected
                  </button>
                  <button
                    onClick={() => handleBulkLenderStatus('suspended')}
                    className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-[10px] transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <UserX size={12} /> Suspend Selected
                  </button>
                  <button
                    onClick={() => setSelectedLenderIds([])}
                    className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X size={12} />
                  </button>
                </div>
              </div>
            )}

            {/* Table Container */}
            <div className="glass-card overflow-hidden border border-slate-900/40 text-left">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-sans">
                  <thead>
                    <tr className="bg-slate-900/30 border-b border-slate-900/50 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                      <th className="py-3.5 px-4 w-12 text-center">
                        <input
                          type="checkbox"
                          checked={paginatedLenders.length > 0 && paginatedLenders.every(l => selectedLenderIds.includes(l.id))}
                          onChange={(e) => {
                            if (e.target.checked) {
                              const idsToAdd = paginatedLenders.map(l => l.id);
                              setSelectedLenderIds(Array.from(new Set([...selectedLenderIds, ...idsToAdd])));
                            } else {
                              const idsToRemove = paginatedLenders.map(l => l.id);
                              setSelectedLenderIds(selectedLenderIds.filter(id => !idsToRemove.includes(id)));
                            }
                          }}
                          className="accent-indigo-500 rounded border-slate-800 bg-[#080d1a] text-indigo-600 focus:ring-indigo-600 focus:ring-offset-[#080d1a] cursor-pointer"
                        />
                      </th>
                      <th className="py-3.5 px-4">Lender / Organization</th>
                      <th className="py-3.5 px-4">Contact Person</th>
                      <th className="py-3.5 px-4">Email Address</th>
                      <th className="py-3.5 px-4 text-center">Configured Rate</th>
                      <th className="py-3.5 px-4 text-right">Available Funds</th>
                      <th className="py-3.5 px-4 text-right">Funded Volume</th>
                      <th className="py-3.5 px-4 text-center">Approval Rate</th>
                      <th className="py-3.5 px-4 text-center">Recovery Rate</th>
                      <th className="py-3.5 px-4 text-center">Status</th>
                      <th className="py-3.5 px-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900/30">
                    {paginatedLenders.length === 0 ? (
                      <tr>
                        <td colSpan={11} className="py-8 text-center text-slate-500 font-semibold">
                          No lenders found matching the active criteria.
                        </td>
                      </tr>
                    ) : (
                      paginatedLenders.map((l) => (
                        <tr key={l.id} className="hover:bg-slate-900/10 transition-all border-b border-slate-900/10">
                          <td className="py-3 px-4 text-center">
                            <input
                              type="checkbox"
                              checked={selectedLenderIds.includes(l.id)}
                              onChange={() => {
                                if (selectedLenderIds.includes(l.id)) {
                                  setSelectedLenderIds(selectedLenderIds.filter(x => x !== l.id));
                                } else {
                                  setSelectedLenderIds([...selectedLenderIds, l.id]);
                                }
                              }}
                              className="accent-indigo-500 rounded border-slate-800 bg-[#080d1a] text-indigo-600 focus:ring-indigo-600 focus:ring-offset-[#080d1a] cursor-pointer"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={l.photo}
                                alt={l.name}
                                className="w-8 h-8 rounded-xl object-cover border border-slate-800/80 shadow-[0_0_10px_rgba(0,0,0,0.3)]"
                              />
                              <div>
                                <span className="text-white font-bold text-base block">{l.name}</span>
                                <span className="text-xs text-slate-550 dark:text-slate-400 font-medium block mt-0.5">{l.licenseId}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-slate-300 font-medium">
                            <div>
                              <span className="block text-white font-bold text-sm">{l.contactPerson}</span>
                              <span className="block text-xs text-slate-550 dark:text-slate-400 mt-0.5">{l.phone}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <a href={`mailto:${l.email}`} className="text-sm text-slate-400 hover:text-indigo-400 hover:underline transition-all">
                              {l.email}
                            </a>
                          </td>
                          <td className="py-3 px-4 text-center font-bold text-sm text-emerald-400">
                            {l.interestRate.toFixed(2)}%
                          </td>
                          <td className="py-3 px-4 text-right text-white font-semibold text-sm">
                            ₹{l.availableFunds.toFixed(1)} Cr
                          </td>
                          <td className="py-3 px-4 text-right text-indigo-300 font-semibold text-sm">
                            ₹{l.loansFunded.toFixed(1)} Cr
                          </td>
                          <td className="py-3 px-4 text-center">
                            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold text-[11px]">
                              {l.approvalRate}%
                            </div>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold text-[11px]">
                              {l.recoveryRate}%
                            </div>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-lg font-extrabold text-[11px] tracking-wide border ${
                              l.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                              l.status === 'suspended' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                              'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            }`}>
                              {l.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => handleViewLenderDetails(l)}
                                className="p-2 rounded-lg bg-slate-800/40 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
                                title="View Dossier"
                              >
                                <Eye size={15} />
                              </button>
                              <button
                                onClick={() => handleEditLenderTrigger(l)}
                                className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:text-white hover:bg-indigo-600 transition-all cursor-pointer"
                                title="Edit Partner"
                              >
                                <Edit size={15} />
                              </button>
                              {l.status === 'active' ? (
                                <button
                                  onClick={() => triggerLenderConfirmation('suspend', l, () => handleToggleLenderStatus(l.id, 'suspended'))}
                                  className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:text-white hover:bg-amber-600 transition-all cursor-pointer"
                                  title="Suspend Credentials"
                                >
                                  <UserX size={13} />
                                </button>
                              ) : (
                                <button
                                  onClick={() => triggerLenderConfirmation('activate', l, () => handleToggleLenderStatus(l.id, 'active'))}
                                  className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:text-white hover:bg-emerald-600 transition-all cursor-pointer"
                                  title="Activate Account"
                                >
                                  <UserCheck size={13} />
                                </button>
                              )}
                              <button
                                onClick={() => triggerLenderConfirmation('delete', l, () => handleDeleteLender(l.id))}
                                className="p-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:text-white hover:bg-rose-600 transition-all cursor-pointer"
                                title="Delete Dossier"
                              >
                                <Trash size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination Controls */}
            {filteredLenders.length > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1 text-left">
                <span className="text-xs text-slate-500 font-medium">
                  Showing <strong className="text-slate-300">{(lenderCurrentPage - 1) * lendersPerPage + 1}</strong> to{' '}
                  <strong className="text-slate-300">
                    {Math.min(lenderCurrentPage * lendersPerPage, filteredLenders.length)}
                  </strong> of <strong className="text-slate-300">{filteredLenders.length}</strong> onboarded credit partners
                </span>
                
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={lenderCurrentPage === 1}
                    onClick={() => setLenderCurrentPage(prev => Math.max(prev - 1, 1))}
                    className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  
                  {Array.from({ length: totalLenderPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setLenderCurrentPage(page)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                        lenderCurrentPage === page
                          ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                          : 'border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    disabled={lenderCurrentPage === totalLenderPages}
                    onClick={() => setLenderCurrentPage(prev => Math.min(prev + 1, totalLenderPages))}
                    className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Visual Analytics Segment */}
            <div className="border-t border-slate-900/50 pt-6">
              <div className="flex flex-col lg:flex-row gap-6">
                
                {/* Left Side: Graphs Container */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold text-sm">Credit Partner Analytics</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Real-time statistics & risk distribution models</p>
                    </div>
                    <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-xl flex items-center gap-1.5">
                      <Activity size={12} className="animate-pulse" /> Live Analysis
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Donut Chart: Funding Distribution */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Funding Distribution Share</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Portfolio contribution percentage by lender</p>
                      </div>
                      <div className="h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={LENDER_FUNDING_DIST}
                              cx="50%"
                              cy="50%"
                              innerRadius={45}
                              outerRadius={65}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {LENDER_FUNDING_DIST.map((entry, idx) => (
                                <Cell key={`cell-${idx}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center pt-2">
                        {LENDER_FUNDING_DIST.map((entry, idx) => (
                          <div key={idx} className="flex items-center gap-1 text-[9px] text-slate-400">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                            <span>{entry.name} (₹{entry.value}Cr)</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Area Chart: Monthly Funding Trend */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Monthly Capital Deployment</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Total credit deployment trend (₹ in Crores)</p>
                      </div>
                      <div className="h-44">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={LENDER_MONTHLY_TREND} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                            <defs>
                              <linearGradient id="colorFunds" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                            <Tooltip formatter={(v: any) => [`₹${v} Cr`, 'Deployed Volume']} contentStyle={{ background: '#0f172a', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 12, fontSize: 10 }} />
                            <Area type="monotone" dataKey="amount" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorFunds)" strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Bar Chart: Interest Rate Comparison */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Base Interest Rate Comparison</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Configured base lending interest rates (%)</p>
                      </div>
                      <div className="h-44">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={LENDER_RATE_COMPARE} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                            <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                            <Tooltip formatter={(v: any) => [`${v}%`, 'Interest Rate']} contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12, fontSize: 10 }} />
                            <Bar dataKey="rate" fill="#10b981" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Donut Chart: Approval outcomes split */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Lender Allocation Approval Outcomes</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Aggregated disposition of loan matching proposals</p>
                      </div>
                      <div className="h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={LENDER_APPROVAL_OUTCOMES}
                              cx="50%"
                              cy="50%"
                              innerRadius={45}
                              outerRadius={65}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {LENDER_APPROVAL_OUTCOMES.map((entry, idx) => (
                                <Cell key={`cell-${idx}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center pt-2">
                        {LENDER_APPROVAL_OUTCOMES.map((entry, idx) => (
                          <div key={idx} className="flex items-center gap-1 text-[9px] text-slate-400">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                            <span>{entry.name} ({entry.value})</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right Side: Sidebar Panels Container */}
                <div className="w-full lg:w-[320px] space-y-6">
                  
                  {/* Underwriting Insights & Metrics */}
                  <div className="glass-card p-5 space-y-4">
                    <div className="flex items-center gap-2">
                      <Brain size={16} className="text-indigo-400" />
                      <h5 className="text-white font-bold text-xs">Risk Tier & Allocation Engine</h5>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className="text-slate-400 font-semibold">Risk Exposure Threshold</span>
                          <span className="text-emerald-400 font-extrabold">2.4% (Low Risk)</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: '24%' }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className="text-slate-400 font-semibold">Fund Utilization Rate</span>
                          <span className="text-indigo-400 font-extrabold">78.2%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: '78.2%' }} />
                        </div>
                      </div>

                      <div className="bg-white/5 border border-white/5 p-3 rounded-xl space-y-1.5">
                        <div className="flex items-center gap-1 text-slate-300 font-bold text-[10px]">
                          <Zap size={12} className="text-amber-400" />
                          <span>AI Intelligence Recommendation</span>
                        </div>
                        <p className="text-[9px] text-slate-500 leading-relaxed">
                          SBI Cap available capacity is high. Recommend decreasing the base processing rate for premium properties to increase disbursement rate.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Top Performing Leaderboard */}
                  <div className="glass-card p-5 space-y-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp size={16} className="text-emerald-400" />
                      <h5 className="text-white font-bold text-xs">Top Credit Partners</h5>
                    </div>
                    <div className="space-y-3">
                      {TOP_LENDERS.map((tl, index) => (
                        <div key={tl.name} className="flex items-center justify-between text-[11px] hover:bg-white/5 p-1 rounded-lg transition-all">
                          <div className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full bg-slate-800 text-[9px] font-extrabold text-slate-400 flex items-center justify-center">
                              {index + 1}
                            </span>
                            <span className="text-slate-300 font-bold">{tl.name}</span>
                          </div>
                          <span className="text-white font-bold text-xs">{tl.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pending Onboarding List */}
                  <div className="glass-card p-5 space-y-4">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-amber-400" />
                      <h5 className="text-white font-bold text-xs">Pending Onboarding Approval</h5>
                    </div>
                    
                    <div className="space-y-3">
                      {lendersList.filter(l => l.status === 'pending').length === 0 ? (
                        <p className="text-[10px] text-slate-500 font-semibold italic text-center">No pending onboardings</p>
                      ) : (
                        lendersList.filter(l => l.status === 'pending').map((pending) => (
                          <div key={pending.id} className="bg-amber-500/5 border border-amber-500/10 p-3 rounded-xl flex items-center justify-between gap-3 text-[10px]">
                            <div>
                              <strong className="text-white block">{pending.name}</strong>
                              <span className="text-slate-500 block mt-0.5">{pending.licenseId}</span>
                            </div>
                            <button
                              onClick={() => handleViewLenderDetails(pending)}
                              className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-900 hover:bg-amber-400 font-bold transition-all cursor-pointer animate-pulse"
                            >
                              Verify
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* System Notifications alerts */}
                  <div className="glass-card p-5 space-y-3 text-left">
                    <div className="flex items-center gap-1.5 text-xs text-white font-bold mb-1">
                      <AlertTriangle size={15} className="text-rose-400" />
                      <span>Security & Health Center</span>
                    </div>
                    <div className="space-y-2">
                      <div className="bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-xl text-[9px] text-rose-400 leading-relaxed">
                        <strong>Compliance Alert:</strong> Axis Capital RBI audit certificate expires in 12 days. Automated warning email dispatched.
                      </div>
                      <div className="bg-indigo-500/10 border border-indigo-500/20 p-2.5 rounded-xl text-[9px] text-indigo-400 leading-relaxed">
                        <strong>Volume Threshold:</strong> Platform total funded volume reached ₹174 Cr.
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>
        )}

        {/* ==================== 6. ALL LOANS TAB ==================== */}
        {activeTab === 'loans' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">👥 Total Loans</span>
                <p className="text-2xl font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicTotalLoans.toLocaleString()}</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 mt-0.5 block flex items-center gap-0.5 font-semibold">
                  <ArrowUpRight size={12} /> +15.2% last month
                </span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🟢 Active Loans</span>
                <p className="text-2xl font-black text-emerald-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicActiveLoans.toLocaleString()}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">12.4% from last month</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🟡 Pending Approval</span>
                <p className="text-2xl font-black text-amber-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicPendingLoans.toLocaleString()}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">5.3% from last month</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🔵 Approved Loans</span>
                <p className="text-2xl font-black text-indigo-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicApprovedLoans.toLocaleString()}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">10.6% from last month</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🟣 Closed Loans</span>
                <p className="text-2xl font-black text-slate-300 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicClosedLoans.toLocaleString()}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">8.1% from last month</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">🔴 Rejected Loans</span>
                <p className="text-2xl font-black text-rose-400 mt-1" style={{ fontFamily: 'Outfit' }}>{dynamicRejectedLoans.toLocaleString()}</p>
                <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">2.1% from last month</span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-bold block">💼 Total Portfolio</span>
                <p className="text-2xl font-black text-sky-400 mt-1" style={{ fontFamily: 'Outfit' }}>₹{dynamicTotalPortfolio.toFixed(1)} Cr</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 block mt-0.5 font-semibold">18.7% from last month</span>
              </div>
            </div>

            {/* Advanced Filters Panel */}
            <div className="glass-card p-4 space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {/* Search Bar */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={14} className="text-slate-500" />
                  </span>
                  <input
                    type="text"
                    value={loanSearch}
                    onChange={(e) => {
                      setLoanSearch(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    placeholder="Search Loan ID, borrower..."
                    className="form-input pl-9 w-full text-xs"
                  />
                </div>

                {/* Lender filter */}
                <div>
                  <select
                    value={loanLenderFilter}
                    onChange={(e) => {
                      setLoanLenderFilter(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Lender: All</option>
                    <option value="sbi">SBI Capital Finance</option>
                    <option value="bajaj">Bajaj Home Finance</option>
                    <option value="hdfc">HDFC Mortgage</option>
                    <option value="lic">LIC Housing</option>
                    <option value="tata">Tata Capital</option>
                  </select>
                </div>

                {/* Loan Type filter */}
                <div>
                  <select
                    value={loanTypeFilter}
                    onChange={(e) => {
                      setLoanTypeFilter(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Loan Type: All</option>
                    <option value="home loan">Home Loan</option>
                    <option value="personal loan">Personal Loan</option>
                    <option value="business loan">Business Loan</option>
                  </select>
                </div>

                {/* Status filter */}
                <div>
                  <select
                    value={loanStatusFilter}
                    onChange={(e) => {
                      setLoanStatusFilter(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Status: All</option>
                    <option value="active">Active</option>
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="closed">Closed</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                {/* Risk filter */}
                <div>
                  <select
                    value={loanRiskFilter}
                    onChange={(e) => {
                      setLoanRiskFilter(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Risk Tier: All</option>
                    <option value="low">Low Risk</option>
                    <option value="medium">Medium Risk</option>
                    <option value="high">High Risk</option>
                  </select>
                </div>

                {/* Amount range filter */}
                <div>
                  <select
                    value={loanAmountFilter}
                    onChange={(e) => {
                      setLoanAmountFilter(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Amount: All</option>
                    <option value="under_10">Under ₹10 Lakhs</option>
                    <option value="10_50">₹10L - ₹50L</option>
                    <option value="over_50">Over ₹50 Lakhs</option>
                  </select>
                </div>

                {/* Interest Rate filter */}
                <div>
                  <select
                    value={loanRateFilter}
                    onChange={(e) => {
                      setLoanRateFilter(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Rate: All</option>
                    <option value="under_10">Under 10.0%</option>
                    <option value="10_11">10.0% - 11.0%</option>
                    <option value="over_11">Over 11.0%</option>
                  </select>
                </div>

                {/* EMI Status filter */}
                <div>
                  <select
                    value={loanEmiFilter}
                    onChange={(e) => {
                      setLoanEmiFilter(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">EMI Status: All</option>
                    <option value="paid">Paid</option>
                    <option value="unpaid">Unpaid</option>
                    <option value="overdue">Overdue</option>
                  </select>
                </div>

                {/* Tenure filter */}
                <div>
                  <select
                    value={loanTenureFilter}
                    onChange={(e) => {
                      setLoanTenureFilter(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">Tenure: All</option>
                    <option value="under_120">Under 120 M</option>
                    <option value="120_240">120M - 240M</option>
                    <option value="over_240">Over 240 M</option>
                  </select>
                </div>

                {/* State filter */}
                <div>
                  <select
                    value={loanStateFilter}
                    onChange={(e) => {
                      setLoanStateFilter(e.target.value);
                      setLoanCurrentPage(1);
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">State: All</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                </div>
              </div>

              {/* Utility Clear Row */}
              {(loanSearch || loanLenderFilter !== 'all' || loanTypeFilter !== 'all' || loanStatusFilter !== 'all' || loanRiskFilter !== 'all' || loanAmountFilter !== 'all' || loanRateFilter !== 'all' || loanEmiFilter !== 'all' || loanTenureFilter !== 'all' || loanStateFilter !== 'all') && (
                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => {
                      setLoanSearch('');
                      setLoanLenderFilter('all');
                      setLoanTypeFilter('all');
                      setLoanStatusFilter('all');
                      setLoanRiskFilter('all');
                      setLoanAmountFilter('all');
                      setLoanRateFilter('all');
                      setLoanEmiFilter('all');
                      setLoanTenureFilter('all');
                      setLoanStateFilter('all');
                      setLoanCurrentPage(1);
                    }}
                    className="text-[10px] font-bold text-rose-400 hover:text-rose-300 transition-all flex items-center gap-1 cursor-pointer bg-rose-500/10 px-3 py-1 rounded-lg border border-rose-500/20"
                  >
                    <X size={10} /> Clear Filters
                  </button>
                </div>
              )}
            </div>

            {/* Bulk Actions Alert Bar */}
            {selectedLoanIds.length > 0 && (
              <div className="bg-indigo-600/15 border border-indigo-500/30 px-4 py-3 rounded-2xl flex items-center justify-between text-left animate-slide-up">
                <div className="flex items-center gap-2">
                  <AlertCircle size={16} className="text-indigo-400" />
                  <span className="text-xs font-semibold text-slate-300">
                    <strong className="text-white">{selectedLoanIds.length}</strong> Loan portfolios selected
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleBulkLoanStatus('active')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCircle size={12} /> Activate Selected
                  </button>
                  <button
                    onClick={() => handleBulkLoanStatus('closed')}
                    className="px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-bold text-[10px] transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Clock size={12} /> Close Selected
                  </button>
                  <button
                    onClick={() => setSelectedLoanIds([])}
                    className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X size={12} />
                  </button>
                </div>
              </div>
            )}

            {/* Table Container */}
            <div className="glass-card overflow-hidden border border-slate-900/40 text-left">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-sans">
                  <thead>
                    <tr className="bg-slate-900/30 border-b border-slate-900/50 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                      <th className="py-3.5 px-4 w-12 text-center">
                        <input
                          type="checkbox"
                          checked={paginatedLoans.length > 0 && paginatedLoans.every(l => selectedLoanIds.includes(l.id))}
                          onChange={(e) => {
                            if (e.target.checked) {
                              const idsToAdd = paginatedLoans.map(l => l.id);
                              setSelectedLoanIds(Array.from(new Set([...selectedLoanIds, ...idsToAdd])));
                            } else {
                              const idsToRemove = paginatedLoans.map(l => l.id);
                              setSelectedLoanIds(selectedLoanIds.filter(id => !idsToRemove.includes(id)));
                            }
                          }}
                          className="accent-indigo-500 rounded border-slate-800 bg-[#080d1a] text-indigo-600 focus:ring-indigo-600 focus:ring-offset-[#080d1a] cursor-pointer"
                        />
                      </th>
                      <th className="py-3.5 px-4">Loan ID</th>
                      <th className="py-3.5 px-4">Borrower</th>
                      <th className="py-3.5 px-4">Lender</th>
                      <th className="py-3.5 px-4 text-center">Loan Type</th>
                      <th className="py-3.5 px-4 text-right">Loan Amount</th>
                      <th className="py-3.5 px-4 text-right">Approved Amount</th>
                      <th className="py-3.5 px-4 text-center">Rate</th>
                      <th className="py-3.5 px-4 text-right">EMI</th>
                      <th className="py-3.5 px-4 text-center">Tenure</th>
                      <th className="py-3.5 px-4 text-right">Outstanding</th>
                      <th className="py-3.5 px-4 text-center">Due Date</th>
                      <th className="py-3.5 px-4 text-center">Risk Tier</th>
                      <th className="py-3.5 px-4 text-center">Status</th>
                      <th className="py-3.5 px-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900/30">
                    {paginatedLoans.length === 0 ? (
                      <tr>
                        <td colSpan={15} className="py-8 text-center text-slate-500 font-semibold">
                          No loans found matching the active criteria.
                        </td>
                      </tr>
                    ) : (
                      paginatedLoans.map((loan) => (
                        <tr key={loan.id} className="hover:bg-slate-900/10 transition-all border-b border-slate-900/10">
                          <td className="py-3 px-4 text-center">
                            <input
                              type="checkbox"
                              checked={selectedLoanIds.includes(loan.id)}
                              onChange={() => {
                                if (selectedLoanIds.includes(loan.id)) {
                                  setSelectedLoanIds(selectedLoanIds.filter(x => x !== loan.id));
                                } else {
                                  setSelectedLoanIds([...selectedLoanIds, loan.id]);
                                }
                              }}
                              className="accent-indigo-500 rounded border-slate-800 bg-[#080d1a] text-indigo-600 focus:ring-indigo-600 focus:ring-offset-[#080d1a] cursor-pointer"
                            />
                          </td>
                          <td className="py-3 px-4 text-indigo-400 font-bold font-mono text-sm">
                            {loan.id}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <img
                                src={loan.borrowerPhoto}
                                alt={loan.borrower}
                                className="w-8 h-8 rounded-full object-cover border border-slate-800"
                              />
                              <div>
                                <span className="text-white font-bold text-base block">{loan.borrower}</span>
                                <span className="text-[11px] text-slate-500 font-semibold block mt-0.5">CIBIL: {loan.borrowerCibil}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-slate-305 text-sm font-semibold">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={loan.lenderLogo}
                                alt={loan.lender}
                                className="w-6 h-6 rounded object-cover border border-slate-850"
                              />
                              <span>{loan.lender}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-bold border ${
                              loan.loanType === 'Home Loan' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                              loan.loanType === 'Personal Loan' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                              'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            }`}>
                              {loan.loanType}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right text-white font-semibold text-sm">
                            ₹{loan.loanAmount.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-4 text-right text-white font-semibold text-sm">
                            {loan.approvedAmount > 0 ? `₹${loan.approvedAmount.toLocaleString('en-IN')}` : '—'}
                          </td>
                          <td className="py-3 px-4 text-center text-slate-300 font-semibold text-sm">
                            {loan.interestRate.toFixed(1)}%
                          </td>
                          <td className="py-3 px-4 text-right text-slate-300 font-semibold text-sm">
                            {loan.emi > 0 ? `₹${loan.emi.toLocaleString('en-IN')}` : '—'}
                          </td>
                          <td className="py-3 px-4 text-center text-slate-400 text-sm">
                            {loan.tenure} M
                          </td>
                          <td className="py-3 px-4 text-right text-emerald-400 font-bold text-sm">
                            {loan.outstanding > 0 ? `₹${loan.outstanding.toLocaleString('en-IN')}` : '—'}
                          </td>
                          <td className="py-3 px-4 text-center text-slate-400 font-semibold text-sm">
                            {loan.dueDate}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded font-extrabold text-[11px] uppercase tracking-wide border ${
                              loan.aiRisk === 'Low' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                              loan.aiRisk === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                              'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            }`}>
                              {loan.aiRisk}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-lg font-extrabold text-[11px] tracking-wide border ${
                              loan.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                              loan.status === 'approved' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                              loan.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                              loan.status === 'closed' ? 'bg-slate-500/10 text-slate-400 border-slate-500/20' :
                              'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            }`}>
                              {loan.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => handleViewLoanDetails(loan)}
                                className="p-2 rounded-lg bg-slate-800/40 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
                                title="View Dossier"
                              >
                                <Eye size={15} />
                              </button>
                              <button
                                onClick={() => handleEditLoanTrigger(loan)}
                                className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:text-white hover:bg-indigo-600 transition-all cursor-pointer"
                                title="Edit Loan"
                              >
                                <Edit size={15} />
                              </button>
                              <button
                                onClick={() => triggerLoanConfirmation('delete', loan, () => handleDeleteLoan(loan.id))}
                                className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:text-white hover:bg-rose-600 transition-all cursor-pointer"
                                title="Delete Loan"
                              >
                                <Trash size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination Controls */}
            {filteredLoans.length > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1 text-left">
                <span className="text-xs text-slate-500 font-medium">
                  Showing <strong className="text-slate-300">{(loanCurrentPage - 1) * loansPerPage + 1}</strong> to{' '}
                  <strong className="text-slate-300">
                    {Math.min(loanCurrentPage * loansPerPage, filteredLoans.length)}
                  </strong> of <strong className="text-slate-300">{filteredLoans.length}</strong> loan portfolio records
                </span>
                
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={loanCurrentPage === 1}
                    onClick={() => setLoanCurrentPage(prev => Math.max(prev - 1, 1))}
                    className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  
                  {Array.from({ length: totalLoanPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setLoanCurrentPage(page)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                        loanCurrentPage === page
                          ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                          : 'border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    disabled={loanCurrentPage === totalLoanPages}
                    onClick={() => setLoanCurrentPage(prev => Math.min(prev + 1, totalLoanPages))}
                    className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Visual Analytics Segment */}
            <div className="border-t border-slate-900/50 pt-6">
              <div className="flex flex-col lg:flex-row gap-6">
                
                {/* Left Side: Graphs Container */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold text-sm">Portfolio Analytical Systems</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Automated breakdown of platform-wide portfolios</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-xl flex items-center gap-1.5">
                      <Activity size={12} className="animate-pulse" /> Live Feeds
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Donut Chart: Loan Status Distribution */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Loan Status Distribution</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Aggregated volumes by account statuses</p>
                      </div>
                      <div className="h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={LOAN_STATUS_SPLIT}
                              cx="50%"
                              cy="50%"
                              innerRadius={45}
                              outerRadius={65}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {LOAN_STATUS_SPLIT.map((entry, idx) => (
                                <Cell key={`cell-${idx}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center pt-2">
                        {LOAN_STATUS_SPLIT.map((entry, idx) => (
                          <div key={idx} className="flex items-center gap-1 text-[9px] text-slate-400">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                            <span>{entry.name} ({entry.value})</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Donut Chart: Loan Type Distribution */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Loan Type Split</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Allocation distribution by loan types (%)</p>
                      </div>
                      <div className="h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={LOAN_TYPE_SPLIT}
                              cx="50%"
                              cy="50%"
                              innerRadius={45}
                              outerRadius={65}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {LOAN_TYPE_SPLIT.map((entry, idx) => (
                                <Cell key={`cell-${idx}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center pt-2">
                        {LOAN_TYPE_SPLIT.map((entry, idx) => (
                          <div key={idx} className="flex items-center gap-1 text-[9px] text-slate-400">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                            <span>{entry.name} ({entry.value}%)</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Column Chart: Monthly Disbursement */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Monthly Capital Disbursed</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Capital disbursement monthly trends (₹ in Crores)</p>
                      </div>
                      <div className="h-44">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={MONTHLY_DISBURSEMENT_DATA} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                            <Tooltip formatter={(v: any) => [`₹${v} Cr`, 'Disbursed Volume']} contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12, fontSize: 10 }} />
                            <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Donut Chart: EMI Collection progress */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">EMI Collection Split</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Aggregate EMI collection performance (₹ in Crores)</p>
                      </div>
                      <div className="h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={EMI_COLLECTION_DATA}
                              cx="50%"
                              cy="50%"
                              innerRadius={45}
                              outerRadius={65}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {EMI_COLLECTION_DATA.map((entry, idx) => (
                                <Cell key={`cell-${idx}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 justify-center pt-2">
                        {EMI_COLLECTION_DATA.map((entry, idx) => (
                          <div key={idx} className="flex items-center gap-1 text-[9px] text-slate-400">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                            <span>{entry.name} (₹{entry.value}Cr)</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right Side: Sidebar Panels Container */}
                <div className="w-full lg:w-[320px] space-y-6 text-left text-xs">
                  
                  {/* Underwriting Insights & Alerts */}
                  <div className="glass-card p-5 space-y-4">
                    <div className="flex items-center gap-2 pb-1 border-b border-slate-900/50">
                      <Brain size={16} className="text-indigo-400 animate-pulse" />
                      <h5 className="text-white font-bold text-xs">Risk Tier Tracing</h5>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-2.5 p-2 rounded-xl bg-rose-500/10 border border-rose-550/20 text-[10px] text-rose-400">
                        <AlertCircle size={14} className="mt-0.5 shrink-0" />
                        <div>
                          <strong>10 Loans default risk:</strong> High risk identified. Immediate action requested.
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 p-2 rounded-xl bg-amber-500/10 border border-amber-555/20 text-[10px] text-amber-400">
                        <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                        <div>
                          <strong>5 Portfolios high limit:</strong> LTV utilization above 85% registered.
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 p-2 rounded-xl bg-emerald-500/10 border border-emerald-555/20 text-[10px] text-emerald-400">
                        <CheckCircle size={14} className="mt-0.5 shrink-0" />
                        <div>
                          <strong>2 Portfolios ready:</strong> Auto-matching engine recommends instant disbursement.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Leaderboard: Lender-wise Portfolio Share */}
                  <div className="glass-card p-5 space-y-4">
                    <div className="flex items-center gap-2 pb-1 border-b border-slate-900/50">
                      <TrendingUp size={16} className="text-emerald-400" />
                      <h5 className="text-white font-bold text-xs">Lender Portfolio Share</h5>
                    </div>
                    
                    <div className="space-y-3">
                      {LENDER_PORTFOLIO_LEADERBOARD.map((lender, idx) => (
                        <div key={lender.name} className="space-y-1">
                          <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                            <span>{idx + 1}. {lender.name}</span>
                            <span className="text-white">₹{lender.amount} Cr</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full" 
                              style={{ width: `${(lender.amount / 48.5) * 100}%` }} 
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Activity Log */}
                  <div className="glass-card p-5 space-y-4">
                    <div className="flex items-center gap-2 pb-1 border-b border-slate-900/50">
                      <Activity size={16} className="text-sky-400" />
                      <h5 className="text-white font-bold text-xs">Recent Loan Activities</h5>
                    </div>

                    <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                      <div className="border-l-2 border-indigo-500/30 pl-3 py-0.5 space-y-0.5">
                        <span className="text-[9px] text-slate-500 font-semibold block">10 mins ago</span>
                        <p className="text-[10px] text-slate-300 leading-normal">New loan application submitted by Neha Singh</p>
                      </div>
                      <div className="border-l-2 border-emerald-500/30 pl-3 py-0.5 space-y-0.5">
                        <span className="text-[9px] text-slate-500 font-semibold block">25 mins ago</span>
                        <p className="text-[10px] text-slate-300 leading-normal">Loan LBL000048 approved by HDFC Mortgage</p>
                      </div>
                      <div className="border-l-2 border-indigo-500/30 pl-3 py-0.5 space-y-0.5">
                        <span className="text-[9px] text-slate-500 font-semibold block">1 hour ago</span>
                        <p className="text-[10px] text-slate-300 leading-normal">Loan LBL000042 disbursed to Arjun Sharma</p>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        )}

        {/* ==================== 7. REVENUE TAB ==================== */}
        {activeTab === 'revenue' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              <div className="stat-card">
                <span className="text-xs text-slate-555 dark:text-slate-400 font-bold block">💰 Total Revenue</span>
                <p className="text-2xl font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>₹{dynamicTotalRevenue.toLocaleString()}</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 mt-0.5 block flex items-center gap-0.5 font-semibold">
                  <ArrowUpRight size={12} /> +15.4% last month
                </span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-555 dark:text-slate-400 font-bold block">📅 Today's Revenue</span>
                <p className="text-2xl font-black text-emerald-400 mt-1" style={{ fontFamily: 'Outfit' }}>₹{dynamicTodayRevenue.toLocaleString()}</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 mt-0.5 block flex items-center gap-0.5 font-semibold">
                  <ArrowUpRight size={12} /> +8.6% vs yesterday
                </span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-555 dark:text-slate-400 font-bold block">📊 Monthly Revenue</span>
                <p className="text-2xl font-black text-indigo-400 mt-1" style={{ fontFamily: 'Outfit' }}>₹{dynamicMonthlyRevenue.toLocaleString()}</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 mt-0.5 block flex items-center gap-0.5 font-semibold">
                  <ArrowUpRight size={12} /> +12.7% last month
                </span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-555 dark:text-slate-400 font-bold block">⚡ Processing Fees</span>
                <p className="text-2xl font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>₹{dynamicProcessingFees.toLocaleString()}</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 mt-0.5 block flex items-center gap-0.5 font-semibold">
                  <ArrowUpRight size={12} /> +13.2% last month
                </span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-555 dark:text-slate-400 font-bold block">🏦 Commission Earned</span>
                <p className="text-2xl font-black text-indigo-400 mt-1" style={{ fontFamily: 'Outfit' }}>₹{dynamicCommissionEarned.toLocaleString()}</p>
                <span className="text-[11px] text-emerald-500 dark:text-emerald-400 mt-0.5 block flex items-center gap-0.5 font-semibold">
                  <ArrowUpRight size={12} /> +17.8% last month
                </span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-555 dark:text-slate-400 font-bold block">⏳ Pending Revenue</span>
                <p className="text-2xl font-black text-amber-400 mt-1" style={{ fontFamily: 'Outfit' }}>₹{dynamicPendingRevenue.toLocaleString()}</p>
                <span className="text-[11px] text-rose-500 dark:text-rose-400 mt-0.5 block flex items-center gap-0.5 font-semibold">
                  <ArrowUpRight size={12} /> +4.3% last month
                </span>
              </div>
              <div className="stat-card">
                <span className="text-xs text-slate-555 dark:text-slate-400 font-bold block">📈 Growth (M-o-M)</span>
                <p className="text-2xl font-black text-emerald-400 mt-1" style={{ fontFamily: 'Outfit' }}>15.4%</p>
                <span className="text-[11px] text-slate-500 mt-0.5 block font-medium">This Month</span>
              </div>
            </div>

            {/* Advanced Filters Panel */}
            <div className="glass-card p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-900/40">
                <div className="flex items-center gap-2">
                  <Filter size={14} className="text-indigo-400" />
                  <h4 className="text-white font-bold text-xs" style={{ fontFamily: 'Outfit' }}>Advanced Revenue Filtering</h4>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button 
                    onClick={() => {
                      setRevenueSearch('');
                      setRevenueTypeFilter('all');
                      setRevenueLenderFilter('all');
                      setRevenueStatusFilter('all');
                      setRevenueDateFilter('all');
                      setRevenueLoanIdFilter('all');
                      setRevenueBorrowerFilter('all');
                      setRevenueAmountFilter('all');
                      setRevenueMethodFilter('all');
                      setRevenueCurrentPage(1);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-slate-800 text-[10px] font-bold text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                  >
                    Clear Filters
                  </button>
                  <button 
                    onClick={() => setRevenueCurrentPage(1)}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-[10px] font-bold text-white hover:bg-indigo-500 transition-all cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                  >
                    Apply Filters
                  </button>
                  <button 
                    onClick={handleExportRevenueExcel}
                    className="px-3 py-1.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-[10px] font-bold text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all cursor-pointer flex items-center gap-1"
                  >
                    <FileSpreadsheet size={11} /> Export Excel
                  </button>
                  <button 
                    onClick={handleExportRevenuePDF}
                    className="px-3 py-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 text-[10px] font-bold text-rose-400 hover:bg-rose-500 hover:text-white transition-all cursor-pointer flex items-center gap-1"
                  >
                    <FileText size={11} /> Export PDF
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-left">
                {/* Search */}
                <div className="space-y-1 col-span-2 md:col-span-1">
                  <label className="text-[10px] text-slate-500 font-semibold">Search Ledger</label>
                  <div className="relative">
                    <Search size={12} className="absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type="text"
                      value={revenueSearch}
                      onChange={(e) => {
                        setRevenueSearch(e.target.value);
                        setRevenueCurrentPage(1);
                      }}
                      placeholder="Txn ID, Loan ID, borrower..."
                      className="form-input w-full pl-8 pr-3 py-1.5 text-[10px] rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50"
                    />
                  </div>
                </div>

                {/* Revenue Type */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-semibold">Revenue Type</label>
                  <select
                    value={revenueTypeFilter}
                    onChange={(e) => {
                      setRevenueTypeFilter(e.target.value);
                      setRevenueCurrentPage(1);
                    }}
                    className="form-select w-full px-3 py-1.5 text-[10px] rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="all">All Types</option>
                    <option value="Processing Fee">Processing Fee</option>
                    <option value="Platform Commission">Platform Commission</option>
                  </select>
                </div>

                {/* Lender */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-semibold">Lender / Partner</label>
                  <select
                    value={revenueLenderFilter}
                    onChange={(e) => {
                      setRevenueLenderFilter(e.target.value);
                      setRevenueCurrentPage(1);
                    }}
                    className="form-select w-full px-3 py-1.5 text-[10px] rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="all">All Lenders</option>
                    <option value="SBI Capital Finance">SBI Capital Finance</option>
                    <option value="HDFC Mortgage">HDFC Mortgage</option>
                    <option value="Bajaj Home Finance">Bajaj Home Finance</option>
                    <option value="LIC Housing Finance">LIC Housing Finance</option>
                  </select>
                </div>

                {/* Payment Status */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-semibold">Payment Status</label>
                  <select
                    value={revenueStatusFilter}
                    onChange={(e) => {
                      setRevenueStatusFilter(e.target.value);
                      setRevenueCurrentPage(1);
                    }}
                    className="form-select w-full px-3 py-1.5 text-[10px] rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="all">All Status</option>
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>

                {/* Date Range */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-semibold">Date Range</label>
                  <select
                    value={revenueDateFilter}
                    onChange={(e) => {
                      setRevenueDateFilter(e.target.value);
                      setRevenueCurrentPage(1);
                    }}
                    className="form-select w-full px-3 py-1.5 text-[10px] rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="all">All Dates</option>
                    <option value="jun_2025">Jun 2025</option>
                    <option value="may_2025">May 2025</option>
                  </select>
                </div>

                {/* Loan ID dropdown */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-semibold">Loan Reference ID</label>
                  <select
                    value={revenueLoanIdFilter}
                    onChange={(e) => {
                      setRevenueLoanIdFilter(e.target.value);
                      setRevenueCurrentPage(1);
                    }}
                    className="form-select w-full px-3 py-1.5 text-[10px] rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="all">All Loans</option>
                    <option value="LBL000042">LBL000042</option>
                    <option value="LBL000045">LBL000045</option>
                    <option value="LBL000048">LBL000048</option>
                    <option value="LBL000051">LBL000051</option>
                    <option value="LBL000053">LBL000053</option>
                    <option value="LBL000054">LBL000054</option>
                  </select>
                </div>

                {/* Borrower dropdown */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-semibold">Borrower Profile</label>
                  <select
                    value={revenueBorrowerFilter}
                    onChange={(e) => {
                      setRevenueBorrowerFilter(e.target.value);
                      setRevenueCurrentPage(1);
                    }}
                    className="form-select w-full px-3 py-1.5 text-[10px] rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="all">All Borrowers</option>
                    <option value="Arjun Sharma">Arjun Sharma</option>
                    <option value="Priya Nair">Priya Nair</option>
                    <option value="Rajesh Gupta">Rajesh Gupta</option>
                    <option value="Amit Kumar">Amit Kumar</option>
                    <option value="Sunita Patel">Sunita Patel</option>
                    <option value="Rohan Mehta">Rohan Mehta</option>
                  </select>
                </div>

                {/* Amount Range dropdown */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-semibold">Amount Range</label>
                  <select
                    value={revenueAmountFilter}
                    onChange={(e) => {
                      setRevenueAmountFilter(e.target.value);
                      setRevenueCurrentPage(1);
                    }}
                    className="form-select w-full px-3 py-1.5 text-[10px] rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="all">All Ranges</option>
                    <option value="under_30k">Under ₹30,000</option>
                    <option value="30k_100k">₹30,000 - ₹1,00,000</option>
                    <option value="over_100k">Over ₹1,00,000</option>
                  </select>
                </div>

                {/* Payment Method dropdown */}
                <div className="space-y-1 col-span-2 md:col-span-1">
                  <label className="text-[10px] text-slate-500 font-semibold">Payment Method</label>
                  <select
                    value={revenueMethodFilter}
                    onChange={(e) => {
                      setRevenueMethodFilter(e.target.value);
                      setRevenueCurrentPage(1);
                    }}
                    className="form-select w-full px-3 py-1.5 text-[10px] rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="all">All Methods</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="UPI">UPI</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Ledger Table Section */}
            <div className="glass-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-bold text-sm" style={{ fontFamily: 'Outfit' }}>Revenue Ledger</h3>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-800/40 border border-slate-800 px-3 py-1 rounded-xl">
                  {filteredRevenue.length} Ledger Records
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="data-table text-left">
                  <thead>
                    <tr>
                      <th className="text-[10px]">TRANSACTION ID</th>
                      <th className="text-[10px]">LOAN ID</th>
                      <th className="text-[10px]">BORROWER</th>
                      <th className="text-[10px]">LENDER</th>
                      <th className="text-[10px] whitespace-nowrap">REVENUE TYPE</th>
                      <th className="text-[10px]">AMOUNT</th>
                      <th className="text-[10px]">GST (18%)</th>
                      <th className="text-[10px]">NET REVENUE</th>
                      <th className="text-[10px] whitespace-nowrap">PAYMENT METHOD</th>
                      <th className="text-[10px]">DATE</th>
                      <th className="text-[10px]">STATUS</th>
                      <th className="text-[10px] text-center">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedRevenue.length === 0 ? (
                      <tr>
                        <td colSpan={12} className="text-center text-slate-500 py-8 text-xs">
                          No matching revenue records found in global ledger.
                        </td>
                      </tr>
                    ) : (
                      paginatedRevenue.map((r) => (
                        <tr key={r.id} className="hover:bg-white/5 transition-all">
                          <td className="text-indigo-400 font-mono text-xs font-bold">{r.id}</td>
                          <td className="text-indigo-400 font-mono text-xs font-bold">{r.loanId}</td>
                          <td className="text-white font-bold text-sm">{r.borrower}</td>
                          <td className="text-slate-305 text-xs flex items-center gap-1.5 py-3 whitespace-nowrap">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            {r.lender}
                          </td>
                          <td className="whitespace-nowrap">
                            <span className={`whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                              r.type === 'Processing Fee' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                            }`}>
                              {r.type}
                            </span>
                          </td>
                          <td className="text-white font-bold text-sm">₹{r.amount.toLocaleString()}</td>
                          <td className="text-slate-400 text-xs">₹{r.gst.toLocaleString()}</td>
                          <td className="text-emerald-400 font-bold text-sm">₹{r.netRevenue.toLocaleString()}</td>
                          <td className="whitespace-nowrap">
                            <span className="whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                              {r.paymentMethod}
                            </span>
                          </td>
                          <td className="text-slate-500 text-xs font-mono whitespace-nowrap">{r.date}</td>
                          <td>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                              r.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            }`}>
                              {r.status}
                            </span>
                          </td>
                          <td>
                            <div className="flex items-center justify-center gap-1.5">
                              <button 
                                onClick={() => handleViewRevenueDetails(r)}
                                className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                                title="View Details"
                              >
                                <Eye size={14} />
                              </button>
                              <button 
                                onClick={() => handleViewInvoice(r)}
                                className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                                title="View Invoice"
                              >
                                <FileText size={14} />
                              </button>
                              <button 
                                onClick={() => {
                                  setToastConfig({ message: `📥 Downloading invoice receipt for transaction "${r.id}"`, type: 'success' });
                                }}
                                className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                                title="Download Receipt"
                              >
                                <Download size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              {totalRevenuePages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-900 gap-4">
                  <span className="text-[10px] text-slate-500 font-semibold">
                    Showing {(revenueCurrentPage - 1) * revenuePerPage + 1} to {Math.min(revenueCurrentPage * revenuePerPage, filteredRevenue.length)} of {filteredRevenue.length} entries
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button
                      disabled={revenueCurrentPage === 1}
                      onClick={() => setRevenueCurrentPage(prev => Math.max(prev - 1, 1))}
                      className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    
                    {Array.from({ length: totalRevenuePages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setRevenueCurrentPage(page)}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                          revenueCurrentPage === page
                            ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                            : 'border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    
                    <button
                      disabled={revenueCurrentPage === totalRevenuePages}
                      onClick={() => setRevenueCurrentPage(prev => Math.min(prev + 1, totalRevenuePages))}
                      className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Visual Analytics Segment */}
            <div className="border-t border-slate-900/50 pt-6">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left Side: Graphs Container */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold text-sm">Revenue Analytics Dashboard</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Real-time analysis of processing fees and lender commission shares</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-xl flex items-center gap-1.5">
                      <Activity size={12} className="animate-pulse" /> Live Tracking
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Revenue Trend LineChart */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Revenue Growth Trend</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Monthly operational revenue trajectory (Lakhs)</p>
                      </div>
                      <div className="h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={MONTHLY_REVENUE_CHART_DATA}>
                            <defs>
                              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 9 }} />
                            <YAxis tick={{ fill: '#64748b', fontSize: 9 }} unit="L" />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Revenue Source Splits PieChart */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Revenue Source Breakdown</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Portfolio service components contribution</p>
                      </div>
                      <div className="h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={REVENUE_SOURCE_SPLIT}
                              cx="50%"
                              cy="50%"
                              innerRadius={35}
                              outerRadius={55}
                              paddingAngle={4}
                              dataKey="value"
                            >
                              {REVENUE_SOURCE_SPLIT.map((entry, idx) => (
                                <Cell key={`cell-${idx}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12 }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-900/60">
                        {REVENUE_SOURCE_SPLIT.map((entry, idx) => (
                          <div key={idx} className="text-center">
                            <span className="text-[8px] text-slate-500 font-semibold block truncate">{entry.name}</span>
                            <span className="text-[10px] font-bold mt-0.5 block" style={{ color: entry.color }}>
                              {entry.value}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Monthly Revenue BarChart */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Monthly Gross Revenue</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Total platform earnings by month (Lakhs)</p>
                      </div>
                      <div className="h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={MONTHLY_REVENUE_CHART_DATA}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 9 }} />
                            <YAxis tick={{ fill: '#64748b', fontSize: 9 }} unit="L" />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="amount" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Payment Breakdown PieChart */}
                    <div className="glass-card p-5 flex flex-col justify-between min-h-[280px]">
                      <div>
                        <h5 className="text-white font-semibold text-xs mb-1">Settlement Method Split</h5>
                        <p className="text-[10px] text-slate-500 mb-2">Total settlement channel percentage share</p>
                      </div>
                      <div className="h-40 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={PAYMENT_BREAKDOWN_DATA}
                              cx="50%"
                              cy="50%"
                              innerRadius={0}
                              outerRadius={55}
                              dataKey="value"
                            >
                              {PAYMENT_BREAKDOWN_DATA.map((entry, idx) => (
                                <Cell key={`cell-${idx}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12 }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="grid grid-cols-5 gap-1 pt-2 border-t border-slate-900/60 text-center">
                        {PAYMENT_BREAKDOWN_DATA.map((entry, idx) => (
                          <div key={idx} className="space-y-0.5">
                            <span className="text-[7px] text-slate-500 font-semibold block truncate">{entry.name}</span>
                            <span className="text-[9px] font-extrabold block" style={{ color: entry.color }}>
                              {entry.value}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side: Sidebar Widgets Container */}
                <div className="w-full lg:w-80 space-y-6">
                  {/* Leaderboard: Lender Revenue contribution */}
                  <div className="glass-card p-5 space-y-4 text-left">
                    <div>
                      <h4 className="text-white font-bold text-xs" style={{ fontFamily: 'Outfit' }}>Credit Partners Ledger Share</h4>
                      <p className="text-[9px] text-slate-500 mt-0.5">Total processing and commission cuts by lender (Lakhs)</p>
                    </div>

                    <div className="space-y-3">
                      {LENDER_REVENUE_LEADERBOARD.map((partner, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-300 font-semibold flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              {partner.name}
                            </span>
                            <span className="text-white font-bold">₹{partner.amount.toFixed(1)} L</span>
                          </div>
                          <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full" 
                              style={{ width: `${Math.min(100, (partner.amount / 55.0) * 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Revenue insights sub-widget */}
                  <div className="glass-card p-5 space-y-4 text-left">
                    <div className="flex items-center gap-1.5 text-xs text-white font-bold">
                      <TrendingUp size={14} className="text-indigo-400" />
                      <span>Revenue Insights</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-[#080d1a] border border-slate-900 p-2.5 rounded-xl">
                        <span className="text-[8px] text-slate-500 block">Peak Month</span>
                        <p className="text-[10px] font-bold text-white mt-0.5">May 2025</p>
                        <span className="text-[9px] text-emerald-400 mt-0.5 block font-bold">₹30.7 L</span>
                      </div>
                      <div className="bg-[#080d1a] border border-slate-900 p-2.5 rounded-xl">
                        <span className="text-[8px] text-slate-500 block">Top Lender</span>
                        <p className="text-[10px] font-bold text-white mt-0.5 truncate">SBI Capital</p>
                        <span className="text-[9px] text-indigo-400 mt-0.5 block font-bold">₹52.4 L</span>
                      </div>
                      <div className="bg-[#080d1a] border border-slate-900 p-2.5 rounded-xl">
                        <span className="text-[8px] text-slate-500 block">Avg Rev / Loan</span>
                        <p className="text-[11px] font-bold text-white mt-0.5">₹37,500</p>
                      </div>
                      <div className="bg-[#080d1a] border border-slate-900 p-2.5 rounded-xl">
                        <span className="text-[8px] text-slate-500 block">Avg Comm / Loan</span>
                        <p className="text-[11px] font-bold text-white mt-0.5">₹18,450</p>
                      </div>
                      <div className="bg-[#080d1a] border border-slate-900 p-2.5 rounded-xl">
                        <span className="text-[8px] text-slate-500 block">Profit Margin</span>
                        <p className="text-[11px] font-bold text-emerald-400 mt-0.5">28.6%</p>
                      </div>
                      <div className="bg-[#080d1a] border border-slate-900 p-2.5 rounded-xl">
                        <span className="text-[8px] text-slate-500 block">Invoices Generated</span>
                        <p className="text-[11px] font-bold text-white mt-0.5">1,287</p>
                      </div>
                    </div>
                  </div>

                  {/* AI Revenue insights sub-widget */}
                  <div className="glass-card p-5 space-y-4 text-left">
                    <div className="flex items-center gap-1.5 text-xs text-white font-bold">
                      <Brain size={14} className="text-emerald-400" />
                      <span>AI Revenue Insights</span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between items-center text-[10px] mb-1">
                          <span className="text-slate-400 font-semibold">Collection Efficiency</span>
                          <span className="text-emerald-400 font-bold">96.0%</span>
                        </div>
                        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: '96%' }} />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-[10px] pt-1">
                        <div>
                          <span className="text-slate-500 block">Forecast (Next M)</span>
                          <span className="text-white font-bold block mt-0.5">₹32.6 L</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Outstanding</span>
                          <span className="text-rose-400 font-bold block mt-0.5">₹18.5 L</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Default Risk</span>
                          <span className="text-emerald-400 font-bold block mt-0.5">Low</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Stability Score</span>
                          <span className="text-indigo-400 font-bold block mt-0.5">88/100</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Revenue Alerts widget */}
                  <div className="glass-card p-5 space-y-3 text-left">
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-900/60">
                      <div className="flex items-center gap-1.5 text-xs text-white font-bold">
                        <AlertTriangle size={14} className="text-amber-400 animate-pulse" />
                        <span>Revenue Center Alerts</span>
                      </div>
                      <button className="text-[9px] text-indigo-400 hover:underline">View All</button>
                    </div>
                    <div className="space-y-2">
                      <div className="bg-[#080d1a] border border-slate-900 p-2 rounded-xl text-[9px] text-slate-300 leading-normal flex items-start gap-2 col-span-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1 shrink-0" />
                        <div>
                          <p>3 lender commissions are pending settlement</p>
                          <span className="text-[8px] text-slate-600 block mt-0.5 font-semibold">2 hours ago</span>
                        </div>
                      </div>
                      <div className="bg-[#080d1a] border border-slate-900 p-2 rounded-xl text-[9px] text-slate-300 leading-normal flex items-start gap-2 col-span-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1 shrink-0" />
                        <div>
                          <p>5 invoices are pending payment</p>
                          <span className="text-[8px] text-slate-600 block mt-0.5 font-semibold">5 hours ago</span>
                        </div>
                      </div>
                      <div className="bg-[#080d1a] border border-slate-900 p-2 rounded-xl text-[9px] text-slate-300 leading-normal flex items-start gap-2 col-span-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1 shrink-0" />
                        <div>
                          <p>GST filing is due in 5 days</p>
                          <span className="text-[8px] text-slate-600 block mt-0.5 font-semibold">1 day ago</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        )}

        {/* ==================== 8. ANALYTICS TAB ==================== */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Analytics Control</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Overview of platform performance and key metrics</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button 
                  onClick={() => setToastConfig({ message: '📅 Calendar range selector matches initial May 2024 billing period.', type: 'success' })}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1a]/50 text-[10px] font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer transition-all"
                >
                  <Calendar size={12} className="text-indigo-650 dark:text-indigo-455" />
                  <span>{analyticsDateRange}</span>
                </button>
                <button 
                  onClick={() => setIsAnalyticsFilterOpen(!isAnalyticsFilterOpen)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-bold cursor-pointer transition-all ${
                    isAnalyticsFilterOpen 
                      ? 'bg-indigo-50/80 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/30' 
                      : 'bg-white dark:bg-[#080d1a]/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                  }`}
                >
                  <Filter size={12} className={isAnalyticsFilterOpen ? 'text-indigo-655' : 'text-indigo-600 dark:text-indigo-400'} />
                  <span>Filters</span>
                </button>
                <button 
                  onClick={() => setToastConfig({ message: '📥 Exporting analytics summary report package (XLSX / Charts Summary PDF)...', type: 'success' })}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-[10px] font-bold text-white cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.2)] dark:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all"
                >
                  <Download size={12} />
                  <span>Export</span>
                </button>
              </div>
            </div>

            {/* Filter Toggle Panel */}
            {isAnalyticsFilterOpen && (
              <div className="glass-card p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left animate-slide-up">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-bold uppercase">Loan Category Filter</label>
                  <select
                    value={analyticsLoanType}
                    onChange={(e) => {
                      setAnalyticsLoanType(e.target.value);
                      setToastConfig({ message: `🔍 Analytics filtered by category: "${e.target.value}"`, type: 'success' });
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">All Categories</option>
                    <option value="Personal Loan">Personal Loan</option>
                    <option value="Business Loan">Business Loan</option>
                    <option value="Home Loan">Home Loan</option>
                    <option value="Car Loan">Car Loan</option>
                    <option value="Education Loan">Education Loan</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-bold uppercase">AI Underwriting Risk Tier</label>
                  <select
                    value={analyticsRiskTier}
                    onChange={(e) => {
                      setAnalyticsRiskTier(e.target.value);
                      setToastConfig({ message: `🛡️ Analytics filtered by risk tier: "${e.target.value}"`, type: 'success' });
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="all">All Risk Tiers</option>
                    <option value="Low">Low Risk</option>
                    <option value="Medium">Medium Risk</option>
                    <option value="High">High Risk</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-bold uppercase">Quick Date Presets</label>
                  <select
                    value={analyticsDateRange}
                    onChange={(e) => {
                      setAnalyticsDateRange(e.target.value);
                      setToastConfig({ message: `📅 Analytics timeline updated to "${e.target.value}"`, type: 'success' });
                    }}
                    className="form-select w-full text-xs"
                  >
                    <option value="01 May 2024 - 31 May 2024">Current Month (May 2024)</option>
                    <option value="01 Jan 2024 - 30 Jun 2024">Last 6 Months</option>
                    <option value="01 Jan 2023 - 31 Dec 2023">Last Year (CY 2023)</option>
                  </select>
                </div>
              </div>
            )}

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              {/* Card 1 */}
              <div className="stat-card p-4 flex flex-col justify-between min-h-[114px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 dark:text-slate-400 font-bold uppercase tracking-wider">Total Loan Apps</span>
                    <FileText size={15} className="text-indigo-400" />
                  </div>
                  <p className="text-2xl font-black text-white mt-1.5" style={{ fontFamily: 'Outfit' }}>
                    {analyticsLoanType === 'all' ? '24,532' : analyticsLoanType === 'Personal Loan' ? '9,420' : analyticsLoanType === 'Business Loan' ? '7,040' : analyticsLoanType === 'Home Loan' ? '4,320' : '2,520'}
                  </p>
                </div>
                <div className="flex items-center gap-1 mt-1.5 text-[11px] whitespace-nowrap">
                  <span className="text-emerald-500 font-bold flex items-center">↑ 12.5%</span>
                  <span className="text-slate-500 font-medium">vs Apr 2024</span>
                </div>
              </div>
              {/* Card 2 */}
              <div className="stat-card p-4 flex flex-col justify-between min-h-[114px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 dark:text-slate-400 font-bold uppercase tracking-wider">Approval Rate</span>
                    <CheckCircle size={15} className="text-emerald-400" />
                  </div>
                  <p className="text-2xl font-black text-emerald-400 mt-1.5" style={{ fontFamily: 'Outfit' }}>
                    {analyticsRiskTier === 'all' ? '68.42%' : analyticsRiskTier === 'Low' ? '92.15%' : analyticsRiskTier === 'Medium' ? '74.30%' : '21.50%'}
                  </p>
                </div>
                <div className="flex items-center gap-1 mt-1.5 text-[11px] whitespace-nowrap">
                  <span className="text-emerald-500 font-bold flex items-center">↑ 5.3%</span>
                  <span className="text-slate-500 font-medium">vs Apr 2024</span>
                </div>
              </div>
              {/* Card 3 */}
              <div className="stat-card p-4 flex flex-col justify-between min-h-[114px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 dark:text-slate-400 font-bold uppercase tracking-wider">Rejection Rate</span>
                    <UserX size={15} className="text-rose-400" />
                  </div>
                  <p className="text-2xl font-black text-white mt-1.5" style={{ fontFamily: 'Outfit' }}>
                    {analyticsRiskTier === 'all' ? '18.73%' : analyticsRiskTier === 'Low' ? '3.80%' : analyticsRiskTier === 'Medium' ? '14.20%' : '65.40%'}
                  </p>
                </div>
                <div className="flex items-center gap-1 mt-1.5 text-[11px] whitespace-nowrap">
                  <span className="text-rose-550 font-bold flex items-center">↓ 3.2%</span>
                  <span className="text-slate-500 font-medium">vs Apr 2024</span>
                </div>
              </div>
              {/* Card 4 */}
              <div className="stat-card p-4 flex flex-col justify-between min-h-[114px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 dark:text-slate-400 font-bold uppercase tracking-wider">Total Disbursed</span>
                    <TrendingUp size={15} className="text-indigo-400" />
                  </div>
                  <p className="text-2xl font-black text-white mt-1.5" style={{ fontFamily: 'Outfit' }}>
                    ₹{analyticsLoanType === 'all' ? '128.45' : analyticsLoanType === 'Personal Loan' ? '48.50' : analyticsLoanType === 'Business Loan' ? '38.20' : analyticsLoanType === 'Home Loan' ? '24.60' : '12.10'} Cr
                  </p>
                </div>
                <div className="flex items-center gap-1 mt-1.5 text-[11px] whitespace-nowrap">
                  <span className="text-emerald-500 font-bold flex items-center">↑ 15.8%</span>
                  <span className="text-slate-500 font-medium">vs Apr 2024</span>
                </div>
              </div>
              {/* Card 5 */}
              <div className="stat-card p-4 flex flex-col justify-between min-h-[114px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 dark:text-slate-400 font-bold uppercase tracking-wider">Total Revenue</span>
                    <DollarSign size={15} className="text-purple-400" />
                  </div>
                  <p className="text-2xl font-black text-white mt-1.5" style={{ fontFamily: 'Outfit' }}>
                    ₹{analyticsLoanType === 'all' ? '8.34' : analyticsLoanType === 'Personal Loan' ? '3.20' : analyticsLoanType === 'Business Loan' ? '2.40' : analyticsLoanType === 'Home Loan' ? '1.50' : '0.90'} Cr
                  </p>
                </div>
                <div className="flex items-center gap-1 mt-1.5 text-[11px] whitespace-nowrap">
                  <span className="text-emerald-500 font-bold flex items-center">↑ 11.3%</span>
                  <span className="text-slate-500 font-medium">vs Apr 2024</span>
                </div>
              </div>
              {/* Card 6 */}
              <div className="stat-card p-4 flex flex-col justify-between min-h-[114px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 dark:text-slate-400 font-bold uppercase tracking-wider">Active Loans</span>
                    <ClipboardList size={15} className="text-orange-400" />
                  </div>
                  <p className="text-2xl font-black text-white mt-1.5" style={{ fontFamily: 'Outfit' }}>
                    {analyticsLoanType === 'all' ? '15,672' : analyticsLoanType === 'Personal Loan' ? '6,140' : analyticsLoanType === 'Business Loan' ? '4,320' : analyticsLoanType === 'Home Loan' ? '2,890' : '1,530'}
                  </p>
                </div>
                <div className="flex items-center gap-1 mt-1.5 text-[11px] whitespace-nowrap">
                  <span className="text-emerald-500 font-bold flex items-center">↑ 8.7%</span>
                  <span className="text-slate-500 font-medium">vs Apr 2024</span>
                </div>
              </div>
              {/* Card 7 */}
              <div className="stat-card p-4 flex flex-col justify-between min-h-[114px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 dark:text-slate-400 font-bold uppercase tracking-wider">Overdue Loans</span>
                    <AlertTriangle size={15} className="text-amber-400" />
                  </div>
                  <p className="text-2xl font-black text-white mt-1.5" style={{ fontFamily: 'Outfit' }}>
                    {analyticsLoanType === 'all' ? '1,245' : analyticsLoanType === 'Personal Loan' ? '480' : analyticsLoanType === 'Business Loan' ? '320' : analyticsLoanType === 'Home Loan' ? '210' : '135'}
                  </p>
                </div>
                <div className="flex items-center gap-1 mt-1.5 text-[11px] whitespace-nowrap">
                  <span className="text-rose-550 font-bold flex items-center">↑ 6.4%</span>
                  <span className="text-slate-500 font-medium">vs Apr 2024</span>
                </div>
              </div>
              {/* Card 8 */}
              <div className="stat-card p-4 flex flex-col justify-between min-h-[114px]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 dark:text-slate-400 font-bold uppercase tracking-wider">Avg Loan Size</span>
                    <DollarSign size={15} className="text-sky-400" />
                  </div>
                  <p className="text-2xl font-black text-white mt-1.5" style={{ fontFamily: 'Outfit' }}>₹2.68 L</p>
                </div>
                <div className="flex items-center gap-1 mt-1.5 text-[11px] whitespace-nowrap">
                  <span className="text-emerald-500 font-bold flex items-center">↑ 4.6%</span>
                  <span className="text-slate-500 font-medium">vs Apr 2024</span>
                </div>
              </div>
            </div>

            {/* Charts Section - 3 Column Layout Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Chart 1: Loan Applications Trend */}
              <div className="glass-card p-4 flex flex-col justify-between min-h-[250px]">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-white font-semibold text-xs">Loan Applications Trend</h5>
                    <span className="text-[8px] text-slate-500 block">CY solid vs LY dashed comparisons</span>
                  </div>
                  <select className="px-1.5 py-0.5 text-[8px] rounded-lg border border-slate-800 bg-[#080d1a] text-slate-400 focus:outline-none cursor-pointer">
                    <option>Monthly</option>
                  </select>
                </div>
                <div className="h-32 mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { month: 'Jan', applications: 8000, applicationsLY: 6100, disbursed: 5000, disbursedLY: 3800 },
                      { month: 'Feb', applications: 11000, applicationsLY: 8500, disbursed: 7000, disbursedLY: 5200 },
                      { month: 'Mar', applications: 14000, applicationsLY: 10500, disbursed: 9000, disbursedLY: 6900 },
                      { month: 'Apr', applications: 13000, applicationsLY: 9800, disbursed: 8500, disbursedLY: 6100 },
                      { month: 'May', applications: 16500, applicationsLY: 12200, disbursed: 11000, disbursedLY: 8100 },
                      { month: 'Jun', applications: 18000, applicationsLY: 13500, disbursed: 12000, disbursedLY: 9200 },
                    ]} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                      <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v/1000}K`} />
                      <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 8, fontSize: 8 }} />
                      <Line type="monotone" dataKey="applications" name="Apps (CY)" stroke="#6366f1" strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 4 }} />
                      <Line type="monotone" dataKey="applicationsLY" name="Apps (LY)" stroke="#818cf8" strokeWidth={1} strokeDasharray="3 3" dot={{ r: 1 }} />
                      <Line type="monotone" dataKey="disbursed" name="Disb (CY)" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} />
                      <Line type="monotone" dataKey="disbursedLY" name="Disb (LY)" stroke="#34d399" strokeWidth={1} strokeDasharray="3 3" dot={{ r: 1 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Loan Approval vs Rejection */}
              <div className="glass-card p-4 flex flex-col justify-between min-h-[250px]">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-white font-semibold text-xs">Loan Approval vs Rejection</h5>
                    <span className="text-[8px] text-slate-500 block">Overall proposal assessment split</span>
                  </div>
                  <select className="px-1.5 py-0.5 text-[8px] rounded-lg border border-slate-800 bg-[#080d1a] text-slate-400 focus:outline-none cursor-pointer">
                    <option>Monthly</option>
                  </select>
                </div>
                <div className="relative h-32 flex items-center justify-center mt-2">
                  <div className="absolute flex flex-col items-center justify-center text-center" style={{ left: '42%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                    <span className="text-[13px] font-black text-white leading-none font-mono">24,532</span>
                    <span className="text-[7px] text-slate-500 font-semibold uppercase tracking-wider mt-1">Total</span>
                  </div>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Approved', value: 16784, percentage: 68.42, color: '#10b981' },
                          { name: 'Rejected', value: 4596, percentage: 18.73, color: '#ef4444' },
                          { name: 'Pending', value: 3152, percentage: 12.85, color: '#f59e0b' },
                        ]}
                        cx="42%"
                        cy="50%"
                        innerRadius={32}
                        outerRadius={44}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {[
                          { name: 'Approved', value: 16784, percentage: 68.42, color: '#10b981' },
                          { name: 'Rejected', value: 4596, percentage: 18.73, color: '#ef4444' },
                          { name: 'Pending', value: 3152, percentage: 12.85, color: '#f59e0b' },
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: any) => [v.toLocaleString(), 'Count']} contentStyle={{ fontSize: 8, borderRadius: 8 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-0.5 text-[7px] text-slate-400">
                    {[
                      { name: 'Approved', percentage: 68.42, color: '#10b981' },
                      { name: 'Rejected', percentage: 18.73, color: '#ef4444' },
                    ].map((entry, idx) => (
                      <div key={idx} className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                        <span className="font-semibold text-white">{entry.percentage}%</span>
                        <span>{entry.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Chart 3: Revenue Trend with Last Year Comparison */}
              <div className="glass-card p-4 flex flex-col justify-between min-h-[250px]">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-white font-semibold text-xs">Revenue Trend</h5>
                    <span className="text-[8px] text-slate-500 block">CY Solid vs LY Dashed comparison</span>
                  </div>
                  <select className="px-1.5 py-0.5 text-[8px] rounded-lg border border-slate-800 bg-[#080d1a] text-slate-400 focus:outline-none cursor-pointer">
                    <option>Monthly</option>
                  </select>
                </div>
                <div className="h-32 mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={[
                      { month: 'Jan', revenue: 2.1, revenueLY: 1.6 },
                      { month: 'Feb', revenue: 3.8, revenueLY: 2.9 },
                      { month: 'Mar', revenue: 5.5, revenueLY: 4.1 },
                      { month: 'Apr', revenue: 4.8, revenueLY: 3.5 },
                      { month: 'May', revenue: 7.2, revenueLY: 5.8 },
                      { month: 'Jun', revenue: 8.34, revenueLY: 6.5 },
                    ]} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                      <defs>
                        <linearGradient id="colorRev5" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                      <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}Cr`} />
                      <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 8, fontSize: 8 }} />
                      <Area type="monotone" dataKey="revenue" name="Revenue (CY)" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRev5)" />
                      <Line type="monotone" dataKey="revenueLY" name="Revenue (LY)" stroke="#c084fc" strokeWidth={1.5} strokeDasharray="4 4" dot={{ r: 1 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 4: Disbursement Trend with Last Year Comparison */}
              <div className="glass-card p-4 flex flex-col justify-between min-h-[250px]">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-white font-semibold text-xs">Disbursement Trend</h5>
                    <span className="text-[8px] text-slate-500 block">CY Solid vs LY Dashed comparison</span>
                  </div>
                  <select className="px-1.5 py-0.5 text-[8px] rounded-lg border border-slate-800 bg-[#080d1a] text-slate-400 focus:outline-none cursor-pointer">
                    <option>Monthly</option>
                  </select>
                </div>
                <div className="h-32 mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={[
                      { month: 'Jan', disbursement: 32.4, disbursementLY: 24.1 },
                      { month: 'Feb', disbursement: 58.6, disbursementLY: 41.5 },
                      { month: 'Mar', disbursement: 88.2, disbursementLY: 62.8 },
                      { month: 'Apr', disbursement: 78.4, disbursementLY: 58.0 },
                      { month: 'May', disbursement: 112.5, disbursementLY: 84.6 },
                      { month: 'Jun', disbursement: 128.45, disbursementLY: 92.3 },
                    ]} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                      <defs>
                        <linearGradient id="colorDis4" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                      <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}Cr`} />
                      <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 8, fontSize: 8 }} />
                      <Area type="monotone" dataKey="disbursement" name="Disb (CY)" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorDis4)" />
                      <Line type="monotone" dataKey="disbursementLY" name="Disb (LY)" stroke="#a7f3d0" strokeWidth={1.5} strokeDasharray="4 4" dot={{ r: 1 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
              {/* Chart 5: Borrower Growth comparing CY vs LY */}
              <div className="glass-card p-4 flex flex-col justify-between min-h-[250px]">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-white font-semibold text-xs">Borrower Growth</h5>
                    <span className="text-[8px] text-slate-500 block">CY Solid vs LY Gray bar comparison</span>
                  </div>
                  <select className="px-1.5 py-0.5 text-[8px] rounded-lg border border-slate-800 bg-[#080d1a] text-slate-400 focus:outline-none cursor-pointer">
                    <option>Monthly</option>
                  </select>
                </div>
                <div className="h-32 mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { month: 'Jan', cy: 3500, ly: 2800 },
                      { month: 'Feb', cy: 5200, ly: 3900 },
                      { month: 'Mar', cy: 4800, ly: 3600 },
                      { month: 'Apr', cy: 4500, ly: 3100 },
                      { month: 'May', cy: 3800, ly: 2900 },
                      { month: 'Jun', cy: 4200, ly: 3200 },
                    ]} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.05)" />
                      <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 8, fontSize: 8 }} />
                      <Bar dataKey="cy" name="This Year" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="ly" name="Last Year" fill="#94a3b8" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 6: Loan Category Distribution */}
              <div className="glass-card p-4 flex flex-col justify-between min-h-[250px]">
                <div>
                  <h5 className="text-white font-semibold text-xs">Loan Category Split</h5>
                  <span className="text-[8px] text-slate-500 block">Segment-wise active loan values</span>
                </div>
                <div className="relative h-32 flex items-center justify-center mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Personal Loan', value: 38.4, color: '#8b5cf6' },
                          { name: 'Business Loan', value: 28.7, color: '#3b82f6' },
                          { name: 'Home Loan', value: 17.6, color: '#f97316' },
                          { name: 'Car Loan', value: 10.3, color: '#0ea5e9' },
                          { name: 'Education Loan', value: 5.0, color: '#ef4444' },
                        ]}
                        cx="38%"
                        cy="50%"
                        innerRadius={26}
                        outerRadius={38}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {[
                          { name: 'Personal Loan', value: 38.4, color: '#8b5cf6' },
                          { name: 'Business Loan', value: 28.7, color: '#3b82f6' },
                          { name: 'Home Loan', value: 17.6, color: '#f97316' },
                          { name: 'Car Loan', value: 10.3, color: '#0ea5e9' },
                          { name: 'Education Loan', value: 5.0, color: '#ef4444' },
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: any) => [`${v}%`, 'Share']} contentStyle={{ fontSize: 8, borderRadius: 8 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-0.5 text-[6.5px] text-slate-400">
                    {[
                      { name: 'Personal', value: 38.4, color: '#8b5cf6' },
                      { name: 'Business', value: 28.7, color: '#3b82f6' },
                      { name: 'Home', value: 17.6, color: '#f97316' },
                      { name: 'Car', value: 10.3, color: '#0ea5e9' },
                      { name: 'Education', value: 5.0, color: '#ef4444' },
                    ].map((entry, idx) => (
                      <div key={idx} className="flex items-center gap-0.5">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                        <span className="font-semibold text-white">{entry.value}%</span>
                        <span className="truncate max-w-[42px]">{entry.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Chart 7: Top Lenders by Disbursement */}
              <div className="glass-card p-4 flex flex-col justify-between min-h-[250px]">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-white font-semibold text-xs">Top Lenders by Disbursement</h5>
                    <span className="text-[8px] text-slate-500 block">Lender transaction ledger shares</span>
                  </div>
                  <button 
                    onClick={() => {
                      setActiveTab('lenders');
                      router.push('/super-admin/dashboard?tab=lenders');
                    }}
                    className="text-[8px] text-indigo-400 hover:underline cursor-pointer font-bold"
                  >
                    View All
                  </button>
                </div>
                <div className="overflow-x-auto text-[8.5px] mt-2 flex-1">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-900/60 text-slate-500">
                        <th className="pb-1 font-bold">LENDER</th>
                        <th className="pb-1 font-bold text-right">DISBURSED</th>
                        <th className="pb-1 font-bold text-right font-mono">LOANS</th>
                        <th className="pb-1 font-bold text-right">GROWTH</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-300 font-medium divide-y divide-slate-900/30">
                      {[
                        { name: 'Lender One', amount: 28.45, loans: 3245, growth: '12.4%' },
                        { name: 'Lender Two', amount: 22.18, loans: 2987, growth: '11.1%' },
                        { name: 'Lender Three', amount: 18.73, loans: 2456, growth: '8.7%' },
                        { name: 'Lender Four', amount: 15.42, loans: 1987, growth: '7.3%' },
                        { name: 'Lender Five', amount: 11.58, loans: 1543, growth: '6.2%' },
                      ].map((l, idx) => (
                        <tr key={idx} className="hover:bg-white/2">
                          <td className="py-1.5 text-white font-bold whitespace-nowrap">{l.name}</td>
                          <td className="py-1.5 text-right font-bold">₹{l.amount} Cr</td>
                          <td className="py-1.5 text-right font-mono">{l.loans.toLocaleString()}</td>
                          <td className="py-1.5 text-right text-emerald-400 font-bold">↑ {l.growth}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Chart 8: Loan Status Overview */}
              <div className="glass-card p-4 flex flex-col justify-between min-h-[250px]">
                <div>
                  <h5 className="text-white font-semibold text-xs">Loan Status Overview</h5>
                  <span className="text-[8px] text-slate-500 block">Proportions of portfolio states</span>
                </div>
                <div className="relative h-32 flex items-center justify-center mt-2">
                  <div className="absolute flex flex-col items-center justify-center text-center" style={{ left: '38%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                    <span className="text-[13px] font-black text-white leading-none font-mono">24,532</span>
                    <span className="text-[7px] text-slate-500 font-semibold uppercase tracking-wider mt-1">Total</span>
                  </div>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Disbursed', value: 15672, percentage: 63.9, color: '#10b981' },
                          { name: 'In Progress', value: 5432, percentage: 22.2, color: '#3b82f6' },
                          { name: 'Pending', value: 2187, percentage: 8.9, color: '#f59e0b' },
                          { name: 'Rejected', value: 1241, percentage: 5.0, color: '#ef4444' },
                        ]}
                        cx="38%"
                        cy="50%"
                        innerRadius={32}
                        outerRadius={44}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {[
                          { name: 'Disbursed', value: 15672, percentage: 63.9, color: '#10b981' },
                          { name: 'In Progress', value: 5432, percentage: 22.2, color: '#3b82f6' },
                          { name: 'Pending', value: 2187, percentage: 8.9, color: '#f59e0b' },
                          { name: 'Rejected', value: 1241, percentage: 5.0, color: '#ef4444' },
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: any) => [v.toLocaleString(), 'Count']} contentStyle={{ fontSize: 8, borderRadius: 8 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-1 text-[7px] text-slate-400">
                    {[
                      { name: 'Disbursed', value: 63.9, color: '#10b981' },
                      { name: 'In Progress', value: 22.2, color: '#3b82f6' },
                      { name: 'Pending', value: 8.9, color: '#f59e0b' },
                      { name: 'Rejected', value: 5.0, color: '#ef4444' },
                    ].map((entry, idx) => (
                      <div key={idx} className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: entry.color }} />
                        <span className="font-semibold text-white">{entry.value}%</span>
                        <span className="truncate max-w-[45px]">{entry.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row Tables & Performance Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Column 1: Recent Loan Applications */}
              <div className="glass-card p-4 space-y-3 flex flex-col justify-between text-left min-h-[220px]">
                <div className="flex items-center justify-between">
                  <h5 className="text-white font-bold text-xs">Recent Loan Applications</h5>
                  <button 
                    onClick={() => {
                      setActiveTab('loans');
                      router.push('/super-admin/dashboard?tab=loans');
                    }}
                    className="text-[9px] text-indigo-400 hover:underline cursor-pointer font-bold"
                  >
                    View All
                  </button>
                </div>
                <div className="overflow-x-auto text-[8.5px] flex-1">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-900/60 text-slate-500">
                        <th className="pb-1 font-bold">ID</th>
                        <th className="pb-1 font-bold">BORROWER</th>
                        <th className="pb-1 font-bold text-right">AMOUNT</th>
                        <th className="pb-1 font-bold text-center">STATUS</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-300 font-medium divide-y divide-slate-900/30">
                      {[
                        { id: 'LA-2024-1251', name: 'Rahul Verma', amount: 500000, status: 'In Progress' },
                        { id: 'LA-2024-1250', name: 'Neha Singh', amount: 320000, status: 'Pending' },
                        { id: 'LA-2024-1249', name: 'Amit Kumar', amount: 750000, status: 'In Progress' },
                        { id: 'LA-2024-1248', name: 'Pooja Sharma', amount: 250000, status: 'In Progress' },
                        { id: 'LA-2024-1247', name: 'Vikram Patel', amount: 600000, status: 'In Progress' },
                      ].map((app) => (
                        <tr key={app.id} className="hover:bg-white/2">
                          <td className="py-1 text-indigo-400 font-mono font-bold whitespace-nowrap">{app.id}</td>
                          <td className="py-1 text-white font-bold whitespace-nowrap">{app.name}</td>
                          <td className="py-1 text-right whitespace-nowrap font-bold">₹{app.amount.toLocaleString()}</td>
                          <td className="py-1 text-center whitespace-nowrap">
                            <span className={`px-1.5 py-0.5 rounded text-[7px] font-bold ${
                              app.status === 'In Progress' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            }`}>
                              {app.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Column 2: Overdue Loans */}
              <div className="glass-card p-4 space-y-3 flex flex-col justify-between text-left min-h-[220px]">
                <div className="flex items-center justify-between">
                  <h5 className="text-white font-bold text-xs">Overdue Loans</h5>
                  <button 
                    onClick={() => {
                      setActiveTab('loans');
                      router.push('/super-admin/dashboard?tab=loans');
                    }}
                    className="text-[9px] text-indigo-400 hover:underline cursor-pointer font-bold"
                  >
                    View All
                  </button>
                </div>
                <div className="overflow-x-auto text-[8.5px] flex-1">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-900/60 text-slate-500">
                        <th className="pb-1 font-bold">LOAN ID</th>
                        <th className="pb-1 font-bold">BORROWER</th>
                        <th className="pb-1 font-bold text-right">AMOUNT</th>
                        <th className="pb-1 font-bold text-center">OVERDUE</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-300 font-medium divide-y divide-slate-900/30">
                      {[
                        { id: 'LN-2024-1023', name: 'Sandeep Kumar', amount: 125000, days: 45 },
                        { id: 'LN-2024-0987', name: 'Ravi Shankar', amount: 280000, days: 32 },
                        { id: 'LN-2024-1123', name: 'Manoj Gupta', amount: 90000, days: 28 },
                        { id: 'LN-2024-1056', name: 'Deepak Yadav', amount: 160000, days: 25 },
                        { id: 'LN-2024-1155', name: 'Karan Malhotra', amount: 210000, days: 20 },
                      ].map((overdue) => (
                        <tr key={overdue.id} className="hover:bg-white/2">
                          <td className="py-1 text-indigo-400 font-mono font-bold whitespace-nowrap">{overdue.id}</td>
                          <td className="py-1 text-white font-bold whitespace-nowrap">{overdue.name}</td>
                          <td className="py-1 text-right whitespace-nowrap font-bold">₹{overdue.amount.toLocaleString()}</td>
                          <td className="py-1 text-center whitespace-nowrap">
                            <span className={`px-1.5 py-0.5 rounded text-[7px] font-bold ${
                              overdue.days >= 30 ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            }`}>
                              {overdue.days} Days
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Column 3: High Risk Borrowers */}
              <div className="glass-card p-4 space-y-3 flex flex-col justify-between text-left min-h-[220px]">
                <div className="flex items-center justify-between">
                  <h5 className="text-white font-bold text-xs">High Risk Borrowers</h5>
                  <button 
                    onClick={() => {
                      setActiveTab('borrowers');
                      router.push('/super-admin/dashboard?tab=borrowers');
                    }}
                    className="text-[9px] text-indigo-400 hover:underline cursor-pointer font-bold"
                  >
                    View All
                  </button>
                </div>
                <div className="overflow-x-auto text-[8.5px] flex-1">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-900/60 text-slate-500">
                        <th className="pb-1 font-bold">BORROWER</th>
                        <th className="pb-1 font-bold text-center">RISK SCORE</th>
                        <th className="pb-1 font-bold text-right font-mono">LOANS</th>
                        <th className="pb-1 font-bold text-center">OVERDUE</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-300 font-medium divide-y divide-slate-900/30">
                      {[
                        { name: 'Sandeep Kumar', score: 85, loans: 2, days: 45 },
                        { name: 'Ravi Shankar', score: 82, loans: 3, days: 32 },
                        { name: 'Manoj Gupta', score: 78, loans: 1, days: 28 },
                        { name: 'Deepak Yadav', score: 75, loans: 2, days: 25 },
                        { name: 'Karan Malhotra', score: 72, loans: 1, days: 20 },
                      ].map((risk, idx) => (
                        <tr key={idx} className="hover:bg-white/2">
                          <td className="py-1 text-white font-bold whitespace-nowrap">{risk.name}</td>
                          <td className="py-1 text-center whitespace-nowrap">
                            <span className="px-1.5 py-0.5 rounded text-[7px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                              {risk.score} (High)
                            </span>
                          </td>
                          <td className="py-1 text-right font-mono">{risk.loans}</td>
                          <td className="py-1 text-center whitespace-nowrap">
                            <span className="text-rose-400 font-bold">{risk.days} Days</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Column 4: Performance Metrics */}
              <div className="glass-card p-4 space-y-3 flex flex-col justify-between text-left min-h-[220px] md:col-span-2 lg:col-span-3">
                <h5 className="text-slate-900 dark:text-white font-bold text-xs">Performance Metrics</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1 mt-1">
                  {[
                    { title: 'Avg. Processing Time', value: '2.4 Days', change: '8.6%', type: 'down' },
                    { title: 'Avg. Approval Time', value: '1.8 Days', change: '7.3%', type: 'down' },
                    { title: 'Default Rate', value: '0.24%', change: '0.05%', type: 'up' },
                    { title: 'EMI Collection Rate', value: '96.8%', change: '2.4%', type: 'up' },
                    { title: 'Recovery Rate', value: '89.7%', change: '3.1%', type: 'up' },
                    { title: 'CSAT Score', value: '4.6 / 5', change: '4.2%', type: 'up' },
                  ].map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080d1a]/40 flex flex-col justify-between min-h-[58px] hover:shadow-sm transition-all">
                      <span className="text-[9px] text-slate-500 dark:text-slate-400 font-semibold block leading-tight truncate">{m.title}</span>
                      <div className="flex items-end justify-between mt-1.5">
                        <span className="text-xs font-black text-slate-900 dark:text-white leading-none">{m.value}</span>
                        <span className={`text-[8.5px] font-bold flex items-center leading-none ${
                          m.type === 'down' ? 'text-emerald-500 dark:text-emerald-400' : m.title === 'Default Rate' ? 'text-rose-500 dark:text-rose-400' : 'text-emerald-500 dark:text-emerald-400'
                        }`}>
                          {m.type === 'down' ? '↓' : '↑'} {m.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ==================== 9. AUDIT LOGS TAB ==================== */}
        {activeTab === 'audit-logs' && (
          <div className="glass-card p-5 space-y-4 animate-fade-in text-left">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Audit Logs</h3>
                <p className="text-xs text-slate-500 mt-0.5">Overview of system activity logs and administrator actions</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportAuditsExcel}
                  className="text-xs px-3.5 py-2 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-slate-800 transition-all flex items-center gap-1.5 hover:bg-white/10 cursor-pointer"
                >
                  <FileSpreadsheet size={13} />
                  <span>Export Excel</span>
                </button>
                <button
                  onClick={handleExportAuditsPDF}
                  className="text-xs px-3.5 py-2 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-slate-800 transition-all flex items-center gap-1.5 hover:bg-white/10 cursor-pointer"
                >
                  <FileText size={13} />
                  <span>Export PDF</span>
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col xl:flex-row gap-4 items-center justify-between bg-white/1 p-4 rounded-2xl border border-slate-800/80 text-left">
              <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
                {/* Search Bar */}
                <div className="relative flex-1 sm:w-60 min-w-[200px]">
                  <Search size={14} className="absolute left-3.5 top-3 text-slate-500" />
                  <input
                    type="text"
                    value={auditSearch}
                    onChange={(e) => { setAuditSearch(e.target.value); setAuditCurrentPage(1); }}
                    placeholder="Search logs..."
                    className="form-input text-xs pl-9 pr-4 py-2.5"
                  />
                </div>
                
                {/* Role Filter */}
                <select
                  value={auditRoleFilter}
                  onChange={(e) => { setAuditRoleFilter(e.target.value); setAuditCurrentPage(1); }}
                  className="form-select text-xs px-3.5 py-2.5"
                >
                  <option value="all">All Roles</option>
                  <option value="Admin">Admin</option>
                  <option value="Super Admin">Super Admin</option>
                  <option value="System">System</option>
                </select>

                {/* Module Filter */}
                <select
                  value={auditModuleFilter}
                  onChange={(e) => { setAuditModuleFilter(e.target.value); setAuditCurrentPage(1); }}
                  className="form-select text-xs px-3.5 py-2.5"
                >
                  <option value="all">All Modules</option>
                  <option value="Loan">Loan</option>
                  <option value="User">User</option>
                  <option value="Settings">Settings</option>
                  <option value="AI">AI</option>
                  <option value="Property">Property</option>
                </select>

                {/* Action Filter */}
                <select
                  value={auditActionFilter}
                  onChange={(e) => { setAuditActionFilter(e.target.value); setAuditCurrentPage(1); }}
                  className="form-select text-xs px-3.5 py-2.5"
                >
                  <option value="all">All Actions</option>
                  <option value="Loan Approved">Loan Approved</option>
                  <option value="User Suspended">User Suspended</option>
                  <option value="Settings Updated">Settings Updated</option>
                  <option value="Loan Rejected – Low CIBIL">Loan Rejected</option>
                  <option value="Property Verified">Property Verified</option>
                  <option value="New Lender Added">New Lender Added</option>
                </select>

                {/* Date Filter */}
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 text-xs font-semibold whitespace-nowrap">Date Filter:</span>
                  <input
                    type="text"
                    placeholder="e.g. min, hr, Just now"
                    value={auditDateFilter}
                    onChange={(e) => { setAuditDateFilter(e.target.value); setAuditCurrentPage(1); }}
                    className="form-input text-xs px-3 py-2"
                  />
                </div>

                {/* Clear Filter */}
                {(auditSearch || auditRoleFilter !== 'all' || auditModuleFilter !== 'all' || auditActionFilter !== 'all' || auditDateFilter) && (
                  <button 
                    onClick={() => { setAuditSearch(''); setAuditRoleFilter('all'); setAuditModuleFilter('all'); setAuditActionFilter('all'); setAuditDateFilter(''); setAuditCurrentPage(1); }}
                    className="text-xs text-rose-400 hover:text-rose-300 font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <X size={12} />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="data-table text-left">
                <thead>
                  <tr>
                    <th className="py-3.5 px-4 text-xs font-bold text-slate-400">Log ID</th>
                    <th className="py-3.5 px-4 text-xs font-bold text-slate-400">Timestamp</th>
                    <th className="py-3.5 px-4 text-xs font-bold text-slate-400">Action Event</th>
                    <th className="py-3.5 px-4 text-xs font-bold text-slate-400">Actor</th>
                    <th className="py-3.5 px-4 text-xs font-bold text-slate-400">System Role</th>
                    <th className="py-3.5 px-4 text-xs font-bold text-slate-400">Module</th>
                    <th className="py-3.5 px-4 text-xs font-bold text-slate-400">Client IP</th>
                    <th className="py-3.5 px-4 text-xs font-bold text-slate-400">Trace Status</th>
                    <th className="py-3.5 px-4 text-xs font-bold text-slate-400 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedAudits.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-8 text-center text-slate-500 font-semibold text-sm">
                        No audit logs found matching the active filtering criteria.
                      </td>
                    </tr>
                  ) : (
                    paginatedAudits.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-900/10 transition-all border-b border-slate-900/10">
                        <td className="py-3 px-4 text-indigo-400 font-mono text-xs font-bold">
                          #{log.id.slice(-6)}
                        </td>
                        <td className="py-3 px-4 text-slate-505 text-xs font-semibold">
                          {log.time}
                        </td>
                        <td className="py-3 px-4 text-white font-bold text-sm">
                          {log.action}
                        </td>
                        <td className="py-3 px-4 text-slate-300 font-semibold text-xs">
                          {log.user}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold border ${
                            log.role === 'Super Admin' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                            log.role === 'Admin' ? 'bg-violet-500/10 text-violet-400 border-violet-500/20' :
                            log.role === 'System' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                            'bg-slate-800 text-slate-400'
                          }`}>{log.role}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="badge-purple text-[11px] px-2.5 py-0.5 border border-purple-500/20">{log.module}</span>
                        </td>
                        <td className="py-3 px-4 text-slate-400 font-mono text-xs">
                          {log.ip}
                        </td>
                        <td className="py-3 px-4">
                          <span className="badge-success text-[11px] px-2.5 py-0.5 border border-emerald-500/20">Verified</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <button
                            onClick={() => setToastConfig({ message: `🔍 Inspection request for audit trace ID #${log.id.slice(-6)}`, type: 'success' })}
                            className="p-2 rounded-lg bg-slate-800/40 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
                            title="Inspect Trace"
                          >
                            <Eye size={15} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {totalAuditPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-900/30 gap-4 text-left">
                <span className="text-xs text-slate-550 dark:text-slate-400 font-semibold">
                  Showing {(auditCurrentPage - 1) * auditPerPage + 1} to {Math.min(auditCurrentPage * auditPerPage, filteredAudits.length)} of {filteredAudits.length} entries
                </span>
                
                <div className="flex items-center gap-1.5">
                  <button
                    disabled={auditCurrentPage === 1}
                    onClick={() => setAuditCurrentPage(prev => Math.max(prev - 1, 1))}
                    className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  
                  {Array.from({ length: totalAuditPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setAuditCurrentPage(page)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                        auditCurrentPage === page
                          ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                          : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    disabled={auditCurrentPage === totalAuditPages}
                    onClick={() => setAuditCurrentPage(prev => Math.min(prev + 1, totalAuditPages))}
                    className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== 10. PARAMETERS SETTINGS TAB ==================== */}
        {activeTab === 'settings' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Header Block */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Settings</h3>
                <p className="text-xs text-slate-500 mt-0.5">Manage all system settings and preferences</p>
              </div>
              <button 
                onClick={() => {
                  setSettingsForm({ minCibil: 650, maxLtv: 70, platformFee: 1.0, aiAutoApproval: true, emailNotifications: true });
                  setToastConfig({ message: '⚙️ Settings restored to factory defaults.', type: 'success' });
                }}
                className="text-xs px-3.5 py-2 rounded-xl text-slate-700 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-white bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-slate-800 transition-all flex items-center gap-1.5 hover:bg-slate-200 dark:hover:bg-white/10 cursor-pointer font-bold"
              >
                <RefreshCw size={13} className="animate-spin-slow" />
                <span>Reset to Default</span>
              </button>
            </div>

            {/* Sub-tabs Selection */}
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-1">
              <div className="flex items-center gap-6">
                <button
                  onClick={() => setSettingsSubTab('all')}
                  className={`text-xs font-bold pb-2 transition-all border-b-2 cursor-pointer ${
                    settingsSubTab === 'all'
                      ? 'border-indigo-500 text-indigo-400 font-extrabold'
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  All Settings
                </button>
                <button
                  onClick={() => setSettingsSubTab('overview')}
                  className={`text-xs font-bold pb-2 transition-all border-b-2 cursor-pointer ${
                    settingsSubTab === 'overview'
                      ? 'border-indigo-500 text-indigo-400 font-extrabold'
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  System Overview
                </button>
              </div>
            </div>

            {activeManageCategory !== null ? (
              /* Detailed category forms */
              <div className="glass-card p-6 space-y-6 text-left animate-fade-in">
                {/* Back Button and Title */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveManageCategory(null)}
                      className="p-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                      title="Back to All Settings"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <div>
                      <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>
                        {SETTINGS_CATEGORIES.find(c => c.id === activeManageCategory)?.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Configure specific controls and thresholds for {SETTINGS_CATEGORIES.find(c => c.id === activeManageCategory)?.title.toLowerCase()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form fields for each category */}
                <div className="space-y-5 max-w-xl">
                  {activeManageCategory === 'general' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-2">Platform Name</label>
                        <input type="text" defaultValue="Loan Bridge" className="form-input text-sm px-4 py-2.5" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-2">Support Email Address</label>
                        <input type="email" defaultValue="support@loanbridgeai.com" className="form-input text-sm px-4 py-2.5" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-2">Default Time Zone</label>
                          <select className="form-select text-sm px-4 py-2.5">
                            <option>Asia/Kolkata (GMT+5:30)</option>
                            <option>US/Eastern (GMT-5:00)</option>
                            <option>Europe/London (GMT+0:00)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-2">Currency & Locale</label>
                          <select className="form-select text-sm px-4 py-2.5">
                            <option>INR (₹) - India</option>
                            <option>USD ($) - US</option>
                            <option>GBP (£) - UK</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeManageCategory === 'loans' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-2">Minimum Bureau CIBIL Score Threshold</label>
                        <input
                          type="number"
                          min="300"
                          max="900"
                          value={settingsForm.minCibil}
                          onChange={(e) => setSettingsForm({ ...settingsForm, minCibil: parseInt(e.target.value) || 650 })}
                          className="form-input text-sm px-4 py-2.5"
                        />
                        <span className="text-[10px] text-slate-500 mt-1 block">Any borrower applying with score below this will be instantly rejected.</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-2">Max Loan-to-Value (LTV) Cap (%)</label>
                          <input
                            type="number"
                            max="100"
                            value={settingsForm.maxLtv}
                            onChange={(e) => setSettingsForm({ ...settingsForm, maxLtv: parseInt(e.target.value) || 70 })}
                            className="form-input text-sm px-4 py-2.5"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-2">Platform Processing Cut (%)</label>
                          <input
                            type="number"
                            step="0.1"
                            value={settingsForm.platformFee}
                            onChange={(e) => setSettingsForm({ ...settingsForm, platformFee: parseFloat(e.target.value) || 1.0 })}
                            className="form-input text-sm px-4 py-2.5"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeManageCategory === 'commission' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-2">Platform Commission Cut (%)</label>
                        <input type="number" step="0.1" defaultValue="1.5" className="form-input text-sm px-4 py-2.5" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-2">GST / Tax rate (%)</label>
                          <input type="number" defaultValue="18" className="form-input text-sm px-4 py-2.5" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-2">Late Daily Penalty Rate (%)</label>
                          <input type="number" step="0.01" defaultValue="0.1" className="form-input text-sm px-4 py-2.5" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeManageCategory === 'ai' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-2">Automated Appraisal Model Engine Version</label>
                        <select className="form-select text-sm px-4 py-2.5">
                          <option>v1.3-stable (Default)</option>
                          <option>v1.2-legacy</option>
                          <option>v1.4-beta</option>
                        </select>
                      </div>
                      <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-800 bg-white/1 cursor-pointer hover:bg-white/2 transition-colors">
                        <input
                          type="checkbox"
                          checked={settingsForm.aiAutoApproval}
                          onChange={(e) => setSettingsForm({ ...settingsForm, aiAutoApproval: e.target.checked })}
                          className="accent-indigo-500"
                        />
                        <div>
                          <p className="text-xs text-white font-medium">Automatic CIBIL/Automated Appraisal Check Routing</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">Let AI flag valuation assessments and perform instant bureau eligibility runs.</p>
                        </div>
                      </label>
                    </div>
                  )}

                  {activeManageCategory === 'notifications' && (
                    <div className="space-y-4">
                      <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-800 bg-white/1 cursor-pointer hover:bg-white/2 transition-colors">
                        <input
                          type="checkbox"
                          checked={settingsForm.emailNotifications}
                          onChange={(e) => setSettingsForm({ ...settingsForm, emailNotifications: e.target.checked })}
                          className="accent-indigo-500"
                        />
                        <div>
                          <p className="text-xs text-white font-medium">Dispatch Operations Notifications</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">Send email alerts to administrators when high-value properties or audits trigger.</p>
                        </div>
                      </label>
                      <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-800 bg-white/1 cursor-pointer hover:bg-white/2 transition-colors">
                        <input type="checkbox" defaultChecked className="accent-indigo-500" />
                        <div>
                          <p className="text-xs text-white font-medium">Lender System SMS Dispatches</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">Automatically text lenders on new proposal bids and approved files.</p>
                        </div>
                      </label>
                    </div>
                  )}

                  {activeManageCategory === 'security' && (
                    <div className="space-y-4">
                      <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-800 bg-white/1 cursor-pointer hover:bg-white/2 transition-colors">
                        <input type="checkbox" defaultChecked className="accent-indigo-500" />
                        <div>
                          <p className="text-xs text-white font-medium">Enforce Two-Factor Authentication (2FA)</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">Mandatory for all staff, lender profiles, and administrators.</p>
                        </div>
                      </label>
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-2">Idle Session Timeout Limit (Minutes)</label>
                        <input type="number" defaultValue="30" className="form-input text-sm px-4 py-2.5" />
                      </div>
                    </div>
                  )}

                  {!['general', 'loans', 'commission', 'ai', 'notifications', 'security'].includes(activeManageCategory) && (
                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/10 text-center space-y-2">
                      <Settings className="text-indigo-400 mx-auto" size={24} />
                      <p className="text-xs text-slate-300 font-semibold">Standard Configuration Panel</p>
                      <p className="text-[10px] text-slate-500">
                        This section utilizes global configurations. Use "Save Category Settings" below to persist changes.
                      </p>
                    </div>
                  )}

                  {/* Submit / Action buttons inside form view */}
                  <div className="flex items-center gap-3 pt-4">
                    <button
                      onClick={() => {
                        setToastConfig({ message: '⚙️ Category settings saved successfully.', type: 'success' });
                        setActiveManageCategory(null);
                      }}
                      className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] cursor-pointer flex items-center gap-1.5"
                    >
                      <Check size={14} />
                      <span>Save Category Settings</span>
                    </button>
                    <button
                      onClick={() => setActiveManageCategory(null)}
                      className="px-4 py-2.5 rounded-xl border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white text-xs font-bold transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : settingsSubTab === 'all' ? (
              <>
                {/* 12 Settings Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {SETTINGS_CATEGORIES.map((cat) => {
                    const CatIcon = cat.icon;
                    return (
                      <div key={cat.id} className="glass-card p-5 space-y-4 hover:border-slate-700/60 transition-all flex flex-col justify-between">
                        <div className="space-y-3">
                          {/* Icon header */}
                          <div className="flex items-center gap-3">
                            <div className={`p-2.5 rounded-xl border ${cat.iconColor}`}>
                              <CatIcon size={18} />
                            </div>
                            <div>
                              <h4 className="text-white font-bold text-sm" style={{ fontFamily: 'Outfit' }}>{cat.title}</h4>
                              <p className="text-[10px] text-slate-550 dark:text-slate-500 leading-tight mt-0.5">{cat.desc}</p>
                            </div>
                          </div>

                          {/* List items */}
                          <ul className="space-y-1.5 pt-2">
                            {cat.items.map((item, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                                <Check size={11} className="text-indigo-400/80 flex-shrink-0" />
                                <span className="truncate">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Manage link */}
                        <div className="pt-3 border-t border-slate-900/40">
                          <button
                            onClick={() => setActiveManageCategory(cat.id)}
                            className={`w-full py-1.5 rounded-lg border text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${cat.btnColor}`}
                          >
                            <span>Manage</span>
                            <ChevronRight size={12} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer Controls / Save & Reset */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-4">
                  {/* System Maintenance Card */}
                  <div className="glass-card p-5 space-y-4 text-left">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-900/40">
                      <Settings className="text-orange-400" size={15} />
                      <h4 className="text-white font-bold text-xs" style={{ fontFamily: 'Outfit' }}>System Maintenance</h4>
                      <p className="text-[10px] text-slate-500 ml-auto">System maintenance and performance tools</p>
                    </div>

                    <div className="space-y-3">
                      {/* Maintenance mode toggle */}
                      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/20 border border-slate-900/40">
                        <div>
                          <p className="text-xs text-white font-bold">Maintenance Mode</p>
                          <p className="text-[10px] text-slate-500">Temporarily restrict guest logins during updates</p>
                        </div>
                        <button
                          onClick={() => {
                            setMaintenanceMode(!maintenanceMode);
                            setToastConfig({ message: !maintenanceMode ? '⚠️ Maintenance mode activated' : '💚 Maintenance mode deactivated', type: 'success' });
                          }}
                          className={`w-10 h-5.5 rounded-full p-0.5 transition-all duration-300 cursor-pointer ${maintenanceMode ? 'bg-indigo-600 flex justify-end' : 'bg-slate-800 flex justify-start'}`}
                        >
                          <span className="w-4.5 h-4.5 rounded-full bg-white shadow-md block transition-all" />
                        </button>
                      </div>

                      {/* Utilities */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                          <span>Clear Cache</span>
                          <button
                            onClick={() => setToastConfig({ message: '🧹 Temporary system cache successfully cleared.', type: 'success' })}
                            className="text-[10px] px-3 py-1 rounded bg-orange-500/10 border border-orange-500/20 text-orange-400 hover:bg-orange-600 hover:text-white transition-all cursor-pointer font-bold"
                          >
                            Clear
                          </button>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                          <span>Database Optimization</span>
                          <button
                            onClick={() => setToastConfig({ message: '🗄️ Database relational indexes successfully rebuilt.', type: 'success' })}
                            className="text-[10px] px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer font-bold"
                          >
                            Optimize
                          </button>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                          <span>System Health Status</span>
                          <button
                            onClick={() => setToastConfig({ message: '💚 All systems running fully operational. Latency 24ms.', type: 'success' })}
                            className="text-[10px] px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all cursor-pointer font-bold"
                          >
                            Check
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Save & Reset Card */}
                  <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 pb-2 border-b border-slate-900/40">
                        <Database className="text-indigo-400" size={15} />
                        <h4 className="text-white font-bold text-xs" style={{ fontFamily: 'Outfit' }}>Save & Reset</h4>
                        <p className="text-[10px] text-slate-500 ml-auto">Save changes or reset all settings</p>
                      </div>

                      {/* Info Alert */}
                      <div className="p-3.5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 flex items-start gap-2.5">
                        <Info size={14} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                        <p className="text-[11px] text-indigo-300 leading-normal font-semibold">
                          Please save your changes to apply the new settings across the platform.
                        </p>
                      </div>
                    </div>

                    {/* Bottom Save Buttons */}
                    <div className="flex items-center gap-3 pt-3">
                      <button
                        onClick={() => setToastConfig({ message: '⚙️ Settings updated successfully.', type: 'success' })}
                        className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Check size={14} />
                        <span>Save Changes</span>
                      </button>
                      <button
                        onClick={() => {
                          setSettingsForm({ minCibil: 650, maxLtv: 70, platformFee: 1.0, aiAutoApproval: true, emailNotifications: true });
                          setToastConfig({ message: '⚙️ Settings restored to factory defaults.', type: 'success' });
                        }}
                        className="py-2.5 px-4 rounded-xl border border-rose-500/30 hover:bg-rose-600 text-rose-400 hover:text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <RefreshCw size={13} />
                        <span>Reset to Default</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* System Overview Layout */
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-white font-bold text-sm" style={{ fontFamily: 'Outfit' }}>System Parameters Status</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-900/60">
                    <span className="text-slate-500 text-[10px] uppercase font-bold block">Minimum CIBIL Score</span>
                    <span className="text-white text-2xl font-black block mt-1">{settingsForm.minCibil}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-900/60">
                    <span className="text-slate-500 text-[10px] uppercase font-bold block">Max LTV Cap</span>
                    <span className="text-white text-2xl font-black block mt-1">{settingsForm.maxLtv}%</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-900/60">
                    <span className="text-slate-500 text-[10px] uppercase font-bold block">Platform Fee Cut</span>
                    <span className="text-white text-2xl font-black block mt-1">{settingsForm.platformFee}%</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-900/60">
                    <span className="text-slate-500 text-[10px] uppercase font-bold block">Automated Appraisal Routing</span>
                    <span className={`text-xs font-extrabold px-2 py-0.5 rounded-full inline-block mt-2 ${settingsForm.aiAutoApproval ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                      {settingsForm.aiAutoApproval ? 'ENABLED' : 'DISABLED'}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-900/60">
                    <span className="text-slate-500 text-[10px] uppercase font-bold block">Email Notifications</span>
                    <span className={`text-xs font-extrabold px-2 py-0.5 rounded-full inline-block mt-2 ${settingsForm.emailNotifications ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                      {settingsForm.emailNotifications ? 'ENABLED' : 'DISABLED'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Copyright Footer block */}
            <div className="text-center pt-8 pb-4 text-[10px] text-slate-600 font-semibold tracking-wide">
              © 2024 Loan Bridge. All rights reserved.
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto dropdown-card p-6 sm:p-8 space-y-6 animate-fade-in text-left">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-900">
              <User className="text-indigo-400" size={20} />
              <h3 className="text-white font-bold text-lg">Super Admin Profile</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-800 bg-white/1">
                <img src="/avatar.png" alt="Avatar" className="w-16 h-16 rounded-full object-cover border border-indigo-500/20" />
                <div>
                  <h4 className="text-white font-semibold text-base">Arjun Sharma</h4>
                  <p className="text-xs text-slate-500">arjun@example.com</p>
                  <span className="badge-purple mt-2.5 inline-block">Super Admin</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">First Name</label>
                  <input type="text" value="Arjun" readOnly className="form-input text-sm px-4 py-2.5" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Last Name</label>
                  <input type="text" value="Sharma" readOnly className="form-input text-sm px-4 py-2.5" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
                <input type="email" value="arjun@example.com" readOnly className="form-input text-sm px-4 py-2.5" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================== ADD ADMIN MODAL ==================== */}
      {isAdminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAdminModalOpen(false)} />
          <form onSubmit={handleAddAdminSubmit} className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-5 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Add System Administrator</h4>
              <button type="button" onClick={() => setIsAdminModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Administrator Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rajan Sen"
                  value={newAdminForm.name}
                  onChange={(e) => setNewAdminForm({ ...newAdminForm, name: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. rajan@loanbridge.in"
                    value={newAdminForm.email}
                    onChange={(e) => setNewAdminForm({ ...newAdminForm, email: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Phone Number</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 99999 88888"
                    value={newAdminForm.phone}
                    onChange={(e) => setNewAdminForm({ ...newAdminForm, phone: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">System Role</label>
                  <input
                    type="text"
                    value="Admin"
                    disabled
                    className="form-input opacity-60 cursor-not-allowed bg-slate-900/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Office Branch</label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai Corporate"
                    value={newAdminForm.branch}
                    onChange={(e) => setNewAdminForm({ ...newAdminForm, branch: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Permissions Assignment</label>
                <div className="grid grid-cols-2 gap-2 permissions-grid p-3 rounded-xl border">
                  {['Manage Users', 'Approve Loans', 'Audit Logs', 'System Settings', 'Verify Documents', 'KYC Review'].map((p) => {
                    const checked = newAdminForm.permissions.includes(p);
                    return (
                      <label key={p} className="flex items-center gap-2 text-xs text-slate-300 hover:text-white cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            const perms = checked
                              ? newAdminForm.permissions.filter(x => x !== p)
                              : [...newAdminForm.permissions, p];
                            setNewAdminForm({ ...newAdminForm, permissions: perms });
                          }}
                          className="accent-indigo-500 rounded cursor-pointer"
                        />
                        <span>{p}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setIsAdminModalOpen(false)} className="flex-1 text-xs btn-cancel text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer">Cancel</button>
              <button type="submit" className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer">Create Account</button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== EDIT ADMIN MODAL ==================== */}
      {isEditModalOpen && editingAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditModalOpen(false)} />
          <form onSubmit={handleEditAdminSubmit} className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-5 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Edit Administrative Account</h4>
              <button type="button" onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Administrator Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rajan Sen"
                  value={editingAdmin.name}
                  onChange={(e) => setEditingAdmin({ ...editingAdmin, name: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. rajan@loanbridge.in"
                    value={editingAdmin.email}
                    onChange={(e) => setEditingAdmin({ ...editingAdmin, email: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Phone Number</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 99999 88888"
                    value={editingAdmin.phone}
                    onChange={(e) => setEditingAdmin({ ...editingAdmin, phone: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">System Role</label>
                  <input
                    type="text"
                    value="Admin"
                    disabled
                    className="form-input opacity-60 cursor-not-allowed bg-slate-900/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Office Branch</label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai Corporate"
                    value={editingAdmin.branch}
                    onChange={(e) => setEditingAdmin({ ...editingAdmin, branch: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Permissions Assignment</label>
                <div className="grid grid-cols-2 gap-2 permissions-grid p-3 rounded-xl border">
                  {['Manage Users', 'Approve Loans', 'Audit Logs', 'System Settings', 'Verify Documents', 'KYC Review'].map((p) => {
                    const checked = editingAdmin.permissions.includes(p);
                    return (
                      <label key={p} className="flex items-center gap-2 text-xs text-slate-300 hover:text-white cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            const perms = checked
                              ? editingAdmin.permissions.filter((x: string) => x !== p)
                              : [...editingAdmin.permissions, p];
                            setEditingAdmin({ ...editingAdmin, permissions: perms });
                          }}
                          className="accent-indigo-500 rounded cursor-pointer"
                        />
                        <span>{p}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 text-xs btn-cancel text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer">Cancel</button>
              <button type="submit" className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer">Save Changes</button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== VIEW DETAILS MODAL ==================== */}
      {isDetailsOpen && selectedAdminDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsDetailsOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-lg w-full space-y-5 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Admin Dossier</h4>
              <button type="button" onClick={() => setIsDetailsOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              {/* Profile Card header */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-800 bg-[#080d1a]">
                {selectedAdminDetails.photo ? (
                  <img src={selectedAdminDetails.photo} alt={selectedAdminDetails.name} className="w-16 h-16 rounded-full object-cover border border-indigo-500/20" />
                ) : (
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white bg-gradient-to-br from-indigo-500 to-sky-600">
                    {selectedAdminDetails.name.split(' ').map((n: string)=>n[0]).join('')}
                  </div>
                )}
                <div>
                  <h4 className="text-white font-bold text-base">{selectedAdminDetails.name}</h4>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">{selectedAdminDetails.empId}</p>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold mt-2 ${selectedAdminDetails.role === 'Admin' ? 'bg-violet-500/10 text-violet-400' : 'bg-blue-500/10 text-blue-400'}`}>
                    {selectedAdminDetails.role}
                  </span>
                </div>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500">Email Address</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedAdminDetails.email}</p>
                </div>
                <div>
                  <span className="text-slate-500">Phone Number</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedAdminDetails.phone}</p>
                </div>
                <div>
                  <span className="text-slate-500">Assigned Branch</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedAdminDetails.branch}</p>
                </div>
                <div>
                  <span className="text-slate-500">Joined Date</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedAdminDetails.joined}</p>
                </div>
                <div>
                  <span className="text-slate-500">Last Login Active</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedAdminDetails.lastLogin}</p>
                </div>
                <div>
                  <span className="text-slate-500">Account Status</span>
                  <p className="mt-1">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      selectedAdminDetails.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                      {selectedAdminDetails.status}
                    </span>
                  </p>
                </div>
              </div>

              {/* Permissions list */}
              <div>
                <span className="text-xs text-slate-500">System Privileges</span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selectedAdminDetails.permissions.map((p: string) => (
                    <span key={p} className="text-[10px] bg-indigo-500/5 text-indigo-400 border border-indigo-500/10 px-2 py-0.5 rounded-lg flex items-center gap-1 font-medium">
                      <ShieldAlert size={10} />
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Activity Log */}
              <div>
                <span className="text-xs text-slate-500">Recent User Operations Log</span>
                <div className="space-y-2 mt-2 max-h-36 overflow-y-auto pr-1">
                  {selectedAdminDetails.activityLog && selectedAdminDetails.activityLog.length > 0 ? (
                    selectedAdminDetails.activityLog.map((log: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-start text-[10px] p-2 rounded-xl bg-white/2 border border-slate-900">
                        <span className="text-slate-300">{log.action}</span>
                        <span className="text-slate-500 shrink-0 font-mono text-[9px] ml-2">{log.time}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-[10px] text-slate-600 text-center py-2">No operations logged for this employee.</div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => {
                  setIsDetailsOpen(false);
                  handleEditAdminTrigger(selectedAdminDetails);
                }} 
                className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer"
              >
                Edit Profile
              </button>
              <button 
                type="button" 
                onClick={() => setIsDetailsOpen(false)} 
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Close Folder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== CONFIRMATION POPUP MODAL ==================== */}
      {confirmModal.isOpen && confirmModal.admin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })} />
          <div className="relative glass-card p-6 max-w-sm w-full space-y-4 z-10 animate-fade-in font-sans text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle size={24} />
            </div>
            
            <div className="space-y-2">
              <h4 className="text-white font-bold text-base">
                {confirmModal.type === 'delete' && 'Delete Administrative Account'}
                {confirmModal.type === 'suspend' && 'Suspend Access Clearance'}
                {confirmModal.type === 'activate' && 'Restore Access Clearance'}
                {confirmModal.type === 'resetPassword' && 'Dispatch Password Reset Link'}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {confirmModal.type === 'delete' && `Are you sure you want to permanently delete the profile of "${confirmModal.admin.name}" (${confirmModal.admin.empId})? This action is irreversible.`}
                {confirmModal.type === 'suspend' && `Clearance credentials for "${confirmModal.admin.name}" will be suspended, preventing any access to platform settings or reviews.`}
                {confirmModal.type === 'activate' && `Clearance credentials for "${confirmModal.admin.name}" will be restored, granting access to perform assigned duties.`}
                {confirmModal.type === 'resetPassword' && `A secure password reset email link will be generated and sent to "${confirmModal.admin.email}".`}
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => setConfirmModal({ isOpen: false, type: '', admin: null, onConfirm: () => {} })} 
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button 
                type="button" 
                onClick={() => {
                  confirmModal.onConfirm();
                }} 
                className={`flex-1 text-xs text-white py-2.5 rounded-xl transition-all cursor-pointer ${
                  confirmModal.type === 'delete' ? 'bg-red-600 hover:bg-red-500' :
                  confirmModal.type === 'suspend' ? 'bg-amber-600 hover:bg-amber-500' : 'bg-indigo-600 hover:bg-indigo-500'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== USER DETAILS MODAL ==================== */}
      {isUserDetailsOpen && selectedUserDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsUserDetailsOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-lg w-full space-y-5 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>User Profile Details</h4>
              <button type="button" onClick={() => setIsUserDetailsOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              {/* Profile Card Header */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-800 bg-[#080d1a]">
                {selectedUserDetails.photo ? (
                  <img src={selectedUserDetails.photo} alt={selectedUserDetails.name} className="w-16 h-16 rounded-full object-cover border border-indigo-500/20" />
                ) : (
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white bg-gradient-to-br from-indigo-500 to-sky-600">
                    {selectedUserDetails.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                )}
                <div>
                  <h4 className="text-white font-bold text-base">{selectedUserDetails.name}</h4>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">{selectedUserDetails.id}</p>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold mt-2 ${
                    selectedUserDetails.role === 'borrower' ? 'bg-amber-500/10 text-amber-400' :
                    selectedUserDetails.role === 'lender' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-indigo-500/10 text-indigo-400'
                  }`}>
                    {selectedUserDetails.role.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500">Email Address</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedUserDetails.email}</p>
                </div>
                <div>
                  <span className="text-slate-500">Phone Number</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedUserDetails.phone}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-500">Physical Address</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedUserDetails.address || 'Not Specified'}</p>
                </div>
                <div>
                  <span className="text-slate-500">KYC Status</span>
                  <p className="mt-1">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      selectedUserDetails.kycStatus === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      selectedUserDetails.kycStatus === 'Rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                      'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {selectedUserDetails.kycStatus}
                    </span>
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Account Status</span>
                  <p className="mt-1">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      selectedUserDetails.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                      {selectedUserDetails.status}
                    </span>
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Email Verification</span>
                  <p className="mt-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      selectedUserDetails.emailVerified === 'Verified' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {selectedUserDetails.emailVerified}
                    </span>
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Mobile Verification</span>
                  <p className="mt-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      selectedUserDetails.phoneVerified === 'Verified' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {selectedUserDetails.phoneVerified}
                    </span>
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Registration Date</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedUserDetails.joined}</p>
                </div>
                <div>
                  <span className="text-slate-500">Last Login Time</span>
                  <p className="text-slate-300 font-medium mt-1">{selectedUserDetails.lastLogin}</p>
                </div>
                <div>
                  <span className="text-slate-500">Active Loans Count</span>
                  <p className="text-indigo-400 font-bold mt-1">{selectedUserDetails.activeLoansCount} Active</p>
                </div>
                <div>
                  <span className="text-slate-500">Total Loan Volume</span>
                  <p className="text-white font-bold mt-1">{selectedUserDetails.totalLoanAmount}</p>
                </div>
              </div>

              {/* Activity Log */}
              <div>
                <span className="text-xs text-slate-500">Recent User Operations Log</span>
                <div className="space-y-2 mt-2 max-h-36 overflow-y-auto pr-1">
                  {selectedUserDetails.activityLog && selectedUserDetails.activityLog.length > 0 ? (
                    selectedUserDetails.activityLog.map((log: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-start text-[10px] p-2 rounded-xl bg-white/2 border border-slate-900">
                        <span className="text-slate-300">{log.action}</span>
                        <span className="text-slate-500 shrink-0 font-mono text-[9px] ml-2">{log.time}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-[10px] text-slate-600 text-center py-2">No operations logged for this user.</div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => {
                  setIsUserDetailsOpen(false);
                  handleEditUserTrigger(selectedUserDetails);
                }} 
                className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer"
              >
                Edit User
              </button>
              <button 
                type="button" 
                onClick={() => setIsUserDetailsOpen(false)} 
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== EDIT USER MODAL ==================== */}
      {isEditUserOpen && editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditUserOpen(false)} />
          <form onSubmit={handleEditUserSubmit} className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-5 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Edit User Credentials</h4>
              <button type="button" onClick={() => setIsEditUserOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Full Name</label>
                <input
                  type="text"
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={editingUser.email}
                    onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Phone Number</label>
                  <input
                    type="text"
                    value={editingUser.phone}
                    onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">System Role</label>
                  <select
                    value={editingUser.role}
                    onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                    className="form-select w-full"
                  >
                    <option value="borrower">Borrower</option>
                    <option value="lender">Lender</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">KYC Verification</label>
                  <select
                    value={editingUser.kycStatus}
                    onChange={(e) => setEditingUser({ ...editingUser, kycStatus: e.target.value })}
                    className="form-select w-full"
                  >
                    <option value="Verified">Verified</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Email Verification</label>
                  <select
                    value={editingUser.emailVerified}
                    onChange={(e) => setEditingUser({ ...editingUser, emailVerified: e.target.value })}
                    className="form-select w-full"
                  >
                    <option value="Verified">Verified</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Mobile Verification</label>
                  <select
                    value={editingUser.phoneVerified}
                    onChange={(e) => setEditingUser({ ...editingUser, phoneVerified: e.target.value })}
                    className="form-select w-full"
                  >
                    <option value="Verified">Verified</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Residential / Office Address</label>
                <textarea
                  value={editingUser.address || ''}
                  onChange={(e) => setEditingUser({ ...editingUser, address: e.target.value })}
                  className="form-input text-xs h-16 resize-none"
                  placeholder="e.g. 123 Main Road, Mumbai"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setIsEditUserOpen(false)} className="flex-1 text-xs btn-cancel text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer">Cancel</button>
              <button type="submit" className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer">Save Details</button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== ADD BORROWER MODAL ==================== */}
      {isAddBorrowerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddBorrowerOpen(false)} />
          <form onSubmit={handleAddBorrowerSubmit} className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-5 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Register New Borrower</h4>
              <button type="button" onClick={() => setIsAddBorrowerOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
                <input
                  type="text"
                  value={newBorrowerForm.name}
                  onChange={(e) => setNewBorrowerForm({ ...newBorrowerForm, name: e.target.value })}
                  className="form-input text-xs"
                  placeholder="e.g. Rahul Sharma"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={newBorrowerForm.email}
                    onChange={(e) => setNewBorrowerForm({ ...newBorrowerForm, email: e.target.value })}
                    className="form-input text-xs"
                    placeholder="name@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={newBorrowerForm.phone}
                    onChange={(e) => setNewBorrowerForm({ ...newBorrowerForm, phone: e.target.value })}
                    className="form-input text-xs"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">CIBIL Credit Score</label>
                  <input
                    type="number"
                    value={newBorrowerForm.cibil}
                    onChange={(e) => setNewBorrowerForm({ ...newBorrowerForm, cibil: parseInt(e.target.value) || 0 })}
                    className="form-input text-xs"
                    min={300}
                    max={900}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Employment Type</label>
                  <select
                    value={newBorrowerForm.employment}
                    onChange={(e) => setNewBorrowerForm({ ...newBorrowerForm, employment: e.target.value })}
                    className="form-select w-full text-xs"
                  >
                    <option value="Salaried">Salaried</option>
                    <option value="Self Employed">Self Employed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Employer / Company</label>
                  <input
                    type="text"
                    value={newBorrowerForm.employer}
                    onChange={(e) => setNewBorrowerForm({ ...newBorrowerForm, employer: e.target.value })}
                    className="form-input text-xs"
                    placeholder="e.g. Infosys Ltd."
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Monthly Income (₹)</label>
                  <input
                    type="number"
                    value={newBorrowerForm.income}
                    onChange={(e) => setNewBorrowerForm({ ...newBorrowerForm, income: parseInt(e.target.value) || 0 })}
                    className="form-input text-xs"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Requested Loan Amount (₹)</label>
                <input
                  type="number"
                  value={newBorrowerForm.loanAmount}
                  onChange={(e) => setNewBorrowerForm({ ...newBorrowerForm, loanAmount: parseInt(e.target.value) || 0 })}
                  className="form-input text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Residential Address</label>
                <textarea
                  value={newBorrowerForm.address}
                  onChange={(e) => setNewBorrowerForm({ ...newBorrowerForm, address: e.target.value })}
                  className="form-input text-xs h-16 resize-none"
                  placeholder="Street, City, State - PIN"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setIsAddBorrowerOpen(false)} className="flex-1 text-xs btn-cancel text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer">Cancel</button>
              <button type="submit" className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer">Create Borrower</button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== EDIT BORROWER MODAL ==================== */}
      {isEditBorrowerOpen && editingBorrower && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditBorrowerOpen(false)} />
          <form onSubmit={handleEditBorrowerSubmit} className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-5 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Edit Borrower Profile</h4>
              <button type="button" onClick={() => setIsEditBorrowerOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
                <input
                  type="text"
                  value={editingBorrower.name}
                  onChange={(e) => setEditingBorrower({ ...editingBorrower, name: e.target.value })}
                  className="form-input text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={editingBorrower.email}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, email: e.target.value })}
                    className="form-input text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={editingBorrower.phone}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, phone: e.target.value })}
                    className="form-input text-xs"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">CIBIL Credit Score</label>
                  <input
                    type="number"
                    value={editingBorrower.cibil}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, cibil: parseInt(e.target.value) || 0 })}
                    className="form-input text-xs"
                    min={300}
                    max={900}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Employment Type</label>
                  <select
                    value={editingBorrower.employment}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, employment: e.target.value })}
                    className="form-select w-full text-xs"
                  >
                    <option value="Salaried">Salaried</option>
                    <option value="Self Employed">Self Employed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Employer / Company</label>
                  <input
                    type="text"
                    value={editingBorrower.employer}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, employer: e.target.value })}
                    className="form-input text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Monthly Income (₹)</label>
                  <input
                    type="number"
                    value={editingBorrower.income}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, income: parseInt(e.target.value) || 0 })}
                    className="form-input text-xs"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Requested Loan (₹)</label>
                  <input
                    type="number"
                    value={editingBorrower.loanAmount}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, loanAmount: parseInt(e.target.value) || 0 })}
                    className="form-input text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">KYC Verification Status</label>
                  <select
                    value={editingBorrower.kycStatus}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, kycStatus: e.target.value })}
                    className="form-select w-full text-xs"
                  >
                    <option value="Verified">Verified</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Active Loans Count</label>
                  <input
                    type="number"
                    value={editingBorrower.activeLoansCount}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, activeLoansCount: parseInt(e.target.value) || 0 })}
                    className="form-input text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Account Status</label>
                  <select
                    value={editingBorrower.status}
                    onChange={(e) => setEditingBorrower({ ...editingBorrower, status: e.target.value })}
                    className="form-select w-full text-xs"
                  >
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Address</label>
                <textarea
                  value={editingBorrower.address}
                  onChange={(e) => setEditingBorrower({ ...editingBorrower, address: e.target.value })}
                  className="form-input text-xs h-16 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setIsEditBorrowerOpen(false)} className="flex-1 text-xs btn-cancel text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer">Cancel</button>
              <button type="submit" className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer">Save Changes</button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== VIEW BORROWER DETAILS MODAL ==================== */}
      {isBorrowerDetailsOpen && selectedBorrowerDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsBorrowerDetailsOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-lg w-full space-y-6 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <div>
                <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Borrower Dossier</h4>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">Reference ID: {selectedBorrowerDetails.id}</p>
              </div>
              <button onClick={() => setIsBorrowerDetailsOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-xl bg-slate-950/40 border border-slate-900/50">
              {selectedBorrowerDetails.photo ? (
                <img src={selectedBorrowerDetails.photo} alt={selectedBorrowerDetails.name} className="w-16 h-16 rounded-full object-cover border border-slate-800 shadow-xl" />
              ) : (
                <div className="w-16 h-16 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xl">
                  {selectedBorrowerDetails.name.split(' ').map((n: string) => n[0]).join('')}
                </div>
              )}
              <div className="text-center sm:text-left space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h3 className="text-lg font-black text-white" style={{ fontFamily: 'Outfit' }}>{selectedBorrowerDetails.name}</h3>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                    selectedBorrowerDetails.status === 'active' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' :
                    selectedBorrowerDetails.status === 'suspended' ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20' :
                    'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                  }`}>
                    {selectedBorrowerDetails.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Mail size={11} className="text-slate-500" /> {selectedBorrowerDetails.email}</span>
                  <span className="flex items-center gap-1"><Phone size={11} className="text-slate-500" /> {selectedBorrowerDetails.phone}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-xs">
              <div>
                <span className="text-slate-500 font-semibold block mb-0.5">CIBIL Score</span>
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-sm">{selectedBorrowerDetails.cibil}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    selectedBorrowerDetails.cibilStatus === 'Excellent' ? 'bg-emerald-500/10 text-emerald-400' :
                    selectedBorrowerDetails.cibilStatus === 'Good' ? 'bg-sky-500/10 text-sky-400' :
                    selectedBorrowerDetails.cibilStatus === 'Fair' ? 'bg-amber-500/10 text-amber-400' : 'bg-rose-500/10 text-rose-400'
                  }`}>{selectedBorrowerDetails.cibilStatus}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-500 font-semibold block mb-0.5">Risk Tier Rating</span>
                <div className="flex items-center gap-1.5">
                  <Shield size={12} className={
                    selectedBorrowerDetails.riskGrade === 'Low Risk' ? 'text-emerald-400' :
                    selectedBorrowerDetails.riskGrade === 'Medium Risk' ? 'text-amber-400' : 'text-rose-400'
                  } />
                  <span className="text-white font-bold">{selectedBorrowerDetails.riskGrade} ({selectedBorrowerDetails.riskScore})</span>
                </div>
              </div>

              <div className="border-t border-slate-900/40 pt-2">
                <span className="text-slate-500 font-semibold block mb-0.5">Employment Type</span>
                <span className="text-white font-bold">{selectedBorrowerDetails.employment}</span>
              </div>

              <div className="border-t border-slate-900/40 pt-2">
                <span className="text-slate-500 font-semibold block mb-0.5">Employer / Organization</span>
                <span className="text-white font-bold">{selectedBorrowerDetails.employer || 'Not specified'}</span>
              </div>

              <div className="border-t border-slate-900/40 pt-2">
                <span className="text-slate-500 font-semibold block mb-0.5">Monthly Earnings</span>
                <span className="text-emerald-400 font-bold font-mono">₹{selectedBorrowerDetails.income.toLocaleString('en-IN')}</span>
              </div>

              <div className="border-t border-slate-900/40 pt-2">
                <span className="text-slate-500 font-semibold block mb-0.5">Requested Loan Amount</span>
                <span className="text-indigo-400 font-bold font-mono">₹{selectedBorrowerDetails.loanAmount.toLocaleString('en-IN')}</span>
              </div>

              <div className="border-t border-slate-900/40 pt-2">
                <span className="text-slate-500 font-semibold block mb-0.5">Active Loans Count</span>
                <span className="text-white font-bold">{selectedBorrowerDetails.activeLoansCount} active loans</span>
              </div>

              <div className="border-t border-slate-900/40 pt-2">
                <span className="text-slate-500 font-semibold block mb-0.5">KYC Status</span>
                <span className={`px-1.5 py-0.5 rounded font-bold text-[10px] w-fit block ${
                  selectedBorrowerDetails.kycStatus === 'Verified' ? 'bg-emerald-500/10 text-emerald-400' :
                  selectedBorrowerDetails.kycStatus === 'Rejected' ? 'bg-rose-500/10 text-rose-400' : 'bg-amber-500/10 text-amber-400'
                }`}>{selectedBorrowerDetails.kycStatus}</span>
              </div>

              <div className="border-t border-slate-900/40 pt-2 sm:col-span-2">
                <span className="text-slate-500 font-semibold block mb-0.5">Office/Residential Address</span>
                <span className="text-white leading-relaxed">{selectedBorrowerDetails.address || 'Not specified'}</span>
              </div>

              <div className="border-t border-slate-900/40 pt-2">
                <span className="text-slate-500 font-semibold block mb-0.5">Registration Date</span>
                <span className="text-white">{selectedBorrowerDetails.joined}</span>
              </div>

              <div className="border-t border-slate-900/40 pt-2">
                <span className="text-slate-500 font-semibold block mb-0.5">Last Login Activity</span>
                <span className="text-white">{selectedBorrowerDetails.lastLogin}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => {
                  setIsBorrowerDetailsOpen(false);
                  handleEditBorrowerTrigger(selectedBorrowerDetails);
                }} 
                className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer"
              >
                Edit Dossier
              </button>
              <button 
                type="button" 
                onClick={() => setIsBorrowerDetailsOpen(false)} 
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== BORROWER CONFIRMATION POPUP MODAL ==================== */}
      {borrowerConfirmModal.isOpen && borrowerConfirmModal.borrower && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setBorrowerConfirmModal({ ...borrowerConfirmModal, isOpen: false })} />
          <div className="relative glass-card p-6 max-w-sm w-full space-y-4 z-10 animate-fade-in font-sans text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle size={24} />
            </div>
            
            <div className="space-y-2">
              <h4 className="text-white font-bold text-base">
                {borrowerConfirmModal.type === 'delete' && 'Delete Borrower Dossier Record'}
                {borrowerConfirmModal.type === 'suspend' && 'Suspend Borrower Credentials'}
                {borrowerConfirmModal.type === 'activate' && 'Restore Borrower Credentials'}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {borrowerConfirmModal.type === 'delete' && `Are you sure you want to permanently delete the profile of "${borrowerConfirmModal.borrower.name}" (${borrowerConfirmModal.borrower.id})? All historical data associated will be lost.`}
                {borrowerConfirmModal.type === 'suspend' && `Clearance credentials for "${borrowerConfirmModal.borrower.name}" will be suspended, preventing any access to borrow/lend tools.`}
                {borrowerConfirmModal.type === 'activate' && `Clearance credentials for "${borrowerConfirmModal.borrower.name}" will be restored, granting access to perform dashboard actions.`}
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => setBorrowerConfirmModal({ isOpen: false, type: '', borrower: null, onConfirm: () => {} })} 
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button 
                type="button" 
                onClick={() => {
                  borrowerConfirmModal.onConfirm();
                }} 
                className={`flex-1 text-xs text-white py-2.5 rounded-xl transition-all cursor-pointer ${
                  borrowerConfirmModal.type === 'delete' ? 'bg-red-600 hover:bg-red-500' :
                  borrowerConfirmModal.type === 'suspend' ? 'bg-amber-600 hover:bg-amber-500' : 'bg-indigo-600 hover:bg-indigo-500'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== USER CONFIRMATION POPUP MODAL ==================== */}
      {userConfirmModal.isOpen && userConfirmModal.user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setUserConfirmModal({ ...userConfirmModal, isOpen: false })} />
          <div className="relative glass-card p-6 max-w-sm w-full space-y-4 z-10 animate-fade-in font-sans text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle size={24} />
            </div>
            
            <div className="space-y-2">
              <h4 className="text-white font-bold text-base">
                {userConfirmModal.type === 'delete' && 'Delete User Registry Record'}
                {userConfirmModal.type === 'suspend' && 'Suspend User Account'}
                {userConfirmModal.type === 'activate' && 'Restore User Account'}
                {userConfirmModal.type === 'resetPassword' && 'Dispatch Password Reset Link'}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {userConfirmModal.type === 'delete' && `Are you sure you want to permanently delete the profile of "${userConfirmModal.user.name}" (${userConfirmModal.user.id})? All historical data associated will be lost.`}
                {userConfirmModal.type === 'suspend' && `Clearance credentials for "${userConfirmModal.user.name}" will be suspended, preventing any access to borrow/lend tools.`}
                {userConfirmModal.type === 'activate' && `Clearance credentials for "${userConfirmModal.user.name}" will be restored, granting access to perform dashboard actions.`}
                {userConfirmModal.type === 'resetPassword' && `A secure password reset email link will be generated and sent to "${userConfirmModal.user.email}".`}
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => setUserConfirmModal({ isOpen: false, type: '', user: null, onConfirm: () => {} })} 
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button 
                type="button" 
                onClick={() => {
                  userConfirmModal.onConfirm();
                }} 
                className={`flex-1 text-xs text-white py-2.5 rounded-xl transition-all cursor-pointer ${
                  userConfirmModal.type === 'delete' ? 'bg-red-600 hover:bg-red-500' :
                  userConfirmModal.type === 'suspend' ? 'bg-amber-600 hover:bg-amber-500' : 'bg-indigo-600 hover:bg-indigo-500'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ADD LENDER MODAL ==================== */}
      {isAddLenderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddLenderOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-4 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Onboard Credit Partner</h4>
              <button type="button" onClick={() => setIsAddLenderOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <form onSubmit={handleAddLenderSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">Lender Organization Name *</label>
                <input
                  type="text"
                  required
                  value={newLenderForm.name}
                  onChange={(e) => setNewLenderForm({ ...newLenderForm, name: e.target.value })}
                  placeholder="e.g. SBI Capital Finance"
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">RBI License Registration ID *</label>
                <input
                  type="text"
                  required
                  value={newLenderForm.licenseId}
                  onChange={(e) => setNewLenderForm({ ...newLenderForm, licenseId: e.target.value })}
                  placeholder="e.g. RBI-N-13.12345"
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Contact Person *</label>
                  <input
                    type="text"
                    required
                    value={newLenderForm.contactPerson}
                    onChange={(e) => setNewLenderForm({ ...newLenderForm, contactPerson: e.target.value })}
                    placeholder="Manager Name"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Mobile Number *</label>
                  <input
                    type="text"
                    required
                    value={newLenderForm.phone}
                    onChange={(e) => setNewLenderForm({ ...newLenderForm, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">Contact Email *</label>
                <input
                  type="email"
                  required
                  value={newLenderForm.email}
                  onChange={(e) => setNewLenderForm({ ...newLenderForm, email: e.target.value })}
                  placeholder="name@organization.com"
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Base Lending Rate (%) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newLenderForm.interestRate}
                    onChange={(e) => setNewLenderForm({ ...newLenderForm, interestRate: parseFloat(e.target.value) || 0 })}
                    placeholder="9.5"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Available Funds (₹ Cr) *</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newLenderForm.availableFunds}
                    onChange={(e) => setNewLenderForm({ ...newLenderForm, availableFunds: parseFloat(e.target.value) || 0 })}
                    placeholder="10.0"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Regional State Base</label>
                  <select
                    value={newLenderForm.state}
                    onChange={(e) => setNewLenderForm({ ...newLenderForm, state: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-slate-400 focus:outline-none focus:border-indigo-500/50 transition-all cursor-pointer"
                  >
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Account Status</label>
                  <select
                    value={newLenderForm.status}
                    onChange={(e) => setNewLenderForm({ ...newLenderForm, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-slate-400 focus:outline-none focus:border-indigo-500/50 transition-all cursor-pointer"
                  >
                    <option value="pending">Pending RBI Verification</option>
                    <option value="active">Active</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAddLenderOpen(false)}
                  className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 text-xs btn-primary py-2.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Onboard Partner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== EDIT LENDER MODAL ==================== */}
      {isEditLenderOpen && editingLender && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditLenderOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-4 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Edit Credit Partner Profile</h4>
              <button type="button" onClick={() => setIsEditLenderOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <form onSubmit={handleEditLenderSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">Lender Organization Name</label>
                <input
                  type="text"
                  required
                  value={editingLender.name}
                  onChange={(e) => setEditingLender({ ...editingLender, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Contact Person *</label>
                  <input
                    type="text"
                    required
                    value={editingLender.contactPerson}
                    onChange={(e) => setEditingLender({ ...editingLender, contactPerson: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Mobile Number *</label>
                  <input
                    type="text"
                    required
                    value={editingLender.phone}
                    onChange={(e) => setEditingLender({ ...editingLender, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">Contact Email *</label>
                <input
                  type="email"
                  required
                  value={editingLender.email}
                  onChange={(e) => setEditingLender({ ...editingLender, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Configured Lending Rate (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={editingLender.interestRate}
                    onChange={(e) => setEditingLender({ ...editingLender, interestRate: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Available Funds (₹ Cr)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={editingLender.availableFunds}
                    onChange={(e) => setEditingLender({ ...editingLender, availableFunds: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Loans Funded (₹ Cr)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={editingLender.loansFunded}
                    onChange={(e) => setEditingLender({ ...editingLender, loansFunded: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Account Status</label>
                  <select
                    value={editingLender.status}
                    onChange={(e) => setEditingLender({ ...editingLender, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-slate-400 focus:outline-none focus:border-indigo-500/50 transition-all cursor-pointer"
                  >
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditLenderOpen(false)}
                  className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 text-xs btn-primary py-2.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== LENDER DETAILS DOSSIER MODAL ==================== */}
      {isLenderDetailsOpen && selectedLenderDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsLenderDetailsOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-lg w-full space-y-5 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Credit Partner Dossier</h4>
              <button type="button" onClick={() => setIsLenderDetailsOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1 text-xs">
              {/* Header profile info */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-800 bg-[#080d1a]">
                <img
                  src={selectedLenderDetails.photo}
                  alt={selectedLenderDetails.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-indigo-500/20"
                />
                <div>
                  <h4 className="text-white font-bold text-base">{selectedLenderDetails.name}</h4>
                  <p className="text-slate-500 font-mono mt-0.5">{selectedLenderDetails.id}</p>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase mt-2 border ${
                    selectedLenderDetails.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    selectedLenderDetails.status === 'suspended' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                    'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    {selectedLenderDetails.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-900/40 pt-3">
                <div>
                  <span className="text-slate-500 font-semibold">RBI License ID</span>
                  <p className="text-white font-bold mt-1">{selectedLenderDetails.licenseId}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Lending Rate</span>
                  <p className="text-emerald-400 font-bold mt-1">{selectedLenderDetails.interestRate.toFixed(2)}%</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Contact Person</span>
                  <p className="text-white font-medium mt-1">{selectedLenderDetails.contactPerson}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Mobile Number</span>
                  <p className="text-white font-medium mt-1">{selectedLenderDetails.phone}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Contact Email</span>
                  <p className="text-indigo-400 hover:underline cursor-pointer mt-1">{selectedLenderDetails.email}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Regional Branch Base</span>
                  <p className="text-white font-medium mt-1">{selectedLenderDetails.state}</p>
                </div>
              </div>

              {/* Financial Metrics */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-900/40 pt-3">
                <div>
                  <span className="text-slate-500 font-semibold">Available Funds Capacity</span>
                  <p className="text-white font-extrabold text-sm mt-1">₹{selectedLenderDetails.availableFunds.toFixed(1)} Cr</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Total Capital Deployed</span>
                  <p className="text-indigo-400 font-extrabold text-sm mt-1">₹{selectedLenderDetails.loansFunded.toFixed(1)} Cr</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Historical Proposal Approval Rate</span>
                  <p className="text-white font-bold mt-1">{selectedLenderDetails.approvalRate}%</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Historical Credit Recovery Rate</span>
                  <p className="text-white font-bold mt-1">{selectedLenderDetails.recoveryRate}%</p>
                </div>
              </div>

              {/* System onboarding details */}
              <div className="border-t border-slate-900/40 pt-3">
                <span className="text-slate-500 font-semibold">Partnership Registry Date</span>
                <p className="text-white mt-1">{selectedLenderDetails.partnerSince}</p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsLenderDetailsOpen(false);
                  handleEditLenderTrigger(selectedLenderDetails);
                }}
                className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer text-center"
              >
                Edit Partner Dossier
              </button>
              <button
                type="button"
                onClick={() => setIsLenderDetailsOpen(false)}
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer text-center"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== LENDER CONFIRMATION POPUP MODAL ==================== */}
      {lenderConfirmModal.isOpen && lenderConfirmModal.lender && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setLenderConfirmModal({ ...lenderConfirmModal, isOpen: false })} />
          <div className="relative glass-card p-6 max-w-sm w-full space-y-4 z-10 animate-fade-in font-sans text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle size={24} />
            </div>
            
            <div className="space-y-2">
              <h4 className="text-white font-bold text-base">
                {lenderConfirmModal.type === 'delete' && 'Delete Lender Dossier Record'}
                {lenderConfirmModal.type === 'suspend' && 'Suspend Lender Clearance'}
                {lenderConfirmModal.type === 'activate' && 'Restore Lender Clearance'}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {lenderConfirmModal.type === 'delete' && `Are you sure you want to permanently delete the profile of "${lenderConfirmModal.lender.name}" (${lenderConfirmModal.lender.id})? All historical funding logs will be archived.`}
                {lenderConfirmModal.type === 'suspend' && `Access clearance credentials for "${lenderConfirmModal.lender.name}" will be suspended, preventing any automatic matching matching proposals.`}
                {lenderConfirmModal.type === 'activate' && `Access clearance credentials for "${lenderConfirmModal.lender.name}" will be restored, granting permission to participate in allocations.`}
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setLenderConfirmModal({ isOpen: false, type: '', lender: null, onConfirm: () => {} })}
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer text-center"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  lenderConfirmModal.onConfirm();
                }}
                className={`flex-1 text-xs text-white py-2.5 rounded-xl transition-all cursor-pointer ${
                  lenderConfirmModal.type === 'delete' ? 'bg-red-600 hover:bg-red-500' :
                  lenderConfirmModal.type === 'suspend' ? 'bg-amber-600 hover:bg-amber-500' : 'bg-indigo-600 hover:bg-indigo-500'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ADD LOAN MODAL ==================== */}
      {isAddLoanOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddLoanOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-4 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Onboard Loan Portfolio</h4>
              <button type="button" onClick={() => setIsAddLoanOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <form onSubmit={handleAddLoanSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Borrower Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newLoanForm.borrower}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, borrower: e.target.value })}
                    placeholder="e.g. Arjun Sharma"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Borrower CIBIL Score *</label>
                  <input
                    type="number"
                    required
                    min={300}
                    max={900}
                    value={newLoanForm.borrowerCibil}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, borrowerCibil: Number(e.target.value) })}
                    placeholder="750"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Credit Partner / Lender *</label>
                  <select
                    value={newLoanForm.lender}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, lender: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all"
                  >
                    <option value="SBI Capital Finance">SBI Capital Finance</option>
                    <option value="HDFC Credit Corp">HDFC Credit Corp</option>
                    <option value="Bajaj Finserv">Bajaj Finserv</option>
                    <option value="Axis Capital">Axis Capital</option>
                    <option value="Tata Capital">Tata Capital</option>
                    <option value="ICICI Prudential">ICICI Prudential</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Loan Type *</label>
                  <select
                    value={newLoanForm.loanType}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, loanType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all"
                  >
                    <option value="Home Loan">Home Loan</option>
                    <option value="Personal Loan">Personal Loan</option>
                    <option value="Business Loan">Business Loan</option>
                    <option value="Education Loan">Education Loan</option>
                    <option value="Vehicle Loan">Vehicle Loan</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Requested Amount (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newLoanForm.loanAmount}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, loanAmount: Number(e.target.value) })}
                    placeholder="1000000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Approved Amount (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newLoanForm.approvedAmount}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, approvedAmount: Number(e.target.value) })}
                    placeholder="1000000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Interest Rate (%) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newLoanForm.interestRate}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, interestRate: Number(e.target.value) })}
                    placeholder="10.0"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">EMI (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newLoanForm.emi}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, emi: Number(e.target.value) })}
                    placeholder="15000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Tenure (M) *</label>
                  <input
                    type="number"
                    required
                    value={newLoanForm.tenure}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, tenure: Number(e.target.value) })}
                    placeholder="180"
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Risk Tier Tier *</label>
                  <select
                    value={newLoanForm.aiRisk}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, aiRisk: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">State Branch *</label>
                  <select
                    value={newLoanForm.state}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, state: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all"
                  >
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Telangana">Telangana</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Status *</label>
                  <select
                    value={newLoanForm.status}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all"
                  >
                    <option value="active">Active</option>
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="closed">Closed</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">EMI Payment Status *</label>
                  <select
                    value={newLoanForm.emiStatus}
                    onChange={(e) => setNewLoanForm({ ...newLoanForm, emiStatus: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Unpaid">Unpaid</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddLoanOpen(false)}
                  className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 text-xs text-white bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Onboard Loan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== EDIT LOAN MODAL ==================== */}
      {isEditLoanOpen && editingLoan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditLoanOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-4 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Edit Loan Portfolio</h4>
              <button type="button" onClick={() => setIsEditLoanOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <form onSubmit={handleEditLoanSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Borrower Name</label>
                  <input
                    type="text"
                    disabled
                    value={editingLoan.borrower}
                    className="w-full px-3 py-2 rounded-xl border border-slate-900 bg-slate-900/30 text-slate-500 focus:outline-none cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Loan ID</label>
                  <input
                    type="text"
                    disabled
                    value={editingLoan.id}
                    className="w-full px-3 py-2 rounded-xl border border-slate-900 bg-slate-900/30 text-slate-500 focus:outline-none cursor-not-allowed font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Lender / Credit Partner</label>
                  <input
                    type="text"
                    disabled
                    value={editingLoan.lender}
                    className="w-full px-3 py-2 rounded-xl border border-slate-900 bg-slate-900/30 text-slate-500 focus:outline-none cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Loan Type</label>
                  <input
                    type="text"
                    disabled
                    value={editingLoan.loanType}
                    className="w-full px-3 py-2 rounded-xl border border-slate-900 bg-slate-900/30 text-slate-500 focus:outline-none cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Approved Amount (₹)</label>
                  <input
                    type="number"
                    disabled
                    value={editingLoan.approvedAmount}
                    className="w-full px-3 py-2 rounded-xl border border-slate-900 bg-slate-900/30 text-slate-500 focus:outline-none cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Outstanding Balance (₹) *</label>
                  <input
                    type="number"
                    required
                    value={editingLoan.outstanding}
                    onChange={(e) => setEditingLoan({ ...editingLoan, outstanding: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Interest Rate (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingLoan.interestRate}
                    onChange={(e) => setEditingLoan({ ...editingLoan, interestRate: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">EMI Amount (₹)</label>
                  <input
                    type="number"
                    value={editingLoan.emi}
                    onChange={(e) => setEditingLoan({ ...editingLoan, emi: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Tenure (Months)</label>
                  <input
                    type="number"
                    value={editingLoan.tenure}
                    onChange={(e) => setEditingLoan({ ...editingLoan, tenure: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Risk Tier Tier *</label>
                  <select
                    value={editingLoan.aiRisk}
                    onChange={(e) => setEditingLoan({ ...editingLoan, aiRisk: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-semibold"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">EMI Payment Status *</label>
                  <select
                    value={editingLoan.emiStatus}
                    onChange={(e) => setEditingLoan({ ...editingLoan, emiStatus: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-semibold"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Unpaid">Unpaid</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-400 font-semibold">Account Status *</label>
                <select
                  value={editingLoan.status}
                  onChange={(e) => setEditingLoan({ ...editingLoan, status: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-[#080d1a]/80 text-white focus:outline-none focus:border-indigo-500/50 transition-all font-semibold"
                >
                  <option value="active">Active</option>
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="closed">Closed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditLoanOpen(false)}
                  className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 text-xs text-white bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-xl transition-all cursor-pointer text-center"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== VIEW LOAN DETAILS DOSSIER MODAL ==================== */}
      {isLoanDetailsOpen && selectedLoanDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsLoanDetailsOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-lg w-full space-y-5 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Loan Portfolio Dossier</h4>
              <button type="button" onClick={() => setIsLoanDetailsOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1 text-xs">
              {/* Header borrower/lender info */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-800 bg-[#080d1a]">
                <img
                  src={selectedLoanDetails.borrowerPhoto || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"}
                  alt={selectedLoanDetails.borrower}
                  className="w-16 h-16 rounded-full object-cover border border-indigo-500/20"
                />
                <div className="flex-1">
                  <h4 className="text-white font-bold text-base">{selectedLoanDetails.borrower}</h4>
                  <p className="text-slate-500 font-mono mt-0.5">Loan ID: {selectedLoanDetails.id}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-[10px] text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded font-medium">
                      CIBIL: <strong className="text-emerald-400">{selectedLoanDetails.borrowerCibil}</strong>
                    </span>
                    <span className="text-[10px] text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded font-medium">
                      State: <strong className="text-white">{selectedLoanDetails.state}</strong>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                    selectedLoanDetails.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    selectedLoanDetails.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    selectedLoanDetails.status === 'approved' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                    selectedLoanDetails.status === 'closed' ? 'bg-slate-500/10 text-slate-400 border-slate-500/20' :
                    'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}>
                    {selectedLoanDetails.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-900/40 pt-3">
                <div>
                  <span className="text-slate-500 font-semibold">Credit Partner (Lender)</span>
                  <p className="text-white font-bold mt-1">{selectedLoanDetails.lender}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Loan Category Type</span>
                  <p className="text-indigo-400 font-bold mt-1">{selectedLoanDetails.loanType}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Interest Rate (p.a.)</span>
                  <p className="text-emerald-400 font-extrabold mt-1">{selectedLoanDetails.interestRate.toFixed(2)}%</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Repayment Tenure</span>
                  <p className="text-white font-bold mt-1">{selectedLoanDetails.tenure} Months</p>
                </div>
              </div>

              {/* Financial Metrics */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-900/40 pt-3">
                <div>
                  <span className="text-slate-500 font-semibold">Requested Principal Amount</span>
                  <p className="text-white font-extrabold text-sm mt-1">₹{selectedLoanDetails.loanAmount.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Approved Principal Amount</span>
                  <p className="text-white font-extrabold text-sm mt-1">₹{selectedLoanDetails.approvedAmount.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Monthly EMI Amount</span>
                  <p className="text-indigo-400 font-extrabold text-sm mt-1">₹{selectedLoanDetails.emi.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Outstanding Capital Balance</span>
                  <p className="text-rose-400 font-extrabold text-sm mt-1">₹{selectedLoanDetails.outstanding.toLocaleString()}</p>
                </div>
              </div>

              {/* Schedule Details */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-900/40 pt-3">
                <div>
                  <span className="text-slate-500 font-semibold">Disbursement Date</span>
                  <p className="text-white font-medium mt-1">{selectedLoanDetails.disbursementDate}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Next Installment Due Date</span>
                  <p className="text-white font-medium mt-1">{selectedLoanDetails.dueDate}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">AI Underwriting Risk Tier</span>
                  <p className={`font-bold mt-1 flex items-center gap-1.5 ${
                    selectedLoanDetails.aiRisk === 'Low' ? 'text-emerald-400' :
                    selectedLoanDetails.aiRisk === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${
                      selectedLoanDetails.aiRisk === 'Low' ? 'bg-emerald-500 animate-pulse' :
                      selectedLoanDetails.aiRisk === 'Medium' ? 'bg-amber-500 animate-pulse' : 'bg-rose-500 animate-pulse'
                    }`} />
                    {selectedLoanDetails.aiRisk} Risk
                  </p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">EMI Payment Status</span>
                  <p className={`font-bold mt-1 ${
                    selectedLoanDetails.emiStatus === 'Paid' ? 'text-emerald-400' :
                    selectedLoanDetails.emiStatus === 'Unpaid' ? 'text-amber-400' : 'text-rose-400'
                  }`}>{selectedLoanDetails.emiStatus}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsLoanDetailsOpen(false);
                  handleEditLoanTrigger(selectedLoanDetails);
                }}
                className="flex-1 btn-primary py-2.5 text-xs justify-center cursor-pointer text-center"
              >
                Edit Portfolio
              </button>
              <button
                type="button"
                onClick={() => setIsLoanDetailsOpen(false)}
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer text-center"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== LOAN CONFIRMATION POPUP MODAL ==================== */}
      {loanConfirmModal.isOpen && loanConfirmModal.loan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setLoanConfirmModal({ ...loanConfirmModal, isOpen: false })} />
          <div className="relative glass-card p-6 max-w-sm w-full space-y-4 z-10 animate-fade-in font-sans text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle size={24} />
            </div>
            
            <div className="space-y-2">
              <h4 className="text-white font-bold text-base">
                {loanConfirmModal.type === 'delete' && 'Delete Loan Portfolio Record'}
                {loanConfirmModal.type === 'close' && 'Mark Loan Portfolio Closed'}
                {loanConfirmModal.type === 'suspend' && 'Suspend Loan Active Status'}
                {loanConfirmModal.type === 'activate' && 'Restore Loan Active Status'}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {loanConfirmModal.type === 'delete' && `Are you sure you want to permanently delete the loan portfolio "${loanConfirmModal.loan.id}" for borrower "${loanConfirmModal.loan.borrower}"? This is irreversible.`}
                {loanConfirmModal.type === 'close' && `Set outstanding balance to zero and mark loan portfolio "${loanConfirmModal.loan.id}" as fully Closed?`}
                {loanConfirmModal.type === 'suspend' && `Suspend active payments and status for loan portfolio "${loanConfirmModal.loan.id}"?`}
                {loanConfirmModal.type === 'activate' && `Set status back to Active for loan portfolio "${loanConfirmModal.loan.id}"?`}
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setLoanConfirmModal({ isOpen: false, type: '', loan: null, onConfirm: () => {} })}
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2.5 rounded-xl transition-all cursor-pointer text-center"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  loanConfirmModal.onConfirm();
                }}
                className={`flex-1 text-xs text-white py-2.5 rounded-xl transition-all cursor-pointer ${
                  loanConfirmModal.type === 'delete' ? 'bg-red-600 hover:bg-red-500' :
                  loanConfirmModal.type === 'close' ? 'bg-indigo-600 hover:bg-indigo-500' :
                  'bg-amber-600 hover:bg-amber-500'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== REVENUE DETAILS DOSSIER MODAL ==================== */}
      {isRevenueDetailsOpen && selectedRevenueDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsRevenueDetailsOpen(false)} />
          <div className="relative glass-card p-6 sm:p-8 max-w-md w-full space-y-4 z-10 animate-fade-in font-sans text-left">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <h4 className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Revenue Transaction Dossier</h4>
              <button type="button" onClick={() => setIsRevenueDetailsOpen(false)} className="text-slate-400 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-[#080d1a] border border-slate-800 p-4 rounded-xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Transaction ID</span>
                  <span className="text-white font-mono font-bold">{selectedRevenueDetails.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Associated Loan ID</span>
                  <span className="text-indigo-400 font-mono font-bold">{selectedRevenueDetails.loanId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Settlement Status</span>
                  <span className="text-emerald-400 font-bold">{selectedRevenueDetails.status}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-slate-900/60 pt-3">
                <div>
                  <span className="text-slate-500 font-semibold">Borrower Name</span>
                  <p className="text-white font-bold mt-1">{selectedRevenueDetails.borrower}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Credit Partner / Lender</span>
                  <p className="text-white font-bold mt-1">{selectedRevenueDetails.lender}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Revenue Channel Type</span>
                  <p className="text-indigo-400 font-bold mt-1">{selectedRevenueDetails.type}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold">Payment Method</span>
                  <p className="text-white font-bold mt-1">{selectedRevenueDetails.paymentMethod}</p>
                </div>
              </div>

              <div className="border-t border-slate-900/60 pt-3 space-y-2">
                <div className="flex justify-between text-slate-300">
                  <span>Taxable Service Value</span>
                  <span className="font-semibold">₹{selectedRevenueDetails.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Integrated GST (18%)</span>
                  <span className="font-semibold">₹{selectedRevenueDetails.gst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-bold text-sm border-t border-slate-900/60 pt-2">
                  <span>Net Platform Revenue</span>
                  <span>₹{selectedRevenueDetails.netRevenue.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between text-slate-500 text-[10px] pt-1">
                <span>Settlement Timestamp</span>
                <span>{selectedRevenueDetails.date}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsRevenueDetailsOpen(false);
                  handleViewInvoice(selectedRevenueDetails);
                }}
                className="flex-1 btn-primary py-2 text-xs justify-center cursor-pointer text-center"
              >
                View Invoice Receipt
              </button>
              <button
                type="button"
                onClick={() => setIsRevenueDetailsOpen(false)}
                className="flex-1 text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 py-2 rounded-xl transition-all cursor-pointer text-center"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== REVENUE INVOICE MODAL ==================== */}
      {isInvoiceOpen && selectedInvoiceDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsInvoiceOpen(false)} />
          <div className="relative bg-white text-slate-900 p-6 sm:p-8 max-w-lg w-full space-y-6 z-10 animate-fade-in font-sans text-left rounded-2xl shadow-2xl">
            {/* Invoice Header */}
            <div className="flex justify-between items-start pb-4 border-b border-slate-200 text-slate-900">
              <div>
                <h3 className="text-xl font-black text-indigo-900 tracking-tight" style={{ fontFamily: 'Outfit' }}>LOAN BRIDGE AI</h3>
                <p className="text-[9px] text-slate-500 font-semibold mt-0.5">Fintech Platform Revenue Invoice</p>
                <p className="text-[8px] text-slate-400">Reg: RBI-PLAT-2024-998A</p>
              </div>
              <div className="text-right">
                <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase rounded-full">
                  {selectedInvoiceDetails.status}
                </span>
                <p className="text-[10px] text-slate-500 mt-2 font-mono">Invoice #: LB-{selectedInvoiceDetails.id}</p>
                <p className="text-[9px] text-slate-400 mt-0.5">Date: {selectedInvoiceDetails.date}</p>
              </div>
            </div>

            {/* Invoice Billing Info */}
            <div className="grid grid-cols-2 gap-4 text-[10px] text-slate-900">
              <div>
                <span className="text-slate-400 block uppercase font-bold text-[8px] tracking-wider">Billed To (Lender Partner)</span>
                <p className="font-bold text-slate-800 mt-1">{selectedInvoiceDetails.lender}</p>
                <p className="text-slate-500">Corporate Finance Division</p>
                <p className="text-slate-400">GSTIN: 27AABCL8491J1ZX</p>
              </div>
              <div>
                <span className="text-slate-400 block uppercase font-bold text-[8px] tracking-wider">Associated Borrower</span>
                <p className="font-bold text-slate-800 mt-1">{selectedInvoiceDetails.borrower}</p>
                <p className="text-slate-500">Loan ID: {selectedInvoiceDetails.loanId}</p>
                <p className="text-slate-400">Payment: {selectedInvoiceDetails.paymentMethod}</p>
              </div>
            </div>

            {/* Invoice Table */}
            <div className="border-t border-b border-slate-200 py-3 text-slate-900">
              <table className="w-full text-[10px]">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold">
                    <th className="pb-1 text-left">Service Item Description</th>
                    <th className="pb-1 text-right">Taxable Value</th>
                    <th className="pb-1 text-right">CGST (9%)</th>
                    <th className="pb-1 text-right">SGST (9%)</th>
                    <th className="pb-1 text-right">Total (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="text-slate-800 font-semibold">
                    <td className="py-2 text-left">{selectedInvoiceDetails.type} cuts</td>
                    <td className="py-2 text-right font-mono">₹{selectedInvoiceDetails.netRevenue.toLocaleString()}</td>
                    <td className="py-2 text-right font-mono">₹{(selectedInvoiceDetails.gst / 2).toLocaleString()}</td>
                    <td className="py-2 text-right font-mono">₹{(selectedInvoiceDetails.gst / 2).toLocaleString()}</td>
                    <td className="py-2 text-right font-mono">₹{selectedInvoiceDetails.amount.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Summary Row */}
            <div className="flex flex-col items-end gap-1.5 text-[10px] text-slate-600 pr-1 w-full">
              <div className="flex justify-between w-48 border-b border-slate-100 pb-1">
                <span>Subtotal (Excl. Tax):</span>
                <span className="font-semibold text-slate-800 font-mono">₹{selectedInvoiceDetails.netRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between w-48 border-b border-slate-100 pb-1">
                <span>Total GST (18%):</span>
                <span className="font-semibold text-slate-800 font-mono">₹{selectedInvoiceDetails.gst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between w-48 text-indigo-900 font-black text-xs pt-1">
                <span>Invoice Total:</span>
                <span className="font-mono">₹{selectedInvoiceDetails.amount.toLocaleString()}</span>
              </div>
            </div>

            {/* Footer Disclaimer */}
            <div className="text-center text-[8px] text-slate-400 leading-normal border-t border-slate-100 pt-4">
              <p>This is a computer-generated tax invoice and requires no physical signatures.</p>
              <p className="mt-0.5">Loan Bridge Technology Solutions Pvt Ltd. Thank you for your partnership.</p>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="flex-1 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all cursor-pointer text-center"
              >
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={() => setIsInvoiceOpen(false)}
                className="flex-1 text-xs text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 py-2 rounded-xl transition-all cursor-pointer text-center font-bold"
              >
                Close Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
