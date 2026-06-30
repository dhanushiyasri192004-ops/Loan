'use client';

import { useState, useEffect, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import {
  Brain, Menu, X, Bell, ChevronDown, LogOut, Settings, User,
  LayoutDashboard, Users, Building2, FileText, CheckSquare, CreditCard,
  BarChart3, Shield, AlertCircle, DollarSign, TrendingUp, Home,
  ClipboardList, Search, Inbox, Wallet, Activity, Sun, Moon
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

interface SidebarConfig {
  role: string;
  roleLabel: string;
  color: string;
  items: NavItem[];
}

interface SearchItem {
  title: string;
  subtitle: string;
  tab: string;
  category: string;
}

const SEARCH_DATABASE: Record<string, SearchItem[]> = {
  'super-admin': [
    { title: 'Priya Nair', subtitle: 'Admin account (Joined Jan 10)', tab: 'admins', category: 'Admins' },
    { title: 'Rajesh Kumar', subtitle: 'Admin account (Joined Feb 15)', tab: 'admins', category: 'Admins' },
    { title: 'Vikram Malhotra', subtitle: 'Staff account (Joined Mar 01)', tab: 'admins', category: 'Admins' },
    { title: 'Suresh Sharma', subtitle: 'Staff account (Joined Apr 12)', tab: 'admins', category: 'Admins' },
    { title: 'Meera Joshi', subtitle: 'Admin account (Suspended)', tab: 'admins', category: 'Admins' },
    
    { title: 'Arjun Sharma', subtitle: 'Borrower (CIBIL 742, Active Loan)', tab: 'users', category: 'Users' },
    { title: 'SBI Capital Finance', subtitle: 'Lender partner (RBI licensed)', tab: 'users', category: 'Users' },
    { title: 'Amit Kumar', subtitle: 'Borrower (CIBIL 780, Verified)', tab: 'users', category: 'Users' },
    { title: 'Sunita Patel', subtitle: 'Borrower (CIBIL 580, Suspended)', tab: 'users', category: 'Users' },
    { title: 'Bajaj Home Finance', subtitle: 'Lender partner (RBI licensed)', tab: 'users', category: 'Users' },

    { title: 'LBL000042', subtitle: 'Active Loan (Arjun Sharma - ₹50L)', tab: 'loans', category: 'Loans' },
    { title: 'LBL000045', subtitle: 'Active Loan (Priya Nair - ₹25L)', tab: 'loans', category: 'Loans' },
    { title: 'LBL000048', subtitle: 'Active Loan (Rajesh Gupta - ₹1.5Cr)', tab: 'loans', category: 'Loans' },
    { title: 'LBL000051', subtitle: 'Approved Loan (Amit Kumar - ₹45L)', tab: 'loans', category: 'Loans' },
    { title: 'LBL000055', subtitle: 'Pending Allocation (Rohan Mehta - ₹80L)', tab: 'loans', category: 'Loans' },

    { title: 'SBI Capital Finance Partner', subtitle: 'Rate: 9.5%, Portfolio: ₹48Cr', tab: 'lenders', category: 'Lenders' },
    { title: 'Bajaj Home Finance Partner', subtitle: 'Rate: 10.2%, Portfolio: ₹39Cr', tab: 'lenders', category: 'Lenders' },
    { title: 'HDFC Mortgage Partner', subtitle: 'Rate: 9.8%, Portfolio: ₹34Cr', tab: 'lenders', category: 'Lenders' },
    
    { title: 'Processing Cut Ledger', subtitle: 'Platform commissions and processing fee cuts', tab: 'revenue', category: 'Revenue & Finance' },
    { title: 'Growth Indicators', subtitle: 'Dynamic statistics and Default NPA indicator', tab: 'analytics', category: 'Analytics' },
    { title: 'Audit Trail Logs', subtitle: 'Last 24 hours immutable system log records', tab: 'audit-logs', category: 'Logs' },
    { title: 'Platform Settings', subtitle: 'Auto Underwriting thresholds & CIBIL score bounds', tab: 'settings', category: 'Configuration' }
  ],
  admin: [
    { title: 'Rohit Mehta', subtitle: 'KYC review pending (PAN: ROHME1948P)', tab: 'borrower-verification', category: 'Borrower Verification' },
    { title: 'Sunita Patel', subtitle: 'Auto-Rejected (CIBIL: 580)', tab: 'borrower-verification', category: 'Borrower Verification' },
    { title: 'Vikram Joshi', subtitle: 'KYC review pending (PAN: VIKJO9821K)', tab: 'borrower-verification', category: 'Borrower Verification' },
    { title: 'Amit Kumar', subtitle: 'KYC Verified (PAN: AMIKU4820B)', tab: 'borrower-verification', category: 'Borrower Verification' },
    
    { title: 'SBI Capital License', subtitle: 'Onboarded partner (License RBI-L-49210)', tab: 'lender-verification', category: 'Lender Verification' },
    { title: 'Tata Capital License', subtitle: 'License review pending (RBI-L-10293)', tab: 'lender-verification', category: 'Lender Verification' },
    
    { title: 'Flat, Andheri', subtitle: 'Property Appraisal pending (Owner: Rohit Mehta)', tab: 'property-verification', category: 'Property Verification' },
    { title: '3BHK Villa, Koramangala', subtitle: 'Property Appraisal Verified (Owner: Arjun Sharma)', tab: 'property-verification', category: 'Property Verification' },

    { title: 'PAN Card Verification', subtitle: 'Document pending review (Owner: Rohit Mehta)', tab: 'document-verification', category: 'Document Review' },
    { title: 'Property Title Deed', subtitle: 'Document verified (Owner: Arjun Sharma)', tab: 'document-verification', category: 'Document Review' },

    { title: 'LBA000821', subtitle: 'Pending (Rohit Mehta - ₹32L)', tab: 'applications', category: 'Applications' },
    { title: 'LBA000822', subtitle: 'Pending (Sunita Patel - ₹18L)', tab: 'applications', category: 'Applications' },
    { title: 'LBA000823', subtitle: 'Pending (Kamal Singh - ₹55L)', tab: 'applications', category: 'Applications' },

    { title: 'LBA000810', subtitle: 'Approved Loan (Arjun Sharma - ₹50L)', tab: 'approved-loans', category: 'Archives' },
    { title: 'LBA000799', subtitle: 'Rejected Loan (Sanjay Dutt - Low CIBIL)', tab: 'rejected-loans', category: 'Archives' },
    
    { title: 'Processing cuts ledger', subtitle: 'Fee cuts and transaction reference log', tab: 'revenue', category: 'Finance' },
    { title: 'Generate Audit Reports', subtitle: 'Export system verification queues log package', tab: 'reports', category: 'Reports' }
  ],
  staff: [
    { title: 'Amit Kumar Request', subtitle: 'Whitefield Flat (CIBIL 710)', tab: 'loan-requests', category: 'Requests' },
    { title: 'Rohan Mehta Request', subtitle: 'Hebbal Plot (CIBIL 690)', tab: 'loan-requests', category: 'Requests' },
    
    { title: 'LBL000042 Tracker', subtitle: 'Active Loan (EMI: ₹53.1K/mo, Paid: 3/180)', tab: 'active-loans', category: 'Portfolio' },
    
    { title: 'Flat, Whitefield', subtitle: 'Inspection pending (Owner: Amit Kumar)', tab: 'properties', category: 'Properties' },
    { title: 'Plot, Hebbal', subtitle: 'Inspection pending (Owner: Rohan Mehta)', tab: 'properties', category: 'Properties' },
    
    { title: 'Sanjay Dutt Arrears', subtitle: 'EMI Overdue 15 days (Amount: ₹45K)', tab: 'emi-monitoring', category: 'Collections' },
    { title: 'Ravi Teja Arrears', subtitle: 'EMI Overdue 8 days (Amount: ₹32K)', tab: 'emi-monitoring', category: 'Collections' }
  ],
  borrower: [
    { title: '3BHK Villa, Koramangala', subtitle: 'Residential Property (Verified)', tab: 'properties', category: 'Properties' },
    { title: 'Commercial Office Space', subtitle: 'Commercial Property (Verified)', tab: 'properties', category: 'Properties' },
    { title: 'Agricultural Land Plot', subtitle: 'Agricultural Property (Pending review)', tab: 'properties', category: 'Properties' },
    
    { title: 'Apply for New Loan', subtitle: 'Submit asset details and request capital', tab: 'loan-application', category: 'Actions' },
    { title: 'Check Loan Status', subtitle: 'Track timeline reviews and verification steps', tab: 'loan-status', category: 'Actions' },
    { title: 'Pay Monthly EMI', subtitle: 'Review repayment schedule and clear due installments', tab: 'emi', category: 'Finance' },
    { title: 'Transaction History', subtitle: 'List all previous UPI/netbanking receipt cuts', tab: 'payments', category: 'History' },
    { title: 'Upload Title Deed', subtitle: 'Verify legal free clearance status docs', tab: 'documents', category: 'Documents' }
  ]
};

interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  time: string;
  unread: boolean;
}

const ROLE_NOTIFICATIONS: Record<string, NotificationItem[]> = {
  'super-admin': [
    { id: 'sa-1', title: 'New admin Vikram Malhotra joined', desc: 'Staff role added to operations queue', time: '10 mins ago', unread: true },
    { id: 'sa-2', title: 'AI auto-rejected borrower Sunita Patel', desc: 'CIBIL score check (580) was below the threshold of 650', time: '2 hours ago', unread: true },
    { id: 'sa-3', title: 'Platform constants configuration update', desc: 'Processing fee changed to 1.0%', time: 'Yesterday', unread: true }
  ],
  admin: [
    { id: 'a-1', title: 'New property registration submitted', desc: 'Review required: Flat, Andheri (Owner: Rohit Mehta)', time: '30 mins ago', unread: true },
    { id: 'a-2', title: 'Lender license verification request', desc: 'Tata Capital RBI License check pending', time: '1 hour ago', unread: true },
    { id: 'a-3', title: 'Document verification request', desc: 'Salary slip uploaded for Sunita Patel', time: '4 hours ago', unread: true }
  ],
  staff: [
    { id: 'st-1', title: 'Inspections scheduled', desc: 'Field inspection scheduled for Whitefield Flat', time: '1 hour ago', unread: true },
    { id: 'st-2', title: 'EMI warning reminder dispatched', desc: 'Reminded Sanjay Dutt (EMI overdue 15 days)', time: '3 hours ago', unread: true },
    { id: 'st-3', title: 'New loan requests assignment', desc: 'Assigned 2 new requests for AI risk check verification', time: 'Yesterday', unread: true }
  ],
  borrower: [
    { id: 'b-1', title: 'Loan Application Approved!', desc: 'Your loan of ₹50L is approved and disbursed by SBI Finance', time: '2 hours ago', unread: true },
    { id: 'b-2', title: 'Upcoming EMI repayment notice', desc: 'EMI of ₹53,100 is due on 2026-07-05', time: '1 day ago', unread: true },
    { id: 'b-3', title: 'Property valuation complete', desc: 'Office Space AI estimated valuation set at ₹58L', time: '2 days ago', unread: true }
  ]
};

const SIDEBAR_CONFIGS: Record<string, SidebarConfig> = {
  'super-admin': {
    role: 'super-admin',
    roleLabel: 'Super Admin',
    color: 'from-violet-500 to-purple-600',
    items: [
      { label: 'Dashboard', href: '/super-admin/dashboard', icon: LayoutDashboard },
      { label: 'Admins', href: '/super-admin/dashboard?tab=admins', icon: Shield },
      { label: 'Lenders', href: '/super-admin/dashboard?tab=lenders', icon: Building2 },
      { label: 'Borrowers', href: '/super-admin/dashboard?tab=borrowers', icon: User },
      { label: 'All Users', href: '/super-admin/dashboard?tab=users', icon: Users },
      { label: 'All Loans', href: '/super-admin/dashboard?tab=loans', icon: CreditCard },
      { label: 'Revenue', href: '/super-admin/dashboard?tab=revenue', icon: DollarSign },
      { label: 'Analytics', href: '/super-admin/dashboard?tab=analytics', icon: BarChart3 },
      { label: 'Audit Logs', href: '/super-admin/dashboard?tab=audit-logs', icon: ClipboardList },
      { label: 'Settings', href: '/super-admin/dashboard?tab=settings', icon: Settings },
    ],
  },
  admin: {
    role: 'admin',
    roleLabel: 'Admin',
    color: 'from-sky-500 to-blue-600',
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Borrower Verification', href: '/admin/dashboard?tab=borrower-verification', icon: User },
      { label: 'Lender Verification', href: '/admin/dashboard?tab=lender-verification', icon: Building2 },
      { label: 'Property Verification', href: '/admin/dashboard?tab=property-verification', icon: Home },
      { label: 'Document Review', href: '/admin/dashboard?tab=document-verification', icon: FileText },
      { label: 'Applications', href: '/admin/dashboard?tab=applications', icon: ClipboardList, badge: '12' },
      { label: 'Approved Loans', href: '/admin/dashboard?tab=approved-loans', icon: CheckSquare },
      { label: 'Rejected Loans', href: '/admin/dashboard?tab=rejected-loans', icon: AlertCircle },
      { label: 'Revenue', href: '/admin/dashboard?tab=revenue', icon: DollarSign },
      { label: 'Reports', href: '/admin/dashboard?tab=reports', icon: BarChart3 },
    ],
  },
  staff: {
    role: 'staff',
    roleLabel: 'Staff',
    color: 'from-emerald-500 to-teal-600',
    items: [
      { label: 'Dashboard', href: '/staff/dashboard', icon: LayoutDashboard },
      { label: 'Loan Requests', href: '/staff/dashboard?tab=loan-requests', icon: Inbox, badge: '5' },
      { label: 'Active Loans', href: '/staff/dashboard?tab=active-loans', icon: Activity },
      { label: 'Borrowers', href: '/staff/dashboard?tab=borrowers', icon: Users },
      { label: 'Properties', href: '/staff/dashboard?tab=properties', icon: Building2 },
      { label: 'EMI Monitoring', href: '/staff/dashboard?tab=emi-monitoring', icon: CreditCard },
      { label: 'Earnings', href: '/staff/dashboard?tab=earnings', icon: Wallet },
      { label: 'Analytics', href: '/staff/dashboard?tab=analytics', icon: TrendingUp },
    ],
  },
  borrower: {
    role: 'borrower',
    roleLabel: 'Borrower',
    color: 'from-amber-500 to-orange-600',
    items: [
      { label: 'Dashboard', href: '/borrower/dashboard', icon: LayoutDashboard },
      { label: 'Apply for Loan', href: '/borrower/dashboard?tab=loan-application', icon: ClipboardList },
      { label: 'Loan Status', href: '/borrower/dashboard?tab=loan-status', icon: Activity },
      { label: 'EMI Schedule', href: '/borrower/dashboard?tab=emi', icon: CreditCard },
      { label: 'Payments', href: '/borrower/dashboard?tab=payments', icon: Wallet },
      { label: 'My Properties', href: '/borrower/dashboard?tab=properties', icon: Home },
      { label: 'Documents', href: '/borrower/dashboard?tab=documents', icon: FileText },
      { label: 'Notifications', href: '/borrower/dashboard?tab=notifications', icon: Bell },
      { label: 'Loan Closure', href: '/borrower/dashboard?tab=loan-closure', icon: CheckSquare },
      { label: 'My Profile', href: '/borrower/dashboard?tab=profile', icon: User },
    ],
  },
};

