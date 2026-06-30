'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import {
  TrendingUp, Building2, CreditCard, DollarSign, User, Shield, HelpCircle,
  FileCheck, Calendar, Activity, AlertCircle, Plus, Eye, CheckCircle2,
  Clock, ArrowUpRight, Wallet, ArrowRight, Upload, Info, Check, Trash, Settings,
  Download, Phone, Mail, MessageSquare, FileText, Bell, Search
} from 'lucide-react';

// Wrap search params reading in a Suspense boundary for Next.js App Router compliance
export default function BorrowerDashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080d1a] flex items-center justify-center text-white">Loading...</div>}>
      <BorrowerDashboardContent />
    </Suspense>
  );
}

function BorrowerDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTab = searchParams.get('tab') || 'dashboard';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Sync tab state with URL query parameter
  useEffect(() => {
    const tab = searchParams.get('tab');
    setActiveTab(tab || 'dashboard');
  }, [searchParams]);

  // Mock State
  const [profile, setProfile] = useState({
    firstName: 'Arjun',
    lastName: 'Sharma',
    email: 'arjun@example.com',
    phone: '+91 98765 43210',
    panNumber: 'ABCDE1234F',
    aadharNumber: '1234 5678 9012',
    dateOfBirth: '1992-05-15',
    annualIncome: 1200000,
    occupation: 'Business Owner',
    cibilScore: 742,
    cibilStatus: 'passed',
  });

  const [properties, setProperties] = useState([
    {
      id: 'prop-1',
      title: '3BHK Villa, Koramangala',
      propertyType: 'residential',
      address: 'No 45, 8th Block, Koramangala, Bangalore, Karnataka - 560095',
      area: 2400,
      marketValue: 8500000,
      aiValuation: 8250000,
      confidence: 94,
      verificationStatus: 'verified',
      docs: 3,
    },
    {
      id: 'prop-2',
      title: 'Commercial Office Space',
      propertyType: 'commercial',
      address: '2nd Floor, Sigma Tech Park, Whitefield, Bangalore, Karnataka - 560066',
      area: 1200,
      marketValue: 6000000,
      aiValuation: 5800000,
      confidence: 89,
      verificationStatus: 'verified',
      docs: 2,
    },
    {
      id: 'prop-3',
      title: 'Agricultural Land Plot',
      propertyType: 'agricultural',
      address: 'Survey No 102, Devanahalli Rural, Bangalore, Karnataka - 562110',
      area: 43560,
      marketValue: 4000000,
      aiValuation: 0,
      confidence: 0,
      verificationStatus: 'pending',
      docs: 1,
    }
  ]);

  const [applications, setApplications] = useState([
    {
      id: 'app-1',
      propertyTitle: '3BHK Villa, Koramangala',
      requestedAmount: 5000000,
      approvedAmount: 5000000,
      interestRate: 9.8,
      tenureMonths: 180,
      status: 'disbursed',
      createdAt: '2026-03-10',
      timeline: [
        { status: 'submitted', message: 'Application submitted by borrower.', time: '2026-03-10' },
        { status: 'cibil-check', message: 'CIBIL score check passed: 742.', time: '2026-03-10' },
        { status: 'ai-assessment', message: 'Automated Valuation & Risk verification completed.', time: '2026-03-11' },
        { status: 'approved', message: 'Approved by Admin Priya.', time: '2026-03-12' },
        { status: 'disbursed', message: 'Disbursed by SBI Capital Finance.', time: '2026-03-14' }
      ]
    }
  ]);

  const [loans, setLoans] = useState([
    {
      id: 'loan-1',
      loanNumber: 'LBL000042',
      propertyTitle: '3BHK Villa, Koramangala',
      principalAmount: 5000000,
      interestRate: 9.8,
      tenureMonths: 180,
      emiAmount: 53100,
      totalRepayableAmount: 9558000,
      outstandingPrincipal: 4893800,
      totalPaid: 159300,
      paidEMIs: 3,
      pendingEMIs: 177,
      nextEMIDate: '2026-07-05',
      status: 'active'
    }
  ]);

  const [emis, setEmis] = useState([
    { id: 'emi-1', emiNumber: 1, dueDate: '2026-04-05', emiAmount: 53100, status: 'paid', paidDate: '2026-04-04', reference: 'TXN1784920' },
    { id: 'emi-2', emiNumber: 2, dueDate: '2026-05-05', emiAmount: 53100, status: 'paid', paidDate: '2026-05-03', reference: 'TXN1843209' },
    { id: 'emi-3', emiNumber: 3, dueDate: '2026-06-05', emiAmount: 53100, status: 'paid', paidDate: '2026-06-05', reference: 'TXN1948230' },
    { id: 'emi-4', emiNumber: 4, dueDate: '2026-07-05', emiAmount: 53100, status: 'pending', paidDate: '', reference: '' },
    { id: 'emi-5', emiNumber: 5, dueDate: '2026-08-05', emiAmount: 53100, status: 'pending', paidDate: '', reference: '' },
    { id: 'emi-6', emiNumber: 6, dueDate: '2026-09-05', emiAmount: 53100, status: 'pending', paidDate: '', reference: '' }
  ]);

  const [payments, setPayments] = useState([
    { id: 'pay-1', transactionId: 'TXN1948230', amount: 53100, loanNumber: 'LBL000042', type: 'emi', method: 'upi', date: '2026-06-05', status: 'success' },
    { id: 'pay-2', transactionId: 'TXN1843209', amount: 53100, loanNumber: 'LBL000042', type: 'emi', method: 'netbanking', date: '2026-05-03', status: 'success' },
    { id: 'pay-3', transactionId: 'TXN1784920', amount: 53100, loanNumber: 'LBL000042', type: 'emi', method: 'upi', date: '2026-04-04', status: 'success' },
  ]);

  // Form States
  const [newProp, setNewProp] = useState({
    title: '',
    propertyType: 'residential',
    street: '',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '',
    area: '',
    marketValue: '',
    yearBuilt: '',
  });

  const [newApp, setNewApp] = useState({
    propertyId: 'prop-1',
    requestedAmount: '5000000',
    loanTenureMonths: '120',
    loanPurpose: 'Business Expansion',
  });

  // UI Interactive States
  const [payModalEmi, setPayModalEmi] = useState<any>(null);
  const [successToast, setSuccessToast] = useState('');
  const [cibilLimitError, setCibilLimitError] = useState('');

  // Notifications State Management
  const [notificationList, setNotificationList] = useState([
    {
      id: 'notif-1',
      title: '🔴 EMI Due Tomorrow',
      desc: 'Your monthly EMI installment of ₹53,100 is due on 05 Jul 2026.',
      time: '10 mins ago',
      group: 'Today',
      category: 'emi',
      priority: 'high',
      unread: true,
      actionLabel: 'Pay EMI',
      actionTab: 'emi'
    },
    {
      id: 'notif-2',
      title: '🟢 Loan Approved',
      desc: 'Congratulations! Your loan request LBL000042 has been approved and disbursed successfully.',
      time: '2 hours ago',
      group: 'Today',
      category: 'loan',
      priority: 'success',
      unread: true,
      actionLabel: 'View Loan',
      actionTab: 'loan-status'
    },
    {
      id: 'notif-3',
      title: '🟡 Document Verification Required',
      desc: 'Please upload a self-attested copy of your updated Bank Statement to complete the closure request.',
      time: 'Yesterday',
      group: 'Yesterday',
      category: 'documents',
      priority: 'medium',
      unread: false,
      actionLabel: 'Upload Document',
      actionTab: 'documents'
    },
    {
      id: 'notif-4',
      title: '🔵 Payment Successful',
      desc: 'Repayment of ₹53,100 received successfully for EMI #3. Reference: TXN1948230.',
      time: 'Yesterday',
      group: 'Yesterday',
      category: 'payments',
      priority: 'success',
      unread: false,
      actionLabel: 'Download Receipt',
      actionTab: 'emi'
    },
    {
      id: 'notif-5',
      title: '🔵 System Maintenance Update',
      desc: 'The payment gateway will undergo scheduled maintenance on 02 Jul 2026, 02:00 AM to 04:00 AM IST.',
      time: '3 days ago',
      group: 'This Week',
      category: 'system',
      priority: 'info',
      unread: false,
      actionLabel: 'View Updates',
      actionTab: 'dashboard'
    },
    {
      id: 'notif-6',
      title: '🟢 Property Verified',
      desc: 'Valuation complete for 3BHK Villa, Koramangala. Automated assessment confirms asset security value of ₹72,00,000.',
      time: '1 week ago',
      group: 'Older',
      category: 'loan',
      priority: 'success',
      unread: false,
      actionLabel: 'View Property',
      actionTab: 'properties'
    }
  ]);
  const [notifSearch, setNotifSearch] = useState('');
  const [notifFilter, setNotifFilter] = useState<'all' | 'unread' | 'emi' | 'loan' | 'documents' | 'payments'>('all');
  const [notifPrefs, setNotifPrefs] = useState({
    email: true,
    sms: true,
    push: true,
    whatsapp: true
  });

  // Closure States
  const [closureCalculated, setClosureCalculated] = useState(false);
  const [closureSubmitted, setClosureSubmitted] = useState(false);
  const [uploadedClosureDocs, setUploadedClosureDocs] = useState<string[]>([]);

  // Borrower Documents Hub States
  const [borrowerDocs, setBorrowerDocs] = useState([
    {
      id: 'doc-1',
      name: 'Aadhaar_Card_Arjun.pdf',
      category: 'Identity',
      uploadDate: '10 Mar 2026',
      size: '1.4 MB',
      status: 'verified'
    },
    {
      id: 'doc-2',
      name: 'PAN_Card_Arjun.pdf',
      category: 'Identity',
      uploadDate: '10 Mar 2026',
      size: '0.8 MB',
      status: 'verified'
    },
    {
      id: 'doc-3',
      name: 'Form16_FY25_Arjun.pdf',
      category: 'Financial',
      uploadDate: '11 Mar 2026',
      size: '2.5 MB',
      status: 'verified'
    },
    {
      id: 'doc-4',
      name: 'Property_Title_Deed_Koramangala.pdf',
      category: 'Asset',
      uploadDate: '12 Mar 2026',
      size: '4.2 MB',
      status: 'verified'
    },
    {
      id: 'doc-5',
      name: 'Bank_Statement_Last_6M.pdf',
      category: 'Financial',
      uploadDate: '12 Mar 2026',
      size: '3.1 MB',
      status: 'verified'
    }
  ]);
  const [docUploadType, setDocUploadType] = useState('Identity');
  const [docUploadName, setDocUploadName] = useState('');

  // Auto-clear toast
  useEffect(() => {
    if (successToast) {
      const t = setTimeout(() => setSuccessToast(''), 4000);
      return () => clearTimeout(t);
    }
  }, [successToast]);

  // Handle Register Property
  const handleRegisterProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProp.title || !newProp.street || !newProp.pincode || !newProp.area || !newProp.marketValue) {
      alert('Please fill out all fields.');
      return;
    }

    const value = parseFloat(newProp.marketValue);
    const simulatedValuation = Math.round(value * (0.95 + Math.random() * 0.08));

    const added = {
      id: `prop-${Date.now()}`,
      title: newProp.title,
      propertyType: newProp.propertyType,
      address: `${newProp.street}, ${newProp.city}, ${newProp.state} - ${newProp.pincode}`,
      area: parseFloat(newProp.area),
      marketValue: value,
      aiValuation: simulatedValuation,
      confidence: Math.round(85 + Math.random() * 12),
      verificationStatus: 'verified', // Auto-verify in frontend demo
      docs: 2,
    };

    setProperties([added, ...properties]);
    setSuccessToast('🎉 Property submitted successfully! Estimated valuation generated.');
    setNewProp({
      title: '',
      propertyType: 'residential',
      street: '',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '',
      area: '',
      marketValue: '',
      yearBuilt: '',
    });
    // Direct back to lists
    router.push('/borrower/dashboard?tab=properties');
  };

  // Handle Apply Loan
  const handleApplyLoan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApp.propertyId || !newApp.requestedAmount || !newApp.loanTenureMonths) {
      alert('Please select a property and input terms.');
      return;
    }

    const amount = parseFloat(newApp.requestedAmount);
    const tenure = parseInt(newApp.loanTenureMonths);
    const selectedProp = properties.find(p => p.id === newApp.propertyId);

    if (!selectedProp) return;

    // RULE: Check CIBIL Score Threshold
    if (profile.cibilScore < 650) {
      setCibilLimitError(`❌ Auto-Rejected: Your CIBIL Score (${profile.cibilScore}) is below the required threshold of 650. You cannot apply for a loan.`);
      return;
    }

    const newApplicationId = `app-${Date.now()}`;
    const newApplication = {
      id: newApplicationId,
      propertyTitle: selectedProp.title,
      requestedAmount: amount,
      approvedAmount: amount,
      interestRate: 10.5,
      tenureMonths: tenure,
      status: 'submitted',
      createdAt: new Date().toISOString().split('T')[0],
      timeline: [
        { status: 'submitted', message: 'Application submitted by borrower.', time: new Date().toISOString().split('T')[0] },
        { status: 'cibil-check', message: `CIBIL score check passed: ${profile.cibilScore}.`, time: new Date().toISOString().split('T')[0] },
        { status: 'ai-assessment', message: 'Automated Valuation & Risk verification completed.', time: new Date().toISOString().split('T')[0] },
        { status: 'pending', message: 'Awaiting Admin documentation check.', time: new Date().toISOString().split('T')[0] }
      ]
    };

    setApplications([newApplication, ...applications]);
    setSuccessToast('🚀 Loan Application submitted! Instant CIBIL and automated check completed.');
    setCibilLimitError('');
    setNewApp({
      propertyId: '',
      requestedAmount: '',
      loanTenureMonths: '120',
      loanPurpose: 'Business Expansion',
    });
    router.push('/borrower/dashboard?tab=loan-status');
  };

  // Mock Payment Action
  const executePayment = () => {
    if (!payModalEmi) return;

    // Create payment entry
    const txnId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    const newPayment = {
      id: `pay-${Date.now()}`,
      transactionId: txnId,
      amount: payModalEmi.emiAmount,
      loanNumber: loans[0].loanNumber,
      type: 'emi',
      method: 'upi',
      date: new Date().toISOString().split('T')[0],
      status: 'success'
    };

    // Update EMI Status
    setEmis(emis.map(e => e.id === payModalEmi.id ? { ...e, status: 'paid', paidDate: new Date().toISOString().split('T')[0], reference: txnId } : e));
    setPayments([newPayment, ...payments]);

    // Update Loan Balances
    setLoans(loans.map(l => {
      const rem = Math.max(0, l.outstandingPrincipal - payModalEmi.emiAmount * 0.6); // Approximate principal component
      return {
        ...l,
        totalPaid: l.totalPaid + payModalEmi.emiAmount,
        outstandingPrincipal: Math.round(rem),
        paidEMIs: l.paidEMIs + 1,
        pendingEMIs: Math.max(0, l.pendingEMIs - 1),
        nextEMIDate: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString().split('T')[0]
      };
    }));

    setSuccessToast(`🎉 Payment of ₹${payModalEmi.emiAmount.toLocaleString()} successful! Transaction: ${txnId}`);
    setPayModalEmi(null);
  };

  // Calculator helper
  const calcEmi = (p: number, r: number, n: number) => {
    const monthlyRate = (r / 12) / 100;
    const emi = (p * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    return isNaN(emi) ? 0 : Math.round(emi);
  };

  return (
    <DashboardLayout role="borrower">
      <div className="space-y-6">
        {/* Success Toast */}
        {successToast && (
          <div className="fixed bottom-6 right-6 z-50 glass-card bg-emerald-500/15 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-3 animate-slide-up shadow-2xl">
            <CheckCircle2 size={20} className="text-emerald-400" />
            <p className="text-xs font-semibold text-white">{successToast}</p>
          </div>
        )}

        {/* Tab Header Routing buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-white capitalize" style={{ fontFamily: 'Outfit' }}>
              {activeTab === 'dashboard' ? 'Borrower Dashboard' : `${activeTab.replace('-', ' ')}`}
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              {activeTab === 'dashboard' && `Welcome back, ${profile.firstName} • Credit score looks strong.`}
              {activeTab === 'properties' && 'Manage your collateral properties and appraisal evaluations'}
              {activeTab === 'loan-application' && 'Submit details to apply for a new loan package'}
              {activeTab === 'emi' && 'View your monthly installment schedule and repayments'}
              {activeTab === 'loan-status' && 'Track and trace the valuation and admin check progress'}
              {activeTab === 'payments' && 'History of all cleared UPI, netbanking, and credit card payments'}
              {activeTab === 'documents' && 'Manage your legal property title deeds and tax filings'}
              {activeTab === 'notifications' && 'Review your alerts, reminders, and platform confirmations'}
              {activeTab === 'loan-closure' && 'Request close certificates and clear outstanding deal records'}
              {activeTab === 'profile' && 'View your personal profile details and KYC verification score'}
              {activeTab === 'settings' && 'Update account notification preferences and security'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => router.push('/borrower/dashboard?tab=properties')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                activeTab === 'properties'
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-905 border-slate-350 dark:border-slate-800 text-slate-750 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-650 dark:hover:text-white'
              }`}
            >
              <Building2 size={13} /> My Properties
            </button>
            <button
              onClick={() => router.push('/borrower/dashboard?tab=loan-application')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                activeTab === 'loan-application'
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-905 border-slate-350 dark:border-slate-800 text-slate-750 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-650 dark:hover:text-white'
              }`}
            >
              <Plus size={13} /> Apply for Loan
            </button>
            <button
              onClick={() => router.push('/borrower/dashboard?tab=emi')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                activeTab === 'emi'
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-905 border-slate-350 dark:border-slate-800 text-slate-750 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-650 dark:hover:text-white'
              }`}
            >
              <CreditCard size={13} /> Pay EMI
            </button>
          </div>
        </div>

        {/* ==================== OVERVIEW DASHBOARD TAB ==================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Active Loans', value: loans.length.toString(), icon: CreditCard, color: 'from-violet-500 to-purple-600', glow: 'rgba(139,92,246,0.3)' },
                { label: 'Outstanding Balance', value: `₹${(loans[0]?.outstandingPrincipal / 100000).toFixed(1)} Lakhs`, icon: DollarSign, color: 'from-sky-500 to-blue-600', glow: 'rgba(14,165,233,0.3)' },
                { label: 'Total Paid', value: `₹${(loans[0]?.totalPaid / 100000).toFixed(2)}L`, icon: Wallet, color: 'from-emerald-500 to-teal-600', glow: 'rgba(16,185,129,0.3)' },
                { label: 'Next Due Date', value: loans[0]?.nextEMIDate || 'N/A', icon: Calendar, color: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,0.3)' },
              ].map(({ label, value, icon: Icon, color, glow }) => (
                <div key={label} className="stat-card">
                  <div className="flex items-start justify-between">
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center`} style={{ boxShadow: `0 0 12px ${glow}` }}>
                      <Icon size={16} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xl font-black text-white mt-2" style={{ fontFamily: 'Outfit' }}>{value}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Repayment Progress & Next EMI */}
            <div className="grid lg:grid-cols-3 gap-5">
              <div className="glass-card p-5 lg:col-span-2 flex flex-col justify-between">
                <div>
                  <h3 className="text-white font-bold text-sm mb-1">Repayment Schedule Overview</h3>
                  <p className="text-xs text-slate-500">Loan ID: {loans[0]?.loanNumber} • Repayment progress bar</p>
                </div>
                {loans[0] && (
                  <div className="my-6 space-y-3">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Paid: {loans[0].paidEMIs} of {loans[0].tenureMonths} EMIs</span>
                      <span className="font-bold text-white">{((loans[0].paidEMIs / loans[0].tenureMonths) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="progress-bar h-2.5">
                      <div className="progress-fill h-2.5" style={{ width: `${(loans[0].paidEMIs / loans[0].tenureMonths) * 100}%` }} />
                    </div>
                  </div>
                )}
                <div className="flex justify-between items-center text-xs border-t border-slate-900 pt-3">
                  <span className="text-slate-500">EMI amount: ₹{loans[0]?.emiAmount.toLocaleString()}/mo</span>
                  <button onClick={() => router.push('/borrower/dashboard?tab=emi')} className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1">
                    View full schedule <ArrowRight size={13} />
                  </button>
                </div>
              </div>

              {/* Quick credit profile */}
              <div className="glass-card p-5">
                <h3 className="text-white font-bold text-sm mb-1">CIBIL Health</h3>
                <p className="text-xs text-slate-500 mb-4">Official score from dashboard</p>
                <div className="flex flex-col items-center py-2">
                  <div className="relative w-28 h-28 rounded-full border-4 border-slate-800 flex flex-col items-center justify-center" style={{ borderTopColor: '#3b82f6', borderRightColor: '#10b981' }}>
                    <span className="text-2xl font-black text-white" style={{ fontFamily: 'Outfit' }}>{profile.cibilScore}</span>
                    <span className="text-[9px] text-emerald-400 font-semibold">GOOD</span>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center mt-3 leading-relaxed">
                    Min score to apply is 650. You are in a secure range.
                  </p>
                </div>
              </div>
            </div>

            {/* Submissions Overview */}
            <div className="grid lg:grid-cols-2 gap-5">
              {/* Properties */}
              <div className="glass-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-bold text-sm">Collateral Properties</h3>
                  <button onClick={() => router.push('/borrower/dashboard?tab=properties')} className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold">Manage</button>
                </div>
                <div className="space-y-3">
                  {properties.slice(0, 2).map(p => (
                    <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-white/2 border border-slate-850">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0">
                          <Building2 size={16} />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white">{p.title}</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">Value: ₹{(p.marketValue / 100000).toFixed(0)}L • Valuation: ₹{(p.aiValuation / 100000).toFixed(0)}L</p>
                        </div>
                      </div>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                        p.verificationStatus === 'verified' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
                      }`}>{p.verificationStatus}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div className="glass-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-bold text-sm">Active Application Status</h3>
                  <button onClick={() => router.push('/borrower/dashboard?tab=loan-status')} className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold">View History</button>
                </div>
                {applications[0] && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-start text-xs">
                      <div>
                        <p className="text-white font-semibold">{applications[0].propertyTitle}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">Requested: ₹{(applications[0].requestedAmount / 100000).toFixed(0)}L • tenure: {applications[0].tenureMonths / 12} Yrs</p>
                      </div>
                      <span className="badge-success">{applications[0].status}</span>
                    </div>
                    {/* Tiny Timeline */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                      {['Submitted', 'CIBIL Match', 'Risk Assessment', 'Approved'].map((step, idx) => (
                        <div key={step} className="flex flex-col items-center text-center">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                            idx <= 3 ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-500'
                          }`}>
                            {idx <= 3 ? <Check size={10} /> : idx + 1}
                          </div>
                          <span className="text-[9px] text-slate-500 mt-1 font-semibold">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== PROPERTIES TAB ==================== */}
        {activeTab === 'properties' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-bold text-lg">My Registered Properties</h3>
              <button
                onClick={() => router.push('/borrower/dashboard?tab=properties-add')}
                className="btn-primary text-xs px-3.5 py-2 flex items-center gap-1.5"
              >
                <Plus size={14} /> Register Property
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {properties.map(p => (
                <div key={p.id} className="glass-card p-5 space-y-4 hover:border-indigo-500/20 transition-all flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0">
                          <Building2 size={18} />
                        </div>
                        <div>
                          <h4 className="text-white font-bold text-sm leading-snug">{p.title}</h4>
                          <span className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">{p.propertyType}</span>
                        </div>
                      </div>
                      <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${
                        p.verificationStatus === 'verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        p.verificationStatus === 'rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                        'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>{p.verificationStatus}</span>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">{p.address}</p>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-900">
                      <div>
                        <span className="text-[10px] text-slate-500">Size Area</span>
                        <p className="text-xs font-semibold text-white mt-0.5">{p.area.toLocaleString()} sqft</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500">Self Value</span>
                        <p className="text-xs font-semibold text-white mt-0.5">₹{(p.marketValue / 100000).toFixed(0)} Lakhs</p>
                      </div>
                    </div>
                  </div>

                  {p.aiValuation > 0 ? (
                    <div className="rounded-xl p-3.5 mt-3 space-y-2" style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.12)' }}>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-indigo-400 font-semibold flex items-center gap-1"><Info size={11} /> Valued Collateral</span>
                        <span className="text-[10px] font-bold text-emerald-400">{p.confidence}% Confidence</span>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="text-lg font-black text-white" style={{ fontFamily: 'Outfit' }}>₹{(p.aiValuation / 100000).toFixed(1)}L</span>
                        <span className="text-[10px] text-slate-500">LTV threshold: 70%</span>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl p-3.5 mt-3 text-center border border-dashed border-slate-800 bg-white/1 text-slate-500 text-xs">
                      Valuation report pending documentation checks.
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== REGISTER PROPERTY SUB-TAB ==================== */}
        {activeTab === 'properties-add' && (
          <div className="max-w-2xl mx-auto glass-card p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-white font-bold text-lg">Register Collateral Property</h3>
              <p className="text-xs text-slate-500 mt-1">Submit your property details for automated evaluation and title deed review.</p>
            </div>

            <form onSubmit={handleRegisterProperty} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Property Nickname/Title</label>
                <input
                  type="text"
                  placeholder="e.g. 3BHK Villa, Koramangala"
                  value={newProp.title}
                  onChange={(e) => setNewProp({ ...newProp, title: e.target.value })}
                  className="w-full text-sm px-4 py-2.5 rounded-xl text-white outline-none"
                  style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Property Type</label>
                  <select
                    value={newProp.propertyType}
                    onChange={(e) => setNewProp({ ...newProp, propertyType: e.target.value })}
                    className="w-full text-sm px-4 py-2.5 rounded-xl text-white outline-none"
                    style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)', colorScheme: 'dark' }}
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                    <option value="agricultural">Agricultural</option>
                    <option value="plot">Plot</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Area (Square Feet)</label>
                  <input
                    type="number"
                    placeholder="2400"
                    value={newProp.area}
                    onChange={(e) => setNewProp({ ...newProp, area: e.target.value })}
                    className="w-full text-sm px-4 py-2.5 rounded-xl text-white outline-none"
                    style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Street Address</label>
                <input
                  type="text"
                  placeholder="e.g. No 45, 8th Block"
                  value={newProp.street}
                  onChange={(e) => setNewProp({ ...newProp, street: e.target.value })}
                  className="w-full text-sm px-4 py-2.5 rounded-xl text-white outline-none"
                  style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">City</label>
                  <select
                    value={newProp.city}
                    onChange={(e) => setNewProp({ ...newProp, city: e.target.value })}
                    className="w-full text-sm px-4 py-2.5 rounded-xl text-white outline-none"
                    style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)', colorScheme: 'dark' }}
                  >
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Pune">Pune</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Postal Pincode</label>
                  <input
                    type="text"
                    placeholder="560095"
                    value={newProp.pincode}
                    onChange={(e) => setNewProp({ ...newProp, pincode: e.target.value })}
                    className="w-full text-sm px-4 py-2.5 rounded-xl text-white outline-none"
                    style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Estimated Value (₹)</label>
                  <input
                    type="number"
                    placeholder="8500000"
                    value={newProp.marketValue}
                    onChange={(e) => setNewProp({ ...newProp, marketValue: e.target.value })}
                    className="w-full text-sm px-4 py-2.5 rounded-xl text-white outline-none"
                    style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                  />
                </div>
              </div>

              {/* Doc Upload placeholder */}
              <div className="border border-dashed border-slate-800 rounded-2xl p-6 text-center bg-white/1 cursor-pointer hover:bg-white/2 transition-colors">
                <Upload className="mx-auto text-slate-500 mb-2" size={24} />
                <span className="text-xs font-semibold text-indigo-400 hover:text-indigo-300">Click to upload Property Title Deed / tax receipt</span>
                <p className="text-[10px] text-slate-600 mt-1">Accept PDF, JPG, PNG up to 10MB</p>
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => router.push('/borrower/dashboard?tab=properties')}
                  className="flex-1 btn-outline py-3 text-sm justify-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary py-3 text-sm justify-center"
                >
                  Submit Collateral
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ==================== APPLY FOR LOAN TAB ==================== */}
        {activeTab === 'loan-application' && (() => {
          const selectedProperty = properties.find(p => p.id === newApp.propertyId);
          const loanAmt = parseFloat(newApp.requestedAmount) || 0;
          const tenureMonths = parseInt(newApp.loanTenureMonths) || 120;
          
          // Simulated rate based on CIBIL
          let simulatedRate = 10.5;
          if (profile.cibilScore >= 750) simulatedRate = 8.5;
          else if (profile.cibilScore >= 700) simulatedRate = 9.5;
          else if (profile.cibilScore >= 650) simulatedRate = 11.0;
          else simulatedRate = 13.5;

          const estimatedEmi = calcEmi(loanAmt, simulatedRate, tenureMonths);
          const totalPayable = estimatedEmi * tenureMonths;
          const totalInterest = Math.max(0, totalPayable - loanAmt);
          
          const propertyValuation = selectedProperty ? selectedProperty.aiValuation : 0;
          const maxLtvLimit = propertyValuation * 0.7;
          const ltvRatio = propertyValuation > 0 ? (loanAmt / propertyValuation) * 100 : 0;
          const isLtvSafe = ltvRatio <= 70;
          const isCibilSafe = profile.cibilScore >= 650;
          
          // Safety index calculation
          const safetyIndex = selectedProperty 
            ? Math.round(
                (isCibilSafe ? 55 : 15) + 
                (isLtvSafe ? 35 : 10) + 
                (profile.cibilScore >= 750 ? 10 : 5)
              )
            : 0;

          return (
            <div className="grid lg:grid-cols-5 gap-6 text-left">
              
              {/* Application Form Column (Left 3 cols) */}
              <div className="lg:col-span-3 glass-card p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-white font-bold text-lg">Apply for Property-Backed Loan</h3>
                  <p className="text-xs text-slate-500 mt-1">Leverage verified properties. Subject to automatic CIBIL check.</p>
                </div>

                {cibilLimitError && (
                  <div className="p-4 rounded-xl text-xs font-semibold text-rose-450 bg-rose-500/10 border border-rose-500/20 leading-relaxed">
                    {cibilLimitError}
                  </div>
                )}

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-400 block">Your CIBIL Score</span>
                    <span className="text-lg font-black text-white font-mono mt-0.5 block">{profile.cibilScore}</span>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg font-bold text-[10px] ${
                    isCibilSafe 
                      ? 'bg-emerald-500/15 text-emerald-450 border border-emerald-500/20' 
                      : 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
                  }`}>
                    {isCibilSafe ? '✓ ELIGIBLE FOR AUTOMATED UNDERWRITING' : '⚠️ OUTSTANDING DUPLICATES ERROR'}
                  </span>
                </div>

                <form onSubmit={handleApplyLoan} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-400 mb-2">Select Verified Collateral Property</label>
                    <select
                      value={newApp.propertyId}
                      onChange={(e) => setNewApp({ ...newApp, propertyId: e.target.value })}
                      className="w-full text-xs px-4 py-3 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                      style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)', colorScheme: 'dark' }}
                    >
                      <option value="">-- Choose Property --</option>
                      {properties.filter(p => p.verificationStatus === 'verified').map(p => (
                        <option key={p.id} value={p.id}>
                          {p.title} (Valued: ₹{(p.aiValuation / 100000).toFixed(0)}L)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-400 mb-2">Requested Loan Amount (₹)</label>
                      <input
                        type="number"
                        placeholder="5000000"
                        value={newApp.requestedAmount}
                        onChange={(e) => setNewApp({ ...newApp, requestedAmount: e.target.value })}
                        className="w-full text-xs px-4 py-3 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                        style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-400 mb-2">Tenure (Months)</label>
                      <select
                        value={newApp.loanTenureMonths}
                        onChange={(e) => setNewApp({ ...newApp, loanTenureMonths: e.target.value })}
                        className="w-full text-xs px-4 py-3 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                        style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)', colorScheme: 'dark' }}
                      >
                        <option value="60">60 Months (5 Years)</option>
                        <option value="120">120 Months (10 Years)</option>
                        <option value="180">180 Months (15 Years)</option>
                        <option value="240">240 Months (20 Years)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-400 mb-2">Loan Purpose</label>
                    <input
                      type="text"
                      placeholder="e.g. Business Expansion, Home Renovation"
                      value={newApp.loanPurpose}
                      onChange={(e) => setNewApp({ ...newApp, loanPurpose: e.target.value })}
                      className="w-full text-xs px-4 py-3 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                      style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!isCibilSafe || !newApp.propertyId || !newApp.requestedAmount}
                    className={`w-full py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow ${
                      (!isCibilSafe || !newApp.propertyId || !newApp.requestedAmount)
                        ? 'bg-slate-800 border border-slate-750 text-slate-500 cursor-not-allowed'
                        : 'bg-indigo-650 hover:bg-indigo-600 text-white'
                    }`}
                  >
                    Submit Application for Risk Assessment <ArrowRight size={14} />
                  </button>
                </form>
              </div>

              {/* Valuation & LTV Calculator Column (Right 2 cols) */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Real-time Calculator Card */}
                <div className="glass-card p-5 space-y-4">
                  <h3 className="text-white font-bold text-sm flex items-center gap-1.5">
                    <TrendingUp size={16} className="text-indigo-400" /> Valuation & LTV Calculator
                  </h3>
                  
                  {selectedProperty ? (
                    <div className="space-y-4 pt-2 border-t border-slate-800 text-xs">
                      
                      {/* LTV Safety Margin Indicator */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-bold">
                          <span className="text-slate-400">Loan-To-Value (LTV) Ratio:</span>
                          <span className={isLtvSafe ? 'text-emerald-450' : 'text-red-400'}>
                            {ltvRatio.toFixed(1)}%
                          </span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full h-2 overflow-hidden flex">
                          <div className={`h-full transition-all duration-300 ${isLtvSafe ? 'bg-emerald-500' : 'bg-red-500'}`} style={{ width: `${Math.min(100, ltvRatio)}%` }} />
                        </div>
                        <div className="flex justify-between text-[9px] text-slate-500">
                          <span>Max LTV Limit: 70%</span>
                          <span>Value: ₹{propertyValuation.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="space-y-2.5 border-t border-slate-850 pt-2.5">
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-500">Monthly EMI (Estimated)</span>
                          <span className="text-white font-bold font-mono">₹{Math.round(estimatedEmi).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-500">Simulated Interest Rate</span>
                          <span className="text-emerald-450 font-bold font-mono">{simulatedRate.toFixed(1)}% (Reducing)</span>
                        </div>
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-500">Total Interest Payable</span>
                          <span className="text-white font-bold font-mono">₹{Math.round(totalInterest).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-semibold border-t border-dashed border-slate-800 pt-2 flex-wrap items-center">
                          <span className="text-slate-500">Maximum LTV Loan Cap</span>
                          <span className="text-indigo-400 font-bold font-mono">₹{maxLtvLimit.toLocaleString()}</span>
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="py-8 text-center text-slate-500 text-xs border-t border-slate-800">
                      Choose a verified collateral property to check LTV safety margins and credit rates.
                    </div>
                  )}
                </div>

                {/* Simulated Underwriting Risk Card */}
                {selectedProperty && (
                  <div className="glass-card p-5 space-y-4">
                    <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Simulated Underwriting Assessment</h4>
                    
                    <div className="flex items-center gap-4 text-xs">
                      {/* Safety Coefficient circular ring info */}
                      <div className="relative w-16 h-16 flex-shrink-0 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="16" fill="none" stroke="#1e293b" strokeWidth="2.5" />
                          <circle
                            cx="18"
                            cy="18"
                            r="16"
                            fill="none"
                            stroke={safetyIndex >= 80 ? '#10b981' : safetyIndex >= 60 ? '#f59e0b' : '#ef4444'}
                            strokeWidth="2.5"
                            strokeDasharray="100"
                            strokeDashoffset={100 - safetyIndex}
                          />
                        </svg>
                        <div className="absolute font-black text-white text-[11px] font-mono">{safetyIndex}%</div>
                      </div>
                      
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold text-slate-500 block">Safety Coefficient</span>
                        <h5 className="font-bold text-white text-xs">
                          {safetyIndex >= 85 ? 'Excellent Credit Quality' : safetyIndex >= 70 ? 'Moderate Safety Index' : 'High Underwriting Risk'}
                        </h5>
                        <p className="text-[9px] text-slate-500 leading-normal">
                          Calculated from LTV margin rules, simulated credit score audit, and financial liability metrics.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 pt-2 text-xs border-t border-slate-850">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">CIBIL Bureau validation:</span>
                        <span className={`text-[10px] font-bold ${isCibilSafe ? 'text-emerald-450' : 'text-rose-400'}`}>
                          {isCibilSafe ? '🟢 Passed' : '🔴 Failed'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">LTV Margin Cap Check:</span>
                        <span className={`text-[10px] font-bold ${isLtvSafe ? 'text-emerald-450' : 'text-rose-400'}`}>
                          {isLtvSafe ? '🟢 Safe LTV' : '🔴 Over Limit'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center border-t border-slate-850 pt-2">
                        <span className="text-slate-400">Underwriting Recommendation:</span>
                        <span className={`text-[10px] font-bold uppercase ${
                          (isLtvSafe && isCibilSafe) ? 'text-emerald-450' : 'text-amber-500'
                        }`}>
                          {(isLtvSafe && isCibilSafe) ? 'Auto-Approval Recommended' : 'Manual Underwriting Flagged'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

            </div>
          );
        })()}

        {/* ==================== APPLICATION STATUS TIMELINE TAB ==================== */}
        {activeTab === 'loan-status' && (
          <div className="space-y-6 text-left">
            <h3 className="text-white font-bold text-lg">My Loan Applications</h3>

            {applications.map(app => (
              <div key={app.id} className="space-y-6">
                
                {/* ── Header & Stepper Card ── */}
                <div className="glass-card p-5 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
                    <div>
                      <h4 className="text-white font-black text-base" style={{ fontFamily: 'Outfit' }}>{app.propertyTitle}</h4>
                      <p className="text-[10px] text-slate-500 mt-1">Application ID: {app.id} • Submitted on 2026-03-10</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-base text-indigo-400 font-black font-mono">₹{app.requestedAmount.toLocaleString()}</span>
                      <span className="badge-success uppercase font-black text-[10px] tracking-wider">{app.status}</span>
                    </div>
                  </div>

                  {/* Horizontal Timeline Stepper */}
                  <div className="relative pt-2 pb-4">
                    <div className="absolute top-[23px] left-6 right-6 h-0.5 bg-slate-800 z-0" />
                    <div className="relative grid grid-cols-5 z-10 text-center">
                      {[
                        { label: 'Submitted', date: '10 Mar 2026' },
                        { label: 'CIBIL Verified', date: '11 Mar 2026' },
                        { label: 'Risk Assessment', date: '12 Mar 2026' },
                        { label: 'Document Review', date: '13 Mar 2026' },
                        { label: 'Disbursed', date: '15 Mar 2026' }
                      ].map((step, idx) => {
                        const isDone = app.status === 'disbursed' || idx <= 4;
                        return (
                          <div key={step.label} className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                              isDone
                                ? 'bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-500/20'
                                : 'bg-slate-900 border-slate-800 text-slate-500'
                            }`}>
                              {isDone ? <Check size={14} /> : idx + 1}
                            </div>
                            <span className={`text-[10px] mt-2 font-bold ${isDone ? 'text-white' : 'text-slate-500'}`}>{step.label}</span>
                            <span className="text-[8px] text-slate-500 font-mono mt-0.5">{step.date}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* ── Key Cards Row (3 columns) ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Loan Summary */}
                  <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-indigo-400 border-b border-slate-800 pb-2.5">
                        <Wallet size={15} />
                        <h4 className="text-xs font-black uppercase tracking-wider text-white">Loan Summary</h4>
                      </div>
                      <div className="grid grid-cols-2 gap-y-2 text-xs pt-3">
                        <span className="text-slate-500 font-semibold">Loan Amount:</span>
                        <span className="font-bold text-white text-right font-mono">₹5,00,000</span>
                        
                        <span className="text-slate-500 font-semibold">Interest Rate:</span>
                        <span className="font-bold text-white text-right font-mono">8.5%</span>

                        <span className="text-slate-500 font-semibold">Loan Tenure:</span>
                        <span className="font-bold text-white text-right">5 Years</span>

                        <span className="text-slate-500 font-semibold">EMI Amount:</span>
                        <span className="font-black text-white text-right font-mono">₹10,245</span>

                        <span className="text-slate-500 font-semibold">Disbursed Date:</span>
                        <span className="font-semibold text-slate-350 text-right font-mono">15 Mar 2026</span>

                        <span className="text-slate-500 font-semibold">Remaining Balance:</span>
                        <span className="font-bold text-indigo-400 text-right font-mono">₹3,82,450</span>
                      </div>
                    </div>
                    <button
                      onClick={() => router.push('/borrower/dashboard')}
                      className="text-xs font-bold text-indigo-400 hover:text-indigo-300 mt-4 flex items-center justify-center gap-1 hover:underline cursor-pointer"
                    >
                      View Loan Details <ArrowRight size={12} />
                    </button>
                  </div>

                  {/* Next EMI */}
                  <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-emerald-500 border-b border-slate-800 pb-2.5">
                        <Calendar size={15} />
                        <h4 className="text-xs font-black uppercase tracking-wider text-white">Next EMI</h4>
                      </div>
                      <div className="space-y-4 pt-4 text-center">
                        <p className="text-xs text-slate-500">Your first EMI is due on</p>
                        <h5 className="text-base font-black text-white" style={{ fontFamily: 'Outfit' }}>05 April 2026</h5>
                        
                        <div className="py-2.5 rounded-xl bg-slate-900 border border-slate-800 flex justify-between px-4 items-center">
                          <div className="text-left">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Days Left</span>
                            <div className="text-sm font-black text-emerald-450 font-mono mt-0.5">10 Days Left</div>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">EMI Amount</span>
                            <div className="text-sm font-black text-white font-mono mt-0.5">₹10,245</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => router.push('/borrower/dashboard?tab=emi')}
                      className="w-full py-2.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all text-center cursor-pointer shadow shadow-emerald-600/20"
                    >
                      Pay EMI Now
                    </button>
                  </div>

                  {/* Next Action */}
                  <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-purple-400 border-b border-slate-800 pb-2.5">
                        <Activity size={15} />
                        <h4 className="text-xs font-black uppercase tracking-wider text-white">Next Action</h4>
                      </div>
                      <div className="space-y-3 pt-4 text-left">
                        <div className="flex items-start gap-2.5 text-xs text-emerald-450 font-bold">
                          <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>Loan Disbursed Successfully</span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-normal">
                          Your loan amount has been disbursed to your bank account.
                        </p>
                        <div className="pt-2 text-[11px] text-slate-350">
                          First EMI is due on <strong className="text-white font-bold font-mono">05 April 2026</strong>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => router.push('/borrower/dashboard?tab=emi')}
                      className="w-full py-2 rounded-lg text-xs font-bold border border-slate-800 text-slate-300 hover:bg-slate-900 transition-all text-center cursor-pointer"
                    >
                      View EMI Schedule
                    </button>
                  </div>

                </div>

                {/* ── Activity & Documents status Grid (2 columns) ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Recent Activity Timeline */}
                  <div className="glass-card p-5 space-y-4">
                    <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Recent Activity</h4>
                    <div className="relative pl-3.5 border-l border-slate-800 space-y-4.5 text-xs">
                      {[
                        { date: '15 Mar 2026 10:30 AM', title: 'Loan Disbursed', desc: 'Amount of ₹5,00,000 disbursed to your account' },
                        { date: '13 Mar 2026 04:15 PM', title: 'Document Review Approved', desc: 'All documents have been verified and approved by admin' },
                        { date: '12 Mar 2026 11:20 AM', title: 'AI Property Assessment Completed', desc: 'Property value estimated at ₹72,00,000 with 96% AI confidence' },
                        { date: '11 Mar 2026 09:45 AM', title: 'CIBIL Verification Completed', desc: 'Your credit score is verified as 782' },
                        { date: '10 Mar 2026 02:30 PM', title: 'Loan Application Submitted', desc: 'Your application has been received successfully' }
                      ].map((act, i) => (
                        <div key={i} className="relative">
                          <div className="absolute -left-[22px] top-1 w-2.5 h-2.5 rounded-full border-2 bg-emerald-500 border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                          <div className="flex justify-between items-start font-bold">
                            <span className="text-slate-200">{act.title}</span>
                            <span className="text-[9px] text-slate-500 font-mono">{act.date}</span>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-1">{act.desc}</p>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => alert('⌛ Fetching full application audit log...')}
                      className="w-full py-2.5 rounded-lg text-xs font-bold border border-slate-800 text-slate-400 hover:text-white transition-all text-center cursor-pointer mt-2"
                    >
                      View All Updates
                    </button>
                  </div>

                  {/* Documents Status */}
                  <div className="glass-card p-5 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
                      <FileText size={15} className="text-indigo-400" />
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Documents Status</h4>
                    </div>
                    <div className="space-y-3.5 pt-1 text-xs">
                      {[
                        { label: 'Aadhaar Card', status: 'Verified' },
                        { label: 'PAN Card', status: 'Verified' },
                        { label: 'Income Proof', status: 'Verified' },
                        { label: 'Property Document', status: 'Verified' },
                        { label: 'Bank Statement', status: 'Verified' }
                      ].map((doc, i) => (
                        <div key={i} className="flex justify-between items-center pb-2 border-b border-slate-800/40 last:border-0 last:pb-0">
                          <span className="font-semibold text-slate-350">{doc.label}</span>
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-450 border border-emerald-500/20">✓ {doc.status}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => router.push('/borrower/dashboard?tab=documents')}
                      className="w-full py-2.5 rounded-lg text-xs font-bold border border-slate-800 text-slate-400 hover:text-white transition-all text-center cursor-pointer mt-1"
                    >
                      View All Documents
                    </button>
                  </div>

                </div>

                {/* ── Property, Officer & Downloads Grid (3 columns) ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Property Details Facade Card */}
                  <div className="glass-card overflow-hidden flex flex-col justify-between">
                    <div className="h-32 relative">
                      <img src="/villa.png" alt="3BHK Villa Facade" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-3">
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-600 text-white uppercase tracking-wider">Collateral Asset</span>
                      </div>
                    </div>
                    <div className="p-4 space-y-4 text-xs">
                      <div className="space-y-1">
                        <h5 className="font-black text-white text-[13px]" style={{ fontFamily: 'Outfit' }}>3BHK Villa</h5>
                        <p className="text-[10px] text-slate-500">Koramangala, Bengaluru, Karnataka</p>
                      </div>
                      <div className="flex justify-between items-center border-t border-slate-800/60 pt-3">
                        <span className="text-slate-500 font-semibold">Estimated Value:</span>
                        <span className="font-bold text-white font-mono">₹72,00,000</span>
                      </div>
                      <button
                        onClick={() => router.push('/borrower/dashboard?tab=properties')}
                        className="w-full py-2 rounded-lg text-xs font-bold border border-slate-800 text-slate-400 hover:text-white transition-all text-center cursor-pointer"
                      >
                        View Property
                      </button>
                    </div>
                  </div>

                  {/* Loan Officer Manager Card */}
                  <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Loan Officer</h4>
                      <div className="flex items-center gap-3 pt-3">
                        <img src="/avatar.png" alt="Rahul Kumar" className="w-11 h-11 rounded-full object-cover border border-indigo-500/20" />
                        <div>
                          <h5 className="font-bold text-slate-205 text-xs">Rahul Kumar</h5>
                          <p className="text-[10px] text-slate-500 mt-0.5">Senior Loan Manager</p>
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-normal pt-3.5">
                        Assigned manager handling appraisal documents and clearing verification clearances.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center pt-2">
                      <button
                        onClick={() => alert('📞 Initializing call patch with Senior Loan Manager...')}
                        className="flex flex-col items-center gap-1 p-2 rounded-lg border border-slate-800 bg-white/2 hover:border-slate-700 hover:text-indigo-400 text-slate-500 cursor-pointer"
                      >
                        <Phone size={13} />
                        <span className="text-[8px] font-bold">Call</span>
                      </button>
                      <button
                        onClick={() => alert('📧 Drafted message: Send email to rahul.kumar@loanbridge.in')}
                        className="flex flex-col items-center gap-1 p-2 rounded-lg border border-slate-800 bg-white/2 hover:border-slate-700 hover:text-emerald-450 text-slate-500 cursor-pointer"
                      >
                        <Mail size={13} />
                        <span className="text-[8px] font-bold">Email</span>
                      </button>
                      <button
                        onClick={() => alert('💬 Opening chat thread with support manager Rahul Kumar...')}
                        className="flex flex-col items-center gap-1 p-2 rounded-lg border border-slate-800 bg-white/2 hover:border-slate-700 hover:text-sky-400 text-slate-500 cursor-pointer"
                      >
                        <MessageSquare size={13} />
                        <span className="text-[8px] font-bold">Chat</span>
                      </button>
                    </div>
                  </div>

                  {/* Download Documents Grid */}
                  <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Download Documents</h4>
                      <div className="space-y-2.5 pt-3.5">
                        {[
                          'Loan Agreement',
                          'Sanction Letter',
                          'Disbursement Receipt',
                          'Amortization Schedule'
                        ].map((file, i) => (
                          <button
                            key={i}
                            onClick={() => alert(`📥 Download initiated: ${file}.pdf`)}
                            className="w-full flex justify-between items-center text-xs p-2 rounded border border-slate-800 bg-white/1 hover:bg-white/3 text-slate-350 hover:text-white transition-colors text-left"
                          >
                            <span className="font-semibold">{file}</span>
                            <Download size={12} className="text-slate-500" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* ── Notifications, Progress & Need Help Grid (3 columns) ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Recent Notifications */}
                  <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Recent Notifications</h4>
                      <div className="space-y-3.5 pt-3.5 text-xs">
                        {[
                          { title: 'Loan Disbursed Successfully', desc: 'Check your bank account balance.', time: '15 Mar 2026 10:30 AM' },
                          { title: 'EMI Reminder', desc: 'EMI of ₹10,245 is due on 05 April 2026.', time: '05 Apr 2026 10:00 AM' },
                          { title: 'Documents Verified', desc: 'Salary slips and title deed verify clears.', time: '13 Mar 2026 04:15 PM' }
                        ].map((notif, i) => (
                          <div key={i} className="flex gap-2.5 items-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                            <div className="space-y-0.5">
                              <div className="font-bold text-slate-205">{notif.title}</div>
                              <p className="text-[10px] text-slate-500">{notif.desc}</p>
                              <div className="text-[9px] text-slate-500 font-mono mt-0.5">{notif.time}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => router.push('/borrower/dashboard?tab=notifications')}
                      className="w-full py-2 rounded-lg text-xs font-bold border border-slate-800 text-slate-400 hover:text-white transition-all text-center cursor-pointer mt-4"
                    >
                      View All Notifications
                    </button>
                  </div>

                  {/* Loan Progress radial gauge */}
                  <div className="glass-card p-5 space-y-4 flex flex-col justify-between items-center text-center">
                    <div className="w-full text-left">
                      <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Loan Progress</h4>
                    </div>
                    
                    <div className="relative flex items-center justify-center pt-2">
                      <svg width="110" height="110" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#1f2937" strokeWidth="2.5" />
                        <circle
                          cx="18"
                          cy="18"
                          r="15.915"
                          fill="transparent"
                          stroke="#10b981"
                          strokeWidth="2.5"
                          strokeDasharray="100 100"
                          strokeDashoffset="0"
                          className="transition-all duration-1000"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-base font-black text-white font-mono">100%</span>
                        <span className="text-[8px] text-slate-500 uppercase tracking-wider font-bold">Completed</span>
                      </div>
                    </div>

                    <div className="text-xs text-slate-500 px-2 leading-relaxed">
                      <strong>Congratulations!</strong> Your loan process has completed successfully.
                    </div>

                    <button
                      onClick={() => router.push('/borrower/dashboard')}
                      className="w-full py-2 rounded-lg text-xs font-bold border border-slate-800 text-slate-400 hover:text-white transition-all text-center cursor-pointer mt-1"
                    >
                      View Loan Details
                    </button>
                  </div>

                  {/* Need Help? Support card */}
                  <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Need Help?</h4>
                      <div className="space-y-3.5 pt-3.5 text-xs">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                            <Phone size={14} />
                          </div>
                          <div>
                            <div className="font-bold text-slate-205">Customer Care</div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">1800-123-4567</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-450">
                            <MessageSquare size={14} />
                          </div>
                          <div>
                            <div className="font-bold text-slate-205">Live Chat</div>
                            <div className="text-[10px] text-slate-500 mt-0.5">Chat with our support team</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                            <HelpCircle size={14} />
                          </div>
                          <div>
                            <div className="font-bold text-slate-205">FAQs</div>
                            <div className="text-[10px] text-slate-500 mt-0.5">Find answers to common questions</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => alert('💬 Opening customer care support channel...')}
                      className="w-full py-2 rounded-lg text-xs font-bold border border-slate-800 text-slate-300 hover:bg-slate-900 transition-all text-center cursor-pointer mt-2"
                    >
                      Contact Support
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

        {/* ==================== EMI SCHEDULE TAB ==================== */}
        {activeTab === 'emi' && (
          <div className="space-y-6 text-left">
            
            {/* ── Header and Outstandings ── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-white font-bold text-lg">EMI Repayment Schedule</h3>
                <p className="text-xs text-slate-500 mt-0.5">Track monthly installments, breakdown repayments, and pay upcoming dues.</p>
              </div>
              {loans[0] && (
                <div className="badge-purple font-mono uppercase tracking-wider font-bold text-[10px] px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg">
                  Outstanding Principal: ₹{loans[0].outstandingPrincipal.toLocaleString()}
                </div>
              )}
            </div>

            {/* ── 1. EMI Summary Cards Grid (4 columns) ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-indigo-500/10 to-transparent">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider">Total Repayable</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>₹{loans[0]?.totalRepayableAmount.toLocaleString()}</h4>
                <p className="text-[9px] text-slate-500">Principal + interest bundle</p>
              </div>
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-emerald-500/10 to-transparent">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider">Total Paid</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>₹{loans[0]?.totalPaid.toLocaleString()}</h4>
                <p className="text-[9px] text-emerald-500 font-bold">₹{loans[0]?.paidEMIs} of 180 EMIs Cleared</p>
              </div>
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-amber-500/10 to-transparent">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider">Outstanding Principal</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>₹{loans[0]?.outstandingPrincipal.toLocaleString()}</h4>
                <p className="text-[9px] text-amber-550 font-bold">NPA Default Risk: low</p>
              </div>
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-purple-500/10 to-transparent">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider">Next EMI Date</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>{loans[0]?.nextEMIDate}</h4>
                <p className="text-[9px] text-purple-400 font-bold">Auto-debit setup active</p>
              </div>
            </div>

            {/* ── 2. Repayment Progress & Next EMI Countdown ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Repayment Progress (span-2) */}
              <div className="glass-card p-5 space-y-4 lg:col-span-2 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Repayment Progress</h4>
                  <div className="space-y-4 pt-3.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-350">Installment Progress:</span>
                      <span className="font-black text-slate-850 dark:text-white font-mono">3 of 180 EMIs (1.7% Paid)</span>
                    </div>
                    {/* Visual Progress Bar */}
                    <div className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full h-3.5 overflow-hidden flex">
                      <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: '1.7%' }} />
                      <div className="bg-slate-200 dark:bg-slate-800 h-full flex-1" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs pt-2">
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-1">
                        <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">Cumulative Principal Paid</span>
                        <div className="text-sm font-black text-slate-800 dark:text-white font-mono">₹1,00,000</div>
                        <div className="text-[9px] text-slate-400 dark:text-slate-500">Reduces core liability base</div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-1">
                        <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">Cumulative Interest Paid</span>
                        <div className="text-sm font-black text-indigo-650 dark:text-indigo-400 font-mono">₹59,300</div>
                        <div className="text-[9px] text-slate-400 dark:text-slate-500">Bank processing charge cut</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Next EMI Countdown Alert Card */}
              <div className="glass-card p-5 space-y-4 flex flex-col justify-between bg-gradient-to-br from-indigo-500/5 to-transparent">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                    <div className="flex items-center gap-2 text-indigo-400">
                      <Calendar size={15} />
                      <h4 className="text-xs font-black uppercase tracking-wider text-white">Next EMI Alert</h4>
                    </div>
                    <span className="text-[8px] font-black px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 uppercase tracking-wider font-mono">6 Days Left</span>
                  </div>

                  <div className="pt-3.5 text-center space-y-1">
                    <p className="text-xs text-slate-500">Repayment amount due on 2026-07-05</p>
                    <h3 className="text-2xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>₹53,100</h3>
                    <p className="text-[9px] text-slate-500 leading-normal">
                      Auto-debit mandate via Netbanking will execute on the due date.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const pend = emis.find(e => e.status === 'pending');
                    if (pend) setPayModalEmi(pend);
                  }}
                  className="w-full py-2.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-all text-center cursor-pointer shadow shadow-indigo-600/20"
                >
                  Pay Upcoming EMI Now
                </button>
              </div>

            </div>

            {/* ── 3. Payment Summary & Interest vs Principal Breakdown ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Payment Summary */}
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Payment Summary</h4>
                <div className="space-y-3 pt-1.5 text-xs">
                  <div className="flex justify-between items-center py-1.5 border-b border-slate-800/40">
                    <span className="text-slate-500 font-semibold">Total Base Principal Repaid</span>
                    <span className="font-bold text-slate-205 font-mono">₹1,00,000</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-slate-800/40">
                    <span className="text-slate-500 font-semibold">Total Processing Interest Paid</span>
                    <span className="font-bold text-slate-205 font-mono">₹59,300</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-slate-800/40">
                    <span className="text-slate-500 font-semibold">Overdue Late Charges & Penalties</span>
                    <span className="font-bold text-emerald-450 font-mono">₹0 (No defaults)</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5">
                    <span className="text-slate-500 font-semibold">Remaining Loan Tenure Period</span>
                    <span className="font-bold text-indigo-400 font-mono">177 Months Left</span>
                  </div>
                </div>
              </div>

              {/* Interest vs Principal Balance Breakdown Chart */}
              <div className="glass-card p-5 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Interest vs Principal Liability</h4>
                  <div className="flex items-center gap-6 pt-3.5">
                    
                    {/* Visual Progress ring breakdown */}
                    <div className="relative flex items-center justify-center flex-shrink-0">
                      <svg width="85" height="85" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#6366f1" strokeWidth="3" />
                        <circle
                          cx="18"
                          cy="18"
                          r="15.915"
                          fill="transparent"
                          stroke="#a855f7"
                          strokeWidth="3"
                          strokeDasharray="48.8 100"
                          strokeDashoffset="51.2"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-[10px] font-black text-white font-mono">51.2%</span>
                        <span className="text-[6px] text-slate-500 font-bold uppercase tracking-wider">Core</span>
                      </div>
                    </div>

                    <div className="flex-1 space-y-2.5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded bg-indigo-500" />
                        <div className="flex-1 flex justify-between">
                          <span className="text-slate-500 font-semibold">Outstanding Principal</span>
                          <span className="font-bold text-white font-mono">₹48.93L (51.2%)</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded bg-purple-500" />
                        <div className="flex-1 flex justify-between">
                          <span className="text-slate-500 font-semibold">Future Interest Component</span>
                          <span className="font-bold text-white font-mono">₹45.05L (48.8%)</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

            </div>

            {/* ── 4. Main EMI Schedule Table ── */}
            <div className="glass-card p-5 space-y-4">
              <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">All Installments Status</h4>
              <div className="overflow-x-auto">
                <table className="data-table text-xs">
                  <thead>
                    <tr>
                      <th>EMI No.</th>
                      <th>Due Date</th>
                      <th>EMI Amount</th>
                      <th>Status</th>
                      <th>Payment Reference</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {emis.map((emi) => (
                      <tr key={emi.id}>
                        <td className="text-white font-semibold">#{emi.emiNumber}</td>
                        <td>{emi.dueDate}</td>
                        <td className="text-white font-semibold font-mono">₹{emi.emiAmount.toLocaleString()}</td>
                        <td>
                          <span className={`badge-success uppercase font-semibold text-[9px] ${
                            emi.status === 'paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-450 border border-amber-500/20'
                          }`}>{emi.status}</span>
                        </td>
                        <td className="text-slate-500 text-xs font-mono">{emi.reference || '—'}</td>
                        <td>
                          {emi.status === 'pending' ? (
                            <button
                              onClick={() => setPayModalEmi(emi)}
                              className="px-3 py-1 rounded-lg text-xs font-bold bg-indigo-650 hover:bg-indigo-600 text-white transition-all flex items-center gap-1.5 cursor-pointer"
                            >
                              <Wallet size={12} /> Pay Now
                            </button>
                          ) : (
                            <span className="text-xs text-emerald-450 font-bold flex items-center gap-1"><CheckCircle2 size={12} suppressHydrationWarning={true} /> Paid</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ── 5. Recent Transactions & Download Receipts Section ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Recent Transactions */}
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Recent Payments</h4>
                <div className="overflow-x-auto">
                  <table className="data-table text-xs">
                    <thead>
                      <tr>
                        <th>Transaction ID</th>
                        <th>Payment Date</th>
                        <th>Method</th>
                        <th>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map(p => (
                        <tr key={p.id}>
                          <td className="text-indigo-400 font-bold font-mono">{p.transactionId}</td>
                          <td>{p.date}</td>
                          <td className="uppercase font-semibold">{p.method}</td>
                          <td className="text-white font-bold font-mono">₹{p.amount.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Download Receipts Section */}
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Download EMI Receipts</h4>
                <div className="space-y-2.5 pt-1">
                  {emis.filter(e => e.status === 'paid').map((emi) => (
                    <button
                      key={emi.id}
                      onClick={() => alert(`📥 Download initiated: EMI_Receipt_#${emi.emiNumber}.pdf`)}
                      className="w-full flex justify-between items-center text-xs p-3 rounded-xl border border-slate-800 bg-white/1 hover:bg-white/3 text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-2">
                        <FileCheck size={14} className="text-emerald-500" />
                        <div>
                          <span className="font-bold">Receipt for EMI #{emi.emiNumber}</span>
                          <span className="text-[9px] text-slate-500 block font-mono">Cleared on {emi.paidDate} • Ref: {emi.reference}</span>
                        </div>
                      </div>
                      <Download size={13} className="text-slate-500" />
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* ── 6. Payment Reminder & Loan Closure Estimate ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Payment Reminder Toggles */}
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Reminder Alerts</h4>
                <div className="space-y-3.5 pt-1 text-xs">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80">
                    <div>
                      <span className="font-bold text-slate-850 dark:text-slate-200">SMS Auto-Notification alerts</span>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Send message notifications 3 days before payment schedule due date.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-9 h-5 bg-slate-200 dark:bg-slate-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-650" />
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80">
                    <div>
                      <span className="font-bold text-slate-850 dark:text-slate-200">WhatsApp Notification alerts</span>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Send repayment receipt check details immediately on WhatsApp dispatch.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-9 h-5 bg-slate-200 dark:bg-slate-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-650" />
                    </label>
                  </div>
                </div>
              </div>

              {/* Loan Closure Estimate Forecast */}
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Closure Forecasting</h4>
                <div className="space-y-3 text-xs pt-1">
                  <div className="flex justify-between items-center py-1 border-b border-slate-800/40">
                    <span className="text-slate-500 font-semibold">Forecast Closure Date</span>
                    <span className="font-bold text-white font-mono">05 March 2041</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-800/40">
                    <span className="text-slate-500 font-semibold">Estimated Foreclosure Fee Rate</span>
                    <span className="font-bold text-emerald-450">0.5% (Prepayment option allowed)</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-500 font-semibold">NOC Issue Processing window</span>
                    <span className="font-semibold text-slate-350">7 Business days after final EMI clear</span>
                  </div>
                </div>
              </div>

            </div>

            {/* ── 7. Support ticket Card ── */}
            <div className="glass-card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gradient-to-br from-purple-500/5 to-transparent">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">Need help with Repayments or Auto-Debit Setup?</h4>
                <p className="text-xs text-slate-500">Contact our collections helpdesk to update mandate options or request repayment deferrals.</p>
              </div>
              <button
                onClick={() => alert('💬 Opening chat support channel with Repayment Team...')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-650 hover:bg-indigo-600 text-white transition-all cursor-pointer whitespace-nowrap"
              >
                Contact Collections Helpdesk
              </button>
            </div>
          </div>
        )}

        {/* ==================== PAYMENTS TAB ==================== */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-bold text-lg">Payment History</h3>
              <p className="text-xs text-slate-500 mt-0.5">Logs of all transactions processed on this account.</p>
            </div>

            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Loan Ref.</th>
                      <th>Type</th>
                      <th>Method</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr key={p.id}>
                        <td className="text-white font-semibold">{p.transactionId}</td>
                        <td>{p.date}</td>
                        <td className="text-white font-semibold">₹{p.amount.toLocaleString()}</td>
                        <td>{p.loanNumber}</td>
                        <td><span className="badge-purple">{p.type}</span></td>
                        <td className="uppercase text-slate-400 text-xs">{p.method}</td>
                        <td><span className="badge-success">Success</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== MY PROFILE TAB ==================== */}
        {activeTab === 'profile' && (() => {
          const isExcellent = profile.cibilScore >= 750;
          const isGood = profile.cibilScore >= 700 && profile.cibilScore < 750;
          const isAvg = profile.cibilScore >= 650 && profile.cibilScore < 700;
          const isPoor = profile.cibilScore < 650;
          
          const ratingColor = isExcellent
            ? 'text-emerald-450 stroke-emerald-500'
            : isGood
              ? 'text-indigo-400 stroke-indigo-500'
              : isAvg
                ? 'text-amber-500 stroke-amber-500'
                : 'text-rose-400 stroke-rose-500';

          const handleSaveProfile = (e: React.FormEvent) => {
            e.preventDefault();
            setSuccessToast('🎉 Profile information updated successfully.');
          };

          return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left animate-fade-in">
              
              {/* Left Column (User Bio & KYC Checklist) */}
              <div className="space-y-6">
                
                {/* User Bio Card */}
                <div className="glass-card p-5 text-center flex flex-col items-center justify-center space-y-4">
                  <div className="relative">
                    <img
                      src="/profile_avatar_1782451198623.png"
                      alt="Arjun Sharma"
                      onError={(e) => {
                        // Fallback avatar icon if image is missing
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                      className="w-20 h-20 rounded-full border-2 border-indigo-500/30 object-cover"
                    />
                    <div className="w-20 h-20 rounded-full border-2 border-indigo-500/30 bg-slate-900 flex items-center justify-center text-indigo-400 text-xl font-bold" style={{ fontFamily: 'Outfit' }}>AS</div>
                    <span className="absolute bottom-0 right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-950 rounded-full" title="Online" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-base font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>Arjun Sharma</h4>
                    <p className="text-[11px] text-slate-500">arjun@example.com</p>
                    <div className="badge-success text-[8px] uppercase tracking-wider font-bold inline-block px-2 py-0.5 mt-1">KYC Verified</div>
                  </div>

                  <div className="w-full border-t border-slate-850 pt-3 text-xs flex justify-between text-slate-400">
                    <span>Member Since:</span>
                    <span className="text-white font-bold">Mar 2026</span>
                  </div>
                  <div className="w-full text-xs flex justify-between text-slate-400">
                    <span>Account Tier:</span>
                    <span className="text-indigo-400 font-bold">Gold Borrower</span>
                  </div>
                </div>

                {/* KYC Verification Checklist */}
                <div className="glass-card p-5 space-y-4">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">KYC Document Status</h4>
                  <div className="space-y-3.5 text-xs">
                    {[
                      { label: 'Aadhaar Identity Proof', date: '10 Mar 2026', status: 'verified' },
                      { label: 'PAN Card Validation', date: '10 Mar 2026', status: 'verified' },
                      { label: '6M Bank Statement Audit', date: '11 Mar 2026', status: 'verified' },
                      { label: 'Property Title Appraisal', date: '12 Mar 2026', status: 'verified' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center pb-2 border-b border-slate-800/40 last:border-0 last:pb-0">
                        <div className="space-y-0.5">
                          <span className="font-bold text-slate-205 block">{item.label}</span>
                          <span className="text-[9px] text-slate-500 font-mono block">Audited on {item.date}</span>
                        </div>
                        <span className="text-[8px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-450 border border-emerald-500/25">
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column (Editable Info & Bureau Simulator) */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Editable Profile Information Form */}
                <div className="glass-card p-5 space-y-4">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Personal Information</h4>
                  <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-500 mb-1.5">First Name</label>
                        <input
                          type="text"
                          value={profile.firstName}
                          disabled
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-850 bg-slate-900/40 text-slate-500 cursor-not-allowed outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-500 mb-1.5">Last Name</label>
                        <input
                          type="text"
                          value={profile.lastName}
                          disabled
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-850 bg-slate-900/40 text-slate-500 cursor-not-allowed outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5">PAN Number</label>
                        <input
                          type="text"
                          value={profile.panNumber}
                          onChange={(e) => setProfile({ ...profile, panNumber: e.target.value.toUpperCase() })}
                          className="w-full px-3.5 py-2.5 rounded-xl text-white border border-slate-800 bg-white/2 outline-none"
                          style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5">Contact Phone</label>
                        <input
                          type="tel"
                          defaultValue="+91 98765 43210"
                          className="w-full px-3.5 py-2.5 rounded-xl text-white border border-slate-800 bg-white/2 outline-none"
                          style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5">Annual Declared Income (₹)</label>
                        <input
                          type="number"
                          value={profile.annualIncome}
                          onChange={(e) => setProfile({ ...profile, annualIncome: parseInt(e.target.value) || 0 })}
                          className="w-full px-3.5 py-2.5 rounded-xl text-white border border-slate-800 bg-white/2 outline-none"
                          style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5">Occupation</label>
                        <input
                          type="text"
                          value={profile.occupation}
                          onChange={(e) => setProfile({ ...profile, occupation: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl text-white border border-slate-800 bg-white/2 outline-none"
                          style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl font-bold bg-indigo-650 hover:bg-indigo-600 text-white transition-all cursor-pointer text-center"
                    >
                      Save Profile Updates
                    </button>

                  </form>
                </div>

                {/* Session Security logs card */}
                <div className="glass-card p-5 space-y-4">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Security Settings & Logs</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                      <span className="text-[9px] uppercase font-bold text-slate-500">Device Security</span>
                      <h5 className="font-bold text-slate-750 dark:text-slate-300">2-Factor Authentication</h5>
                      <span className="text-[9px] font-bold text-emerald-450">Enabled (SMS OTP)</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                      <span className="text-[9px] uppercase font-bold text-slate-500">Audit session logs</span>
                      <h5 className="font-bold text-slate-750 dark:text-slate-300">Last Signed Session</h5>
                      <span className="text-[9px] text-slate-500 block font-mono">Today 05:22 PM • Chrome/Win11</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          );
        })()}

        {/* ==================== NOTIFICATIONS TAB ==================== */}
        {activeTab === 'notifications' && (() => {
          // Filter & Search Logic
          const filtered = notificationList.filter(n => {
            const matchesSearch = n.title.toLowerCase().includes(notifSearch.toLowerCase()) ||
                                  n.desc.toLowerCase().includes(notifSearch.toLowerCase());
            
            if (notifFilter === 'all') return matchesSearch;
            if (notifFilter === 'unread') return n.unread && matchesSearch;
            return n.category === notifFilter && matchesSearch;
          });

          // Group by timeline category
          const groups = ['Today', 'Yesterday', 'This Week', 'Older'];
          const hasNotifications = filtered.length > 0;

          const markAllAsRead = () => {
            setNotificationList(notificationList.map(n => ({ ...n, unread: false })));
            setSuccessToast('✓ All notifications marked as read.');
          };

          const toggleUnread = (id: string) => {
            setNotificationList(notificationList.map(n => n.id === id ? { ...n, unread: !n.unread } : n));
          };

          return (
            <div className="max-w-4xl mx-auto space-y-6 text-left animate-fade-in">
              
              {/* ── Header Operations Row ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <Bell className="text-indigo-400" size={20} />
                  <h3 className="text-white font-bold text-lg">Notifications Hub</h3>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {/* Search Notifications Bar */}
                  <div className="relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full sm:w-56">
                    <Search size={13} className="text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search notifications..."
                      value={notifSearch}
                      onChange={(e) => setNotifSearch(e.target.value)}
                      className="bg-transparent border-none outline-none text-slate-800 dark:text-slate-350 placeholder-slate-500 w-full"
                    />
                  </div>

                  {/* Mark All as Read Button */}
                  <button
                    onClick={markAllAsRead}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-bold border border-slate-350 dark:border-slate-800 bg-white dark:bg-slate-905 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Check size={14} /> Mark All as Read
                  </button>
                </div>
              </div>

              {/* ── Filter Tabs Segment ── */}
              <div className="flex flex-wrap gap-2 border-b border-slate-800/60 pb-3 text-xs">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'unread', label: 'Unread' },
                  { id: 'emi', label: 'EMI' },
                  { id: 'loan', label: 'Loan' },
                  { id: 'payments', label: 'Payments' },
                  { id: 'documents', label: 'Documents' }
                ].map(tab => {
                  const isActive = notifFilter === tab.id;
                  const count = tab.id === 'all' 
                    ? notificationList.length
                    : tab.id === 'unread'
                      ? notificationList.filter(n => n.unread).length
                      : notificationList.filter(n => n.category === tab.id).length;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setNotifFilter(tab.id as any)}
                      className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600 border-indigo-650 text-white shadow-sm'
                          : 'bg-white dark:bg-slate-905 border-slate-350 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {tab.label}
                      {count > 0 && (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
                          isActive ? 'bg-white text-indigo-600' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}>
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* ── Main Notifications Feed List ── */}
              <div className="space-y-6">
                {hasNotifications ? (
                  groups.map(groupName => {
                    const groupItems = filtered.filter(n => n.group === groupName);
                    if (groupItems.length === 0) return null;

                    return (
                      <div key={groupName} className="space-y-3 text-left">
                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">{groupName}</h4>
                        <div className="space-y-3">
                          {groupItems.map(notif => {
                            // Define badge styling based on priority
                            const priorityColor = notif.priority === 'high'
                              ? 'bg-red-500/10 text-red-400 border-red-500/20'
                              : notif.priority === 'medium'
                                ? 'bg-amber-500/10 text-amber-450 border-amber-500/20'
                                : notif.priority === 'success'
                                  ? 'bg-emerald-500/10 text-emerald-450 border-emerald-500/20'
                                  : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';

                            return (
                              <div
                                key={notif.id}
                                className={`glass-card p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border transition-all ${
                                  notif.unread
                                    ? 'border-indigo-500/30 bg-indigo-500/5 shadow-md shadow-indigo-500/5'
                                    : 'border-slate-800 hover:border-slate-700 bg-white/2'
                                }`}
                              >
                                <div className="flex gap-3 items-start text-xs">
                                  {/* Read/Unread dot */}
                                  <button
                                    onClick={() => toggleUnread(notif.id)}
                                    title={notif.unread ? "Mark as Read" : "Mark as Unread"}
                                    className="mt-1 flex-shrink-0 cursor-pointer"
                                  >
                                    <span className={`w-2.5 h-2.5 rounded-full block border transition-all ${
                                      notif.unread ? 'bg-indigo-500 border-indigo-455 shadow-[0_0_6px_rgba(99,102,241,0.5)]' : 'bg-transparent border-slate-600'
                                    }`} />
                                  </button>

                                  <div className="space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <h5 className="font-bold text-slate-205 text-sm">{notif.title}</h5>
                                      <span className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${priorityColor}`}>
                                        {notif.priority}
                                      </span>
                                    </div>
                                    <p className="text-slate-500 leading-relaxed text-[11px]">{notif.desc}</p>
                                    <div className="text-[9px] text-slate-500 font-mono mt-0.5">{notif.time}</div>
                                  </div>
                                </div>

                                {/* Quick Action Button */}
                                <button
                                  onClick={() => {
                                    if (notif.actionTab === 'emi' && notif.actionLabel === 'Pay EMI') {
                                      const pend = emis.find(e => e.status === 'pending');
                                      if (pend) setPayModalEmi(pend);
                                    } else if (notif.actionLabel === 'Download Receipt') {
                                      alert('📥 Downloading payment receipt receipt...');
                                    } else {
                                      router.push(`/borrower/dashboard?tab=${notif.actionTab}`);
                                    }
                                  }}
                                  className="self-start sm:self-center px-4 py-2 rounded-xl text-[10px] font-bold border border-slate-350 dark:border-slate-800 bg-white dark:bg-slate-905 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-650 transition-all cursor-pointer shadow-sm"
                                >
                                  {notif.actionLabel}
                                </button>

                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  // Empty State Panel
                  <div className="glass-card p-12 text-center flex flex-col items-center justify-center space-y-3.5">
                    <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
                      <Bell size={22} className="animate-wiggle" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-white">No notifications found</h4>
                      <p className="text-xs text-slate-500">
                        {notifSearch ? "We couldn't find any matches for your query." : "You're all caught up! No alerts or updates are pending."}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* ── Notification Channel Preferences Toggle Card ── */}
              <div className="glass-card p-5 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
                  <Settings size={15} className="text-indigo-400" />
                  <h4 className="text-xs font-black text-white uppercase tracking-wider">Channel Preferences</h4>
                </div>
                <p className="text-xs text-slate-500 leading-normal pb-1">
                  Manage communication channels to receive real-time updates regarding EMI alerts and appraisal schedules.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs pt-1">
                  {[
                    { id: 'email', label: 'Email Alerts' },
                    { id: 'sms', label: 'SMS Notifications' },
                    { id: 'push', label: 'Push Prompts' },
                    { id: 'whatsapp', label: 'WhatsApp Alerts' }
                  ].map(channel => {
                    const isChecked = (notifPrefs as any)[channel.id];
                    return (
                      <div key={channel.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <span className="font-bold text-slate-750 dark:text-slate-300">{channel.label}</span>
                        <label className="relative inline-flex items-center cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => setNotifPrefs({ ...notifPrefs, [channel.id]: !isChecked })}
                            className="sr-only peer"
                          />
                          <div className={`w-8 h-4.5 rounded-full transition-all duration-300 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all ${
                            isChecked 
                              ? 'bg-indigo-650 after:translate-x-full' 
                              : 'bg-slate-200 dark:bg-slate-800 after:bg-slate-400'
                          }`} />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          );
        })()}

        {/* ==================== DOCUMENTS TAB ==================== */}
        {activeTab === 'documents' && (() => {
          const deleteDoc = (id: string, name: string) => {
            setBorrowerDocs(borrowerDocs.filter(d => d.id !== id));
            setSuccessToast(`✓ Document "${name}" deleted successfully.`);
          };

          const handleUploadDoc = (e: React.FormEvent) => {
            e.preventDefault();
            if (!docUploadName.trim()) {
              alert('⚠️ Please enter a descriptive document name first.');
              return;
            }
            
            const fileExtension = docUploadName.toLowerCase().endsWith('.pdf') ? '' : '.pdf';
            const cleanName = docUploadName.trim() + fileExtension;
            
            const newDoc = {
              id: `doc-${Date.now()}`,
              name: cleanName,
              category: docUploadType,
              uploadDate: '29 Jun 2026',
              size: '1.8 MB',
              status: 'pending'
            };

            setBorrowerDocs([...borrowerDocs, newDoc]);
            setDocUploadName('');
            setSuccessToast(`🎉 Document "${cleanName}" uploaded and queued for verification.`);
          };

          const totalDocs = borrowerDocs.length;
          const verifiedDocs = borrowerDocs.filter(d => d.status === 'verified').length;
          const pendingDocs = borrowerDocs.filter(d => d.status === 'pending').length;

          return (
            <div className="space-y-6 text-left animate-fade-in">
              
              {/* ── Header ── */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-white font-bold text-lg">Documents Hub</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Secure repository for legal property title deeds, identity proofs, and financial records.</p>
                </div>
                <div className="badge-purple font-mono uppercase tracking-wider font-bold text-[10px] px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg">
                  IPFS Storage Node Active
                </div>
              </div>

              {/* ── 1. Storage & Verification summary KPI Cards ── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold">
                <div className="glass-card p-4 space-y-1">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Total Documents</span>
                  <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>{totalDocs} Files</h4>
                  <p className="text-[9px] text-slate-500">Stored in encrypted vault</p>
                </div>
                <div className="glass-card p-4 space-y-1">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Verified Assets</span>
                  <h4 className="text-xl font-black text-emerald-450 font-mono" style={{ fontFamily: 'Outfit' }}>{verifiedDocs} Verified</h4>
                  <p className="text-[9px] text-slate-550">Cleared by compliance managers</p>
                </div>
                <div className="glass-card p-4 space-y-1">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Awaiting Verification</span>
                  <h4 className="text-xl font-black text-amber-500 font-mono" style={{ fontFamily: 'Outfit' }}>{pendingDocs} Pending</h4>
                  <p className="text-[9px] text-slate-500">Avg verification turnaround: 4h</p>
                </div>
                <div className="glass-card p-4 space-y-1">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Storage Used</span>
                  <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>11.8 MB / 100 MB</h4>
                  <p className="text-[9px] text-indigo-400">11.8% bandwidth utilized</p>
                </div>
              </div>

              {/* ── 2. Main Grid: List & Upload Simulator ── */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Documents list table (span-2) */}
                <div className="glass-card p-5 space-y-4 lg:col-span-2">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Uploaded Documents</h4>
                  <div className="overflow-x-auto">
                    <table className="data-table text-xs">
                      <thead>
                        <tr>
                          <th>Document Name</th>
                          <th>Category</th>
                          <th>Upload Date</th>
                          <th>File Size</th>
                          <th>Status</th>
                          <th className="text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {borrowerDocs.length > 0 ? (
                          borrowerDocs.map((doc) => (
                            <tr key={doc.id}>
                              <td className="text-white font-bold max-w-[200px] truncate" title={doc.name}>
                                <div className="flex items-center gap-1.5">
                                  <FileText size={13} className="text-indigo-400 flex-shrink-0" />
                                  <span>{doc.name}</span>
                                </div>
                              </td>
                              <td className="capitalize font-semibold text-slate-350">{doc.category}</td>
                              <td className="font-mono text-slate-500">{doc.uploadDate}</td>
                              <td className="font-mono text-slate-500">{doc.size}</td>
                              <td>
                                <span className={`badge-success uppercase text-[8px] font-bold tracking-wider px-2 py-0.5 rounded ${
                                  doc.status === 'verified'
                                    ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20'
                                    : 'bg-amber-500/10 text-amber-450 border border-amber-500/20 animate-pulse'
                                }`}>
                                  {doc.status}
                                </span>
                              </td>
                              <td className="text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <button
                                    onClick={() => alert(`📥 Initializing secure file transfer protocol for: ${doc.name}`)}
                                    className="p-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-white/2 hover:bg-slate-900 text-slate-400 hover:text-white transition-all cursor-pointer"
                                    title="Download Document"
                                  >
                                    <Download size={12} />
                                  </button>
                                  <button
                                    onClick={() => deleteDoc(doc.id, doc.name)}
                                    className="p-1.5 rounded-lg border border-slate-800 hover:border-red-900 bg-white/2 hover:bg-red-950/20 text-slate-400 hover:text-red-400 transition-all cursor-pointer"
                                    title="Delete Document"
                                  >
                                    <Trash size={12} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={6} className="text-center py-8 text-slate-500">
                              No uploaded documents found. Please upload documents to support appraisal.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Upload Simulator Console */}
                <div className="glass-card p-5 space-y-4 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Upload New Document</h4>
                    <form onSubmit={handleUploadDoc} className="space-y-4 pt-3.5 text-xs">
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5">Document Label Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Salary_Slip_May2026"
                          value={docUploadName}
                          onChange={(e) => setDocUploadName(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                          style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                        />
                      </div>
                      
                      <div>
                        <label className="block font-bold text-slate-400 mb-1.5">Classification Category</label>
                        <select
                          value={docUploadType}
                          onChange={(e) => setDocUploadType(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                          style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)', colorScheme: 'dark' }}
                        >
                          <option value="Identity">Identity Verification Proof</option>
                          <option value="Financial">Financial / Tax Statement</option>
                          <option value="Asset">Asset Valuation / Title Deed</option>
                        </select>
                      </div>

                      <div className="border border-dashed border-slate-800 rounded-xl p-4 text-center text-slate-500 flex flex-col items-center justify-center space-y-2 cursor-pointer hover:bg-white/1 transition-all">
                        <Upload size={18} className="text-slate-450 animate-bounce" />
                        <span className="block font-semibold">Select PDF file or drag-drop</span>
                        <span className="text-[9px] block text-slate-550">Max file size limit: 15MB</span>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl text-xs font-bold bg-indigo-650 hover:bg-indigo-600 text-white transition-all cursor-pointer shadow shadow-indigo-650/10 text-center"
                      >
                        Queue Document Upload
                      </button>
                    </form>
                  </div>
                </div>

              </div>

              {/* ── 3. Encryption Security & compliance panel ── */}
              <div className="glass-card p-5 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
                  <Shield size={15} className="text-emerald-500" />
                  <h4 className="text-xs font-black text-white uppercase tracking-wider">Vault Cryptography & Safety Compliance</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs pt-1.5">
                  <div className="flex gap-3 items-start">
                    <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-450 font-bold text-[10px]">SHA-256</span>
                    <div className="space-y-1">
                      <h5 className="font-bold text-slate-205">Vault Encryption</h5>
                      <p className="text-slate-500 leading-relaxed text-[10px]">
                        Every uploaded file is passed through SHA-256 cryptographic hashing algorithms before being stored on encrypted volume layers.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <span className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 font-bold text-[10px]">RBAC</span>
                    <div className="space-y-1">
                      <h5 className="font-bold text-slate-205">Restricted Staff Access</h5>
                      <p className="text-slate-500 leading-relaxed text-[10px]">
                        Only assigned Senior Underwriters holding authorized system clearance can view or verify your submitted asset credentials.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <span className="p-2 rounded-lg bg-purple-500/10 text-purple-400 font-bold text-[10px]">IPFS</span>
                    <div className="space-y-1">
                      <h5 className="font-bold text-slate-205">Redundant Node Storage</h5>
                      <p className="text-slate-500 leading-relaxed text-[10px]">
                        Digital copies are backed up across private nodes, assuring immediate recovery access and zero risk of data loss.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          );
        })()}

        {activeTab === 'settings' && (
          <div className="max-w-2xl mx-auto dropdown-card p-6 sm:p-8 space-y-6 animate-fade-in text-left">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-900">
              <Settings className="text-indigo-400" size={20} />
              <h3 className="text-white font-bold text-lg">Account Settings</h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-800 bg-white/1 space-y-3">
                <h4 className="text-white font-semibold text-sm">Security & Password</h4>
                <p className="text-xs text-slate-500">Update your account password and security credentials.</p>
                <button className="btn-secondary text-xs px-4 py-2 mt-2">Change Password</button>
              </div>
              <div className="p-4 rounded-xl border border-slate-800 bg-white/1 space-y-3">
                <h4 className="text-white font-semibold text-sm">Notification Preferences</h4>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-indigo-500" />
                  <span className="text-xs text-slate-300">Receive system audit logs and critical updates via email</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-indigo-500" />
                  <span className="text-xs text-slate-300">Receive platform statistics summary weekly</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* ==================== LOAN CLOSURE TAB ==================== */}
        {activeTab === 'loan-closure' && (
          <div className="space-y-6 text-left animate-fade-in">
            
            {/* ── Header ── */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-white font-bold text-lg">Loan Closure & Foreclosure Console</h3>
                <p className="text-xs text-slate-500 mt-0.5">Request early foreclosure, track NOC clearances, and close outstanding deal records.</p>
              </div>
              {loans[0] && (
                <div className="badge-purple font-mono uppercase tracking-wider font-bold text-[10px] px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg">
                  Lien Asset: {loans[0].id === 'loan-1' ? '3BHK Villa, Koramangala' : 'Collateral Asset'}
                </div>
              )}
            </div>

            {/* ── 1. KPI Stats Summary Card Row ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-indigo-500/10 to-transparent">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider">Original Loan Amount</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>₹50,00,000</h4>
                <p className="text-[9px] text-slate-500">Principal disbursed</p>
              </div>
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-amber-500/10 to-transparent">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider">Outstanding Principal</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>₹48,93,800</h4>
                <p className="text-[9px] text-amber-500 font-bold">3 of 180 EMIs Paid</p>
              </div>
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-emerald-500/10 to-transparent">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider">Lien Status</span>
                <h4 className="text-xl font-black text-emerald-450 uppercase" style={{ fontFamily: 'Outfit' }}>Active</h4>
                <p className="text-[9px] text-slate-500">Asset collateralized by SBI</p>
              </div>
              <div className="glass-card p-4 space-y-1 bg-gradient-to-br from-purple-500/10 to-transparent">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider">Foreclosure Fee Rate</span>
                <h4 className="text-xl font-black text-white font-mono" style={{ fontFamily: 'Outfit' }}>0.5%</h4>
                <p className="text-[9px] text-purple-400 font-bold">Standard prepayment charges</p>
              </div>
            </div>

            {/* ── 2. Foreclosure Calculator & Stepper timeline ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Foreclosure Calculator Panel (span-2) */}
              <div className="glass-card p-5 space-y-4 lg:col-span-2 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Foreclosure Calculator</h4>
                  
                  {!closureCalculated ? (
                    <div className="py-8 text-center space-y-3.5">
                      <p className="text-xs text-slate-500">Calculate the total payable amount to pre-close your loan account today.</p>
                      <button
                        onClick={() => {
                          setClosureCalculated(true);
                          setSuccessToast('✓ Foreclosure settlement value calculated.');
                        }}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-all cursor-pointer shadow shadow-indigo-600/20"
                      >
                        Calculate Foreclosure Value
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 pt-3.5">
                      <div className="grid grid-cols-2 gap-y-2.5 text-xs">
                        <span className="text-slate-500 font-semibold">Remaining Principal:</span>
                        <span className="font-bold text-white text-right font-mono">₹48,93,800</span>

                        <span className="text-slate-500 font-semibold">Foreclosure Prepayment Fee (0.5%):</span>
                        <span className="font-bold text-white text-right font-mono">₹24,469</span>

                        <span className="text-slate-500 font-semibold">Prepayment GST (18%):</span>
                        <span className="font-bold text-white text-right font-mono">₹4,404</span>

                        <span className="text-slate-500 font-semibold">Interest Accrued till date:</span>
                        <span className="font-bold text-white text-right font-mono">₹12,500</span>

                        <div className="col-span-2 border-t border-slate-800/80 my-2 pt-2.5 flex justify-between items-center text-sm">
                          <span className="font-black text-white">Total Foreclosure Payable:</span>
                          <span className="font-black text-indigo-400 font-mono text-base">₹49,35,173</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5 pt-2">
                        <button
                          onClick={() => setClosureCalculated(false)}
                          className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-800 text-slate-400 hover:bg-slate-900 transition-all cursor-pointer"
                        >
                          Recalculate
                        </button>
                        {!closureSubmitted ? (
                          <button
                            onClick={() => {
                              setClosureSubmitted(true);
                              setSuccessToast('🎉 Foreclosure request LCR-9082 submitted successfully.');
                            }}
                            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all cursor-pointer shadow shadow-emerald-600/20"
                          >
                            Submit Foreclosure Request
                          </button>
                        ) : (
                          <div className="text-xs font-bold text-emerald-450 flex items-center gap-1">
                            ✓ Foreclosure Request Pending Approval
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Closure Stepper Timeline Progress */}
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Closure Progress</h4>
                <div className="relative pl-3.5 border-l border-slate-800 space-y-4 pt-1.5 text-xs">
                  {[
                    { label: 'Submit Closure Request', status: closureSubmitted ? 'Completed' : 'Pending', isDone: closureSubmitted },
                    { label: 'Dues Verification by Staff', status: closureSubmitted ? 'In Progress' : 'Locked', isDone: false, isActive: closureSubmitted },
                    { label: 'Clear Outstanding Balance', status: 'Locked', isDone: false },
                    { label: 'Revocation of Property Lien', status: 'Locked', isDone: false },
                    { label: 'Download Digital NOC', status: 'Locked', isDone: false }
                  ].map((step, i) => (
                    <div key={i} className="relative">
                      <div className={`absolute -left-[22px] top-0.5 w-2.5 h-2.5 rounded-full border-2 ${
                        step.isDone 
                          ? 'bg-emerald-500 border-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.4)]'
                          : step.isActive
                            ? 'bg-indigo-500 border-indigo-500 shadow-[0_0_6px_rgba(99,102,241,0.4)] animate-pulse'
                            : 'bg-slate-900 border-slate-800'
                      }`} />
                      <div className="flex justify-between items-start font-bold">
                        <span className={step.isDone || step.isActive ? 'text-slate-205' : 'text-slate-500'}>{step.label}</span>
                        <span className={`text-[8px] uppercase tracking-wider font-bold ${
                          step.isDone 
                            ? 'text-emerald-450' 
                            : step.isActive 
                              ? 'text-indigo-400' 
                              : 'text-slate-600'
                        }`}>{step.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* ── 3. NOC Checklist & Closure Documents Upload Grid ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* NOC checklist */}
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">NOC Issuance Checklist</h4>
                <div className="space-y-3.5 pt-1.5 text-xs">
                  {[
                    { label: 'All 180 EMIs cleared (or Foreclosure paid)', checked: closureSubmitted, status: closureSubmitted ? 'Dues Settled' : 'Pending (3/180 paid)' },
                    { label: 'Legal title deed assessment clearance', checked: false, status: 'In progress' },
                    { label: 'Zero outstanding ledger confirmation', checked: false, status: 'Pending final check' },
                    { label: 'Direct Debit authorization revocation', checked: false, status: 'Awaiting closure' }
                  ].map((check, i) => (
                    <div key={i} className="flex justify-between items-center pb-2 border-b border-slate-800/40 last:border-0 last:pb-0">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" checked={check.checked} disabled className="accent-indigo-500 cursor-not-allowed w-3.5 h-3.5" />
                        <span className="font-semibold text-slate-350">{check.label}</span>
                      </div>
                      <span className={`text-[9px] font-bold ${check.checked ? 'text-emerald-450' : 'text-slate-500'}`}>{check.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Closure Documents Upload */}
              <div className="glass-card p-5 space-y-4">
                <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Upload Closure Proofs</h4>
                <p className="text-xs text-slate-500 leading-normal">Please upload the requested legal documents to support your account closure request.</p>
                <div className="space-y-3.5 text-xs">
                  {[
                    { key: 'tax_clear', label: 'Property Tax Clearance Copy' },
                    { key: 'statement', label: 'Bank Statement showing final EMI clear' },
                    { key: 'possession', label: 'Possession Letter Certificate' }
                  ].map((doc) => {
                    const isUploaded = uploadedClosureDocs.includes(doc.key);
                    return (
                      <div key={doc.key} className="flex justify-between items-center p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <div>
                          <span className="font-bold text-slate-750 dark:text-slate-300">{doc.label}</span>
                          <span className="text-[9px] text-slate-500 block font-mono mt-0.5">{isUploaded ? '✓ Uploaded' : 'Missing'}</span>
                        </div>
                        
                        {isUploaded ? (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-450 border border-emerald-500/20">✓ Verified</span>
                        ) : (
                          <button
                            onClick={() => {
                              setUploadedClosureDocs([...uploadedClosureDocs, doc.key]);
                              setSuccessToast(`✓ ${doc.label} uploaded successfully.`);
                            }}
                            className="px-3 py-1 rounded bg-indigo-500 hover:bg-indigo-400 text-white text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1"
                          >
                            <Upload size={10} /> Upload
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* ── 4. Recent Requests Ledger ── */}
            <div className="glass-card p-5 space-y-4">
              <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Recent Closure Requests</h4>
              <div className="overflow-x-auto">
                <table className="data-table text-xs">
                  <thead>
                    <tr>
                      <th>Request ID</th>
                      <th>Submit Date</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {closureSubmitted ? (
                      <tr>
                        <td className="text-indigo-400 font-bold font-mono">LCR-9082</td>
                        <td>29 Jun 2026</td>
                        <td className="font-semibold text-slate-300">Foreclosure Request</td>
                        <td>
                          <span className="badge-purple font-mono uppercase text-[9px] font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                            Awaiting Dues settlement
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => alert('💸 Payment gateway simulation: Authorize closure settlement amount ₹49,35,173.')}
                            className="px-3.5 py-1.5 rounded-lg text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all cursor-pointer shadow shadow-emerald-600/20"
                          >
                            Pay Closure Amount
                          </button>
                        </td>
                      </tr>
                    ) : (
                      <tr>
                        <td colSpan={5} className="text-center text-slate-500 py-6">
                          No active loan closure or foreclosure requests found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ── 5. FAQs Section ── */}
            <div className="glass-card p-5 space-y-4">
              <h4 className="text-xs font-black text-white uppercase tracking-wider border-b border-slate-800 pb-2.5">Frequently Asked Questions</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs pt-1.5">
                <div className="space-y-1">
                  <h5 className="font-bold text-slate-205">How is Foreclosure fee calculated?</h5>
                  <p className="text-slate-500 leading-relaxed text-[10px]">
                    Foreclosure penalty fee is set at 0.5% of the outstanding principal balance. GST (18%) is applicable only on this penalty fee component.
                  </p>
                </div>
                <div className="space-y-1">
                  <h5 className="font-bold text-slate-205">When will title deeds be returned?</h5>
                  <p className="text-slate-500 leading-relaxed text-[10px]">
                    Upon confirmation of zero balance dues and final approval from SBI partner lenders, property title deeds are dispatched to your KYC address in 15 days.
                  </p>
                </div>
                <div className="space-y-1">
                  <h5 className="font-bold text-slate-205">What does NOC clearance check?</h5>
                  <p className="text-slate-500 leading-relaxed text-[10px]">
                    NOC verification scans legal tax claims, verifies that all direct debits (NACH mandate) are revoked, and checks that interest accounts are cleared.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ==================== MOCK PAYMENT GATEWAY OVERLAY ==================== */}
        {payModalEmi && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/60" onClick={() => setPayModalEmi(null)} />
            <div className="relative glass-card p-6 sm:p-8 max-w-sm w-full space-y-6 z-10 animate-fade-in">
              <div className="text-center">
                <p className="text-xs text-slate-500 uppercase tracking-widest">Mock Gateway Payment</p>
                <h4 className="text-2xl font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>₹{payModalEmi.emiAmount.toLocaleString()}</h4>
                <p className="text-xs text-indigo-400 font-semibold mt-1">EMI Installment #{payModalEmi.emiNumber}</p>
              </div>

              {/* UPI Options */}
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <p className="text-xs font-semibold text-slate-400">Select payment method:</p>
                {['Google Pay / PhonePe (UPI)', 'Net Banking (SBI/HDFC)', 'Credit / Debit Card'].map((m, idx) => (
                  <label key={m} className="flex items-center gap-3 p-3 rounded-xl border border-slate-800 bg-white/1 cursor-pointer hover:bg-white/2 transition-colors">
                    <input type="radio" name="paymethod" defaultChecked={idx === 0} className="accent-indigo-500" />
                    <span className="text-xs text-white font-medium">{m}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setPayModalEmi(null)} className="flex-1 btn-outline py-2.5 text-xs justify-center">Cancel</button>
                <button onClick={executePayment} className="flex-1 btn-primary py-2.5 text-xs justify-center">Authorize Payment</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