// Mock user data for display
const MOCK_USER = { name: 'Arjun Sharma', email: 'arjun@example.com', notifications: 3 };

interface DashboardLayoutProps {
  children: ReactNode;
  role: 'super-admin' | 'admin' | 'staff' | 'borrower';
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = searchParams ? searchParams.get('tab') : null;
  const config = SIDEBAR_CONFIGS[role];

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(3);
  const router = useRouter();

  useEffect(() => {
    if (role) {
      const items = ROLE_NOTIFICATIONS[role] || [];
      setNotifications(items);
      setUnreadCount(items.filter(n => n.unread).length);
    }
  }, [role]);

  // Handle Ctrl+K / Cmd+K search focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const input = document.getElementById('header-search-input');
        input?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (isSearchFocused && !target.closest('.search-container')) {
        setIsSearchFocused(false);
      }
      if (notificationsOpen && !target.closest('.notifications-container')) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isSearchFocused, notificationsOpen]);

  const roleSearchItems = SEARCH_DATABASE[role] || [];
  const filteredSearchItems = searchQuery
    ? roleSearchItems.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const groupedSearchResults = filteredSearchItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof roleSearchItems>);

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
    setUnreadCount(0);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    document.documentElement.classList.toggle('light', nextTheme === 'light');
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-5" style={{ borderBottom: '1px solid rgba(99,102,241,0.1)' }}>
        <div className="w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0 border border-indigo-500/20">
          <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
        </div>
        {sidebarOpen && (
          <div className="overflow-hidden">
            <div className="text-white font-bold text-base leading-none" style={{ fontFamily: 'Outfit' }}>Loan Bridge</div>
            <div className={`text-xs mt-0.5 px-2 py-0.5 rounded-full font-semibold inline-block bg-gradient-to-r ${config.color} text-white`}>{config.roleLabel}</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto hide-scrollbar">
        {config.items.map(({ label, href, icon: Icon, badge }) => {
          let itemTab = 'dashboard';
          if (href.includes('?tab=')) {
            itemTab = href.split('?tab=')[1];
          } else {
            const lastSegment = href.split('/').pop() || '';
            if (lastSegment !== 'dashboard') {
              itemTab = lastSegment;
            }
          }
          const currentTab = activeTab || 'dashboard';
          const isActive = currentTab === itemTab;
          return (
            <Link key={href} href={href} className={`nav-item ${isActive ? 'active' : ''}`} title={!sidebarOpen ? label : undefined}>
              <Icon size={18} className="flex-shrink-0" />
              {sidebarOpen && (
                <>
                  <span className="flex-1">{label}</span>
                  {badge && (
                    <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-bold text-white" style={{ background: 'linear-gradient(135deg,#6366f1,#0ea5e9)' }}>{badge}</span>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="px-3 py-4" style={{ borderTop: '1px solid rgba(99,102,241,0.1)' }}>
        <div className={`flex items-center gap-3 px-3 py-2 rounded-xl ${sidebarOpen ? '' : 'justify-center'}`} style={{ background: 'rgba(99,102,241,0.05)' }}>
          <img src="/avatar.png" alt="Avatar" className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-indigo-500/20" />
          {sidebarOpen && (
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-semibold truncate">{MOCK_USER.name}</div>
              <div className="text-slate-500 text-xs truncate">{MOCK_USER.email}</div>
            </div>
          )}
        </div>
        {sidebarOpen && (
          <Link href="/login" className="nav-item mt-2 text-red-400 hover:text-red-300 hover:bg-red-500/10">
            <LogOut size={16} /><span>Sign Out</span>
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden dashboard-container">
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex flex-col flex-shrink-0 transition-all duration-300 ${sidebarOpen ? 'w-60' : 'w-16'} dashboard-sidebar`}>
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileSidebarOpen(false)} />
          <aside className="relative w-72 flex flex-col dashboard-sidebar">
            <button className="absolute top-4 right-4 text-slate-400 hover:text-white" onClick={() => setMobileSidebarOpen(false)}>
              <X size={20} />
            </button>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex-shrink-0 flex items-center justify-between px-4 sm:px-6 h-16 dashboard-topbar gap-4">
          {/* Left Block */}
          <div className="flex items-center justify-start flex-1">
            <button className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all" suppressHydrationWarning={true} onClick={() => { setSidebarOpen(!sidebarOpen); setMobileSidebarOpen(!mobileSidebarOpen); }}>
              <Menu size={20} />
            </button>
          </div>

          {/* Center Block (Search) */}
          <div className="hidden sm:flex items-center justify-center flex-1">
            <div className="relative search-container w-full max-w-xs md:max-w-md flex items-center gap-2 px-3 py-2 rounded-xl text-sm" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)' }}>
              <Search size={15} className="text-slate-500" />
              <input
                type="text"
                id="header-search-input"
                placeholder="Search anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="bg-transparent border-none outline-none text-slate-300 placeholder-slate-500 text-xs w-full transition-all"
              />
              
              {/* Search Results Dropdown */}
              {isSearchFocused && (
                <div className="absolute left-0 right-0 top-[58px] w-full dropdown-card p-3 z-50 max-h-96 overflow-y-auto space-y-3 shadow-2xl animate-fade-in text-left">
                  {filteredSearchItems.length > 0 ? (
                    Object.entries(groupedSearchResults).map(([category, items]) => (
                      <div key={category} className="space-y-1.5">
                        <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-2">{category}</div>
                        <div className="space-y-0.5">
                          {items.map((item) => (
                            <button
                              key={item.title}
                              onClick={() => {
                                router.push(`/${role}/dashboard?tab=${item.tab}`);
                                setSearchQuery('');
                                setIsSearchFocused(false);
                              }}
                              className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white/5 transition-colors group flex flex-col cursor-pointer"
                            >
                              <span className="text-xs font-semibold text-slate-300 group-hover:text-indigo-400 transition-colors">{item.title}</span>
                              <span className="text-[10px] text-slate-500 group-hover:text-slate-400 transition-colors mt-0.5">{item.subtitle}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-4 text-center text-xs text-slate-500">
                      {searchQuery ? `No results found for "${searchQuery}"` : "Type to search users, loans, properties, or settings..."}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Block */}
          <div className="flex items-center justify-end gap-2 flex-1">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer flex items-center justify-center"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-indigo-600" />}
            </button>

            {/* Notifications */}
            <div className="relative notifications-container">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer flex items-center justify-center animate-fade-in"
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-pulse" style={{ background: 'linear-gradient(135deg,#6366f1,#0ea5e9)' }}>{unreadCount}</span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {notificationsOpen && (
                <div className="absolute right-0 top-[58px] w-80 dropdown-card p-4 z-50 shadow-2xl animate-fade-in text-left space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                    <span className="text-sm font-bold text-white">Platform Alerts</span>
                    {unreadCount > 0 && (
                      <button 
                        onClick={handleMarkAllRead}
                        className="text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  <div className="space-y-2.5 max-h-72 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((n) => (
                        <div 
                          key={n.id} 
                          className={`p-2.5 rounded-xl border transition-all ${
                            n.unread 
                              ? 'bg-indigo-500/5 border-indigo-500/10' 
                              : 'bg-white/1 border-slate-900'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            {n.unread && (
                              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-slate-300 leading-snug">{n.title}</p>
                              <p className="text-[10px] text-slate-500 mt-0.5 leading-normal">{n.desc}</p>
                              <p className="text-[9px] text-slate-600 mt-1">{n.time}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-6 text-center text-xs text-slate-500">No notifications available</div>
                    )}
                  </div>
                </div>
              )}
            </div>
            {/* Profile */}
            <div className="relative">
              <button className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-white/5 transition-all" onClick={() => setProfileOpen(!profileOpen)}>
                <img src="/avatar.png" alt="Avatar" className="w-8 h-8 rounded-full object-cover border border-indigo-500/20" />
                <ChevronDown size={14} className={`text-slate-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-[58px] w-48 dropdown-card py-2 z-50 animate-fade-in">
                  <Link href={`/${role}/dashboard?tab=profile`} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-all" onClick={() => setProfileOpen(false)}><User size={14} />Profile</Link>
                  <Link href={`/${role}/dashboard?tab=settings`} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-all" onClick={() => setProfileOpen(false)}><Settings size={14} />Settings</Link>
                  <div style={{ borderTop: '1px solid rgba(99,102,241,0.1)', margin: '4px 0' }} />
                  <Link href="/login" className="flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"><LogOut size={14} />Sign Out</Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
