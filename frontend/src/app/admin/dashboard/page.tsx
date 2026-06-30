'use client';

import { useState, useEffect, Suspense, Fragment } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import IndiaMap from '@/components/IndiaMap';
import ReportsDashboard from '@/components/ReportsDashboard';
import {
  Users, FileText, CheckCircle, XCircle, Clock, Eye, Brain, DollarSign,
  Building2, ArrowUpRight, Filter, BarChart3, TrendingUp, AlertTriangle,
  Home, CheckSquare, AlertCircle, Plus, Info, ClipboardList, Upload, Check,
  Search, Shield, Briefcase, User, Settings, ChevronDown, ChevronUp, ChevronLeft, Download, X, ChevronRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Cell } from 'recharts';

// ---- Page ----

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080d1a] flex items-center justify-center text-slate-400">Loading Dashboard...</div>}>
      <AdminDashboardContent />
    </Suspense>
  );
}

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTab = searchParams.get('tab') || 'dashboard';
  const [activeTab, setActiveTab] = useState(initialTab);

  // Sync tab state with URL query parameters
  useEffect(() => {
    const tab = searchParams.get('tab');
    setActiveTab(tab || 'dashboard');
  }, [searchParams]);

  // States
  const [successToast, setSuccessToast] = useState('');
  
  // Dashboard & Application States
  const [stats, setStats] = useState({
    pending: 84,
    borrowersVerified: 2140,
    propertiesVerified: 1820,
    loansApproved: 1542,
    loansRejected: 401,
    revenue: 4800000
  });

  const [pendingApps, setPendingApps] = useState([
    {
      id: 'LBA000821',
      borrower: 'Rohit Mehta',
      amount: '₹32L',
      rawAmount: 3200000,
      property: 'Flat, Andheri, Mumbai',
      cibil: 712,
      aiScore: 78,
      submitted: '2 hrs ago',
      status: 'Pending Review',
      email: 'rohit@example.com',
      phone: '+91 98765 43210',
      rate: '8.75%',
      term: '20 Years',
      emi: 27930,
      purpose: 'Home Purchase',
      date: '27 Jun 2026',
      assignedTo: 'Arjun Sharma',
      monthlyIncome: 100000,
      otherIncome: 20000,
      foir: 32,
      existingLoans: 680000,
      monthlyEmi: 18500,
      creditCardUsage: 38,
      maxEligible: 3600000,
      loanToIncome: 2.8
    },
    {
      id: 'LBA000822',
      borrower: 'Sunita Patel',
      amount: '₹18L',
      rawAmount: 1800000,
      property: 'Plot, Vadodara',
      cibil: 680,
      aiScore: 62,
      submitted: '4 hrs ago',
      status: 'Pending Review',
      email: 'sunita@example.com',
      phone: '+91 91234 56789',
      rate: '9.25%',
      term: '15 Years',
      emi: 18530,
      purpose: 'Land Purchase',
      date: '27 Jun 2026',
      assignedTo: 'Priya Nair',
      monthlyIncome: 75000,
      otherIncome: 10000,
      foir: 22,
      existingLoans: 320000,
      monthlyEmi: 8500,
      creditCardUsage: 25,
      maxEligible: 2200000,
      loanToIncome: 2.1
    },
    {
      id: 'LBA000823',
      borrower: 'Kamal Singh',
      amount: '₹55L',
      rawAmount: 5500000,
      property: 'Villa, Gurgaon',
      cibil: 780,
      aiScore: 92,
      submitted: '6 hrs ago',
      status: 'Ready to Approve',
      email: 'kamal@example.com',
      phone: '+91 99876 54321',
      rate: '8.50%',
      term: '25 Years',
      emi: 44280,
      purpose: 'Villa Construction',
      date: '26 Jun 2026',
      assignedTo: 'Rahul Verma',
      monthlyIncome: 180000,
      otherIncome: 30000,
      foir: 21,
      existingLoans: 1200000,
      monthlyEmi: 28000,
      creditCardUsage: 15,
      maxEligible: 7500000,
      loanToIncome: 2.6
    },
    {
      id: 'LBA000824',
      borrower: 'Ananya Roy',
      amount: '₹28L',
      rawAmount: 2800000,
      property: 'Shop, Kolkata',
      cibil: 660,
      aiScore: 58,
      submitted: '8 hrs ago',
      status: 'Pending Review',
      email: 'ananya@example.com',
      phone: '+91 91234 11223',
      rate: '8.85%',
      term: '20 Years',
      emi: 24930,
      purpose: 'Commercial Shop',
      date: '26 Jun 2026',
      assignedTo: 'Arjun Sharma',
      monthlyIncome: 90000,
      otherIncome: 15000,
      foir: 24,
      existingLoans: 500000,
      monthlyEmi: 12000,
      creditCardUsage: 42,
      maxEligible: 3200000,
      loanToIncome: 2.7
    },
    {
      id: 'LBA000825',
      borrower: 'Vikram Joshi',
      amount: '₹42L',
      rawAmount: 4200000,
      property: 'House, Pune',
      cibil: 740,
      aiScore: 84,
      submitted: '10 hrs ago',
      status: 'Pending Review',
      email: 'vikram@example.com',
      phone: '+91 87654 33221',
      rate: '8.95%',
      term: '20 Years',
      emi: 37640,
      purpose: 'Home Purchase',
      date: '25 Jun 2026',
      assignedTo: 'Neha Iyer',
      monthlyIncome: 130000,
      otherIncome: 25000,
      foir: 24,
      existingLoans: 850000,
      monthlyEmi: 22000,
      creditCardUsage: 20,
      maxEligible: 5200000,
      loanToIncome: 2.7
    }
  ]);

  const [approvedLoans, setApprovedLoans] = useState([
    {
      id: 'LBA000822',
      borrower: 'Sunita Patel',
      phone: '+91 91234 56789',
      amount: '₹18,00,000',
      rawAmount: 1800000,
      rate: '10.5%',
      term: '120 mo',
      date: '27 Jun 2026',
      outstanding: '₹11,24,500',
      rawOutstanding: 1124500,
      status: 'On Time',
      purpose: 'Home Purchase',
      emi: 19273,
      paidEmis: 68,
      totalEmis: 120,
      amountPaid: 675500,
      nextEmiDate: '05 Jul 2026',
      loanType: 'Home Loan',
      emiStartDate: '05 Jul 2026',
      emiEndDate: '05 Jun 2036',
      sanctionedDate: '25 Jun 2026',
      frequency: 'Monthly',
      loanAccountNo: 'LNBA000822',
      disbursedBy: 'Arjun Sharma'
    },
    {
      id: 'LBA000821',
      borrower: 'Rohit Mehta',
      phone: '+91 98765 43210',
      amount: '₹32,00,000',
      rawAmount: 3200000,
      rate: '10.5%',
      term: '120 mo',
      date: '27 Jun 2026',
      outstanding: '₹20,45,300',
      rawOutstanding: 2045300,
      status: 'On Time',
      purpose: 'Home Purchase',
      emi: 34260,
      paidEmis: 45,
      totalEmis: 120,
      amountPaid: 1541700,
      nextEmiDate: '05 Jul 2026',
      loanType: 'Home Loan',
      emiStartDate: '05 Jul 2026',
      emiEndDate: '05 Jun 2036',
      sanctionedDate: '25 Jun 2026',
      frequency: 'Monthly',
      loanAccountNo: 'LNBA000821',
      disbursedBy: 'Arjun Sharma'
    },
    {
      id: 'LBA000810',
      borrower: 'Arjun Sharma',
      phone: '+91 99887 66554',
      amount: '₹50,00,000',
      rawAmount: 5000000,
      rate: '9.8%',
      term: '180 mo',
      date: '12 Mar 2026',
      outstanding: '₹31,45,700',
      rawOutstanding: 3145700,
      status: 'Due Soon',
      purpose: 'Home Purchase',
      emi: 53100,
      paidEmis: 3,
      totalEmis: 180,
      amountPaid: 159300,
      nextEmiDate: '05 Jul 2026',
      loanType: 'Home Loan',
      emiStartDate: '05 Apr 2026',
      emiEndDate: '05 Mar 2041',
      sanctionedDate: '28 Feb 2026',
      frequency: 'Monthly',
      loanAccountNo: 'LNBA000810',
      disbursedBy: 'Priya Nair'
    },
    {
      id: 'LBA000812',
      borrower: 'Priya Nair',
      phone: '+91 99884 88991',
      amount: '₹25,00,000',
      rawAmount: 2500000,
      rate: '10.2%',
      term: '60 mo',
      date: '05 Apr 2026',
      outstanding: '₹8,20,000',
      rawOutstanding: 820000,
      status: 'On Time',
      purpose: 'Business Expansion',
      emi: 53340,
      paidEmis: 32,
      totalEmis: 60,
      amountPaid: 1706880,
      nextEmiDate: '05 Jul 2026',
      loanType: 'Business Loan',
      emiStartDate: '05 May 2026',
      emiEndDate: '05 Apr 2031',
      sanctionedDate: '25 Mar 2026',
      frequency: 'Monthly',
      loanAccountNo: 'LNBA000812',
      disbursedBy: 'Rahul Verma'
    },
    {
      id: 'LBA000815',
      borrower: 'Rajesh Gupta',
      phone: '+91 99876 44567',
      amount: '₹1,50,00,000',
      rawAmount: 15000000,
      rate: '11.0%',
      term: '120 mo',
      date: '18 May 2026',
      outstanding: '₹1,02,33,900',
      rawOutstanding: 10233900,
      status: 'On Time',
      purpose: 'Commercial Purchase',
      emi: 206380,
      paidEmis: 22,
      totalEmis: 120,
      amountPaid: 4540360,
      nextEmiDate: '05 Jul 2026',
      loanType: 'Commercial Loan',
      emiStartDate: '05 Jun 2026',
      emiEndDate: '05 May 2036',
      sanctionedDate: '05 May 2026',
      frequency: 'Monthly',
      loanAccountNo: 'LNBA000815',
      disbursedBy: 'Arjun Sharma'
    }
  ]);

  const [rejectedLoans, setRejectedLoans] = useState([
    {
      id: 'LBA000799',
      borrower: 'Sanjay Dutt',
      phone: '+91 98765 43210',
      amount: '₹60L',
      rawAmount: 6000000,
      reason: 'Low CIBIL score (580)',
      reasonType: 'Credit Risk',
      date: '20 Jan 2026 10:25 AM',
      type: 'Auto',
      appliedOn: '10 Jan 2026',
      purpose: 'Home Purchase',
      property: 'Flat, Andheri, Mumbai',
      loanType: 'Home Loan',
      lender: 'Loan Bridge Bank',
      assignedTo: 'Arjun Sharma',
      reapplicationAllowed: 'Yes',
      docsCount: 6
    },
    {
      id: 'LBA000802',
      borrower: 'Ravi Teja',
      phone: '+91 91234 56789',
      amount: '₹45L',
      rawAmount: 4500000,
      reason: 'Collateral title deed duplication anomaly',
      reasonType: 'Document Issue',
      date: '15 Feb 2026 02:40 PM',
      type: 'Manual',
      appliedOn: '01 Feb 2026',
      purpose: 'Land Development',
      property: 'Plot, Vadodara',
      loanType: 'Land Loan',
      lender: 'State Bank',
      assignedTo: 'Arjun Sharma',
      reapplicationAllowed: 'Yes',
      docsCount: 4
    },
    {
      id: 'LBA000815',
      borrower: 'Priya Mehta',
      phone: '+91 99876 11223',
      amount: '₹32L',
      rawAmount: 3200000,
      reason: 'Income insufficient for requested loan',
      reasonType: 'Income Issue',
      date: '05 Mar 2026 11:15 AM',
      type: 'Manual',
      appliedOn: '25 Feb 2026',
      purpose: 'Business Expansion',
      property: 'Shop, Andheri',
      loanType: 'Business Loan',
      lender: 'HDFC Bank',
      assignedTo: 'Rahul Verma',
      reapplicationAllowed: 'No',
      docsCount: 5
    },
    {
      id: 'LBA000821',
      borrower: 'Vikram Joshi',
      phone: '+91 87654 33221',
      amount: '₹50L',
      rawAmount: 5000000,
      reason: 'High existing liabilities (EMI burden)',
      reasonType: 'Credit Risk',
      date: '18 Mar 2026 03:10 PM',
      type: 'Auto',
      appliedOn: '05 Mar 2026',
      purpose: 'Home Purchase',
      property: 'Flat, Pune',
      loanType: 'Home Loan',
      lender: 'Loan Bridge Bank',
      assignedTo: 'Neha Iyer',
      reapplicationAllowed: 'Yes',
      docsCount: 6
    },
    {
      id: 'LBA000829',
      borrower: 'Neha Iyer',
      phone: '+91 90909 09990',
      amount: '₹28L',
      rawAmount: 2800000,
      reason: 'Property valuation lower than request',
      reasonType: 'Property Risk',
      date: '21 Apr 2026 09:55 AM',
      type: 'Manual',
      appliedOn: '10 Apr 2026',
      purpose: 'Plot Purchase',
      property: 'Residential Plot, Whitefield',
      loanType: 'Plot Loan',
      lender: 'LIC Housing',
      assignedTo: 'Arjun Sharma',
      reapplicationAllowed: 'Yes',
      docsCount: 5
    }
  ]);

  // Verification lists states
  const [borrowersQueue, setBorrowersQueue] = useState([
    {
      id: 'b1',
      name: 'Rohit Mehta',
      email: 'rohit@example.com',
      pan: 'ROHME1948P',
      cibil: 712,
      kycStatus: 'Pending Review',
      phone: '98765 43210',
      loanAmount: 500000,
      assignedTo: 'Arjun Sharma',
      lastUpdated: '2 mins ago',
      subtext: 'Review in 2h',
      riskLevel: 'Low Risk',
      dob: '14 May 1990',
      occupation: 'Software Engineer',
      income: 85000,
      employmentType: 'Salaried',
      appliedOn: '25 Jun 2026',
      docsStatus: 'Complete',
      docs: { aadhaar: 'Verified', pan: 'Verified', bank: 'Verified', salary: 'Verified' },
      note: 'Bank statement for May is clear. Income looks stable.',
      noteAuthor: 'Arjun Sharma',
      noteTime: '27 Jun 2026, 11:20 AM',
      history: [
        { time: '27 Jun 2026, 11:15 AM', event: 'Documents Uploaded' },
        { time: '27 Jun 2026, 11:18 AM', event: 'PAN Verified' },
        { time: '27 Jun 2026, 11:19 AM', event: 'CIBIL Checked (712)' },
        { time: '27 Jun 2026, 11:20 AM', event: 'Assigned to Arjun Sharma' }
      ]
    },
    {
      id: 'b2',
      name: 'Sunita Patel',
      email: 'sunita@example.com',
      pan: 'SUNPA4321A',
      cibil: 580,
      kycStatus: 'Auto-Rejected',
      phone: '91234 56789',
      loanAmount: 320000,
      assignedTo: 'Priya Nair',
      lastUpdated: '15 mins ago',
      subtext: 'Income Mismatch',
      riskLevel: 'Average Risk',
      dob: '22 Aug 1988',
      occupation: 'Business Owner',
      income: 45000,
      employmentType: 'Self-Employed',
      appliedOn: '24 Jun 2026',
      docsStatus: 'Missing 2 Docs',
      docs: { aadhaar: 'Verified', pan: 'Verified', bank: 'Missing', salary: 'Missing' },
      note: 'Income statement tax returns are missing. CIBIL score is low.',
      noteAuthor: 'Priya Nair',
      noteTime: '26 Jun 2026, 04:30 PM',
      history: [
        { time: '24 Jun 2026, 10:00 AM', event: 'Initial Application Started' },
        { time: '24 Jun 2526, 11:45 AM', event: 'KYC Files Uploaded' },
        { time: '25 Jun 2026, 09:15 AM', event: 'CIBIL Checked (580)' }
      ]
    },
    {
      id: 'b3',
      name: 'Vikram Joshi',
      email: 'vikram@example.com',
      pan: 'VIKJO9821K',
      cibil: 740,
      kycStatus: 'Pending Review',
      phone: '99887 65432',
      loanAmount: 750000,
      assignedTo: 'Rahul Verma',
      lastUpdated: '1 hour ago',
      subtext: 'Review in 4h',
      riskLevel: 'Low Risk',
      dob: '05 Dec 1993',
      occupation: 'Consultant',
      income: 95000,
      employmentType: 'Salaried',
      appliedOn: '26 Jun 2026',
      docsStatus: 'Complete',
      docs: { aadhaar: 'Verified', pan: 'Verified', bank: 'Verified', salary: 'Verified' },
      note: 'IT returns matched perfectly. Waiting for collateral check.',
      noteAuthor: 'Rahul Verma',
      noteTime: '27 Jun 2026, 10:12 AM',
      history: [
        { time: '26 Jun 2026, 09:00 PM', event: 'Application Submitted' },
        { time: '27 Jun 2026, 08:30 AM', event: 'CIBIL Checked (740)' },
        { time: '27 Jun 2026, 10:12 AM', event: 'Assigned to Rahul Verma' }
      ]
    },
    {
      id: 'b4',
      name: 'Amit Kumar',
      email: 'amit@example.com',
      pan: 'AMIKU4820B',
      cibil: 780,
      kycStatus: 'Verified',
      phone: '87654 32109',
      loanAmount: 400000,
      assignedTo: 'Arjun Sharma',
      lastUpdated: '3 hours ago',
      subtext: '',
      riskLevel: 'Low Risk',
      dob: '19 Jan 1991',
      occupation: 'Manager',
      income: 80000,
      employmentType: 'Salaried',
      appliedOn: '23 Jun 2026',
      docsStatus: 'Complete',
      docs: { aadhaar: 'Verified', pan: 'Verified', bank: 'Verified', salary: 'Verified' },
      note: 'Verification passed successfully. Final signoff completed.',
      noteAuthor: 'Arjun Sharma',
      noteTime: '25 Jun 2026, 02:40 PM',
      history: [
        { time: '23 Jun 2026, 02:15 PM', event: 'Application Submitted' },
        { time: '24 Jun 2026, 11:00 AM', event: 'CIBIL Checked (780)' },
        { time: '25 Jun 2026, 02:40 PM', event: 'Verified by Arjun Sharma' }
      ]
    }
  ]);
  const [selectedBorrowerId, setSelectedBorrowerId] = useState<string | null>('b1');
  const [expandedRows, setExpandedRows] = useState<string[]>(['b1']);
  const [rejectReason, setRejectReason] = useState('');

  const [lendersQueue, setLendersQueue] = useState([
    {
      id: 'l1',
      name: 'SBI Capital Finance',
      email: 'sbi@lender.com',
      license: 'RBI-L-49210',
      status: 'Verified',
      complianceScore: 98,
      assignedTo: 'Arjun Sharma',
      lastUpdated: '10 mins ago',
      riskLevel: 'Low Risk',
      cin: 'U67190MH2008PLC178238',
      pan: 'AAUCS9428Q',
      gst: '27AAUCS9428Q1Z4',
      contactPerson: 'Vikram Joshi',
      phone: '+91 98765 12345',
      website: 'www.sbicapital.in',
      address: "9th Floor, Maker Tower 'E', Cuffe Parade, Mumbai - 400005",
      validFrom: '01 Apr 2023',
      validTo: '31 Mar 2026',
      licenseStatus: 'Active',
      note: 'SBI credentials fully verified against RBI database index.',
      noteAuthor: 'Arjun Sharma',
      noteTime: '27 Jun 2026, 11:20 AM'
    },
    {
      id: 'l2',
      name: 'Bajaj Home Finance',
      email: 'bajaj@lender.com',
      license: 'RBI-L-83904',
      status: 'Verified',
      complianceScore: 85,
      assignedTo: 'Priya Nair',
      lastUpdated: '25 mins ago',
      riskLevel: 'Medium Risk',
      cin: 'U65910MH2015PLC274173',
      pan: 'AAACB0577G',
      gst: '27AAACB0577G1ZJ',
      contactPerson: 'Rakesh Sharma',
      phone: '+91 98765 43210',
      website: 'www.bajajfinserv.in',
      address: '4th Floor, Bajaj Finserv Corporate Office, Pune - 411001',
      validFrom: '01 Apr 2023',
      validTo: '31 Mar 2026',
      licenseStatus: 'Active',
      note: 'All documents look valid. Bank verification pending.',
      noteAuthor: 'Priya Nair',
      noteTime: '27 Jun 2026, 11:20 AM'
    },
    {
      id: 'l3',
      name: 'Tata Capital',
      email: 'tata@lender.com',
      license: 'RBI-L-10293',
      status: 'Pending Review',
      complianceScore: 72,
      assignedTo: 'Rahul Verma',
      lastUpdated: '40 mins ago',
      riskLevel: 'Low Risk',
      cin: 'U65910MH2013PLC249382',
      pan: 'AATAC0192L',
      gst: '27AATAC0192L1Z9',
      contactPerson: 'Anil Kumar',
      phone: '+91 99887 11223',
      website: 'www.tatacapital.com',
      address: '11th Floor, Tower A, Peninsula Business Park, Lower Parel, Mumbai - 400013',
      validFrom: '10 May 2024',
      validTo: '09 May 2027',
      licenseStatus: 'Active',
      note: 'RBI license check initialized. Waiting for tax returns scan.',
      noteAuthor: 'Rahul Verma',
      noteTime: '27 Jun 2026, 09:30 AM'
    },
    {
      id: 'l4',
      name: 'Muthoot Finance',
      email: 'muthoot@lender.com',
      license: 'RBI-L-98432',
      status: 'Pending Review',
      complianceScore: 60,
      assignedTo: 'Unassigned',
      lastUpdated: '1 hour ago',
      riskLevel: 'Medium Risk',
      cin: 'U65910KL1997PLC011300',
      pan: 'AAMUT8329D',
      gst: '32AAMUT8329D1Z3',
      contactPerson: 'George Muthoot',
      phone: '+91 94470 12345',
      website: 'www.muthootfinance.com',
      address: 'Muthoot Chambers, Opposite Saritha Theatre Complex, Banerji Road, Ernakulam - 682018',
      validFrom: '01 Jun 2024',
      validTo: '31 May 2027',
      licenseStatus: 'Active',
      note: 'Onboarding application started. Document scan pending.',
      noteAuthor: 'Unassigned',
      noteTime: '27 Jun 2026, 08:00 AM'
    },
    {
      id: 'l5',
      name: 'IIFL Finance Ltd.',
      email: 'iifl@lender.com',
      license: 'RBI-L-67123',
      status: 'Rejected',
      complianceScore: 45,
      assignedTo: 'Arjun Sharma',
      lastUpdated: '2 hours ago',
      riskLevel: 'High Risk',
      cin: 'U65990MH1995PLC093797',
      pan: 'AAIIF9821K',
      gst: '27AAIIF9821K1ZN',
      contactPerson: 'Nirmal Jain',
      phone: '+91 92233 44556',
      website: 'www.iifl.com',
      address: 'IIFL House, Sun Infotech Park, Thane Industrial Area, Wagle Estate, Thane - 400604',
      validFrom: '15 Aug 2023',
      validTo: '14 Aug 2026',
      licenseStatus: 'Suspended',
      note: 'Multiple compliance failures flagged in audit history.',
      noteAuthor: 'Arjun Sharma',
      noteTime: '27 Jun 2026, 02:15 PM'
    }
  ]);
  const [selectedLenderId, setSelectedLenderId] = useState<string | null>('l1');
  const [expandedLenderRows, setExpandedLenderRows] = useState<string[]>(['l2']);
  const [lenderSidebarTab, setLenderSidebarTab] = useState('Details');
  const [expandedLenderSubTab, setExpandedLenderSubTab] = useState('Overview');

  const [propertiesQueue, setPropertiesQueue] = useState([
    {
      id: 'p1',
      title: 'Flat, Andheri, Mumbai',
      type: 'Residential',
      subType: 'Apartment / Flat',
      owner: 'Rohit Mehta',
      coOwner: 'Kiran Mehta',
      contact: '+91 98765 22334',
      area: '1200 sqft',
      carpetArea: '1050 sqft',
      constructionYear: '2018',
      floors: '1',
      licenseNo: 'MUM/ANDH/2024/0912',
      location: 'Andheri West, Mumbai',
      declared: 3500000,
      aiVal: 3200000,
      deviation: -8.5,
      status: 'Pending Review',
      aiRisk: 'Low Risk',
      docs: {
        deed: 'Verified',
        tax: 'Verified',
        encumbrance: 'Verified',
        sitePhoto: 'Verified',
        floorPlan: 'Verified'
      },
      checklist: {
        location: 'Verified',
        ownership: 'Verified',
        legal: 'Verified',
        encumbrance: 'Verified',
        valuation: 'Verified',
        physical: 'Pending',
        final: 'Pending'
      },
      note: 'Valuation matches local market indicators. Awaiting final field survey feedback.',
      noteAuthor: 'Rahul Verma',
      noteTime: '26 Jun 2026, 04:30 PM'
    },
    {
      id: 'p2',
      title: 'Commercial Plot, Hebbal',
      type: 'Commercial',
      subType: 'Open Plot',
      owner: 'Rohan Mehta',
      coOwner: 'Mehta Holdings Ltd.',
      contact: '+91 99000 12345',
      area: '3600 sqft',
      carpetArea: '3600 sqft',
      constructionYear: 'N/A',
      floors: '0',
      licenseNo: 'BDA/HEB/2023/8901',
      location: 'Hebbal Outer Ring Rd, Bangalore',
      declared: 12000000,
      aiVal: 11500000,
      deviation: -4.1,
      status: 'Pending Review',
      aiRisk: 'Low Risk',
      docs: {
        deed: 'Verified',
        tax: 'Verified',
        encumbrance: 'Verified',
        sitePhoto: 'Verified',
        floorPlan: 'Verified'
      },
      checklist: {
        location: 'Verified',
        ownership: 'Verified',
        legal: 'Verified',
        encumbrance: 'Verified',
        valuation: 'Verified',
        physical: 'Pending',
        final: 'Pending'
      },
      note: 'Commercial registration verify check passed. Surveyor visit scheduled.',
      noteAuthor: 'Arjun Sharma',
      noteTime: '27 Jun 2026, 10:15 AM'
    },
    {
      id: 'p3',
      title: '3BHK Villa, Koramangala',
      type: 'Residential',
      subType: 'Villa / House',
      owner: 'Arjun Sharma',
      coOwner: 'Priya Sharma',
      contact: '+91 98765 43210',
      area: '2400 sqft',
      carpetArea: '2100 sqft',
      constructionYear: '2021',
      floors: '2',
      licenseNo: 'BBMP/KOR/2024/04567',
      location: 'Koramangala, Bangalore',
      declared: 8500000,
      aiVal: 8250000,
      deviation: -2.9,
      status: 'Verified',
      aiRisk: 'Low Risk',
      docs: {
        deed: 'Verified',
        tax: 'Verified',
        encumbrance: 'Verified',
        sitePhoto: 'Verified',
        floorPlan: 'Verified'
      },
      checklist: {
        location: 'Verified',
        ownership: 'Verified',
        legal: 'Verified',
        encumbrance: 'Verified',
        valuation: 'Verified',
        physical: 'Verified',
        final: 'Verified'
      },
      note: 'Property documents and location verified successfully.',
      noteAuthor: 'Arjun Sharma',
      noteTime: '27 Jun 2026, 02:15 PM'
    },
    {
      id: 'p4',
      title: 'Residential Plot, Whitefield',
      type: 'Residential',
      subType: 'Plot / Land',
      owner: 'Neha Iyer',
      coOwner: 'Unassigned',
      contact: '+91 94440 98765',
      area: '1500 sqft',
      carpetArea: '1500 sqft',
      constructionYear: 'N/A',
      floors: '0',
      licenseNo: 'BBMP/WTF/2024/1102',
      location: 'Whitefield, Bangalore',
      declared: 6000000,
      aiVal: 5800000,
      deviation: -3.3,
      status: 'Pending Review',
      aiRisk: 'Low Risk',
      docs: {
        deed: 'Verified',
        tax: 'Verified',
        encumbrance: 'Verified',
        sitePhoto: 'Verified',
        floorPlan: 'Verified'
      },
      checklist: {
        location: 'Verified',
        ownership: 'Verified',
        legal: 'Verified',
        encumbrance: 'Verified',
        valuation: 'Verified',
        physical: 'Pending',
        final: 'Pending'
      },
      note: 'Initial tax receipt checked. Legal clearance report pending.',
      noteAuthor: 'Rahul Verma',
      noteTime: '27 Jun 2026, 08:30 AM'
    }
  ]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>('p3');
  const [expandedPropertyRows, setExpandedPropertyRows] = useState<string[]>(['p3']);
  const [expandedPropertySubTab, setExpandedPropertySubTab] = useState('Property Details');

  const [documentsQueue, setDocumentsQueue] = useState([
    {
      id: 'd1',
      type: 'PAN Card Verification',
      owner: 'Rohit Mehta',
      docRef: 'PAN-ROHME1948P',
      status: 'Pending Review',
      date: '2 hrs ago',
      assignedTo: 'Arjun Sharma',
      quality: 92,
      docType: 'PAN Card',
      fileSize: '1.2 MB',
      fileName: 'pan_rohit_mehta.jpg',
      uploadedOn: '27 Jun 2026, 02:15 PM',
      aiConfidence: 98,
      panNo: 'ABCDE1234F',
      fathersName: 'Rajesh Mehta',
      dob: '12/08/1996',
      issueDate: '09/10/2021',
      checklist: {
        quality: 'Good',
        validity: 'Valid',
        ocr: 'Matched',
        signature: 'Pending',
        notExpired: 'Valid'
      },
      note: 'OCR match is 98%. Document scan resolution is high.',
      noteAuthor: 'Arjun Sharma',
      noteTime: '27 Jun 2026, 11:20 AM'
    },
    {
      id: 'd2',
      type: 'Property Title Deed',
      owner: 'Arjun Sharma',
      docRef: 'DEED-KORA-45',
      status: 'Verified',
      date: '1 day ago',
      assignedTo: 'Priya Nair',
      quality: 95,
      docType: 'Title Deed',
      fileSize: '4.8 MB',
      fileName: 'deed_koramangala.pdf',
      uploadedOn: '26 Jun 2026, 10:15 AM',
      aiConfidence: 99,
      panNo: 'N/A',
      fathersName: 'N/A',
      dob: 'N/A',
      issueDate: '15/04/2021',
      checklist: {
        quality: 'Good',
        validity: 'Valid',
        ocr: 'Matched',
        signature: 'Verified',
        notExpired: 'Valid'
      },
      note: 'All registry seals verified. Clean encumbrance cert.',
      noteAuthor: 'Priya Nair',
      noteTime: '26 Jun 2026, 04:30 PM'
    },
    {
      id: 'd3',
      type: 'Property Tax Receipt',
      owner: 'Amit Kumar',
      docRef: 'TAX-ECITY-102',
      status: 'Verified',
      date: '3 days ago',
      assignedTo: 'Rahul Verma',
      quality: 90,
      docType: 'Tax Receipt',
      fileSize: '850 KB',
      fileName: 'tax_receipt_2025.jpg',
      uploadedOn: '24 Jun 2026, 09:30 AM',
      aiConfidence: 96,
      panNo: 'N/A',
      fathersName: 'N/A',
      dob: 'N/A',
      issueDate: '10/05/2025',
      checklist: {
        quality: 'Good',
        validity: 'Valid',
        ocr: 'Matched',
        signature: 'N/A',
        notExpired: 'Valid'
      },
      note: 'Tax receipt matching owner name verified.',
      noteAuthor: 'Rahul Verma',
      noteTime: '24 Jun 2026, 11:20 AM'
    },
    {
      id: 'd4',
      type: 'Aadhaar Card Scan',
      owner: 'Sunita Patel',
      docRef: 'AADHAR-1234',
      status: 'Auto-Rejected',
      date: '4 hrs ago',
      assignedTo: 'System',
      quality: 45,
      docType: 'Aadhaar Card',
      fileSize: '950 KB',
      fileName: 'aadhar_card_back.jpg',
      uploadedOn: '27 Jun 2026, 12:00 PM',
      aiConfidence: 45,
      panNo: 'N/A',
      fathersName: 'N/A',
      dob: '05/11/1988',
      issueDate: '12/12/2015',
      checklist: {
        quality: 'Low',
        validity: 'Invalid',
        ocr: 'Mismatch',
        signature: 'Failed',
        notExpired: 'Valid'
      },
      note: 'Selfie mismatch with card photograph bounds.',
      noteAuthor: 'System Auto',
      noteTime: '27 Jun 2026, 12:05 PM'
    },
    {
      id: 'd5',
      type: 'Sale Deed',
      owner: 'Vikram Joshi',
      docRef: 'DEED-7821',
      status: 'Pending Review',
      date: '5 hrs ago',
      assignedTo: 'Unassigned',
      quality: 88,
      docType: 'Sale Deed',
      fileSize: '3.2 MB',
      fileName: 'sale_deed_draft.pdf',
      uploadedOn: '27 Jun 2026, 11:00 AM',
      aiConfidence: 90,
      panNo: 'N/A',
      fathersName: 'N/A',
      dob: 'N/A',
      issueDate: '18/06/2026',
      checklist: {
        quality: 'Good',
        validity: 'Valid',
        ocr: 'Matched',
        signature: 'Pending',
        notExpired: 'Valid'
      },
      note: 'Draft deed uploaded. Waiting for registrar signature check.',
      noteAuthor: 'System',
      noteTime: '27 Jun 2026, 11:00 AM'
    },
    {
      id: 'd6',
      type: 'Encumbrance Certificate',
      owner: 'Neha Iyer',
      docRef: 'EC-2024-5511',
      status: 'Verified',
      date: '2 days ago',
      assignedTo: 'Arjun Sharma',
      quality: 93,
      docType: 'Encumbrance Certificate',
      fileSize: '1.5 MB',
      fileName: 'ec_whitefield.pdf',
      uploadedOn: '25 Jun 2026, 04:00 PM',
      aiConfidence: 94,
      panNo: 'N/A',
      fathersName: 'N/A',
      dob: 'N/A',
      issueDate: '01/01/2026',
      checklist: {
        quality: 'Good',
        validity: 'Valid',
        ocr: 'Matched',
        signature: 'Verified',
        notExpired: 'Valid'
      },
      note: 'No liabilities or active bank mortgages listed on property.',
      noteAuthor: 'Arjun Sharma',
      noteTime: '26 Jun 2026, 02:00 PM'
    },
    {
      id: 'd7',
      type: 'Electricity Bill',
      owner: 'Rohan Mehta',
      docRef: 'EBILL-5566',
      status: 'Pending Review',
      date: '2 hrs ago',
      assignedTo: 'Priya Nair',
      quality: 85,
      docType: 'Utility Bill',
      fileSize: '620 KB',
      fileName: 'ebill_may.pdf',
      uploadedOn: '27 Jun 2026, 02:00 PM',
      aiConfidence: 89,
      panNo: 'N/A',
      fathersName: 'N/A',
      dob: 'N/A',
      issueDate: '05/06/2026',
      checklist: {
        quality: 'Good',
        validity: 'Valid',
        ocr: 'Matched',
        signature: 'N/A',
        notExpired: 'Valid'
      },
      note: 'Utility bill name matches property registration records.',
      noteAuthor: 'Priya Nair',
      noteTime: '27 Jun 2026, 02:30 PM'
    },
    {
      id: 'd8',
      type: 'Society NOC',
      owner: 'Kavya Singh',
      docRef: 'NOC-8899',
      status: 'Verified',
      date: '1 day ago',
      assignedTo: 'Rahul Verma',
      quality: 91,
      docType: 'NOC',
      fileSize: '1.1 MB',
      fileName: 'noc_society.pdf',
      uploadedOn: '26 Jun 2026, 02:00 PM',
      aiConfidence: 92,
      panNo: 'N/A',
      fathersName: 'N/A',
      dob: 'N/A',
      issueDate: '20/06/2026',
      checklist: {
        quality: 'Good',
        validity: 'Valid',
        ocr: 'Matched',
        signature: 'Verified',
        notExpired: 'Valid'
      },
      note: 'NOC certificate signed by housing society president.',
      noteAuthor: 'Rahul Verma',
      noteTime: '26 Jun 2026, 04:00 PM'
    }
  ]);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>('d1');
  const [expandedDocumentRows, setExpandedDocumentRows] = useState<string[]>(['d1']);
  const [documentSidebarTab, setDocumentSidebarTab] = useState('Preview');
  const [expandedDocumentSubTab, setExpandedDocumentSubTab] = useState('Document Details');

  const [selectedApplicationId, setSelectedApplicationId] = useState<string | null>('LBA000821');
  const [applicationSidebarTab, setApplicationSidebarTab] = useState('Summary');
  const [selectedApprovedLoanId, setSelectedApprovedLoanId] = useState<string | null>('LBA000822');
  const [approvedLoanSidebarTab, setApprovedLoanSidebarTab] = useState('Overview');
  const [selectedRejectedLoanId, setSelectedRejectedLoanId] = useState<string | null>('LBA000799');
  const [rejectedLoanSidebarTab, setRejectedLoanSidebarTab] = useState('Overview');

  // Actions
  const handleApproveApplication = (id: string, borrower: string, amount: string) => {
    // Remove from pending
    setPendingApps(pendingApps.filter(a => a.id !== id));
    
    // Add to approved
    const rawVal = parseInt(amount.replace(/[^\d]/g, '')) * 100000 || 1000000;
    const added = {
      id,
      borrower,
      phone: '+91 99887 77665',
      amount,
      rawAmount: rawVal,
      rate: '10.5%',
      term: '120 mo',
      date: new Date().toISOString().split('T')[0],
      outstanding: amount,
      rawOutstanding: rawVal,
      status: 'On Time',
      purpose: 'Home Purchase',
      emi: Math.round(rawVal / 100),
      paidEmis: 1,
      totalEmis: 120,
      amountPaid: Math.round(rawVal / 100),
      nextEmiDate: '05 Jul 2026',
      loanType: 'Home Loan',
      emiStartDate: '05 Jul 2026',
      emiEndDate: '05 Jun 2036',
      sanctionedDate: new Date().toISOString().split('T')[0],
      frequency: 'Monthly',
      loanAccountNo: `LNBA${id.replace(/[^\d]/g, '')}`,
      disbursedBy: 'Arjun Sharma'
    };
    setApprovedLoans([added, ...approvedLoans]);
    
    // Update stats
    setStats({
      ...stats,
      pending: Math.max(0, stats.pending - 1),
      loansApproved: stats.loansApproved + 1,
      revenue: stats.revenue + 25000
    });
    
    setSuccessToast(`🎉 Application ${id} for ${borrower} successfully approved and disbursed!`);
  };

  const handleRejectApplication = (id: string, borrower: string, amount: string) => {
    // Remove from pending
    setPendingApps(pendingApps.filter(a => a.id !== id));
    
    // Add to rejected
    const rawVal = parseInt(amount.replace(/[^\d]/g, '')) * 100000 || 1000000;
    const added = {
      id,
      borrower,
      phone: '+91 99887 77665',
      amount,
      rawAmount: rawVal,
      reason: 'Low CIBIL check bounds / Collateral document discrepancies',
      reasonType: 'Credit Risk',
      date: `${new Date().toISOString().split('T')[0]} 12:00 PM`,
      type: 'Manual',
      appliedOn: new Date().toISOString().split('T')[0],
      purpose: 'Home Purchase',
      property: 'Residential Property',
      loanType: 'Home Loan',
      lender: 'Loan Bridge Bank',
      assignedTo: 'Arjun Sharma',
      reapplicationAllowed: 'Yes',
      docsCount: 6
    };
    setRejectedLoans([added, ...rejectedLoans]);
    
    // Update stats
    setStats({
      ...stats,
      pending: Math.max(0, stats.pending - 1),
      loansRejected: stats.loansRejected + 1
    });
    
    setSuccessToast(`❌ Application ${id} for ${borrower} has been rejected.`);
  };

  const verifyBorrowerKyc = (id: string, name: string) => {
    setBorrowersQueue(borrowersQueue.map(b => b.id === id ? { ...b, kycStatus: 'Verified' } : b));
    setStats({ ...stats, borrowersVerified: stats.borrowersVerified + 1 });
    setSuccessToast(`KYC documents for borrower "${name}" successfully verified.`);
  };

  const verifyLender = (id: string, name: string) => {
    setLendersQueue(lendersQueue.map(l => l.id === id ? { ...l, status: 'Verified' } : l));
    setSuccessToast(`Lender license and credentials for "${name}" approved.`);
  };

  const verifyProperty = (id: string, title: string) => {
    setPropertiesQueue(propertiesQueue.map(p => p.id === id ? { ...p, status: 'Verified' } : p));
    setStats({ ...stats, propertiesVerified: stats.propertiesVerified + 1 });
    setSuccessToast(`Property Collateral "${title}" appraisal matching passed.`);
  };

  const verifyDocument = (id: string, type: string) => {
    setDocumentsQueue(documentsQueue.map(d => d.id === id ? { ...d, status: 'Verified' } : d));
    setSuccessToast(`Document "${type}" review check passed.`);
  };

  useEffect(() => {
    if (successToast) {
      const t = setTimeout(() => setSuccessToast(''), 4000);
      return () => clearTimeout(t);
    }
  }, [successToast]);

  const STATUS_LABELS: Record<string, { label: string; cls: string }> = {
    'property-verification': { label: 'Property Review', cls: 'badge-info' },
    'document-review': { label: 'Doc Review', cls: 'badge-warning' },
    'lender-review': { label: 'Lender Review', cls: 'badge-purple' },
  };

  const MONTHLY_APPS = [
    { month: 'Jul', approved: 220, rejected: 45, pending: 80 },
    { month: 'Aug', approved: 260, rejected: 52, pending: 95 },
    { month: 'Sep', approved: 240, rejected: 38, pending: 72 },
    { month: 'Oct', approved: 310, rejected: 62, pending: 110 },
    { month: 'Nov', approved: 285, rejected: 48, pending: 88 },
    { month: 'Dec', approved: 340, rejected: 55, pending: 120 },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        {/* Toast */}
        {successToast && (
          <div className="fixed bottom-6 right-6 z-50 glass-card bg-emerald-500/15 border border-emerald-500/30 p-4 rounded-2xl flex items-center gap-3 animate-slide-up shadow-2xl">
            <CheckSquare size={20} className="text-emerald-400" />
            <p className="text-xs font-semibold text-white">{successToast}</p>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-2">
          <div>
            <h1 className="text-2xl font-black text-white capitalize" style={{ fontFamily: 'Outfit' }}>
              {activeTab === 'dashboard' ? 'Admin Control Center' : `${activeTab.replace('-', ' ')}`}
            </h1>
            <p className="text-slate-500 text-xs mt-1">
              {activeTab === 'dashboard' && 'Verification & loan approval management'}
              {activeTab === 'borrower-verification' && 'Verify borrower KYC uploads and CIBIL status'}
              {activeTab === 'lender-verification' && 'Authorize licensing and onboarding credentials for lenders'}
              {activeTab === 'property-verification' && 'Approve collateral property locations and legal clearance status'}
              {activeTab === 'document-verification' && 'Perform formal checks on title deeds and tax documents'}
              {activeTab === 'applications' && 'Evaluate credit allocation and approve/reject applications'}
              {activeTab === 'approved-loans' && 'Records of successful dealer funding allocations'}
              {activeTab === 'rejected-loans' && 'Audit archives of flagged or auto-failed applications'}
              {activeTab === 'revenue' && 'Lender fee allocations and processing cuts log'}
              {activeTab === 'reports' && 'Export system logs and generate operations audits'}
              {activeTab === 'profile' && 'View your administrator account and credentials'}
              {activeTab === 'settings' && 'Manage your personal account notifications and security settings'}
            </p>
          </div>
          {activeTab === 'dashboard' && (
            <div className="flex gap-2">
              <button onClick={() => setSuccessToast('🔍 Filter dashboard settings active.')} className="btn-secondary text-sm px-4 py-2 flex items-center gap-1.5"><Filter size={14} />Filter</button>
              <button onClick={() => setSuccessToast('📊 Export queue queued for printing.')} className="btn-primary text-sm px-4 py-2 flex items-center gap-1.5">Export Queue</button>
            </div>
          )}
          {activeTab === 'reports' && (
            <button
              onClick={() => setSuccessToast("⚙ Reports settings loaded.")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-350 dark:border-slate-800 bg-white dark:bg-slate-905 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all cursor-pointer self-start sm:self-auto"
            >
              <Settings size={14} />
              <span>Report Settings</span>
            </button>
          )}
        </div>

        {/* ==================== 1. OVERVIEW TAB ==================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              {[
                { label: 'Pending Verification', value: stats.pending.toString(), icon: Clock, color: 'from-amber-500 to-orange-600', glow: 'rgba(245,158,11,0.3)' },
                { label: 'Borrowers Verified', value: stats.borrowersVerified.toLocaleString(), icon: Users, color: 'from-sky-500 to-blue-600', glow: 'rgba(14,165,233,0.3)' },
                { label: 'Properties Verified', value: stats.propertiesVerified.toLocaleString(), icon: Building2, color: 'from-emerald-500 to-teal-600', glow: 'rgba(16,185,129,0.3)' },
                { label: 'Loans Approved', value: stats.loansApproved.toLocaleString(), icon: CheckCircle, color: 'from-green-500 to-emerald-600', glow: 'rgba(34,197,94,0.3)' },
                { label: 'Loans Rejected', value: stats.loansRejected.toLocaleString(), icon: XCircle, color: 'from-red-500 to-rose-600', glow: 'rgba(239,68,68,0.3)' },
                { label: 'Revenue Generated', value: `₹${(stats.revenue / 100000).toFixed(0)}L`, icon: DollarSign, color: 'from-violet-500 to-purple-600', glow: 'rgba(139,92,246,0.3)' },
              ].map(({ label, value, icon: Icon, color, glow }) => (
                <div key={label} className="stat-card group">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center group-hover:scale-110 transition-all`} style={{ boxShadow: `0 0 15px ${glow}` }}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <div className="text-2xl font-black text-white mt-1" style={{ fontFamily: 'Outfit' }}>{value}</div>
                  <div className="text-[10px] text-slate-500">{label}</div>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-3 gap-5">
              <div className="glass-card p-5 lg:col-span-2">
                <h3 className="text-white font-bold mb-1">Application Processing Overview</h3>
                <p className="text-xs text-slate-500 mb-5">Monthly approvals, rejections, and pending</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={MONTHLY_APPS}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.08)" />
                    <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 12 }} />
                    <Bar dataKey="approved" name="Approved" fill="#10b981" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="rejected" name="Rejected" fill="#ef4444" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="pending" name="Pending" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Quick Actions */}
              <div className="glass-card p-5">
                <h3 className="text-white font-bold mb-4">Quick Verification Desks</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Review Applications', count: pendingApps.length, tab: 'applications', icon: FileText, color: 'text-amber-400' },
                    { label: 'Verify Borrowers', count: borrowersQueue.filter(b=>b.kycStatus === 'Pending Review').length, tab: 'borrower-verification', icon: Users, color: 'text-sky-400' },
                    { label: 'Verify Lenders', count: lendersQueue.filter(l=>l.status === 'Pending Review').length, tab: 'lender-verification', icon: Building2, color: 'text-emerald-400' },
                    { label: 'Verify Properties', count: propertiesQueue.filter(p=>p.status === 'Pending Review').length, tab: 'property-verification', icon: Home, color: 'text-violet-400' },
                    { label: 'Check Documents', count: documentsQueue.filter(d=>d.status === 'Pending Review').length, tab: 'document-verification', icon: ClipboardList, color: 'text-pink-400' },
                  ].map(({ label, count, tab, icon: Icon, color }) => (
                    <button
                      key={label}
                      onClick={() => router.push(`/admin/dashboard?tab=${tab}`)}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all text-left group"
                      style={{ border: '1px solid rgba(99,102,241,0.1)' }}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={16} className={color} />
                        <span className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors">{label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold text-white" style={{ background: 'rgba(99,102,241,0.3)' }}>{count}</span>
                        <ArrowUpRight size={13} className="text-slate-600 group-hover:text-indigo-400 transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pending Applications list preview */}
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-white font-bold">Pending Applications Quick Review</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Approve or reject applications instantly</p>
                </div>
                <button onClick={() => router.push('/admin/dashboard?tab=applications')} className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold">View All Queue <ArrowUpRight size={12} /></button>
              </div>
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Application ID</th>
                      <th>Borrower</th>
                      <th>Amount</th>
                      <th>Property</th>
                      <th>CIBIL</th>
                      <th>Risk Tier</th>
                      <th>Stage</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingApps.map((app) => (
                      <tr key={app.id}>
                        <td className="font-mono text-indigo-400 text-xs">{app.id}</td>
                        <td className="text-white font-medium">{app.borrower}</td>
                        <td className="font-semibold text-white">{app.amount}</td>
                        <td className="text-slate-400 text-xs">{app.property}</td>
                        <td>
                          <span className={`font-bold text-xs ${app.cibil >= 750 ? 'text-emerald-400' : 'text-sky-400'}`}>{app.cibil}</span>
                        </td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1.5 rounded-full" style={{ background: 'rgba(99,102,241,0.15)' }}>
                              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${app.aiScore}%` }} />
                            </div>
                            <span className="text-xs font-semibold text-white">{app.aiScore}</span>
                          </div>
                        </td>
                        <td><span className={STATUS_LABELS[app.status]?.cls || 'badge-gray'}>{STATUS_LABELS[app.status]?.label}</span></td>
                        <td>
                          <div className="flex gap-2">
                            <button onClick={() => handleApproveApplication(app.id, app.borrower, app.amount)} className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/25">Approve</button>
                            <button onClick={() => handleRejectApplication(app.id, app.borrower, app.amount)} className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/25">Reject</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 2. BORROWER VERIFICATION TAB ==================== */}
        {activeTab === 'borrower-verification' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Search, Filter, Export, Bulk Actions Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative search-container flex-1 max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by name, email, PAN, phone..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/30 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all font-semibold"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button 
                  onClick={() => setSuccessToast('🔍 Filter parameters panel toggled.')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Filter size={13} />
                  <span>Filter</span>
                </button>
                <button
                  onClick={() => setSuccessToast('📊 Downloading queue spreadsheet audit...')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={13} />
                  <span>Export</span>
                </button>
                <div className="relative inline-block text-left">
                  <button
                    onClick={() => setSuccessToast('⚙️ Bulk operations configurations opened.')}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.25)] cursor-pointer"
                  >
                    <span>Bulk Actions</span>
                    <ChevronDown size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <Users size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Total Queue</span>
                  <span className="text-white text-base font-black block mt-0.5">156</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Pending Review</span>
                  <span className="text-white text-base font-black block mt-0.5">68</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <XCircle size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Auto Rejected</span>
                  <span className="text-white text-base font-black block mt-0.5">23</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Verified</span>
                  <span className="text-white text-base font-black block mt-0.5">42</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3 col-span-2 md:col-span-1">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Avg. Review Time</span>
                  <span className="text-white text-base font-black block mt-0.5">18 mins</span>
                </div>
              </div>
            </div>

            {/* Split Screen Layout */}
            <div className="flex flex-col lg:flex-row gap-5 items-stretch">
              
              {/* Left Column: Table List */}
              <div className="flex-1 glass-card p-5 overflow-x-auto space-y-4">
                <table className="data-table min-w-full">
                  <thead>
                    <tr>
                      <th className="w-8">
                        <input type="checkbox" className="accent-indigo-500 rounded" />
                      </th>
                      <th>Borrower</th>
                      <th>Phone</th>
                      <th>Loan Amount</th>
                      <th>CIBIL Score</th>
                      <th>Documents</th>
                      <th>Status</th>
                      <th>Assigned To</th>
                      <th>Last Updated</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrowersQueue.map((b) => {
                      const isSelected = selectedBorrowerId === b.id;
                      const isExpanded = expandedRows.includes(b.id);
                      return (
                        <Fragment key={b.id}>
                          <tr 
                            key={b.id} 
                            onClick={() => setSelectedBorrowerId(b.id)}
                            className={`cursor-pointer transition-colors ${isSelected ? 'bg-indigo-600/5 border-l-2 border-l-indigo-500' : 'hover:bg-white/1'}`}
                          >
                            <td onClick={(e) => e.stopPropagation()}>
                              <input type="checkbox" className="accent-indigo-500 rounded" />
                            </td>
                            <td className="py-3">
                              <div>
                                <span className="text-white font-bold text-xs block">{b.name}</span>
                                <span className="text-[10px] text-slate-500 block">{b.email}</span>
                              </div>
                            </td>
                            <td className="text-slate-400 text-xs font-medium">{b.phone}</td>
                            <td className="text-white font-bold text-xs">
                              ₹{(b.loanAmount).toLocaleString('en-IN')}
                            </td>
                            <td>
                              <div className="flex items-center gap-1.5">
                                <span className="text-white text-xs font-mono font-bold">{b.cibil}</span>
                                <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md ${
                                  b.cibil >= 700 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                }`}>
                                  {b.cibil >= 700 ? 'Good' : 'Average'}
                                </span>
                              </div>
                            </td>
                            <td>
                              <div className="flex flex-col">
                                <div className="flex items-center gap-1">
                                  <span className={`w-1.5 h-1.5 rounded-full ${b.docsStatus === 'Complete' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                  <span className="text-slate-300 text-xs font-semibold">{b.docsStatus}</span>
                                </div>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); setSuccessToast(`📂 View document list for ${b.name}`); }}
                                  className="text-[9px] text-indigo-400 hover:underline text-left mt-0.5 font-bold"
                                >
                                  View Docs
                                </button>
                              </div>
                            </td>
                            <td>
                              <div>
                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-black inline-block ${
                                  b.kycStatus === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                  b.kycStatus === 'Auto-Rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                                  'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                }`}>
                                  {b.kycStatus}
                                </span>
                                {b.subtext && <span className="text-[9px] text-slate-500 block mt-0.5 font-medium">{b.subtext}</span>}
                              </div>
                            </td>
                            <td className="text-slate-405 dark:text-slate-400 text-xs font-semibold">{b.assignedTo}</td>
                            <td className="text-slate-500 text-xs font-medium">{b.lastUpdated}</td>
                            <td onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => setSelectedBorrowerId(b.id)}
                                  className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                                  title="View Quick Info"
                                >
                                  <Eye size={12} />
                                </button>
                                <button
                                  onClick={() => {
                                    setBorrowersQueue(borrowersQueue.map(item => item.id === b.id ? { ...item, kycStatus: 'Verified', subtext: '' } : item));
                                    setSuccessToast(`💚 KYC verified for ${b.name}`);
                                  }}
                                  className="p-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all cursor-pointer"
                                  title="Verify KYC"
                                >
                                  <Check size={12} />
                                </button>
                                <button
                                  onClick={() => {
                                    setBorrowersQueue(borrowersQueue.map(item => item.id === b.id ? { ...item, kycStatus: 'Auto-Rejected', subtext: 'Rejected' } : item));
                                    setSuccessToast(`❌ KYC rejected for ${b.name}`);
                                  }}
                                  className="p-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-600 hover:text-white transition-all cursor-pointer"
                                  title="Reject KYC"
                                >
                                  <X size={12} />
                                </button>
                                <button
                                  onClick={() => {
                                    if (expandedRows.includes(b.id)) {
                                      setExpandedRows(expandedRows.filter(id => id !== b.id));
                                    } else {
                                      setExpandedRows([...expandedRows, b.id]);
                                    }
                                  }}
                                  className="p-1 rounded border border-slate-800 text-slate-400 hover:bg-white/5 transition-all cursor-pointer"
                                >
                                  {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                </button>
                              </div>
                            </td>
                          </tr>

                          {/* Expanded Applicant Details Drawer */}
                          {isExpanded && (
                            <tr key={`${b.id}-details`} className="bg-slate-900/10">
                              <td colSpan={10} className="px-5 py-4 border-t border-slate-800/40">
                                <div className="p-5 rounded-2xl bg-[#080d1a]/80 border border-slate-800/60 grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
                                  
                                  {/* Col 1: Applicant Details */}
                                  <div className="space-y-3">
                                    <h5 className="text-white font-bold text-xs tracking-wide uppercase pb-1 border-b border-slate-850" style={{ fontFamily: 'Outfit' }}>Applicant Details</h5>
                                    <div className="space-y-2">
                                      <div>
                                        <span className="text-[10px] text-slate-500 block">Date of Birth</span>
                                        <span className="text-white text-xs font-semibold">{b.dob}</span>
                                      </div>
                                      <div>
                                        <span className="text-[10px] text-slate-500 block">Occupation</span>
                                        <span className="text-white text-xs font-semibold">{b.occupation}</span>
                                      </div>
                                      <div>
                                        <span className="text-[10px] text-slate-500 block">Monthly Income</span>
                                        <span className="text-white text-xs font-semibold">₹{b.income.toLocaleString()}</span>
                                      </div>
                                      <div>
                                        <span className="text-[10px] text-slate-500 block">Employment Type</span>
                                        <span className="text-white text-xs font-semibold">{b.employmentType}</span>
                                      </div>
                                      <div>
                                        <span className="text-[10px] text-slate-500 block">Applied On</span>
                                        <span className="text-white text-xs font-semibold">{b.appliedOn}</span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Col 2: Documents */}
                                  <div className="space-y-3">
                                    <h5 className="text-white font-bold text-xs tracking-wide uppercase pb-1 border-b border-slate-850" style={{ fontFamily: 'Outfit' }}>Documents</h5>
                                    <div className="space-y-2.5">
                                      <div className="flex items-center justify-between text-xs font-medium">
                                        <span className="text-slate-400">Aadhaar Card</span>
                                        <span className={`text-[10px] font-bold ${b.docs.aadhaar === 'Verified' ? 'text-emerald-400' : 'text-rose-450'}`}>{b.docs.aadhaar}</span>
                                      </div>
                                      <div className="flex items-center justify-between text-xs font-medium">
                                        <span className="text-slate-400">PAN Card</span>
                                        <span className={`text-[10px] font-bold ${b.docs.pan === 'Verified' ? 'text-emerald-400' : 'text-rose-450'}`}>{b.docs.pan}</span>
                                      </div>
                                      <div className="flex items-center justify-between text-xs font-medium">
                                        <span className="text-slate-400">Bank Statement</span>
                                        <span className={`text-[10px] font-bold ${b.docs.bank === 'Verified' ? 'text-emerald-400' : 'text-rose-400'}`}>{b.docs.bank}</span>
                                      </div>
                                      <div className="flex items-center justify-between text-xs font-medium">
                                        <span className="text-slate-400">Salary Slip</span>
                                        <span className={`text-[10px] font-bold ${b.docs.salary === 'Verified' ? 'text-emerald-400' : 'text-rose-400'}`}>{b.docs.salary}</span>
                                      </div>
                                      <button 
                                        onClick={() => setSuccessToast(`📦 Downloading all documents for ${b.name}`)}
                                        className="w-full mt-2 py-1.5 rounded-lg border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-650 text-indigo-400 hover:text-white transition-all text-[10px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                                      >
                                        <Download size={11} />
                                        <span>Download All</span>
                                      </button>
                                    </div>
                                  </div>

                                  {/* Col 3: Verification Notes */}
                                  <div className="space-y-3 flex flex-col justify-between">
                                    <div>
                                      <h5 className="text-white font-bold text-xs tracking-wide uppercase pb-1 border-b border-slate-850" style={{ fontFamily: 'Outfit' }}>Verification Notes</h5>
                                      <div className="p-3.5 rounded-xl bg-slate-900/30 border border-slate-850 mt-2 text-xs text-slate-300 italic leading-relaxed">
                                        "{b.note}"
                                        <span className="block text-[9px] text-slate-500 not-italic font-bold mt-2">— {b.noteAuthor} ({b.noteTime})</span>
                                      </div>
                                    </div>
                                    <button 
                                      onClick={() => setSuccessToast(`✍️ Opening Add Note console for ${b.name}`)}
                                      className="py-1.5 rounded-lg border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white transition-all text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                                    >
                                      <Plus size={11} />
                                      <span>Add Note</span>
                                    </button>
                                  </div>

                                  {/* Col 4: Verification History */}
                                  <div className="space-y-3">
                                    <h5 className="text-white font-bold text-xs tracking-wide uppercase pb-1 border-b border-slate-850" style={{ fontFamily: 'Outfit' }}>Verification History</h5>
                                    
                                    <div className="relative pl-4 space-y-3 before:absolute before:left-1 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-indigo-500/20">
                                      {b.history.map((hist, hidx) => (
                                        <div key={hidx} className="relative text-[10px]">
                                          <span className="absolute -left-[16px] top-1 w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)] block" />
                                          <span className="text-slate-550 dark:text-slate-500 block leading-none font-semibold">{hist.time}</span>
                                          <span className="text-slate-300 font-bold block mt-0.5">{hist.event}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>

                {/* Table Pagination */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-800/40 gap-4 text-left">
                  <span className="text-[10px] text-slate-550 dark:text-slate-400 font-semibold uppercase tracking-wider">
                    Showing 1 to 4 of 156 entries
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronLeft size={12} />
                    </button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-indigo-600 text-white shadow-md">1</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">2</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">3</button>
                    <span className="text-slate-650 text-xs px-1">...</span>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">16</button>
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-550 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronRight size={12} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-450 dark:text-slate-400 font-semibold">
                    <span>Rows per page</span>
                    <select className="bg-slate-900/40 border border-slate-800 rounded px-1.5 py-0.5 text-xs text-white">
                      <option>10</option>
                      <option>25</option>
                      <option>50</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Right Column: Quick Action Sidebar */}
              {selectedBorrowerId !== null && (
                (() => {
                  const activeB = borrowersQueue.find(b => b.id === selectedBorrowerId);
                  if (!activeB) return null;
                  return (
                    <div className="w-full lg:w-72 glass-card p-5 space-y-5 flex flex-col justify-between text-left animate-fade-in border-l border-indigo-500/10">
                      
                      <div className="space-y-4">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                          <div>
                            <h4 className="text-white font-black text-sm" style={{ fontFamily: 'Outfit' }}>{activeB.name}</h4>
                            <span className="text-[10px] text-slate-500 font-semibold">{activeB.email}</span>
                          </div>
                          <button 
                            onClick={() => setSelectedBorrowerId(null)}
                            className="p-1 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                          >
                            <X size={12} />
                          </button>
                        </div>

                        {/* Risk Level Badge */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-slate-400 font-semibold">Risk Level</span>
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {activeB.riskLevel}
                          </span>
                        </div>

                        {/* Parameters details */}
                        <div className="space-y-2 pt-1">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-slate-450 dark:text-slate-400 font-semibold">CIBIL Score</span>
                            <span className="text-white font-bold font-mono">{activeB.cibil}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-slate-455 dark:text-slate-400 font-semibold">Loan Amount</span>
                            <span className="text-white font-bold">₹{(activeB.loanAmount).toLocaleString('en-IN')}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-slate-450 dark:text-slate-400 font-semibold">Applied On</span>
                            <span className="text-white font-semibold">{activeB.appliedOn}</span>
                          </div>
                        </div>

                        {/* Documents Preview */}
                        <div className="space-y-2 pt-2 border-t border-slate-850">
                          <h5 className="text-white font-bold text-[10px] uppercase tracking-wider text-slate-500">Documents Preview</h5>
                          <div className="space-y-1.5">
                            {['Aadhaar Card', 'PAN Card', 'Bank Statement', 'Salary Slip'].map((docName, docIdx) => (
                              <div key={docIdx} className="flex items-center justify-between p-2 rounded-xl bg-slate-900/30 border border-slate-850 hover:bg-white/2 transition-colors">
                                <span className="text-slate-300 text-xs font-medium">{docName}</span>
                                <button
                                  onClick={() => setSuccessToast(`👁️ Launching lightbox preview for ${docName}`)}
                                  className="text-indigo-400 hover:text-indigo-300"
                                >
                                  <Eye size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Reject Reason input field */}
                        <div className="space-y-2 pt-2">
                          <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400">Reject Reason</label>
                          <textarea
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="State reason for manual rejection..."
                            className="w-full p-2.5 h-16 rounded-xl bg-slate-950/40 border border-slate-850 text-xs text-white placeholder-slate-650 focus:outline-none focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/30 transition-all resize-none"
                          />
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="space-y-2 pt-3 border-t border-slate-850">
                        <button
                          onClick={() => {
                            setBorrowersQueue(borrowersQueue.map(item => item.id === activeB.id ? { ...item, kycStatus: 'Verified', subtext: '' } : item));
                            setSuccessToast(`💚 KYC documents successfully verified for ${activeB.name}`);
                            setSelectedBorrowerId(null);
                          }}
                          className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Check size={14} />
                          <span>Verify KYC</span>
                        </button>
                        <button
                          onClick={() => {
                            setBorrowersQueue(borrowersQueue.map(item => item.id === activeB.id ? { ...item, kycStatus: 'Auto-Rejected', subtext: rejectReason || 'Rejected' } : item));
                            setSuccessToast(`❌ KYC documents rejected for ${activeB.name}`);
                            setRejectReason('');
                            setSelectedBorrowerId(null);
                          }}
                          className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(239,68,68,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <X size={14} />
                          <span>Reject</span>
                        </button>
                        <button
                          onClick={() => {
                            setSuccessToast(`🔄 Sent document re-upload request to ${activeB.name}`);
                          }}
                          className="w-full py-2 rounded-xl border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white text-xs font-bold transition-all cursor-pointer"
                        >
                          Request Re-upload
                        </button>
                      </div>

                    </div>
                  );
                })()
              )}

            </div>
          </div>
        )}

        {/* ==================== 3. LENDER VERIFICATION TAB ==================== */}
        {activeTab === 'lender-verification' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Search, Filter, Export, Bulk Actions Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative search-container flex-1 max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search lender by name, email, RBI code, PAN..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/30 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all font-semibold"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button 
                  onClick={() => setSuccessToast('🔍 Lender filter configuration opened.')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Filter size={13} />
                  <span>Filter</span>
                </button>
                <button
                  onClick={() => setSuccessToast('📊 Exporting lender logs...')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={13} />
                  <span>Export</span>
                </button>
                <div className="relative inline-block text-left">
                  <button
                    onClick={() => setSuccessToast('⚙️ Bulk Actions control console loaded.')}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.25)] cursor-pointer"
                  >
                    <span>Bulk Actions</span>
                    <ChevronDown size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Building2 size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Total Lenders</span>
                  <span className="text-white text-base font-black block mt-0.5">24</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Verified</span>
                  <span className="text-white text-base font-black block mt-0.5">14</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Pending Review</span>
                  <span className="text-white text-base font-black block mt-0.5">7</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <XCircle size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Rejected</span>
                  <span className="text-white text-base font-black block mt-0.5">3</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3 col-span-2 md:col-span-1">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-bold block tracking-wider">Avg. Review Time</span>
                  <span className="text-white text-base font-black block mt-0.5">1.6 hrs</span>
                </div>
              </div>
            </div>

            {/* Split Screen Layout */}
            <div className="flex flex-col lg:flex-row gap-5 items-stretch">
              
              {/* Left Column: Table List */}
              <div className="flex-1 glass-card p-5 overflow-x-auto space-y-4">
                <table className="data-table min-w-full">
                  <thead>
                    <tr>
                      <th className="w-8">
                        <input type="checkbox" className="accent-indigo-500 rounded" />
                      </th>
                      <th>Lender / Organization</th>
                      <th>Contact Email</th>
                      <th>RBI License Code</th>
                      <th>Compliance Score</th>
                      <th>Status</th>
                      <th>Assigned To</th>
                      <th>Last Updated</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lendersQueue.map((l) => {
                      const isSelected = selectedLenderId === l.id;
                      const isExpanded = expandedLenderRows.includes(l.id);
                      return (
                        <Fragment key={l.id}>
                          <tr 
                            onClick={() => setSelectedLenderId(l.id)}
                            className={`cursor-pointer transition-colors ${isSelected ? 'bg-indigo-600/5 border-l-2 border-l-indigo-500' : 'hover:bg-white/1'}`}
                          >
                            <td onClick={(e) => e.stopPropagation()}>
                              <input type="checkbox" className="accent-indigo-500 rounded" />
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                                  <Building2 size={13} />
                                </div>
                                <span className="text-white font-bold text-xs">{l.name}</span>
                              </div>
                            </td>
                            <td className="text-slate-400 text-xs font-semibold">{l.email}</td>
                            <td className="font-mono text-xs text-slate-300 font-semibold">{l.license}</td>
                            <td>
                              <div className="w-24">
                                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                                  <span>Score</span>
                                  <span className="font-bold text-white">{l.complianceScore}%</span>
                                </div>
                                <div className="w-full bg-slate-900/60 rounded-full h-1.5 overflow-hidden border border-slate-800">
                                  <div 
                                    className={`h-full rounded-full ${
                                      l.complianceScore >= 80 ? 'bg-emerald-500' :
                                      l.complianceScore >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                                    }`}
                                    style={{ width: `${l.complianceScore}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-black inline-block ${
                                l.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                l.status === 'Rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {l.status}
                              </span>
                            </td>
                            <td className="text-slate-400 text-xs font-semibold">{l.assignedTo}</td>
                            <td className="text-slate-500 text-xs font-medium">{l.lastUpdated}</td>
                            <td onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => setSelectedLenderId(l.id)}
                                  className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                                  title="View Quick Details"
                                >
                                  <Eye size={12} />
                                </button>
                                <button
                                  onClick={() => {
                                    setLendersQueue(lendersQueue.map(item => item.id === l.id ? { ...item, status: 'Verified' } : item));
                                    setSuccessToast(`💚 Lender license and credentials for "${l.name}" successfully approved.`);
                                  }}
                                  className="p-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-650 hover:text-white transition-all cursor-pointer"
                                  title="Approve Lender"
                                >
                                  <Check size={12} />
                                </button>
                                <button
                                  onClick={() => {
                                    setLendersQueue(lendersQueue.map(item => item.id === l.id ? { ...item, status: 'Rejected' } : item));
                                    setSuccessToast(`❌ Lender license for "${l.name}" has been rejected.`);
                                  }}
                                  className="p-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-600 hover:text-white transition-all cursor-pointer"
                                  title="Reject Lender"
                                >
                                  <X size={12} />
                                </button>
                                <button
                                  onClick={() => {
                                    if (expandedLenderRows.includes(l.id)) {
                                      setExpandedLenderRows(expandedLenderRows.filter(id => id !== l.id));
                                    } else {
                                      setExpandedLenderRows([...expandedLenderRows, l.id]);
                                    }
                                  }}
                                  className="p-1 rounded border border-slate-800 text-slate-400 hover:bg-white/5 transition-all cursor-pointer"
                                >
                                  {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                </button>
                              </div>
                            </td>
                          </tr>

                          {/* Expanded Details Drawer */}
                          {isExpanded && (
                            <tr className="bg-slate-900/10">
                              <td colSpan={9} className="px-5 py-4 border-t border-slate-800/40">
                                <div className="space-y-4">
                                  {/* Sub-tabs header */}
                                  <div className="flex items-center gap-4 border-b border-slate-800 pb-1">
                                    {['Overview', 'Documents', 'Verification Checklist', 'Timeline', 'Notes'].map((subTab) => (
                                      <button
                                        key={subTab}
                                        onClick={() => setExpandedLenderSubTab(subTab)}
                                        className={`text-[10px] font-bold pb-1.5 border-b-2 transition-all cursor-pointer ${
                                          expandedLenderSubTab === subTab
                                            ? 'border-indigo-500 text-indigo-400 font-extrabold'
                                            : 'border-transparent text-slate-500 hover:text-slate-300'
                                        }`}
                                      >
                                        {subTab}
                                      </button>
                                    ))}
                                  </div>

                                  {expandedLenderSubTab === 'Overview' && (
                                    <div className="p-4 rounded-xl bg-[#080d1a]/80 border border-slate-800/60 grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
                                      {/* Company Details */}
                                      <div className="space-y-2.5">
                                        <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Company Details</h6>
                                        <div className="space-y-1.5 text-[11px]">
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">Company Name</span>
                                            <span className="text-slate-200 font-semibold">{l.name} Ltd.</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">CIN Number</span>
                                            <span className="text-slate-200 font-semibold font-mono">{l.cin}</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">PAN / GST Number</span>
                                            <span className="text-slate-200 font-semibold font-mono">{l.pan} / {l.gst}</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">Website</span>
                                            <a href={`https://${l.website}`} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline font-semibold">{l.website}</a>
                                          </div>
                                        </div>
                                      </div>

                                      {/* License Details */}
                                      <div className="space-y-2.5">
                                        <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">License Details</h6>
                                        <div className="space-y-1.5 text-[11px]">
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">RBI License Code</span>
                                            <span className="text-slate-200 font-semibold font-mono">{l.license}</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">License Type</span>
                                            <span className="text-slate-200 font-semibold">NBFC - Non Deposit Accepting</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">Valid Tenure</span>
                                            <span className="text-slate-200 font-semibold">{l.validFrom} to {l.validTo}</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">License Status</span>
                                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 text-[9px] mt-0.5 inline-block">{l.licenseStatus}</span>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Verification Checklist */}
                                      <div className="space-y-2">
                                        <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Verification Checklist</h6>
                                        <div className="space-y-1">
                                          {[
                                            { label: 'RBI License Verified', status: 'Verified' },
                                            { label: 'GST Verified', status: 'Verified' },
                                            { label: 'CIN Verified', status: 'Verified' },
                                            { label: 'PAN Verified', status: 'Verified' },
                                            { label: 'Bank Account Verified', status: l.id === 'l2' ? 'Pending' : 'Verified' },
                                            { label: 'Address Verified', status: 'Verified' },
                                          ].map((checkItem, cidx) => (
                                            <div key={cidx} className="flex items-center justify-between text-[11px] py-0.5">
                                              <span className="text-slate-400">{checkItem.label}</span>
                                              <span className={`font-bold text-[10px] ${checkItem.status === 'Verified' ? 'text-emerald-400' : 'text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20'}`}>{checkItem.status}</span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>

                                      {/* Risk & Compliance */}
                                      <div className="space-y-3 flex flex-col justify-between">
                                        <div className="space-y-2">
                                          <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Risk & Compliance</h6>
                                          <div className="flex items-center justify-between text-[11px]">
                                            <span className="text-slate-400">Risk Level</span>
                                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black ${l.riskLevel === 'Low Risk' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>{l.riskLevel}</span>
                                          </div>
                                          {l.id === 'l2' && (
                                            <div>
                                              <span className="text-slate-550 block">Missing Documents</span>
                                              <div className="px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-450 text-[10px] font-bold mt-1 inline-block">⚠️ Bank Account Proof</div>
                                            </div>
                                          )}
                                        </div>

                                        <div className="p-2.5 rounded-xl bg-slate-900/30 border border-slate-850 text-[10px] text-slate-400">
                                          <span className="block font-bold text-slate-300">Reviewer Notes:</span>
                                          <span className="italic block mt-1">"{l.note}"</span>
                                          <span className="block text-[8px] text-slate-500 not-italic font-bold mt-1">— {l.noteAuthor} ({l.noteTime})</span>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                  {expandedLenderSubTab !== 'Overview' && (
                                    <div className="p-4 rounded-xl bg-[#080d1a]/80 border border-slate-800/60 text-center text-xs text-slate-500">
                                      Specific {expandedLenderSubTab} details checked against database index records.
                                    </div>
                                  )}

                                  {/* Action Buttons in drawer */}
                                  <div className="flex items-center gap-2 pt-2">
                                    <button
                                      onClick={() => {
                                        setLendersQueue(lendersQueue.map(item => item.id === l.id ? { ...item, status: 'Verified' } : item));
                                        setSuccessToast(`💚 Onboarded ${l.name}`);
                                      }}
                                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold transition-all shadow-md cursor-pointer flex items-center gap-1"
                                    >
                                      <Check size={12} />
                                      <span>Approve License</span>
                                    </button>
                                    <button
                                      onClick={() => {
                                        setLendersQueue(lendersQueue.map(item => item.id === l.id ? { ...item, status: 'Rejected' } : item));
                                        setSuccessToast(`❌ Rejected ${l.name}`);
                                      }}
                                      className="px-4 py-2 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-600 hover:text-white transition-all text-[10px] font-bold cursor-pointer"
                                    >
                                      Reject License
                                    </button>
                                    <button
                                      onClick={() => setSuccessToast(`📝 Launching notes panel for ${l.name}`)}
                                      className="px-4 py-2 rounded-xl border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white transition-all text-[10px] font-bold cursor-pointer"
                                    >
                                      Add Note
                                    </button>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>

                {/* Pagination */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-800/40 gap-4 text-left">
                  <span className="text-[10px] text-slate-550 dark:text-slate-400 font-semibold uppercase tracking-wider">
                    Showing 1 to {lendersQueue.length} of 24 lenders
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronLeft size={12} />
                    </button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-indigo-600 text-white shadow-md">1</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">2</button>
                    <span className="text-slate-650 text-xs px-1">...</span>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">5</button>
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-555 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronRight size={12} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-455 dark:text-slate-400 font-semibold">
                    <span>Rows per page</span>
                    <select className="bg-slate-900/40 border border-slate-800 rounded px-1.5 py-0.5 text-xs text-white">
                      <option>10</option>
                      <option>25</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Column: Quick Action Sidebar */}
              {selectedLenderId !== null && (
                (() => {
                  const activeL = lendersQueue.find(l => l.id === selectedLenderId);
                  if (!activeL) return null;
                  return (
                    <div className="w-full lg:w-72 glass-card p-5 space-y-5 flex flex-col justify-between text-left animate-fade-in border-l border-indigo-500/10">
                      
                      <div className="space-y-4">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 font-black text-xs flex items-center justify-center">
                              {activeL.name.substring(0, 3).toUpperCase()}
                            </div>
                            <div>
                              <h4 className="text-white font-black text-xs uppercase leading-none">{activeL.name}</h4>
                              <span className="text-[9px] text-slate-500 font-semibold font-mono block mt-1">{activeL.license}</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => setSelectedLenderId(null)}
                            className="p-1 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                          >
                            <X size={12} />
                          </button>
                        </div>

                        {/* Subtabs inside sidebar */}
                        <div className="flex items-center gap-3 border-b border-slate-850 pb-1">
                          {['Details', 'Documents', 'Timeline', 'Notes'].map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setLenderSidebarTab(tab)}
                              className={`text-[10px] font-bold pb-1 border-b-2 transition-all cursor-pointer ${
                                lenderSidebarTab === tab
                                  ? 'border-indigo-500 text-indigo-400'
                                  : 'border-transparent text-slate-500 hover:text-slate-300'
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>

                        {lenderSidebarTab === 'Details' && (
                          <div className="space-y-3 pt-1 text-[11px] leading-relaxed">
                            <div>
                              <span className="text-slate-550 dark:text-slate-500 block">Company Name</span>
                              <span className="text-white font-bold">{activeL.name} Ltd.</span>
                            </div>
                            <div>
                              <span className="text-slate-550 dark:text-slate-500 block">Email Address</span>
                              <span className="text-white font-bold">{activeL.email}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <span className="text-slate-550 dark:text-slate-500 block">Contact Person</span>
                                <span className="text-white font-bold">{activeL.contactPerson}</span>
                              </div>
                              <div>
                                <span className="text-slate-550 dark:text-slate-500 block">Mobile Number</span>
                                <span className="text-white font-semibold font-mono">{activeL.phone}</span>
                              </div>
                            </div>
                            <div>
                              <span className="text-slate-550 dark:text-slate-500 block">Registered Address</span>
                              <span className="text-white font-semibold block">{activeL.address}</span>
                            </div>
                            <div>
                              <span className="text-slate-550 dark:text-slate-500 block">Website Link</span>
                              <a href={`https://${activeL.website}`} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline font-bold">{activeL.website}</a>
                            </div>
                          </div>
                        )}

                        {lenderSidebarTab === 'Documents' && (
                          <div className="space-y-2 pt-1">
                            {[
                              'RBI License Certificate',
                              'GST Certificate',
                              'PAN Card',
                              'Certificate of Incorporation',
                              'Bank Account Proof'
                            ].map((docName, docIdx) => (
                              <div key={docIdx} className="flex items-center justify-between p-2 rounded-xl bg-slate-900/30 border border-slate-850 hover:bg-white/2 transition-colors">
                                <span className="text-slate-300 text-[10px] font-semibold truncate max-w-[120px]">{docName}</span>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    onClick={() => setSuccessToast(`👁️ View certificate: ${docName}`)}
                                    className="text-indigo-405 hover:text-indigo-300 text-[10px] font-bold"
                                  >
                                    View
                                  </button>
                                  <button
                                    onClick={() => setSuccessToast(`📥 Downloading: ${docName}`)}
                                    className="text-slate-550 hover:text-slate-300"
                                  >
                                    <Download size={11} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {lenderSidebarTab !== 'Details' && lenderSidebarTab !== 'Documents' && (
                          <div className="py-4 text-center text-[10px] text-slate-550">
                            No active logs recorded.
                          </div>
                        )}
                      </div>

                      {/* Action buttons */}
                      <div className="space-y-2 pt-3 border-t border-slate-850">
                        <button
                          onClick={() => {
                            setLendersQueue(lendersQueue.map(item => item.id === activeL.id ? { ...item, status: 'Verified' } : item));
                            setSuccessToast(`💚 Approved licensing and onboarding for "${activeL.name}"`);
                            setSelectedLenderId(null);
                          }}
                          className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Check size={14} />
                          <span>Approve License</span>
                        </button>
                        <button
                          onClick={() => {
                            setLendersQueue(lendersQueue.map(item => item.id === activeL.id ? { ...item, status: 'Rejected' } : item));
                            setSuccessToast(`❌ Rejected license for "${activeL.name}"`);
                            setSelectedLenderId(null);
                          }}
                          className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(239,68,68,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <X size={14} />
                          <span>Reject License</span>
                        </button>
                        <button
                          onClick={() => {
                            setSuccessToast(`👤 Assigning auditor for "${activeL.name}"`);
                          }}
                          className="w-full py-2 rounded-xl border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Users size={12} />
                          <span>Assign Reviewer</span>
                        </button>
                      </div>

                    </div>
                  );
                })()
              )}

            </div>
          </div>
        )}

        {/* ==================== 4. PROPERTY VERIFICATION TAB ==================== */}
        {activeTab === 'property-verification' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Search, Filter, Export, Bulk Actions Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative search-container flex-1 max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by property, owner, location, city..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/30 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all font-semibold"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button 
                  onClick={() => setSuccessToast('🔍 Property filter options opened.')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Filter size={13} />
                  <span>Filter</span>
                </button>
                <button
                  onClick={() => setSuccessToast('📊 Exporting property verification list...')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={13} />
                  <span>Export Queue</span>
                </button>
                <div className="relative inline-block text-left">
                  <button
                    onClick={() => setSuccessToast('⚙️ Bulk Actions control console loaded.')}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.25)] cursor-pointer"
                  >
                    <span>Bulk Actions</span>
                    <ChevronDown size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <Home size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Total Properties</span>
                  <span className="text-white text-base font-black block mt-0.5">36</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-555 dark:text-slate-500 uppercase font-bold block tracking-wider">Pending Review</span>
                  <span className="text-white text-base font-black block mt-0.5">18</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Verified</span>
                  <span className="text-white text-base font-black block mt-0.5">14</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-455 border border-rose-500/20">
                  <XCircle size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Rejected</span>
                  <span className="text-white text-base font-black block mt-0.5">4</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3 col-span-2 md:col-span-1">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Avg Verification Time</span>
                  <span className="text-white text-base font-black block mt-0.5">1.8 hrs</span>
                </div>
              </div>
            </div>

            {/* Split Screen Layout */}
            <div className="flex flex-col lg:flex-row gap-5 items-stretch">
              
              {/* Left Column: Table List */}
              <div className="flex-1 glass-card p-5 overflow-x-auto space-y-4">
                <table className="data-table min-w-full">
                  <thead>
                    <tr>
                      <th className="w-8">
                        <input type="checkbox" className="accent-indigo-500 rounded" />
                      </th>
                      <th>Collateral Asset</th>
                      <th>Declared Owner</th>
                      <th>Total Area</th>
                      <th>User Valuation</th>
                      <th>AI Estimated Valuation</th>
                      <th>Appraisal Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {propertiesQueue.map((p) => {
                      const isSelected = selectedPropertyId === p.id;
                      const isExpanded = expandedPropertyRows.includes(p.id);
                      return (
                        <Fragment key={p.id}>
                          <tr 
                            onClick={() => setSelectedPropertyId(p.id)}
                            className={`cursor-pointer transition-colors ${isSelected ? 'bg-indigo-600/5 border-l-2 border-l-indigo-500' : 'hover:bg-white/1'}`}
                          >
                            <td onClick={(e) => e.stopPropagation()}>
                              <input type="checkbox" className="accent-indigo-500 rounded" />
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                                  <Home size={13} />
                                </div>
                                <div>
                                  <span className="text-white font-bold text-xs block">{p.title}</span>
                                  <span className="text-[10px] text-slate-500 block font-semibold">{p.type}</span>
                                </div>
                              </div>
                            </td>
                            <td className="text-slate-300 text-xs font-semibold">{p.owner}</td>
                            <td className="text-slate-400 text-xs font-mono">{p.area}</td>
                            <td className="text-white font-bold text-xs">
                              ₹{(p.declared / 100000).toFixed(0)}L
                            </td>
                            <td>
                              <div className="flex items-center gap-1.5">
                                <span className="text-indigo-400 font-extrabold text-xs">₹{(p.aiVal / 100000).toFixed(1)}L</span>
                                <span className={`text-[9px] font-black px-1 py-0.2 rounded ${
                                  p.deviation < 0 ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20'
                                }`}>
                                  {p.deviation < 0 ? `↓ ${p.deviation}%` : `↑ +${p.deviation}%`}
                                </span>
                              </div>
                            </td>
                            <td>
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-black inline-block ${
                                p.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                p.status === 'Rejected' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {p.status}
                              </span>
                            </td>
                            <td onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => setSelectedPropertyId(p.id)}
                                  className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                                  title="View Quick Details"
                                >
                                  <Eye size={12} />
                                </button>
                                {p.status === 'Pending Review' ? (
                                  <button
                                    onClick={() => {
                                      setPropertiesQueue(propertiesQueue.map(item => item.id === p.id ? { ...item, status: 'Verified' } : item));
                                      setSuccessToast(`💚 Valuation and legal checks for "${p.title}" successfully confirmed.`);
                                    }}
                                    className="px-2 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold transition-all shadow-sm cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                ) : (
                                  <span className="text-emerald-400 text-[10px] font-bold flex items-center gap-0.5">
                                    <Check size={11} /> Verified
                                  </span>
                                )}
                                <button
                                  onClick={() => {
                                    if (expandedPropertyRows.includes(p.id)) {
                                      setExpandedPropertyRows(expandedPropertyRows.filter(id => id !== p.id));
                                    } else {
                                      setExpandedPropertyRows([...expandedPropertyRows, p.id]);
                                    }
                                  }}
                                  className="p-1 rounded border border-slate-800 text-slate-400 hover:bg-white/5 transition-all cursor-pointer"
                                >
                                  {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                </button>
                              </div>
                            </td>
                          </tr>

                          {/* Expanded Details Drawer */}
                          {isExpanded && (
                            <tr className="bg-slate-900/10">
                              <td colSpan={8} className="px-5 py-4 border-t border-slate-800/40">
                                <div className="space-y-4">
                                  {/* Sub-tabs header */}
                                  <div className="flex items-center gap-4 border-b border-slate-800 pb-1">
                                    {['Property Details', 'Documents', 'Legal Checks', 'Valuation Comparison', 'Verification History', 'Notes'].map((subTab) => (
                                      <button
                                        key={subTab}
                                        onClick={() => setExpandedPropertySubTab(subTab)}
                                        className={`text-[10px] font-bold pb-1.5 border-b-2 transition-all cursor-pointer ${
                                          expandedPropertySubTab === subTab
                                            ? 'border-indigo-500 text-indigo-400 font-extrabold'
                                            : 'border-transparent text-slate-500 hover:text-slate-300'
                                        }`}
                                      >
                                        {subTab}
                                      </button>
                                    ))}
                                  </div>

                                  {expandedPropertySubTab === 'Property Details' && (
                                    <div className="p-4 rounded-xl bg-[#080d1a]/80 border border-slate-800/60 grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
                                      {/* Basic Information */}
                                      <div className="space-y-2.5">
                                        <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Basic Information</h6>
                                        <div className="space-y-1.5 text-[11px]">
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">Property Type</span>
                                            <span className="text-slate-200 font-semibold">{p.type}</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">Property Sub Type</span>
                                            <span className="text-slate-200 font-semibold">{p.subType}</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">Location</span>
                                            <span className="text-slate-200 font-semibold">{p.location}</span>
                                          </div>
                                          <div>
                                            <span className="text-slate-550 dark:text-slate-500 block">BDA / BBMP No.</span>
                                            <span className="text-slate-200 font-semibold font-mono">{p.licenseNo}</span>
                                          </div>
                                          <div className="grid grid-cols-2 gap-2">
                                            <div>
                                              <span className="text-slate-550 dark:text-slate-500 block">Total Area</span>
                                              <span className="text-slate-200 font-semibold font-mono">{p.area}</span>
                                            </div>
                                            <div>
                                              <span className="text-slate-550 dark:text-slate-500 block">Carpet Area</span>
                                              <span className="text-slate-200 font-semibold font-mono">{p.carpetArea}</span>
                                            </div>
                                          </div>
                                          <div className="grid grid-cols-2 gap-2">
                                            <div>
                                              <span className="text-slate-550 dark:text-slate-500 block">Year Built</span>
                                              <span className="text-slate-200 font-semibold font-mono">{p.constructionYear}</span>
                                            </div>
                                            <div>
                                              <span className="text-slate-550 dark:text-slate-500 block">No. of Floors</span>
                                              <span className="text-slate-200 font-semibold font-mono">{p.floors}</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Owner Information & Underwriting Insights */}
                                      <div className="space-y-4">
                                        <div className="space-y-2.5">
                                          <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Owner Information</h6>
                                          <div className="space-y-1.5 text-[11px]">
                                            <div>
                                              <span className="text-slate-550 dark:text-slate-500 block">Declared Owner</span>
                                              <span className="text-slate-200 font-semibold">{p.owner}</span>
                                            </div>
                                            <div>
                                              <span className="text-slate-550 dark:text-slate-500 block">Co-Owner</span>
                                              <span className="text-slate-200 font-semibold">{p.coOwner}</span>
                                            </div>
                                            <div>
                                              <span className="text-slate-550 dark:text-slate-500 block">Owner Contact</span>
                                              <span className="text-slate-200 font-semibold font-mono">{p.contact}</span>
                                            </div>
                                          </div>
                                        </div>

                                        <div className="space-y-2.5">
                                          <div className="flex items-center gap-1.5 border-b border-slate-850 pb-1">
                                            <h6 className="text-white font-bold text-[10px] uppercase tracking-wider">Underwriting Insights</h6>
                                            <span className="bg-emerald-500/10 text-emerald-400 text-[8px] font-black px-1.5 py-0.2 rounded border border-emerald-500/20">{p.aiRisk}</span>
                                          </div>
                                          <div className="space-y-1.5 text-[11px] font-bold">
                                            <div className="flex items-center gap-1.5 text-slate-300">
                                              <span className="w-1 h-1 rounded-full bg-emerald-500" />
                                              <span>Location match verified</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-slate-300">
                                              <span className="w-1 h-1 rounded-full bg-emerald-500" />
                                              <span>Market trend: Stable</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-slate-300">
                                              <span className="w-1 h-1 rounded-full bg-emerald-500" />
                                              <span>Price deviation: {p.deviation}%</span>
                                            </div>
                                            <button 
                                              onClick={() => setSuccessToast(`🧠 AI eligibility assessment dashboard loaded for ${p.title}`)}
                                              className="mt-1 px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-650 hover:text-white transition-all text-[9px] font-bold cursor-pointer"
                                            >
                                              View AI Report
                                            </button>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Verification Checklist */}
                                      <div className="space-y-2.5">
                                        <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Verification Checklist</h6>
                                        <div className="space-y-1">
                                          {[
                                            { label: 'Location Verified', status: p.checklist.location },
                                            { label: 'Ownership Verified', status: p.checklist.ownership },
                                            { label: 'Legal Clear', status: p.checklist.legal },
                                            { label: 'Encumbrance Check', status: p.checklist.encumbrance },
                                            { label: 'Market Valuation', status: p.checklist.valuation },
                                            { label: 'Physical Visit', status: p.checklist.physical },
                                            { label: 'Final Approval', status: p.checklist.final }
                                          ].map((checkItem, cidx) => (
                                            <div key={cidx} className="flex items-center justify-between text-[11px] py-0.5">
                                              <span className="text-slate-400">{checkItem.label}</span>
                                              <span className={`font-bold text-[10px] ${
                                                checkItem.status === 'Verified' ? 'text-emerald-400' : 
                                                checkItem.status === 'Pending' ? 'text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20' :
                                                'text-slate-500'
                                              }`}>{checkItem.status}</span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>

                                      {/* Quick Actions & Notes */}
                                      <div className="space-y-3 flex flex-col justify-between">
                                        <div className="space-y-2">
                                          <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Auditor Review notes</h6>
                                          <div className="p-2.5 rounded-xl bg-slate-900/30 border border-slate-850 text-[10px] text-slate-400">
                                            <span className="italic block font-bold text-slate-300">"{p.note}"</span>
                                            <span className="block text-[8px] text-slate-500 not-italic font-bold mt-1.5">— {p.noteAuthor} ({p.noteTime})</span>
                                          </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-1.5">
                                          <button
                                            onClick={() => {
                                              setPropertiesQueue(propertiesQueue.map(item => item.id === p.id ? { ...item, status: 'Verified' } : item));
                                              setSuccessToast(`💚 Onboarded ${p.title}`);
                                            }}
                                            className="py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold transition-all shadow-md cursor-pointer text-center"
                                          >
                                            Confirm Valuation
                                          </button>
                                          <button
                                            onClick={() => {
                                              setPropertiesQueue(propertiesQueue.map(item => item.id === p.id ? { ...item, status: 'Rejected' } : item));
                                              setSuccessToast(`❌ Rejected ${p.title}`);
                                            }}
                                            className="py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold transition-all shadow-md cursor-pointer text-center"
                                          >
                                            Reject Property
                                          </button>
                                          <button
                                            onClick={() => setSuccessToast(`🔄 Sent physical recheck request for ${p.title}`)}
                                            className="py-1.5 rounded-lg border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white transition-all text-[9px] font-bold cursor-pointer text-center col-span-2"
                                          >
                                            Request Re-Inspection
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                  {expandedPropertySubTab !== 'Property Details' && (
                                    <div className="p-4 rounded-xl bg-[#080d1a]/80 border border-slate-800/60 text-center text-xs text-slate-500">
                                      Specific {expandedPropertySubTab} details and checks matched against registrar records.
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>

                {/* Pagination */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-800/40 gap-4 text-left">
                  <span className="text-[10px] text-slate-550 dark:text-slate-400 font-semibold uppercase tracking-wider">
                    Showing 1 to {propertiesQueue.length} of 36 entries
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronLeft size={12} />
                    </button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-indigo-600 text-white shadow-md">1</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">2</button>
                    <span className="text-slate-650 text-xs px-1">...</span>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">9</button>
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-555 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronRight size={12} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-455 dark:text-slate-400 font-semibold">
                    <span>Rows per page</span>
                    <select className="bg-slate-900/40 border border-slate-800 rounded px-1.5 py-0.5 text-xs text-white">
                      <option>10</option>
                      <option>25</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Column: Quick Action Sidebar */}
              {selectedPropertyId !== null && (
                (() => {
                  const activeP = propertiesQueue.find(p => p.id === selectedPropertyId);
                  if (!activeP) return null;
                  return (
                    <div className="w-full lg:w-72 glass-card p-5 space-y-5 flex flex-col justify-between text-left animate-fade-in border-l border-indigo-500/10">
                      
                      <div className="space-y-4">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                          <div>
                            <h4 className="text-white font-black text-xs uppercase leading-none">{activeP.title}</h4>
                            <span className={`px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 text-[8px] mt-1.5 inline-block`}>{activeP.status === 'Verified' ? 'Verified Asset' : 'Pending Verification'}</span>
                          </div>
                          <button 
                            onClick={() => setSelectedPropertyId(null)}
                            className="p-1 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                          >
                            <X size={12} />
                          </button>
                        </div>

                        {/* Property Summary Details */}
                        <div className="space-y-3 pt-1 text-[11px] leading-relaxed">
                          <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Property Summary</h6>
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-slate-550 dark:text-slate-500">Property ID</span>
                              <span className="text-white font-bold font-mono">PROP-2024-0032</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-555 dark:text-slate-500">Location</span>
                              <span className="text-white font-bold truncate max-w-[140px]" title={activeP.location}>{activeP.location}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-550 dark:text-slate-500">Total Area</span>
                              <span className="text-white font-bold font-mono">{activeP.area}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-550 dark:text-slate-500">User Valuation</span>
                              <span className="text-white font-bold font-mono">₹{(activeP.declared).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-550 dark:text-slate-500">Asset Valuation</span>
                              <span className="text-white font-bold font-mono">₹{(activeP.aiVal).toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-550 dark:text-slate-500">Deviation</span>
                              <span className={`font-black ${activeP.deviation < 0 ? 'text-rose-455' : 'text-emerald-450'}`}>{activeP.deviation}%</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-550 dark:text-slate-500">Status</span>
                              <span className={`font-bold ${activeP.status === 'Verified' ? 'text-emerald-400' : 'text-amber-400'}`}>{activeP.status}</span>
                            </div>
                            {activeP.status === 'Verified' && (
                              <>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Verified On</span>
                                  <span className="text-white font-medium">27 Jun 2026, 02:15 PM</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Verified By</span>
                                  <span className="text-white font-bold">Arjun Sharma</span>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Documents Section */}
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between border-b border-slate-850 pb-1">
                            <h6 className="text-white font-bold text-[10px] uppercase tracking-wider">Documents (5)</h6>
                          </div>
                          <div className="space-y-1.5 text-[10px]">
                            {[
                              'Sale Deed',
                              'Property Tax Receipt',
                              'Encumbrance Certificate',
                              'Site Photo',
                              'Floor Plan'
                            ].map((docName, docIdx) => (
                              <div key={docIdx} className="flex items-center justify-between p-2 rounded-xl bg-slate-900/30 border border-slate-850 hover:bg-white/2 transition-colors">
                                <span className="text-slate-300 font-semibold truncate max-w-[140px]">{docName}</span>
                                <button
                                  onClick={() => setSuccessToast(`👁️ Opening document viewer for ${docName}`)}
                                  className="text-indigo-405 hover:text-indigo-300 font-bold"
                                >
                                  View
                                </button>
                              </div>
                            ))}
                            <button
                              onClick={() => setSuccessToast('📦 Downloading all property files...')}
                              className="w-full mt-1.5 py-1.5 rounded-lg border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white transition-all font-bold text-center"
                            >
                              View All Documents
                            </button>
                          </div>
                        </div>

                        {/* Notes Section */}
                        <div className="space-y-2">
                          <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Notes</h6>
                          <div className="p-3 rounded-xl bg-slate-900/30 border border-slate-850 text-[10px] text-slate-400">
                            <span className="italic block">"{activeP.note}"</span>
                            <span className="block text-[8px] text-slate-550 not-italic font-bold mt-1.5">— {activeP.noteAuthor} ({activeP.noteTime})</span>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons (only show if not verified) */}
                      {activeP.status !== 'Verified' && (
                        <div className="space-y-2 pt-3 border-t border-slate-850">
                          <button
                            onClick={() => {
                              setPropertiesQueue(propertiesQueue.map(item => item.id === activeP.id ? { ...item, status: 'Verified' } : item));
                              setSuccessToast(`💚 Approved valuation for "${activeP.title}"`);
                              setSelectedPropertyId(null);
                            }}
                            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Check size={14} />
                            <span>Confirm Valuation</span>
                          </button>
                          <button
                            onClick={() => {
                              setPropertiesQueue(propertiesQueue.map(item => item.id === activeP.id ? { ...item, status: 'Rejected' } : item));
                              setSuccessToast(`❌ Rejected collateral property "${activeP.title}"`);
                              setSelectedPropertyId(null);
                            }}
                            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(239,68,68,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <X size={14} />
                            <span>Reject Property</span>
                          </button>
                          <button
                            onClick={() => {
                              setSuccessToast(`🔄 Requesting recheck visit for "${activeP.title}"`);
                            }}
                            className="w-full py-2 rounded-xl border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                          >
                            <span>Request Recheck</span>
                          </button>
                        </div>
                      )}

                    </div>
                  );
                })()
              )}

            </div>
          </div>
        )}

        {/* ==================== 5. DOCUMENT REVIEW TAB ==================== */}
        {activeTab === 'document-verification' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Search, Filter, Export, Bulk Actions Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative search-container flex-1 max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search document, borrower, code...             ⌘ K"
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/30 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all font-semibold"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button 
                  onClick={() => setSuccessToast('🔍 Document filter console opened.')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Filter size={13} />
                  <span>Filter</span>
                </button>
                <button
                  onClick={() => setSuccessToast('📊 Exporting document logs...')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={13} />
                  <span>Export</span>
                </button>
                <div className="relative inline-block text-left">
                  <button
                    onClick={() => setSuccessToast('⚙️ Bulk Actions control console loaded.')}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.25)] cursor-pointer"
                  >
                    <span>Bulk Actions</span>
                    <ChevronDown size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <FileText size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Total Documents</span>
                  <span className="text-white text-base font-black block mt-0.5">128</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-555 dark:text-slate-500 uppercase font-bold block tracking-wider">Pending Review</span>
                  <span className="text-white text-base font-black block mt-0.5">54</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Verified</span>
                  <span className="text-white text-base font-black block mt-0.5">62</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-455 border border-rose-500/20">
                  <XCircle size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Auto-Rejected</span>
                  <span className="text-white text-base font-black block mt-0.5">8</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3 col-span-2 md:col-span-1">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Avg. Review Time</span>
                  <span className="text-white text-base font-black block mt-0.5">24 mins</span>
                </div>
              </div>
            </div>

            {/* Split Screen Layout */}
            <div className="flex flex-col lg:flex-row gap-5 items-stretch">
              
              {/* Left Column: Table List */}
              <div className="flex-1 glass-card p-5 overflow-x-auto space-y-4">
                <table className="data-table min-w-full">
                  <thead>
                    <tr>
                      <th className="w-8">
                        <input type="checkbox" className="accent-indigo-500 rounded" />
                      </th>
                      <th>Document Title</th>
                      <th>Declared Borrower</th>
                      <th>Code</th>
                      <th>Uploaded</th>
                      <th>Status</th>
                      <th>Assigned To</th>
                      <th>Quality</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documentsQueue.map((d) => {
                      const isSelected = selectedDocumentId === d.id;
                      const isExpanded = expandedDocumentRows.includes(d.id);
                      return (
                        <Fragment key={d.id}>
                          <tr 
                            onClick={() => setSelectedDocumentId(d.id)}
                            className={`cursor-pointer transition-colors ${isSelected ? 'bg-indigo-600/5 border-l-2 border-l-indigo-500' : 'hover:bg-white/1'}`}
                          >
                            <td onClick={(e) => e.stopPropagation()}>
                              <input 
                                type="checkbox" 
                                checked={isSelected}
                                onChange={() => setSelectedDocumentId(d.id)}
                                className="accent-indigo-500 rounded" 
                              />
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                                  <FileText size={13} />
                                </div>
                                <div>
                                  <span className="text-white font-bold text-xs block">{d.type}</span>
                                </div>
                              </div>
                            </td>
                            <td className="text-slate-300 text-xs font-semibold">{d.owner}</td>
                            <td className="text-slate-400 text-xs font-mono">{d.docRef}</td>
                            <td className="text-slate-500 text-xs">{d.date}</td>
                            <td>
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-black inline-block ${
                                d.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                d.status === 'Auto-Rejected' ? 'bg-rose-500/10 text-rose-455 border border-rose-500/20' :
                                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {d.status}
                              </span>
                            </td>
                            <td className="text-slate-350 text-xs font-bold">{d.assignedTo}</td>
                            <td>
                              <div className="flex items-center gap-1.5">
                                <span className={`w-1.5 h-1.5 rounded-full ${
                                  d.quality >= 80 ? 'bg-emerald-500' : 'bg-rose-500'
                                }`} />
                                <span className="text-slate-300 font-bold text-xs font-mono">{d.quality}%</span>
                              </div>
                            </td>
                            <td onClick={(e) => e.stopPropagation()}>
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => setSelectedDocumentId(d.id)}
                                  className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                                  title="View Document Details"
                                >
                                  <Eye size={12} />
                                </button>
                                {d.status === 'Pending Review' ? (
                                  <button
                                    onClick={() => {
                                      setDocumentsQueue(documentsQueue.map(item => item.id === d.id ? { ...item, status: 'Verified' } : item));
                                      setSuccessToast(`💚 Document verification for "${d.type}" confirmed.`);
                                    }}
                                    className="p-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all cursor-pointer"
                                    title="Approve Document"
                                  >
                                    <Check size={12} />
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => setSuccessToast(`📥 Downloading document for ${d.owner}`)}
                                    className="p-1 rounded border border-slate-800 text-slate-400 hover:bg-white/5 transition-all cursor-pointer"
                                    title="Download File"
                                  >
                                    <Download size={12} />
                                  </button>
                                )}
                                <button
                                  onClick={() => {
                                    if (expandedDocumentRows.includes(d.id)) {
                                      setExpandedDocumentRows(expandedDocumentRows.filter(id => id !== d.id));
                                    } else {
                                      setExpandedDocumentRows([...expandedDocumentRows, d.id]);
                                    }
                                  }}
                                  className="p-1 rounded border border-slate-800 text-slate-400 hover:bg-white/5 transition-all cursor-pointer"
                                >
                                  {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                </button>
                              </div>
                            </td>
                          </tr>

                          {/* Expanded Details Drawer */}
                          {isExpanded && (
                            <tr className="bg-slate-900/10">
                              <td colSpan={9} className="px-5 py-4 border-t border-slate-800/40">
                                <div className="space-y-4">
                                  {/* Sub-tabs header */}
                                  <div className="flex items-center gap-4 border-b border-slate-800 pb-1">
                                    {['Document Details', 'OCR Data', 'Comparison', 'Checklist', 'History', 'Notes'].map((subTab) => (
                                      <button
                                        key={subTab}
                                        onClick={() => setExpandedDocumentSubTab(subTab)}
                                        className={`text-[10px] font-bold pb-1.5 border-b-2 transition-all cursor-pointer ${
                                          expandedDocumentSubTab === subTab
                                            ? 'border-indigo-500 text-indigo-400 font-extrabold'
                                            : 'border-transparent text-slate-500 hover:text-slate-300'
                                        }`}
                                      >
                                        {subTab}
                                      </button>
                                    ))}
                                  </div>

                                  {expandedDocumentSubTab === 'Document Details' && (
                                    <div className="p-4 rounded-xl bg-[#080d1a]/80 border border-slate-800/60 grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
                                      {/* Document Info */}
                                      <div className="space-y-2.5">
                                        <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Document Info</h6>
                                        <div className="space-y-1.5 text-[11px]">
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Document Type:</span>
                                            <span className="text-slate-200 font-semibold">{d.docType}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Certificate Code:</span>
                                            <span className="text-slate-200 font-semibold font-mono">{d.docRef}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Uploaded On:</span>
                                            <span className="text-slate-200 font-semibold">{d.uploadedOn}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">File Name:</span>
                                            <span className="text-indigo-400 font-semibold truncate max-w-[120px]">{d.fileName}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">File Size:</span>
                                            <span className="text-slate-200 font-semibold font-mono">{d.fileSize}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span className="text-slate-500">Uploaded By:</span>
                                            <span className="text-slate-200 font-semibold">{d.owner}</span>
                                          </div>
                                        </div>
                                      </div>

                                      {/* AI Analysis */}
                                      <div className="space-y-3.5">
                                        <div className="flex items-center justify-between border-b border-slate-850 pb-1">
                                          <h6 className="text-white font-bold text-[10px] uppercase tracking-wider">AI Analysis</h6>
                                          <span className={`text-[8px] font-black px-1.5 py-0.2 rounded border ${
                                            d.aiConfidence >= 80 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-455 border-rose-500/20'
                                          }`}>
                                            {d.aiConfidence >= 80 ? 'Genuine Document' : 'Tampering Risk'}
                                          </span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                          {/* Circular Gauge */}
                                          <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-full h-full transform -rotate-90">
                                              <circle cx="24" cy="24" r="20" className="stroke-slate-800" strokeWidth="3.5" fill="transparent" />
                                              <circle 
                                                cx="24" 
                                                cy="24" 
                                                r="20" 
                                                className={d.aiConfidence >= 80 ? 'stroke-emerald-500' : 'stroke-rose-500'} 
                                                strokeWidth="3.5" 
                                                fill="transparent"
                                                strokeDasharray={125.6} 
                                                strokeDashoffset={125.6 - (125.6 * d.aiConfidence) / 100} 
                                              />
                                            </svg>
                                            <span className="absolute text-[10px] font-black text-white">{d.aiConfidence}%</span>
                                          </div>
                                          <div className="space-y-1 text-[11px] font-bold">
                                            <div className="flex items-center gap-1 text-slate-300">
                                              <span className={`w-1.5 h-1.5 rounded-full ${d.aiConfidence >= 80 ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                              <span>Not a duplicate</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-slate-300">
                                              <span className={`w-1.5 h-1.5 rounded-full ${d.aiConfidence >= 80 ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                              <span>No edits detected</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-slate-300">
                                              <span className={`w-1.5 h-1.5 rounded-full ${d.aiConfidence >= 80 ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                              <span>Clear & readable</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Verification Checklist */}
                                      <div className="space-y-2.5">
                                        <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Verification Checklist</h6>
                                        <div className="space-y-1">
                                          {[
                                            { label: 'Image Quality', status: d.checklist.quality },
                                            { label: 'Document Validity', status: d.checklist.validity },
                                            { label: 'OCR Matched', status: d.checklist.ocr },
                                            { label: 'Signature Verified', status: d.checklist.signature },
                                            { label: 'Not Expired', status: d.checklist.notExpired }
                                          ].map((checkItem, cidx) => (
                                            <div key={cidx} className="flex items-center justify-between text-[11px] py-0.5">
                                              <span className="text-slate-400">{checkItem.label}</span>
                                              <span className={`font-bold text-[10px] ${
                                                checkItem.status === 'Good' || checkItem.status === 'Valid' || checkItem.status === 'Matched' || checkItem.status === 'Verified' ? 'text-emerald-400' : 
                                                checkItem.status === 'Pending' ? 'text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20' :
                                                'text-rose-400 bg-rose-500/10 px-1.5 py-0.2 rounded border border-rose-500/20'
                                              }`}>{checkItem.status}</span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>

                                      {/* Quick Actions & Notes */}
                                      <div className="space-y-3 flex flex-col justify-between">
                                        <div className="space-y-2">
                                          <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Auditor Review notes</h6>
                                          <div className="p-2.5 rounded-xl bg-slate-900/30 border border-slate-850 text-[10px] text-slate-400">
                                            <span className="italic block font-bold text-slate-300">"{d.note}"</span>
                                            <span className="block text-[8px] text-slate-500 not-italic font-bold mt-1.5">— {d.noteAuthor} ({d.noteTime})</span>
                                          </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-1.5">
                                          <button
                                            onClick={() => {
                                              setDocumentsQueue(documentsQueue.map(item => item.id === d.id ? { ...item, status: 'Verified' } : item));
                                              setSuccessToast(`💚 Onboarded document for ${d.owner}`);
                                            }}
                                            className="py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold transition-all shadow-md cursor-pointer text-center"
                                          >
                                            Approve Document
                                          </button>
                                          <button
                                            onClick={() => {
                                              setDocumentsQueue(documentsQueue.map(item => item.id === d.id ? { ...item, status: 'Auto-Rejected' } : item));
                                              setSuccessToast(`❌ Rejected document for ${d.owner}`);
                                            }}
                                            className="py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold transition-all shadow-md cursor-pointer text-center"
                                          >
                                            Reject Document
                                          </button>
                                          <button
                                            onClick={() => setSuccessToast(`🔄 Sent re-upload request for ${d.type}`)}
                                            className="py-1.5 rounded-lg border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white transition-all text-[9px] font-bold cursor-pointer text-center col-span-2"
                                          >
                                            Request Re-upload
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                  {expandedDocumentSubTab !== 'Document Details' && (
                                    <div className="p-4 rounded-xl bg-[#080d1a]/80 border border-slate-800/60 text-center text-xs text-slate-500">
                                      Specific {expandedDocumentSubTab} logs and security verification details indexed.
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>

                {/* Pagination */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-800/40 gap-4 text-left">
                  <span className="text-[10px] text-slate-550 dark:text-slate-400 font-semibold uppercase tracking-wider">
                    Showing 1 to 10 of 128 documents
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronLeft size={12} />
                    </button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-indigo-600 text-white shadow-md">1</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">2</button>
                    <span className="text-slate-650 text-xs px-1">...</span>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">13</button>
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-555 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronRight size={12} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-455 dark:text-slate-400 font-semibold">
                    <span>Rows per page</span>
                    <select className="bg-slate-900/40 border border-slate-800 rounded px-1.5 py-0.5 text-xs text-white">
                      <option>10</option>
                      <option>25</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Column: Quick Action Sidebar */}
              {selectedDocumentId !== null && (
                (() => {
                  const activeD = documentsQueue.find(d => d.id === selectedDocumentId);
                  if (!activeD) return null;
                  return (
                    <div className="w-full lg:w-72 glass-card p-5 space-y-5 flex flex-col justify-between text-left animate-fade-in border-l border-indigo-500/10">
                      
                      <div className="space-y-4">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                          <div>
                            <h4 className="text-white font-black text-xs uppercase leading-none">{activeD.type}</h4>
                            <span className={`px-1.5 py-0.5 rounded text-[8px] mt-1.5 inline-block font-bold border ${
                              activeD.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                              activeD.status === 'Auto-Rejected' ? 'bg-rose-500/10 text-rose-405 border-rose-500/20' :
                              'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            }`}>{activeD.status}</span>
                          </div>
                          <button 
                            onClick={() => setSelectedDocumentId(null)}
                            className="p-1 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                          >
                            <X size={12} />
                          </button>
                        </div>

                        {/* Subtabs for Sidebar */}
                        <div className="flex items-center gap-3 border-b border-slate-800 pb-1">
                          {['Preview', 'Details', 'Activity'].map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setDocumentSidebarTab(tab)}
                              className={`text-[10px] font-bold pb-1 border-b-2 transition-all cursor-pointer ${
                                documentSidebarTab === tab
                                  ? 'border-indigo-500 text-indigo-400 font-extrabold'
                                  : 'border-transparent text-slate-500 hover:text-slate-350'
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>

                        {documentSidebarTab === 'Preview' && (
                          <div className="space-y-4">
                            {/* Realistic CSS Identity Card Preview */}
                            {activeD.docType === 'PAN Card' ? (
                              <div className="relative w-full h-40 rounded-xl bg-gradient-to-br from-[#0c5957] to-[#128a86] border border-teal-500/30 overflow-hidden shadow-2xl p-3 text-[9px] text-white select-none flex flex-col justify-between">
                                {/* Guilloche Pattern Watermark background */}
                                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-300 via-teal-900 to-black pointer-events-none" />
                                
                                {/* Emblem Watermark in the middle */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-white/10 rounded-full flex items-center justify-center font-bold text-white/5 pointer-events-none text-xs">
                                  GOVT
                                </div>

                                {/* Top Header */}
                                <div className="flex items-start justify-between border-b border-white/20 pb-1.5 z-10">
                                  <div className="text-left font-medium leading-tight">
                                    <div className="text-[7px]">आयकर विभाग</div>
                                    <div className="text-[7px] uppercase font-bold tracking-tighter">Income Tax Department</div>
                                  </div>
                                  <div className="text-center font-bold flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-yellow-405/20 border border-yellow-400/40 flex items-center justify-center text-[7px] text-yellow-350 font-black">
                                      🇮🇳
                                    </div>
                                  </div>
                                  <div className="text-right font-medium leading-tight">
                                    <div className="text-[7px]">भारत सरकार</div>
                                    <div className="text-[7px] uppercase font-bold tracking-tighter">Govt. of India</div>
                                  </div>
                                </div>

                                {/* Card Details Row */}
                                <div className="grid grid-cols-3 gap-2 py-1.5 z-10 flex-1">
                                  {/* Left Column: Details */}
                                  <div className="col-span-2 space-y-1 text-left">
                                    <div>
                                      <span className="text-[6px] text-teal-200 block font-semibold leading-none">नाम / Name</span>
                                      <span className="font-extrabold uppercase text-[9px] block font-mono">{activeD.owner}</span>
                                    </div>
                                    <div>
                                      <span className="text-[6px] text-teal-200 block font-semibold leading-none">पिता का नाम / Father's Name</span>
                                      <span className="font-extrabold uppercase text-[9px] block font-mono">{activeD.fathersName}</span>
                                    </div>
                                    <div>
                                      <span className="text-[6px] text-teal-200 block font-semibold leading-none">जन्म तिथि / Date of Birth</span>
                                      <span className="font-extrabold text-[9px] block font-mono">{activeD.dob}</span>
                                    </div>
                                  </div>

                                  {/* Right Column: Photo & Barcode */}
                                  <div className="flex flex-col items-center justify-between">
                                    {/* Photo Placeholder */}
                                    <div className="w-10 h-12 rounded bg-slate-900/60 border border-teal-500/20 overflow-hidden flex items-center justify-center text-slate-500">
                                      <User size={16} />
                                    </div>
                                    {/* Cursive Signature */}
                                    <div className="w-12 text-center text-[8px] italic font-serif text-teal-100 border-t border-teal-200/20 pt-0.5 mt-1 truncate">
                                      {activeD.owner}
                                    </div>
                                  </div>
                                </div>

                                {/* Card Bottom Row */}
                                <div className="flex items-center justify-between border-t border-white/20 pt-1.5 z-10">
                                  <div>
                                    <span className="text-[6px] text-teal-200 block font-semibold leading-none">स्थायी खाता संख्या / Permanent Account Number</span>
                                    <span className="text-xs font-black font-mono tracking-widest text-yellow-300">{activeD.panNo}</span>
                                  </div>
                                  {/* Miniature QR code layout */}
                                  <div className="w-6 h-6 bg-slate-900 border border-teal-500/40 rounded flex flex-wrap p-0.5 gap-0.2">
                                    {[...Array(9)].map((_, i) => (
                                      <div key={i} className={`w-1.5 h-1.5 rounded-sm ${i % 3 === 0 || i % 4 === 1 ? 'bg-white' : 'bg-transparent'}`} />
                                    ))}
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="w-full h-40 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center text-center p-4">
                                <FileText size={24} className="text-slate-600 mb-2" />
                                <span className="text-[10px] text-slate-400 font-bold">{activeD.fileName}</span>
                                <span className="text-[9px] text-slate-600 font-mono mt-0.5">{activeD.fileSize}</span>
                                <button 
                                  onClick={() => setSuccessToast(`📥 Downloading document for ${activeD.owner}`)}
                                  className="mt-3 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all text-[9px] font-bold cursor-pointer"
                                >
                                  Download File
                                </button>
                              </div>
                            )}

                            {/* Document Information summary list */}
                            <div className="space-y-3 pt-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Document Information</h6>
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">PAN Number</span>
                                  <span className="text-white font-bold font-mono">{activeD.panNo}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">Name</span>
                                  <span className="text-white font-bold">{activeD.owner}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">Father's Name</span>
                                  <span className="text-white font-bold">{activeD.fathersName}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">DOB</span>
                                  <span className="text-white font-bold font-mono">{activeD.dob}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">Issue Date</span>
                                  <span className="text-white font-bold font-mono">{activeD.issueDate}</span>
                                </div>
                              </div>
                            </div>

                            {/* Reviewer inputs section */}
                            {activeD.status !== 'Verified' && (
                              <div className="space-y-3 pt-2 border-t border-slate-850 text-left">
                                <h6 className="text-white font-bold text-[10px] uppercase tracking-wider">Reviewer Section</h6>
                                
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Reject Reason (If any)</label>
                                  <select className="w-full bg-slate-900/60 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500">
                                    <option>Select reason</option>
                                    <option>Image Blurry / Low Quality</option>
                                    <option>OCR Name Mismatch</option>
                                    <option>Document Expired</option>
                                    <option>Fake / Tampered File</option>
                                  </select>
                                </div>

                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Reviewer Notes</label>
                                  <textarea 
                                    placeholder="Add your notes here..." 
                                    rows={2}
                                    className="w-full bg-slate-900/60 border border-slate-800 rounded-lg p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {documentSidebarTab !== 'Preview' && (
                          <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850 text-center text-xs text-slate-550 min-h-[200px] flex items-center justify-center">
                            Specific {documentSidebarTab} details are loaded from indexing logs.
                          </div>
                        )}
                      </div>

                      {/* Footer Action buttons (only show if not verified) */}
                      {activeD.status !== 'Verified' && (
                        <div className="space-y-2 pt-3 border-t border-slate-850">
                          <button
                            onClick={() => {
                              setDocumentsQueue(documentsQueue.map(item => item.id === activeD.id ? { ...item, status: 'Verified' } : item));
                              setSuccessToast(`💚 Approved document for "${activeD.owner}"`);
                              setSelectedDocumentId(null);
                            }}
                            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(99,102,241,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Check size={14} />
                            <span>Approve Document</span>
                          </button>
                          <button
                            onClick={() => {
                              setDocumentsQueue(documentsQueue.map(item => item.id === activeD.id ? { ...item, status: 'Auto-Rejected' } : item));
                              setSuccessToast(`❌ Rejected document for "${activeD.owner}"`);
                              setSelectedDocumentId(null);
                            }}
                            className="w-full py-1.5 rounded-lg border border-slate-850 hover:bg-white/5 text-slate-400 hover:text-white text-xs font-bold transition-all cursor-pointer text-center"
                          >
                            Cancel
                          </button>
                        </div>
                      )}

                    </div>
                  );
                })()
              )}

            </div>
          </div>
        )}

        {/* ==================== 6. APPLICATIONS REVIEW TAB ==================== */}
        {activeTab === 'applications' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Search, Filter, Export, Bulk Actions Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative search-container flex-1 max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by name, application ID, city..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/30 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all font-semibold"
                />
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button 
                  onClick={() => setSuccessToast('🔍 Applications filters opened.')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Filter size={13} />
                  <span>Filter</span>
                </button>
                <button
                  onClick={() => setSuccessToast('📊 Exporting credit applications list...')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={13} />
                  <span>Export</span>
                </button>
                <div className="relative inline-block text-left">
                  <button
                    onClick={() => setSuccessToast('⚙️ Bulk Actions control console loaded.')}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.25)] cursor-pointer"
                  >
                    <span>Bulk Actions</span>
                    <ChevronDown size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <FileText size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Total Applications</span>
                  <span className="text-white text-base font-black block mt-0.5">128</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-555 dark:text-slate-500 uppercase font-bold block tracking-wider">Pending Review</span>
                  <span className="text-white text-base font-black block mt-0.5">54</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckSquare size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Ready to Approve</span>
                  <span className="text-white text-base font-black block mt-0.5">42</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-455 border border-rose-500/20">
                  <XCircle size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Rejected</span>
                  <span className="text-white text-base font-black block mt-0.5">8</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/20 border border-slate-800/80 flex items-center gap-3 col-span-2 md:col-span-1">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-550 dark:text-slate-500 uppercase font-bold block tracking-wider">Avg. Processing Time</span>
                  <span className="text-white text-base font-black block mt-0.5">24 mins</span>
                </div>
              </div>
            </div>

            {/* Split Screen Layout */}
            <div className="flex flex-col lg:flex-row gap-5 items-stretch">
              
              {/* Left Column: Table List */}
              <div className="flex-1 glass-card p-5 overflow-x-auto space-y-4">
                <table className="data-table min-w-full">
                  <thead>
                    <tr>
                      <th className="w-8">
                        <input type="checkbox" className="accent-indigo-500 rounded" />
                      </th>
                      <th>
                        <div className="flex items-center gap-1">
                          <span>ID</span>
                          <span className="text-[9px] text-slate-500">▲</span>
                        </div>
                      </th>
                      <th>Borrower</th>
                      <th>Income</th>
                      <th>Requested Loan</th>
                      <th>CIBIL Score</th>
                      <th>Risk Tier</th>
                      <th>Status</th>
                      <th>Assigned To</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingApps.map((app) => {
                      const isSelected = selectedApplicationId === app.id;
                      return (
                        <tr 
                          key={app.id}
                          onClick={() => setSelectedApplicationId(app.id)}
                          className={`cursor-pointer transition-colors ${isSelected ? 'bg-indigo-600/5 border-l-2 border-l-indigo-500' : 'hover:bg-white/1'}`}
                        >
                          <td onClick={(e) => e.stopPropagation()}>
                            <input 
                              type="checkbox" 
                              checked={isSelected}
                              onChange={() => setSelectedApplicationId(app.id)}
                              className="accent-indigo-500 rounded" 
                            />
                          </td>
                          <td className="font-mono text-indigo-400 text-xs font-semibold py-3">{app.id}</td>
                          <td>
                            <div>
                              <span className="text-white font-bold text-xs block">{app.borrower}</span>
                              <span className="text-[10px] text-slate-500 block font-semibold">{app.email}</span>
                              <span className="text-[9px] text-slate-555 block font-mono font-medium">{app.phone}</span>
                            </div>
                          </td>
                          <td className="text-slate-300 text-xs font-semibold">₹12 Lakh/yr</td>
                          <td className="text-white font-bold text-xs font-mono">{app.amount}</td>
                          <td className="text-slate-350 text-xs font-bold font-mono">{app.cibil}</td>
                          <td>
                            <span className={`text-xs font-bold ${
                              app.aiScore >= 80 ? 'text-emerald-400' : 
                              app.aiScore >= 60 ? 'text-emerald-450' :
                              'text-amber-400'
                            }`}>
                              {app.aiScore}% Safe
                            </span>
                          </td>
                          <td>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black inline-block ${
                              app.status === 'Ready to Approve' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                              'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            }`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="text-slate-350 text-xs font-bold">{app.assignedTo}</td>
                          <td onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setSelectedApplicationId(app.id)}
                                className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                                title="Evaluate Application"
                              >
                                <Eye size={12} />
                              </button>
                              <button
                                onClick={() => {
                                  if (expandedPropertyRows.includes(app.id)) {
                                    setExpandedPropertyRows(expandedPropertyRows.filter(id => id !== app.id));
                                  } else {
                                    setExpandedPropertyRows([...expandedPropertyRows, app.id]);
                                  }
                                }}
                                className="p-1 rounded border border-slate-800 text-slate-400 hover:bg-white/5 transition-all cursor-pointer"
                              >
                                <ChevronDown size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {pendingApps.length === 0 && (
                      <tr>
                        <td colSpan={10} className="text-center py-6 text-slate-500 text-xs">No pending review applications left. Verification complete.</td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {/* Pagination */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-800/40 gap-4 text-left">
                  <span className="text-[10px] text-slate-550 dark:text-slate-400 font-semibold uppercase tracking-wider">
                    Showing 1 to {pendingApps.length} of 128 applications
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronLeft size={12} />
                    </button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-indigo-600 text-white shadow-md">1</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">2</button>
                    <span className="text-slate-650 text-xs px-1">...</span>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">16</button>
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-555 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronRight size={12} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-455 dark:text-slate-400 font-semibold">
                    <span>Rows per page</span>
                    <select className="bg-slate-900/40 border border-slate-800 rounded px-1.5 py-0.5 text-xs text-white">
                      <option>10</option>
                      <option>25</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Column: Quick Action Sidebar */}
              {selectedApplicationId !== null && (
                (() => {
                  const activeApp = pendingApps.find(app => app.id === selectedApplicationId);
                  if (!activeApp) return null;
                  return (
                    <div className="w-full lg:w-80 glass-card p-5 space-y-5 flex flex-col justify-between text-left animate-fade-in border-l border-indigo-500/10">
                      
                      <div className="space-y-4">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 font-black text-xs">
                              {activeApp.borrower[0]}
                            </div>
                            <div>
                              <h4 className="text-white font-black text-xs uppercase leading-none">{activeApp.borrower}</h4>
                              <span className="text-slate-500 text-[9px] font-mono block mt-1 leading-none">{activeApp.id}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20 text-[8px]">{activeApp.status}</span>
                            <button 
                              onClick={() => setSelectedApplicationId(null)}
                              className="p-1 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        </div>

                        {/* Sidebar Tabs */}
                        <div className="flex items-center gap-3 border-b border-slate-800 pb-1">
                          {['Summary', 'Documents (8)', 'Timeline', 'Notes'].map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setApplicationSidebarTab(tab)}
                              className={`text-[10px] font-bold pb-1.5 border-b-2 transition-all cursor-pointer ${
                                applicationSidebarTab === tab
                                  ? 'border-indigo-500 text-indigo-400 font-extrabold'
                                  : 'border-transparent text-slate-500 hover:text-slate-355'
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>

                        {applicationSidebarTab === 'Summary' && (
                          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                            {/* Grid 1: Applicant & Loan Details */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Applicant & Loan Details</h6>
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Loan Amount</span>
                                  <span className="text-white font-bold font-mono">₹{activeApp.rawAmount.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Interest Rate</span>
                                  <span className="text-white font-bold font-mono">{activeApp.rate} (Fixed)</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Tenure</span>
                                  <span className="text-white font-semibold">{activeApp.term}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">EMI (Est.)</span>
                                  <span className="text-white font-bold font-mono">₹{activeApp.emi.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Purpose</span>
                                  <span className="text-white font-semibold">{activeApp.purpose}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Property</span>
                                  <span className="text-indigo-405 font-bold truncate max-w-[140px]" title={activeApp.property}>{activeApp.property}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Application Date</span>
                                  <span className="text-white font-medium">{activeApp.date}</span>
                                </div>
                              </div>
                            </div>

                            {/* Grid 2: Underwriting Recommendation with circular gauge */}
                            <div className="p-3.5 rounded-xl bg-slate-900/35 border border-slate-850 space-y-3">
                              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-white">Underwriting Recommendation</span>
                                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 text-[8px] font-black">✓ Approve</span>
                              </div>
                              <div className="flex items-center gap-4">
                                {/* Large Confidence Circular Gauge */}
                                <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                                  <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="28" cy="28" r="23" className="stroke-slate-800" strokeWidth="3.5" fill="transparent" />
                                    <circle 
                                      cx="28" 
                                      cy="28" 
                                      r="23" 
                                      className="stroke-emerald-500" 
                                      strokeWidth="3.5" 
                                      fill="transparent"
                                      strokeDasharray={144.4} 
                                      strokeDashoffset={144.4 - (144.4 * activeApp.aiScore) / 100} 
                                    />
                                  </svg>
                                  <div className="absolute text-center">
                                    <span className="text-[10px] font-black text-white block leading-none">{activeApp.aiScore}%</span>
                                    <span className="text-[6px] text-slate-550 block leading-none font-bold uppercase mt-0.5">Confidence</span>
                                  </div>
                                </div>
                                <div className="space-y-1 text-[10px] font-bold">
                                  <div className="flex items-center gap-1 text-slate-350">
                                    <span className="text-emerald-400">✓</span>
                                    <span>Good CIBIL Score</span>
                                  </div>
                                  <div className="flex items-center gap-1 text-slate-355">
                                    <span className="text-emerald-400">✓</span>
                                    <span>Stable Income</span>
                                  </div>
                                  <div className="flex items-center gap-1 text-slate-355">
                                    <span className="text-emerald-400">✓</span>
                                    <span>Low Existing Commitment</span>
                                  </div>
                                  <div className="flex items-center gap-1 text-slate-355">
                                    <span className="text-emerald-400">✓</span>
                                    <span>Verified Property</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Grid 3: Income Summary */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Income Summary</h6>
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Monthly Income</span>
                                  <span className="text-white font-semibold font-mono">₹{activeApp.monthlyIncome.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-555 dark:text-slate-500">Other Income</span>
                                  <span className="text-white font-semibold font-mono">₹{activeApp.otherIncome.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex items-center justify-between font-bold border-t border-slate-850 pt-1">
                                  <span className="text-white">Total Income</span>
                                  <span className="text-white font-mono">₹{(activeApp.monthlyIncome + activeApp.otherIncome).toLocaleString('en-IN')}</span>
                                </div>
                                <div className="space-y-1 pt-1">
                                  <div className="flex items-center justify-between text-[10px]">
                                    <span className="text-slate-550 dark:text-slate-500 font-bold">FOIR (EMI / Income)</span>
                                    <span className="text-emerald-450 font-black font-mono">{activeApp.foir}%</span>
                                  </div>
                                  <div className="w-full h-1.5 rounded-full bg-slate-900/60 border border-slate-850 overflow-hidden">
                                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${activeApp.foir}%` }} />
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Grid 4: Existing Obligations */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Existing Obligations</h6>
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-555 dark:text-slate-500">Existing Loans</span>
                                  <span className="text-white font-semibold font-mono">₹{activeApp.existingLoans.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-555 dark:text-slate-500">Monthly EMI</span>
                                  <span className="text-white font-semibold font-mono">₹{activeApp.monthlyEmi.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="space-y-1 pt-1">
                                  <div className="flex items-center justify-between text-[10px]">
                                    <span className="text-slate-550 dark:text-slate-500 font-bold">Credit Card Usage</span>
                                    <span className="text-amber-455 font-black font-mono">{activeApp.creditCardUsage}%</span>
                                  </div>
                                  <div className="w-full h-1.5 rounded-full bg-slate-900/60 border border-slate-850 overflow-hidden">
                                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${activeApp.creditCardUsage}%` }} />
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Grid 5: Eligibility summary cards */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Eligibility</h6>
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Max Eligible Loan</span>
                                  <span className="text-emerald-400 font-extrabold font-mono">₹{activeApp.maxEligible.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Loan to Income</span>
                                  <span className="text-white font-bold font-mono">{activeApp.loanToIncome}x</span>
                                </div>
                                <div className="pt-1.5">
                                  <div className="w-full py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-450 font-black text-center text-[10px]">
                                    Eligible For Loan
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Grid 6: Verification status */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Verification Status</h6>
                              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                                <div className="p-1.5 rounded bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 font-bold flex items-center gap-1">
                                  <span>✓ Borrower</span>
                                </div>
                                <div className="p-1.5 rounded bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 font-bold flex items-center gap-1">
                                  <span>✓ Property</span>
                                </div>
                                <div className="p-1.5 rounded bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 font-bold flex items-center gap-1 col-span-2">
                                  <span>✓ Documents Verified</span>
                                </div>
                              </div>
                            </div>

                            {/* Grid 7: Quick Review action buttons */}
                            <div className="space-y-2 pt-2 border-t border-slate-850">
                              <div className="grid grid-cols-2 gap-1.5">
                                <button
                                  onClick={() => {
                                    handleApproveApplication(activeApp.id, activeApp.borrower, activeApp.amount);
                                    setSelectedApplicationId(null);
                                  }}
                                  className="py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold transition-all shadow-md cursor-pointer flex items-center justify-center gap-1"
                                >
                                  <span>✓ Approve Application</span>
                                </button>
                                <button
                                  onClick={() => {
                                    handleRejectApplication(activeApp.id, activeApp.borrower, activeApp.amount);
                                    setSelectedApplicationId(null);
                                  }}
                                  className="py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold transition-all shadow-md cursor-pointer flex items-center justify-center gap-1"
                                >
                                  <span>✗ Reject Application</span>
                                </button>
                              </div>
                              <div className="grid grid-cols-2 gap-1.5">
                                <button
                                  onClick={() => setSuccessToast(`📨 Forwarding application ${activeApp.id} for director sign-off`)}
                                  className="py-1.5 rounded-lg border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white transition-all text-[9px] font-bold cursor-pointer text-center"
                                >
                                  Send for Further Review
                                </button>
                                <button
                                  onClick={() => setSuccessToast(`❓ Requested clarification questionnaire from ${activeApp.borrower}`)}
                                  className="py-1.5 rounded-lg border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white transition-all text-[9px] font-bold cursor-pointer text-center"
                                >
                                  Request More Info
                                </button>
                              </div>
                            </div>

                            {/* Reviewer notes box */}
                            <div className="space-y-1.5 pt-2 border-t border-slate-850">
                              <label className="text-[9px] font-bold text-slate-550 dark:text-slate-500 uppercase tracking-wider">Reviewer Notes</label>
                              <textarea 
                                placeholder="Add your notes here..." 
                                rows={2}
                                className="w-full bg-slate-900/60 border border-slate-800 rounded-lg p-2 text-xs text-white placeholder-slate-650 focus:outline-none focus:border-indigo-500 resize-none"
                              />
                            </div>
                          </div>
                        )}

                        {applicationSidebarTab !== 'Summary' && (
                          <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850 text-center text-xs text-slate-550 min-h-[200px] flex items-center justify-center">
                            Specific {applicationSidebarTab} audit trails are loaded from indexing logs.
                          </div>
                        )}
                      </div>

                      {/* Footer Action buttons */}
                      <div className="space-y-2 pt-3 border-t border-slate-850">
                        <button
                          onClick={() => {
                            handleApproveApplication(activeApp.id, activeApp.borrower, activeApp.amount);
                            setSelectedApplicationId(null);
                          }}
                          className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-[0_0_12px_rgba(99,102,241,0.3)] cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Check size={14} />
                          <span>Approve Application</span>
                        </button>
                        <button
                          onClick={() => setSelectedApplicationId(null)}
                          className="w-full py-1.5 rounded-lg border border-slate-850 hover:bg-white/5 text-slate-400 hover:text-white text-xs font-bold transition-all cursor-pointer text-center"
                        >
                          Cancel
                        </button>
                      </div>

                    </div>
                  );
                })()
              )}

            </div>
          </div>
        )}

        {/* ==================== 7. APPROVED LOANS ARCHIVE TAB ==================== */}
        {activeTab === 'approved-loans' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Header Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-white font-bold text-base">Approved & Disbursed Portfolio</h3>
                <p className="text-xs text-slate-500">Records of successful dealer funding allocations</p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setSuccessToast('📊 Exporting approved portfolio ledger...')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-350 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={13} />
                  <span>Export</span>
                </button>
                <button 
                  onClick={() => setSuccessToast('🔍 Filter dashboard options active.')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-350 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Filter size={13} />
                  <span>Filter</span>
                </button>
                <div className="relative inline-block text-left">
                  <button
                    onClick={() => setSuccessToast('⚙️ Bulk operations configurations opened.')}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.25)] cursor-pointer"
                  >
                    <span>Bulk Actions</span>
                    <ChevronDown size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 dark:text-blue-400 border border-blue-500/20">
                    <FileText size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Total Approved Loans</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">128</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
                  <span>▲ +12 this month</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 border border-emerald-500/20">
                    <DollarSign size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Total Disbursed</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">₹45.68 Cr</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
                  <span>▲ +8.4% vs last month</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-505 dark:text-purple-400 border border-purple-500/20">
                    <TrendingUp size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Avg Interest Rate</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">10.25%</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
                  <span>▼ -0.15% vs last month</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-500 dark:text-orange-400 border border-orange-500/20">
                    <Clock size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Avg Tenure</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">92 Months</span>
                  </div>
                </div>
                <div className="text-[9px] text-slate-500 dark:text-slate-400 font-bold mt-2 flex items-center gap-1">
                  <span>Stable tenure span</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-550 dark:text-indigo-400 border border-indigo-500/20">
                    <CheckSquare size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">On Time Payments</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">92%</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
                  <span>▲ +5% vs last month</span>
                </div>
              </div>
            </div>

            {/* Advanced Filters Block */}
            <div className="p-4 rounded-2xl glass-card flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 flex-wrap flex-1">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Search by</label>
                  <select className="bg-white dark:bg-slate-905 border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500">
                    <option>All</option>
                    <option>Borrower Name</option>
                    <option>Loan Ref</option>
                    <option>Phone</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Loan Type</label>
                  <select className="bg-white dark:bg-slate-905 border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500">
                    <option>All</option>
                    <option>Home Loan</option>
                    <option>Business Loan</option>
                    <option>Commercial Loan</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Payment Status</label>
                  <select className="bg-white dark:bg-slate-905 border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500">
                    <option>All</option>
                    <option>On Time</option>
                    <option>Due Soon</option>
                    <option>Overdue</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Disbursed This Month</label>
                  <select className="bg-white dark:bg-slate-905 border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500">
                    <option>All</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 sm:pt-0">
                <button
                  onClick={() => setSuccessToast('⚙️ Advanced Filters expanded.')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-350 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Settings size={13} />
                  <span>More Filters</span>
                </button>
                <button 
                  onClick={() => setSuccessToast('🧹 Filters reset completed.')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Split Screen Panel */}
            <div className="flex flex-col lg:flex-row gap-5 items-stretch">
              
              {/* Left Column: Table List */}
              <div className="flex-1 glass-card p-5 overflow-x-auto space-y-4">
                <table className="data-table min-w-full">
                  <thead>
                    <tr>
                      <th className="w-8">
                        <input type="checkbox" className="accent-indigo-500 rounded" />
                      </th>
                      <th>
                        <div className="flex items-center gap-1">
                          <span>LOAN REF</span>
                          <span className="text-[9px] text-slate-500">▲</span>
                        </div>
                      </th>
                      <th>BORROWER</th>
                      <th>LOAN AMOUNT</th>
                      <th>INTEREST RATE</th>
                      <th>TENURE</th>
                      <th>DISBURSED ON</th>
                      <th>OUTSTANDING</th>
                      <th>PAYMENT STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {approvedLoans.map((l) => {
                      const isSelected = selectedApprovedLoanId === l.id;
                      return (
                        <tr
                          key={l.id}
                          onClick={() => setSelectedApprovedLoanId(l.id)}
                          className={`cursor-pointer transition-colors ${isSelected ? 'bg-indigo-600/5 border-l-2 border-l-indigo-500' : 'hover:bg-white/1'}`}
                        >
                          <td onClick={(e) => e.stopPropagation()}>
                            <input 
                              type="checkbox" 
                              checked={isSelected}
                              onChange={() => setSelectedApprovedLoanId(l.id)}
                              className="accent-indigo-500 rounded" 
                            />
                          </td>
                          <td className="font-mono text-indigo-400 text-xs font-semibold py-3 flex items-center gap-1">
                            <span>▶</span>
                            <span>{l.id}</span>
                          </td>
                          <td>
                            <div>
                              <span className="text-white font-bold text-xs block">{l.borrower}</span>
                              <span className="text-[9px] text-slate-550 font-mono block mt-0.5">{l.phone}</span>
                            </div>
                          </td>
                          <td className="text-white font-bold text-xs font-mono">{l.amount}</td>
                          <td className="text-slate-350 text-xs font-bold font-mono">{l.rate}</td>
                          <td className="text-slate-300 text-xs font-semibold">{l.term}</td>
                          <td className="text-slate-400 text-xs font-medium">{l.date}</td>
                          <td className="text-white font-bold text-xs font-mono">{l.outstanding}</td>
                          <td>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black inline-block ${
                              l.status === 'On Time' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                              'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            }`}>
                              {l.status}
                            </span>
                          </td>
                          <td onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setSelectedApprovedLoanId(l.id)}
                                className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                                title="View Loan Details"
                              >
                                <Eye size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Pagination */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-800/40 gap-4 text-left">
                  <span className="text-[10px] text-slate-550 dark:text-slate-400 font-semibold uppercase tracking-wider">
                    Showing 1 to {approvedLoans.length} of 128 loans
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronLeft size={12} />
                    </button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-indigo-600 text-white shadow-md">1</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">2</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">3</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">4</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">5</button>
                    <span className="text-slate-655 text-xs px-1">...</span>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">26</button>
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-550 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronRight size={12} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-455 dark:text-slate-400 font-semibold">
                    <span>Rows per page</span>
                    <select className="bg-slate-900/40 border border-slate-800 rounded px-1.5 py-0.5 text-xs text-white">
                      <option>10</option>
                      <option>25</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Column: Loan Details Action Sidebar */}
              {selectedApprovedLoanId !== null && (
                (() => {
                  const activeLoan = approvedLoans.find(l => l.id === selectedApprovedLoanId);
                  if (!activeLoan) return null;
                  return (
                    <div className="w-full lg:w-80 glass-card p-5 space-y-5 flex flex-col justify-between text-left animate-fade-in border-l border-indigo-500/10">
                      <div className="space-y-4">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-black text-xs">
                              {activeLoan.borrower[0]}
                            </div>
                            <div>
                              <h4 className="text-white font-black text-xs uppercase leading-none">{activeLoan.borrower}</h4>
                              <span className="text-slate-500 text-[9px] font-mono block mt-1 leading-none">{activeLoan.id}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-1.5 py-0.5 rounded font-bold text-[8px] ${
                              activeLoan.status === 'On Time' ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20' :
                              'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            }`}>{activeLoan.status}</span>
                            <button 
                              onClick={() => setSelectedApprovedLoanId(null)}
                              className="p-1 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        </div>

                        {/* Sidebar Tabs */}
                        <div className="flex items-center gap-3 border-b border-slate-800 pb-1">
                          {['Overview', 'Documents', 'Timeline', 'Notes'].map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setApprovedLoanSidebarTab(tab)}
                              className={`text-[10px] font-bold pb-1.5 border-b-2 transition-all cursor-pointer ${
                                approvedLoanSidebarTab === tab
                                  ? 'border-indigo-500 text-indigo-400 font-extrabold'
                                  : 'border-transparent text-slate-500 hover:text-slate-350'
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>

                        {approvedLoanSidebarTab === 'Overview' && (
                          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                            {/* Grid 1: Amount & Rate summary row */}
                            <div className="grid grid-cols-3 gap-2 text-left">
                              <div className="p-2 rounded-xl bg-slate-900/30 border border-slate-850">
                                <span className="text-[8px] text-slate-550 dark:text-slate-500 block uppercase font-bold">Loan Amount</span>
                                <span className="text-white text-xs font-black block mt-0.5 font-mono">{activeLoan.amount}</span>
                              </div>
                              <div className="p-2 rounded-xl bg-slate-900/30 border border-slate-850">
                                <span className="text-[8px] text-slate-550 dark:text-slate-500 block uppercase font-bold">Disbursed On</span>
                                <span className="text-white text-xs font-black block mt-0.5 font-mono">{activeLoan.date}</span>
                              </div>
                              <div className="p-2 rounded-xl bg-slate-900/30 border border-slate-850">
                                <span className="text-[8px] text-slate-550 dark:text-slate-500 block uppercase font-bold">Interest Rate</span>
                                <span className="text-indigo-400 text-xs font-black block mt-0.5 font-mono">{activeLoan.rate}</span>
                              </div>
                            </div>

                            {/* Tenure, EMI, Purpose row */}
                            <div className="grid grid-cols-3 gap-2 text-left">
                              <div className="p-2 rounded-xl bg-slate-900/30 border border-slate-850">
                                <span className="text-[8px] text-slate-550 dark:text-slate-500 block uppercase font-bold">Tenure</span>
                                <span className="text-white text-xs font-semibold block mt-0.5">{activeLoan.term}s</span>
                              </div>
                              <div className="p-2 rounded-xl bg-slate-900/30 border border-slate-850">
                                <span className="text-[8px] text-slate-550 dark:text-slate-500 block uppercase font-bold">EMI (Monthly)</span>
                                <span className="text-white text-xs font-black block mt-0.5 font-mono">₹{activeLoan.emi.toLocaleString('en-IN')}</span>
                              </div>
                              <div className="p-2 rounded-xl bg-slate-900/30 border border-slate-850">
                                <span className="text-[8px] text-slate-555 dark:text-slate-500 block uppercase font-bold">Purpose</span>
                                <span className="text-white text-xs font-semibold block mt-0.5 truncate" title={activeLoan.purpose}>{activeLoan.purpose}</span>
                              </div>
                            </div>

                            {/* Circular gauge section */}
                            <div className="p-3.5 rounded-xl bg-slate-900/35 border border-slate-850 space-y-3">
                              <span className="text-[9px] font-bold uppercase tracking-wider text-white block">Repayment Overview</span>
                              <div className="flex items-center gap-4">
                                <div className="relative w-20 h-20 flex items-center justify-center flex-shrink-0">
                                  <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="40" cy="40" r="33" className="stroke-slate-800" strokeWidth="4.5" fill="transparent" />
                                    <circle 
                                      cx="40" 
                                      cy="40" 
                                      r="33" 
                                      className="stroke-indigo-500" 
                                      strokeWidth="4.5" 
                                      fill="transparent"
                                      strokeDasharray={207.2} 
                                      strokeDashoffset={207.2 - (207.2 * activeLoan.paidEmis) / activeLoan.totalEmis} 
                                    />
                                  </svg>
                                  <div className="absolute text-center">
                                    <span className="text-[10px] font-black text-white block leading-none">{activeLoan.paidEmis}/{activeLoan.totalEmis}</span>
                                    <span className="text-[6px] text-slate-455 block leading-none font-bold uppercase mt-1">Paid</span>
                                  </div>
                                </div>
                                <div className="space-y-1.5 text-[10px] leading-relaxed flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-slate-500">Amount Paid</span>
                                    <span className="text-white font-bold font-mono">₹{activeLoan.amountPaid.toLocaleString('en-IN')}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-slate-500">Outstanding</span>
                                    <span className="text-white font-bold font-mono">{activeLoan.outstanding}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-slate-500">Next EMI Due</span>
                                    <span className="text-indigo-405 font-bold">{activeLoan.nextEmiDate}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-slate-500">Status</span>
                                    <span className="text-emerald-400 font-extrabold">{activeLoan.status}</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Loan Details Grid list */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Loan Details</h6>
                              <div className="grid grid-cols-2 gap-2 text-left">
                                <div>
                                  <span className="text-slate-500 block text-[9px] uppercase font-semibold leading-none">Loan Type</span>
                                  <span className="text-white text-xs font-semibold block mt-1 leading-none">{activeLoan.loanType}</span>
                                </div>
                                <div>
                                  <span className="text-slate-500 block text-[9px] uppercase font-semibold leading-none">EMI Start Date</span>
                                  <span className="text-white text-xs font-semibold block mt-1 leading-none">{activeLoan.emiStartDate}</span>
                                </div>
                                <div>
                                  <span className="text-slate-500 block text-[9px] uppercase font-semibold leading-none">Configured APR</span>
                                  <span className="text-white text-xs font-semibold block mt-1 leading-none font-mono">{activeLoan.rate}</span>
                                </div>
                                <div>
                                  <span className="text-slate-500 block text-[9px] uppercase font-semibold leading-none">EMI End Date</span>
                                  <span className="text-white text-xs font-semibold block mt-1 leading-none">{activeLoan.emiEndDate}</span>
                                </div>
                                <div>
                                  <span className="text-slate-500 block text-[9px] uppercase font-semibold leading-none">Sanctioned On</span>
                                  <span className="text-white text-xs font-semibold block mt-1 leading-none">{activeLoan.sanctionedDate}</span>
                                </div>
                                <div>
                                  <span className="text-slate-500 block text-[9px] uppercase font-semibold leading-none">Frequency</span>
                                  <span className="text-white text-xs font-semibold block mt-1 leading-none">{activeLoan.frequency}</span>
                                </div>
                                <div>
                                  <span className="text-slate-500 block text-[9px] uppercase font-semibold leading-none">Loan Account No</span>
                                  <span className="text-white text-xs font-semibold block mt-1 leading-none font-mono">{activeLoan.loanAccountNo}</span>
                                </div>
                                <div>
                                  <span className="text-slate-500 block text-[9px] uppercase font-semibold leading-none">Disbursed By</span>
                                  <span className="text-white text-xs font-semibold block mt-1 leading-none">{activeLoan.disbursedBy}</span>
                                </div>
                              </div>
                            </div>

                            {/* Quick Action buttons */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Quick Actions</h6>
                              <div className="grid grid-cols-2 gap-1.5 text-[9px]">
                                <button
                                  onClick={() => setSuccessToast(`📥 Downloading loan agreement for ${activeLoan.borrower}`)}
                                  className="p-2 rounded-xl bg-slate-905 border border-slate-800 hover:bg-white/5 text-slate-350 hover:text-white transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer"
                                >
                                  <FileText size={14} className="text-indigo-400" />
                                  <span className="font-bold">Download Agreement</span>
                                </button>
                                <button
                                  onClick={() => setSuccessToast(`📅 Opening repayment calendar for ${activeLoan.borrower}`)}
                                  className="p-2 rounded-xl bg-slate-905 border border-slate-800 hover:bg-white/5 text-slate-350 hover:text-white transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer"
                                >
                                  <ClipboardList size={14} className="text-emerald-450" />
                                  <span className="font-bold">Repayment Schedule</span>
                                </button>
                                <button
                                  onClick={() => setSuccessToast(`📊 Loading amortization calculations for ${activeLoan.borrower}`)}
                                  className="p-2 rounded-xl bg-slate-905 border border-slate-800 hover:bg-white/5 text-slate-350 hover:text-white transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer"
                                >
                                  <TrendingUp size={14} className="text-sky-400" />
                                  <span className="font-bold">Amortization Chart</span>
                                </button>
                                <button
                                  onClick={() => setSuccessToast(`📨 Emailing loan history statement to ${activeLoan.borrower}`)}
                                  className="p-2 rounded-xl bg-slate-905 border border-slate-800 hover:bg-white/5 text-slate-350 hover:text-white transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer"
                                >
                                  <Upload size={14} className="text-purple-400" />
                                  <span className="font-bold">Send Statement</span>
                                </button>
                              </div>
                            </div>

                            {/* Timeline Activity */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Activity Timeline</h6>
                              <div className="relative pl-4 space-y-3 before:absolute before:left-1 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-indigo-500/20">
                                {[
                                  { time: '20 Jun 2026 09:15 AM', label: 'Application Submitted' },
                                  { time: '21 Jun 2026 11:20 AM', label: 'Borrower Verified' },
                                  { time: '22 Jun 2026 02:30 PM', label: 'Property Verified' },
                                  { time: '25 Jun 2026 04:45 PM', label: 'Approved' },
                                  { time: '27 Jun 2026 10:10 AM', label: 'Disbursed' },
                                  { time: '05 Jul 2026 12:00 AM', label: 'EMI Started' }
                                ].map((step, sidx) => (
                                  <div key={sidx} className="relative text-[10px]">
                                    <span className="absolute -left-[16px] top-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] block" />
                                    <span className="text-slate-550 dark:text-slate-500 block leading-none font-semibold">{step.time}</span>
                                    <span className="text-slate-300 font-bold block mt-0.5">{step.label}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                          </div>
                        )}

                        {approvedLoanSidebarTab !== 'Overview' && (
                          <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850 text-center text-xs text-slate-550 min-h-[200px] flex items-center justify-center">
                            Specific {approvedLoanSidebarTab} records are loaded from verification archives.
                          </div>
                        )}
                      </div>

                      {/* Footer Cancel Action button */}
                      <div className="pt-3 border-t border-slate-850">
                        <button
                          onClick={() => setSelectedApprovedLoanId(null)}
                          className="w-full py-1.5 rounded-lg border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white text-xs font-bold transition-all cursor-pointer text-center"
                        >
                          Cancel
                        </button>
                      </div>

                    </div>
                  );
                })()
              )}

            </div>

            {/* Bottom Analytical Graphs Row */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
              
              {/* Box 1: EMI Collection */}
              <div className="glass-card p-5 text-center space-y-4">
                <div className="text-left border-b border-slate-850 pb-2 flex items-center justify-between">
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">EMI Collection</h4>
                  <span className="text-[10px] text-indigo-400 font-bold cursor-pointer hover:underline">View Report</span>
                </div>
                <div className="relative w-32 h-32 flex items-center justify-center mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="50" className="stroke-slate-850" strokeWidth="7" fill="transparent" />
                    <circle cx="64" cy="64" r="50" className="stroke-emerald-500" strokeWidth="7" fill="transparent" strokeDasharray={314.1} strokeDashoffset={314.1 - (314.1 * 92) / 100} />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-xl font-black text-white block leading-none">92%</span>
                    <span className="text-[7px] text-slate-555 block leading-none font-bold uppercase mt-1">On Time</span>
                  </div>
                </div>
                <div className="space-y-1.5 text-left text-[10px] font-bold">
                  <div className="flex items-center justify-between text-slate-350">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>On Time</span>
                    </div>
                    <span>118 (92%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-350">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <span>Due Soon</span>
                    </div>
                    <span>7 (5%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-355">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      <span>Overdue</span>
                    </div>
                    <span>3 (3%)</span>
                  </div>
                </div>
              </div>

              {/* Box 2: Disbursement Trend (LineChart) */}
              <div className="glass-card p-5 space-y-4 lg:col-span-2">
                <div className="border-b border-slate-850 pb-2 flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold text-xs uppercase tracking-wide">Disbursement Trend</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-base font-black text-white font-mono">₹8.45 Cr</span>
                      <span className="text-[9px] text-emerald-450 font-bold">▲ +12.6% vs last month</span>
                    </div>
                  </div>
                  <select className="bg-slate-905 border border-slate-800 rounded px-1.5 py-0.5 text-[9px] text-slate-300">
                    <option>This Month</option>
                    <option>This Quarter</option>
                  </select>
                </div>
                <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart 
                      data={[
                        { month: 'May', amount: 4.2 },
                        { month: 'Jun', amount: 5.8 },
                        { month: 'Jul', amount: 6.9 },
                        { month: 'Aug', amount: 7.2 },
                        { month: 'Sep', amount: 8.1 },
                        { month: 'Oct', amount: 8.45 },
                      ]}
                      margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                      <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" fontSize={9} />
                      <YAxis stroke="rgba(255,255,255,0.3)" fontSize={9} unit="Cr" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#090d1a', borderColor: 'rgba(99,102,241,0.2)', borderRadius: '12px' }}
                        labelStyle={{ color: '#fff', fontSize: '10px', fontWeight: 'bold' }}
                        itemStyle={{ color: '#6366f1', fontSize: '10px' }}
                      />
                      <Line type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, stroke: '#6366f1', strokeWidth: 2, fill: '#090d1a' }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Box 3: Loans by Purpose & Top Performing */}
              <div className="glass-card p-5 space-y-4">
                <div className="border-b border-slate-850 pb-2 flex items-center justify-between">
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">Loans by Purpose</h4>
                  <span className="text-[10px] text-indigo-400 font-bold cursor-pointer hover:underline">View All</span>
                </div>
                <div className="relative w-32 h-32 flex items-center justify-center mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="50" className="stroke-slate-850" strokeWidth="7" fill="transparent" />
                    {/* Home Purchase segment (48%) */}
                    <circle cx="64" cy="64" r="50" className="stroke-indigo-500" strokeWidth="7" fill="transparent" strokeDasharray={314.1} strokeDashoffset={314.1 - (314.1 * 48) / 100} />
                    {/* Business segment (22%) */}
                    <circle cx="64" cy="64" r="50" className="stroke-sky-400" strokeWidth="7" fill="transparent" strokeDasharray={314.1} strokeDashoffset={314.1 - (314.1 * 22) / 100} transform="rotate(172.8 64 64)" />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-lg font-black text-white block leading-none">128</span>
                    <span className="text-[7px] text-slate-555 block leading-none font-bold uppercase mt-1">Total Loans</span>
                  </div>
                </div>
                <div className="space-y-1.5 text-left text-[10px] font-bold">
                  <div className="flex items-center justify-between text-slate-350">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-indigo-500" />
                      <span>Home Purchase</span>
                    </div>
                    <span>62 (48%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-350">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-sky-400" />
                      <span>Business</span>
                    </div>
                    <span>28 (22%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-355">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <span>Construction</span>
                    </div>
                    <span>18 (14%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-355">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-slate-500" />
                      <span>Other</span>
                    </div>
                    <span>20 (16%)</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ==================== 8. REJECTED LOANS ARCHIVE TAB ==================== */}
        {activeTab === 'rejected-loans' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Header Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-white font-bold text-base">Rejected Loans</h3>
                <p className="text-xs text-slate-500">Audit archives of flagged or auto-failed applications</p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button 
                  onClick={() => setSuccessToast('🔍 Filter dashboard options active.')}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-350 bg-slate-900/25 border border-slate-800 hover:bg-white/5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Filter size={13} />
                  <span>Filter</span>
                </button>
                <button
                  onClick={() => setSuccessToast('📊 Exporting denied applications log ledger...')}
                  className="btn-primary !px-3.5 !py-2 text-xs font-bold transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.25)] cursor-pointer"
                >
                  <Download size={13} />
                  <span>Export</span>
                </button>
              </div>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-red-500/10 text-red-500 dark:text-red-400 border border-red-500/20">
                    <AlertTriangle size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Total Rejected</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">128</span>
                  </div>
                </div>
                <div className="text-[9px] text-slate-500 dark:text-slate-400 font-bold mt-2">
                  <span>Cumulative denied files</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500 dark:text-purple-400 border border-purple-500/20">
                    <Brain size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Auto Rejected</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">54</span>
                  </div>
                </div>
                <div className="text-[9px] text-purple-600 dark:text-purple-400 font-bold mt-2">
                  <span>42.2% of total volume</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border border-indigo-500/20">
                    <User size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Manual Rejected</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">74</span>
                  </div>
                </div>
                <div className="text-[9px] text-indigo-600 dark:text-indigo-400 font-bold mt-2">
                  <span>57.8% of total volume</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <CheckCircle size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Can Be Reapplied</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">46</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2">
                  <span>35.9% clear for retry</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-505 dark:text-blue-400 border border-blue-500/20">
                    <Clock size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Avg. Processing Time</span>
                    <span className="text-slate-900 dark:text-white text-base font-black block mt-0.5">2.4 Days</span>
                  </div>
                </div>
                <div className="text-[9px] text-slate-500 dark:text-slate-400 font-bold mt-2">
                  <span>Standard review cycle</span>
                </div>
              </div>
            </div>

            {/* Advanced Filters Block */}
            <div className="p-4 rounded-2xl glass-card flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 flex-wrap flex-1">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Search by</label>
                  <select className="bg-white dark:bg-slate-905 border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500">
                    <option>Applicant / App Ref / Mobile</option>
                    <option>Borrower Name</option>
                    <option>Application Ref</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Rejection Type</label>
                  <select className="bg-white dark:bg-slate-905 border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500">
                    <option>All</option>
                    <option>Auto</option>
                    <option>Manual</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Decline Reason</label>
                  <select className="bg-white dark:bg-slate-905 border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500">
                    <option>All</option>
                    <option>Credit Risk</option>
                    <option>Document Issue</option>
                    <option>Income Issue</option>
                    <option>Property Risk</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Rejected On</label>
                  <input 
                    type="text"
                    placeholder="01/06/2026 - 27/06/2026"
                    className="bg-white dark:bg-slate-905 border border-slate-300 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-44"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setSuccessToast('🧹 Filters reset completed.')}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Split Screen Panel */}
            <div className="flex flex-col lg:flex-row gap-5 items-stretch">
              
              {/* Left Column: Table List */}
              <div className="flex-1 glass-card p-5 overflow-x-auto space-y-4">
                <table className="data-table min-w-full">
                  <thead>
                    <tr>
                      <th>APPLICATION REF</th>
                      <th>APPLICANT</th>
                      <th>REQUESTED LOAN</th>
                      <th>DECLINE REASON</th>
                      <th>REJECTED ON</th>
                      <th>TYPE</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rejectedLoans.map((l) => {
                      const isSelected = selectedRejectedLoanId === l.id;
                      return (
                        <tr
                          key={l.id}
                          onClick={() => setSelectedRejectedLoanId(l.id)}
                          className={`cursor-pointer transition-colors ${isSelected ? 'bg-rose-500/5 border-l-2 border-l-rose-500' : 'hover:bg-white/1'}`}
                        >
                          <td className="font-mono text-slate-400 text-xs font-semibold py-3">{l.id}</td>
                          <td>
                            <div>
                              <span className="text-white font-bold text-xs block">{l.borrower}</span>
                              <span className="text-[9px] text-slate-550 font-mono block mt-0.5">{l.phone}</span>
                            </div>
                          </td>
                          <td className="text-white font-bold text-xs font-mono">{l.amount}</td>
                          <td>
                            <div>
                              <span className="text-slate-350 text-xs font-semibold block max-w-[200px] truncate" title={l.reason}>{l.reason}</span>
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-black inline-block mt-1 ${
                                l.reasonType === 'Credit Risk' ? 'bg-rose-500/10 text-rose-455 border border-rose-500/20' :
                                l.reasonType === 'Document Issue' ? 'bg-amber-500/10 text-amber-455 border border-amber-500/20' :
                                l.reasonType === 'Income Issue' ? 'bg-orange-500/10 text-orange-455 border border-orange-500/20' :
                                'bg-yellow-500/10 text-yellow-455 border border-yellow-500/20'
                              }`}>
                                {l.reasonType}
                              </span>
                            </div>
                          </td>
                          <td className="text-slate-400 text-xs font-semibold">{l.date}</td>
                          <td>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black inline-block ${
                              l.type === 'Auto' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                              'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            }`}>
                              {l.type}
                            </span>
                          </td>
                          <td onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setSelectedRejectedLoanId(l.id)}
                                className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
                                title="View Decline Audit Details"
                              >
                                <Eye size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Pagination */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-800/40 gap-4 text-left">
                  <span className="text-[10px] text-slate-555 dark:text-slate-400 font-semibold uppercase tracking-wider">
                    Showing 1 to {rejectedLoans.length} of 128 entries
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronLeft size={12} />
                    </button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-indigo-600 text-white shadow-md">1</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">2</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">3</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">4</button>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">5</button>
                    <span className="text-slate-655 text-xs px-1">...</span>
                    <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">26</button>
                    <button className="p-2 rounded-xl border border-slate-800 text-slate-550 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                      <ChevronRight size={12} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-455 dark:text-slate-400 font-semibold">
                    <span>Rows per page</span>
                    <select className="bg-slate-900/40 border border-slate-800 rounded px-1.5 py-0.5 text-xs text-white">
                      <option>10</option>
                      <option>25</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Column: Rejection Audit Details Sidebar */}
              {selectedRejectedLoanId !== null && (
                (() => {
                  const activeL = rejectedLoans.find(l => l.id === selectedRejectedLoanId);
                  if (!activeL) return null;
                  return (
                    <div className="w-full lg:w-80 glass-card p-5 space-y-5 flex flex-col justify-between text-left animate-fade-in border-l border-rose-500/10">
                      
                      <div className="space-y-4">
                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-rose-600/10 border border-rose-500/20 flex items-center justify-center text-rose-455 font-black text-xs">
                              {activeL.borrower[0]}
                            </div>
                            <div>
                              <h4 className="text-white font-black text-xs uppercase leading-none">{activeL.borrower}</h4>
                              <span className="text-slate-500 text-[9px] font-mono block mt-1 leading-none">{activeL.id}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-455 font-bold border border-rose-500/20 text-[8px]">Rejected</span>
                            <button 
                              onClick={() => setSelectedRejectedLoanId(null)}
                              className="p-1 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        </div>

                        {/* Sidebar Tabs */}
                        <div className="flex items-center gap-3 border-b border-slate-800 pb-1">
                          {['Overview', `Documents (${activeL.docsCount})`, 'Timeline'].map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setRejectedLoanSidebarTab(tab)}
                              className={`text-[10px] font-bold pb-1.5 border-b-2 transition-all cursor-pointer ${
                                rejectedLoanSidebarTab === tab
                                  ? 'border-indigo-500 text-indigo-400 font-extrabold'
                                  : 'border-transparent text-slate-500 hover:text-slate-350'
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>

                        {rejectedLoanSidebarTab === 'Overview' && (
                          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                            {/* Grid 1: Application Details */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Application Details</h6>
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">Requested Loan</span>
                                  <span className="text-white font-bold font-mono">₹{activeL.rawAmount.toLocaleString('en-IN')}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">Applied On</span>
                                  <span className="text-white font-semibold">{activeL.appliedOn}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">Loan Purpose</span>
                                  <span className="text-white font-semibold">{activeL.purpose}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">Property</span>
                                  <span className="text-indigo-405 font-bold truncate max-w-[140px]" title={activeL.property}>{activeL.property}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Loan Type</span>
                                  <span className="text-white font-semibold">{activeL.loanType}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Lender</span>
                                  <span className="text-white font-semibold">{activeL.lender}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Assigned To</span>
                                  <span className="text-white font-medium">{activeL.assignedTo}</span>
                                </div>
                              </div>
                            </div>

                            {/* Grid 2: Rejection Details */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Rejection Details</h6>
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500">Decline Reason</span>
                                  <span className="text-rose-455 font-bold text-right truncate max-w-[150px]" title={activeL.reason}>{activeL.reason}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-555 dark:text-slate-500">Reason Type</span>
                                  <span className="text-rose-455 font-black uppercase font-mono">{activeL.reasonType}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-555 dark:text-slate-500">Rejected On</span>
                                  <span className="text-white font-semibold font-mono">{activeL.date}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-555 dark:text-slate-500">Rejected By</span>
                                  <span className="text-white font-bold">{activeL.assignedTo}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-550 dark:text-slate-500">Reapplication Allowed</span>
                                  <span className={`px-1.5 py-0.5 rounded font-black text-[9px] ${
                                    activeL.reapplicationAllowed === 'Yes' ? 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20' :
                                    'bg-rose-500/10 text-rose-455 border border-rose-500/20'
                                  }`}>{activeL.reapplicationAllowed}</span>
                                </div>
                              </div>
                            </div>

                            {/* Grid 3: Quick actions */}
                            <div className="space-y-2 text-[11px] leading-relaxed">
                              <h6 className="text-white font-bold text-[10px] uppercase tracking-wider border-b border-slate-850 pb-1">Quick Actions</h6>
                              <div className="grid grid-cols-2 gap-1.5 text-[9px] font-bold">
                                <button
                                  onClick={() => setSuccessToast(`🔍 Opening application evaluation details for ${activeL.borrower}`)}
                                  className="py-2.5 rounded-xl bg-slate-905 border border-slate-800 hover:bg-white/5 text-slate-350 hover:text-white transition-all flex items-center justify-center gap-1 cursor-pointer"
                                >
                                  <Eye size={12} className="text-indigo-400" />
                                  <span>View Application</span>
                                </button>
                                <button
                                  onClick={() => setSuccessToast(`📨 Sharing audit report logs for ${activeL.borrower} with team...`)}
                                  className="py-2.5 rounded-xl bg-slate-905 border border-slate-800 hover:bg-white/5 text-slate-350 hover:text-white transition-all flex items-center justify-center gap-1 cursor-pointer"
                                >
                                  <Upload size={12} className="text-emerald-450" />
                                  <span>Share with Team</span>
                                </button>
                              </div>
                              <button
                                onClick={() => setSuccessToast(`✓ Marked application ${activeL.id} as reviewed in security logs.`)}
                                className="w-full mt-1.5 py-2.5 rounded-xl border border-slate-800 hover:bg-white/5 text-slate-350 hover:text-white transition-all text-[10px] font-black cursor-pointer text-center"
                              >
                                Mark as Reviewed
                              </button>
                            </div>

                            {/* Reviewer notes box */}
                            <div className="space-y-1.5 pt-2 border-t border-slate-850">
                              <label className="text-[9px] font-bold text-slate-550 dark:text-slate-500 uppercase tracking-wider">Notes</label>
                              <textarea 
                                placeholder="Add notes here..." 
                                rows={3}
                                className="w-full bg-slate-900/60 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-650 focus:outline-none focus:border-indigo-500 resize-none"
                              />
                            </div>
                          </div>
                        )}

                        {rejectedLoanSidebarTab !== 'Overview' && (
                          <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850 text-center text-xs text-slate-550 min-h-[200px] flex items-center justify-center">
                            Audit indexes for tab {rejectedLoanSidebarTab} are loaded from indexing logs.
                          </div>
                        )}
                      </div>

                      {/* Footer Cancel Action button */}
                      <div className="pt-3 border-t border-slate-850">
                        <button
                          onClick={() => setSelectedRejectedLoanId(null)}
                          className="w-full py-1.5 rounded-lg border border-slate-800 hover:bg-white/5 text-slate-400 hover:text-white text-xs font-bold transition-all cursor-pointer text-center"
                        >
                          Cancel
                        </button>
                      </div>

                    </div>
                  );
                })()
              )}

            </div>
          </div>
        )}

        {/* ==================== 9. REVENUE TAB ==================== */}
        {activeTab === 'revenue' && (
          <div className="space-y-6 animate-fade-in text-left">
            {/* Header Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-white font-bold text-base">Revenue Analytics</h3>
                <p className="text-xs text-slate-500">Lender fee allocations and processing cuts log</p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative">
                  <input
                    type="text"
                    defaultValue="01 May 2026 - 31 May 2026"
                    className="bg-white dark:bg-slate-900/40 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-850 dark:text-slate-200 focus:outline-none focus:border-indigo-500 w-52 font-semibold"
                  />
                </div>
                <button
                  onClick={() => setSuccessToast('📊 Exporting platform revenue ledger...')}
                  className="btn-primary !px-3.5 !py-2 text-xs font-bold transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(99,102,241,0.25)] cursor-pointer"
                >
                  <Download size={13} />
                  <span>Export</span>
                  <ChevronDown size={11} />
                </button>
              </div>
            </div>

            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 dark:text-blue-400 border border-blue-500/20">
                    <TrendingUp size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Today's Revenue</span>
                    <span className="text-slate-900 dark:text-white text-sm font-black block mt-0.5 font-mono">₹8,45,230</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
                  <span>▲ +12.5% vs yesterday</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-505 dark:text-purple-400 border border-purple-500/20">
                    <DollarSign size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">This Week</span>
                    <span className="text-slate-900 dark:text-white text-sm font-black block mt-0.5 font-mono">₹48,20,000</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
                  <span>▲ +18.7% vs last week</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-650 dark:text-emerald-400 border border-emerald-500/20">
                    <CheckSquare size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">This Month</span>
                    <span className="text-slate-900 dark:text-white text-sm font-black block mt-0.5 font-mono">₹2.25 Cr</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
                  <span>▲ +22.4% vs last month</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-500 dark:text-orange-400 border border-orange-500/20">
                    <Clock size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Last Month</span>
                    <span className="text-slate-900 dark:text-white text-sm font-black block mt-0.5 font-mono">₹1.84 Cr</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
                  <span>▲ +15.3%</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 dark:text-amber-400 border border-amber-500/20">
                    <AlertTriangle size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Pending Payout</span>
                    <span className="text-slate-900 dark:text-white text-sm font-black block mt-0.5 font-mono">₹18,75,000</span>
                  </div>
                </div>
                <div className="text-[9px] text-amber-600 dark:text-amber-400 font-bold mt-2">
                  <span>Awaiting ledger settlement</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-card">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-650 dark:text-emerald-455 border border-emerald-500/20">
                    <CheckCircle size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block tracking-wider">Paid Commission</span>
                    <span className="text-slate-900 dark:text-white text-sm font-black block mt-0.5 font-mono">₹1.56 Cr</span>
                  </div>
                </div>
                <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-2">
                  <span>Disbursed this month</span>
                </div>
              </div>
            </div>

            {/* Visual Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              
              {/* Revenue Trend Line Chart */}
              <div className="glass-card p-5 space-y-4 lg:col-span-2 text-left">
                <div className="border-b border-slate-850 pb-2 flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold text-xs uppercase tracking-wide">Revenue Trend</h4>
                    <span className="text-[10px] text-slate-500 block mt-0.5">Monthly platform cuts comparisons</span>
                  </div>
                  <div className="flex items-center gap-1 text-[9px] font-bold">
                    {['Daily', 'Weekly', 'Monthly', 'Yearly'].map((tab) => (
                      <button 
                        key={tab} 
                        className={`px-2 py-1 rounded ${tab === 'Monthly' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-1 bg-indigo-500 rounded" />
                    <span>This Year (2026)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-1 bg-purple-500 rounded" />
                    <span>Last Year (2025)</span>
                  </div>
                </div>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart 
                      data={[
                        { month: 'Jan', current: 0.8, last: 0.6 },
                        { month: 'Feb', current: 1.1, last: 0.9 },
                        { month: 'Mar', current: 1.45, last: 1.2 },
                        { month: 'Apr', current: 1.9, last: 1.5 },
                        { month: 'May', current: 2.25, last: 1.7 },
                        { month: 'Jun', current: 1.6, last: 1.4 },
                        { month: 'Jul', current: 1.85, last: 1.6 },
                        { month: 'Aug', current: 2.1, last: 1.8 },
                        { month: 'Sep', current: 1.95, last: 1.65 },
                        { month: 'Oct', current: 2.3, last: 1.9 },
                        { month: 'Nov', current: 2.5, last: 2.1 },
                        { month: 'Dec', current: 2.8, last: 2.4 },
                      ]}
                      margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                      <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" fontSize={9} />
                      <YAxis stroke="rgba(255,255,255,0.2)" fontSize={9} unit="Cr" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#090d1a', borderColor: 'rgba(99,102,241,0.15)', borderRadius: '12px' }}
                        labelStyle={{ color: '#fff', fontSize: '10px', fontWeight: 'bold' }}
                        itemStyle={{ fontSize: '10px' }}
                      />
                      <Line type="monotone" dataKey="current" name="2026" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 3.5 }} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="last" name="2025" stroke="#a855f7" strokeWidth={1.5} strokeDasharray="3 3" dot={{ r: 2 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Revenue Breakdown Donut Chart */}
              <div className="glass-card p-5 space-y-4 text-center">
                <div className="text-left border-b border-slate-850 pb-2">
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">Revenue Breakdown</h4>
                </div>
                <div className="relative w-36 h-36 flex items-center justify-center mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="72" cy="72" r="54" className="stroke-slate-850" strokeWidth="8.5" fill="transparent" />
                    {/* Processing Fee (60%) */}
                    <circle cx="72" cy="72" r="54" className="stroke-indigo-500" strokeWidth="8.5" fill="transparent" strokeDasharray={339.1} strokeDashoffset={339.1 - (339.1 * 60) / 100} />
                    {/* Platform Commission (24%) */}
                    <circle cx="72" cy="72" r="54" className="stroke-emerald-500" strokeWidth="8.5" fill="transparent" strokeDasharray={339.1} strokeDashoffset={339.1 - (339.1 * 24) / 100} transform="rotate(216 72 72)" />
                    {/* Verification Charges (8%) */}
                    <circle cx="72" cy="72" r="54" className="stroke-yellow-500" strokeWidth="8.5" fill="transparent" strokeDasharray={339.1} strokeDashoffset={339.1 - (339.1 * 8) / 100} transform="rotate(302.4 72 72)" />
                    {/* Late Payment Charges (4%) */}
                    <circle cx="72" cy="72" r="54" className="stroke-rose-500" strokeWidth="8.5" fill="transparent" strokeDasharray={339.1} strokeDashoffset={339.1 - (339.1 * 4) / 100} transform="rotate(331.2 72 72)" />
                    {/* Other Fees (4%) */}
                    <circle cx="72" cy="72" r="54" className="stroke-purple-500" strokeWidth="8.5" fill="transparent" strokeDasharray={339.1} strokeDashoffset={339.1 - (339.1 * 4) / 100} transform="rotate(345.6 72 72)" />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-xl font-black text-white block leading-none">₹2.25 Cr</span>
                    <span className="text-[7.5px] text-slate-500 block font-bold uppercase mt-1 leading-none">Total Revenue</span>
                  </div>
                </div>
                <div className="space-y-1.5 text-left text-[10px] font-semibold">
                  <div className="flex items-center justify-between text-slate-350">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-indigo-500" />
                      <span>Processing Fee</span>
                    </div>
                    <span>₹1.35 Cr (60%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-350">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>Platform Commission</span>
                    </div>
                    <span>₹54L (24%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-350">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-yellow-500" />
                      <span>Verification Charges</span>
                    </div>
                    <span>₹18L (8%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-355">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      <span>Late Payment Charges</span>
                    </div>
                    <span>₹9L (4%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-355">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-purple-500" />
                      <span>Other Fees</span>
                    </div>
                    <span>₹9L (4%)</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              
              {/* Top Performing Lenders */}
              <div className="glass-card p-5 space-y-4">
                <div className="border-b border-slate-850 pb-2 flex items-center justify-between">
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">Top Performing Lenders</h4>
                  <button 
                    onClick={() => setSuccessToast('📊 Opening full performance metrics...')}
                    className="px-2 py-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all text-[9px] font-bold cursor-pointer"
                  >
                    View All
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-xs text-left">
                    <thead>
                      <tr className="border-b border-slate-850 text-slate-500 text-[10px] font-extrabold uppercase tracking-wider">
                        <th className="pb-2">Lender</th>
                        <th className="pb-2 text-center">Total Loans</th>
                        <th className="pb-2 text-right">Revenue Generated</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850/50">
                      {[
                        { name: 'ABC Finance', loans: 120, rev: '₹8,50,000' },
                        { name: 'XYZ Bank', loans: 95, rev: '₹6,80,000' },
                        { name: 'QuickFund Pvt Ltd', loans: 78, rev: '₹5,60,000' },
                        { name: 'ProLend Capital', loans: 65, rev: '₹4,30,000' },
                        { name: 'SmartLend Services', loans: 50, rev: '₹3,20,000' },
                      ].map((item, idx) => (
                        <tr key={idx} className="hover:bg-white/1">
                          <td className="py-2.5 flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-indigo-600/10 border border-indigo-500/25 flex items-center justify-center font-bold text-[10px] text-indigo-400">
                              {item.name[0]}
                            </div>
                            <span className="text-white font-semibold">{item.name}</span>
                          </td>
                          <td className="py-2.5 text-center text-slate-350 font-bold font-mono">{item.loans}</td>
                          <td className="py-2.5 text-right text-emerald-450 font-black font-mono">{item.rev}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Revenue by Location */}
              <div className="glass-card p-5 space-y-4">
                <div className="border-b border-slate-850 pb-2 flex items-center justify-between">
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">Revenue by Location</h4>
                  <select className="bg-slate-905 border border-slate-800 rounded px-1.5 py-0.5 text-[9px] text-slate-300">
                    <option>By State</option>
                  </select>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {/* Stylized SVG Map outline */}
                  <div className="flex-1 flex flex-col items-center justify-center p-2 rounded-xl bg-slate-900/30 border border-slate-850">
                    <IndiaMap />
                  </div>

                  {/* List details */}
                  <div className="flex-1 w-full space-y-2 text-xs font-semibold">
                    {[
                      { state: 'Maharashtra', rev: '₹48,50,000', color: 'bg-[#312e81]' },
                      { state: 'Karnataka', rev: '₹32,40,000', color: 'bg-[#1d4ed8]' },
                      { state: 'Gujarat', rev: '₹25,60,000', color: 'bg-[#1e3a8a]' },
                      { state: 'Tamil Nadu', rev: '₹22,80,000', color: 'bg-[#3b82f6]' },
                      { state: 'Uttar Pradesh', rev: '₹18,70,000', color: 'bg-[#1e3a8a]' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-slate-300">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
                          <span>{item.state}</span>
                        </div>
                        <span className="text-white font-mono font-bold">{item.rev}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Third Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              
              {/* Payment Status */}
              <div className="glass-card p-5 text-center space-y-4">
                <div className="text-left border-b border-slate-850 pb-2">
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">Payment Status</h4>
                </div>
                <div className="relative w-28 h-28 flex items-center justify-center mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="56" cy="56" r="44" className="stroke-slate-850" strokeWidth="7" fill="transparent" />
                    {/* Collected (69%) */}
                    <circle cx="56" cy="56" r="44" className="stroke-emerald-500" strokeWidth="7" fill="transparent" strokeDasharray={276.4} strokeDashoffset={276.4 - (276.4 * 69) / 100} />
                    {/* Pending (22%) */}
                    <circle cx="56" cy="56" r="44" className="stroke-yellow-500" strokeWidth="7" fill="transparent" strokeDasharray={276.4} strokeDashoffset={276.4 - (276.4 * 22) / 100} transform="rotate(248.4 56 56)" />
                    {/* Failed (7%) */}
                    <circle cx="56" cy="56" r="44" className="stroke-rose-500" strokeWidth="7" fill="transparent" strokeDasharray={276.4} strokeDashoffset={276.4 - (276.4 * 7) / 100} transform="rotate(327.6 56 56)" />
                    {/* Refunded (2%) */}
                    <circle cx="56" cy="56" r="44" className="stroke-slate-500" strokeWidth="7" fill="transparent" strokeDasharray={276.4} strokeDashoffset={276.4 - (276.4 * 2) / 100} transform="rotate(352.8 56 56)" />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-base font-black text-white block leading-none">₹2.25Cr</span>
                    <span className="text-[7px] text-slate-500 block font-bold uppercase mt-1 leading-none">Total</span>
                  </div>
                </div>
                <div className="space-y-1 text-left text-[10px] font-bold">
                  <div className="flex items-center justify-between text-slate-350">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>Collected</span>
                    </div>
                    <span>₹1.56Cr (69%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-350">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                      <span>Pending</span>
                    </div>
                    <span>₹48,75,000 (22%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-355">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      <span>Failed</span>
                    </div>
                    <span>₹15,40,000 (7%)</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-355">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                      <span>Refunded</span>
                    </div>
                    <span>₹4,50,000 (2%)</span>
                  </div>
                </div>
              </div>

              {/* Commission Overview */}
              <div className="glass-card p-5 space-y-4">
                <div className="border-b border-slate-850 pb-2">
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">Commission Overview</h4>
                </div>
                <div className="space-y-4 pt-1 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900/30 border border-slate-850 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-indigo-500 flex items-center justify-center text-[7px] text-indigo-400 font-black">✓</div>
                      <span className="text-slate-300 font-semibold">Platform Commission</span>
                    </div>
                    <span className="text-white font-black">15%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/30 border border-slate-850 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-emerald-500 flex items-center justify-center text-[7px] text-emerald-450 font-black">✓</div>
                      <span className="text-slate-300 font-semibold">Lender Share</span>
                    </div>
                    <span className="text-white font-black">80%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-900/30 border border-slate-850 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-yellow-500 flex items-center justify-center text-[7px] text-yellow-500 font-black">✓</div>
                      <span className="text-slate-300 font-semibold">Taxes (GST)</span>
                    </div>
                    <span className="text-white font-black">5%</span>
                  </div>
                  <p className="text-[9px] text-slate-500 leading-normal text-center italic mt-2">
                    Note: Commission % may vary based on agreement.
                  </p>
                </div>
              </div>

              {/* Revenue Goal */}
              <div className="glass-card p-5 space-y-4">
                <div className="border-b border-slate-850 pb-2 flex items-center justify-between">
                  <h4 className="text-white font-bold text-xs uppercase tracking-wide">Revenue Goal</h4>
                  <select className="bg-white dark:bg-slate-905 border border-slate-300 dark:border-slate-800 text-slate-850 dark:text-slate-200 rounded px-1.5 py-0.5 text-[9px]">
                    <option>May 2026</option>
                  </select>
                </div>
                <div className="space-y-4 pt-1">
                  <div className="text-center">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-bold uppercase tracking-wider">Monthly Target</span>
                    <div className="flex items-baseline justify-center gap-1 mt-1">
                      <span className="text-2xl font-black text-white font-mono">₹48L</span>
                      <span className="text-slate-500 dark:text-slate-400 text-xs font-bold">/ ₹60L</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 dark:text-slate-300">
                      <span>Target Progress</span>
                      <span>80%</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-900 border border-slate-850 overflow-hidden p-0.5">
                      <div className="h-full rounded-full bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.5)]" style={{ width: '80%' }} />
                    </div>
                  </div>
                  <div className="text-[9.5px] text-emerald-600 dark:text-emerald-400 font-bold text-center mt-2 flex items-center justify-center gap-1">
                     <span>▲ 12% vs last month</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Fourth Row: Recent Revenue Transactions */}
            <div className="glass-card p-5 space-y-4">
              <div className="border-b border-slate-850 pb-2 flex items-center justify-between">
                <h4 className="text-white font-bold text-xs uppercase tracking-wide">Recent Revenue Transactions</h4>
                <button
                  onClick={() => setSuccessToast('📊 Displaying all platform transactions audit...')}
                  className="px-2 py-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 dark:text-indigo-400 hover:bg-indigo-600 hover:text-slate-50 transition-all text-[9px] font-bold cursor-pointer"
                >
                  View All
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="data-table min-w-full">
                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>Borrower</th>
                      <th>Lender</th>
                      <th>Fee Type</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 'TXN93481', borrower: 'Rohit Verma', lender: 'ABC Finance', type: 'Processing Fee', amount: '₹50,000', status: 'Collected', date: '12 May 2026' },
                      { id: 'TXN93483', borrower: 'Sneha Iyer', lender: 'XYZ Bank', type: 'Platform Commission', amount: '₹25,000', status: 'Collected', date: '11 May 2026' },
                      { id: 'TXN93498', borrower: 'Amit Kumar', lender: 'QuickFund Pvt Ltd', type: 'Verification Charges', amount: '₹15,000', status: 'Pending', date: '11 May 2026' },
                      { id: 'TXN93501', borrower: 'Neha Singh', lender: 'ProLend Capital', type: 'Processing Fee', amount: '₹75,000', status: 'Collected', date: '10 May 2026' },
                      { id: 'TXN93507', borrower: 'Vikram Reddy', lender: 'SmartLend Services', type: 'Late Payment Fee', amount: '₹5,000', status: 'Failed', date: '09 May 2026' },
                    ].map((tx) => (
                      <tr key={tx.id} className="hover:bg-white/1">
                        <td className="font-mono text-indigo-550 dark:text-indigo-400 text-xs font-semibold py-2.5">{tx.id}</td>
                        <td className="text-white font-bold text-xs">{tx.borrower}</td>
                        <td className="text-slate-400 dark:text-slate-300 font-bold text-xs">{tx.lender}</td>
                        <td className="text-slate-500 dark:text-slate-400 font-medium text-xs">{tx.type}</td>
                        <td className="text-white font-black text-xs font-mono">{tx.amount}</td>
                        <td>
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-black inline-block ${
                            tx.status === 'Collected' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' :
                            tx.status === 'Pending' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20' :
                            'bg-rose-500/10 text-rose-600 dark:text-rose-455 border border-rose-500/20'
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                        <td className="text-slate-455 text-xs font-medium">{tx.date}</td>
                        <td>
                          <button
                            onClick={() => setSuccessToast(`🔍 Opening Transaction evaluation receipt for ${tx.id}`)}
                            className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-550 dark:text-indigo-400 hover:bg-indigo-600 hover:text-slate-50 transition-all cursor-pointer"
                          >
                            <Eye size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-800/40 gap-4 text-left">
                <span className="text-[10px] text-slate-550 dark:text-slate-400 font-semibold uppercase tracking-wider">
                  Showing 1 to 5 of 25 entries
                </span>
                
                <div className="flex items-center gap-1.5">
                  <button className="p-2 rounded-xl border border-slate-800 text-slate-500 hover:text-slate-100 hover:bg-white/5 transition-all cursor-pointer">
                    <ChevronLeft size={12} />
                  </button>
                  <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-indigo-600 text-slate-50 shadow-md">1</button>
                  <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-450 hover:text-slate-100">2</button>
                  <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-450 hover:text-slate-100">3</button>
                  <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-450 hover:text-slate-100">4</button>
                  <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-450 hover:text-slate-100">5</button>
                  <button className="p-2 rounded-xl border border-slate-800 text-slate-550 hover:text-slate-100 hover:bg-white/5 transition-all cursor-pointer"></button>
                  <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">3</button>
                  <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">4</button>
                  <button className="px-2.5 py-1.5 rounded-lg font-bold text-xs bg-white/5 text-slate-400 hover:text-white">5</button>
                  <button className="p-2 rounded-xl border border-slate-800 text-slate-550 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                    <ChevronRight size={12} />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-455 dark:text-slate-400 font-semibold">
                  <span>Rows per page</span>
                  <select className="bg-slate-900/40 border border-slate-800 rounded px-1.5 py-0.5 text-xs text-white">
                    <option>5</option>
                    <option>10</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Fifth Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              
              {/* Revenue Insights */}
              <div className="glass-card p-5 space-y-4">
                <div className="border-b border-slate-850 pb-2 flex items-center gap-1.5 text-white">
                  <BarChart3 size={14} className="text-indigo-400" />
                  <h4 className="font-bold text-xs uppercase tracking-wide">Revenue Insights</h4>
                </div>
                <div className="space-y-3.5 pt-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Highest Revenue Month</span>
                    <span className="text-white font-extrabold">May 2026 (₹2.25Cr)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Lowest Revenue Month</span>
                    <span className="text-white font-extrabold">Feb 2026 (₹1.12Cr)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Average Revenue per Loan</span>
                    <span className="text-indigo-400 font-black font-mono">₹4,250</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Revenue Growth (MoM)</span>
                    <span className="text-emerald-450 font-black">▲ 22.4%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Total Active Lenders</span>
                    <span className="text-white font-extrabold">48</span>
                  </div>
                </div>
              </div>

              {/* Recent Activities */}
              <div className="glass-card p-5 space-y-4">
                <div className="border-b border-slate-850 pb-2 flex items-center gap-1.5 text-white">
                  <ClipboardList size={14} className="text-indigo-400" />
                  <h4 className="font-bold text-xs uppercase tracking-wide">Recent Activities</h4>
                </div>
                <div className="relative pl-4 space-y-3 before:absolute before:left-1 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-indigo-500/20 text-[10px]">
                  {[
                    { time: '11 May 2026, 10:30 AM', desc: 'Commission of ₹25,000 credited to XYZ Bank', dot: 'bg-emerald-500' },
                    { time: '11 May 2026, 09:15 AM', desc: 'Processing fee of ₹50,000 received from ABC Finance', dot: 'bg-blue-500' },
                    { time: '10 May 2026, 04:45 PM', desc: 'Refund of ₹5,000 processed to Amit Kumar', dot: 'bg-yellow-500' },
                    { time: '10 May 2026, 03:20 PM', desc: 'Revenue report exported by Arjun Sharma', dot: 'bg-purple-500' },
                  ].map((act, aIdx) => (
                    <div key={aIdx} className="relative">
                      <span className={`absolute -left-[16px] top-1.5 w-1.5 h-1.5 rounded-full ${act.dot} block`} />
                      <span className="text-slate-550 block font-semibold leading-none">{act.time}</span>
                      <span className="text-slate-300 font-bold block mt-1">{act.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Filters */}
              <div className="glass-card p-5 space-y-4">
                <div className="border-b border-slate-850 pb-2 flex items-center gap-1.5 text-white">
                  <Filter size={14} className="text-indigo-400" />
                  <h4 className="font-bold text-xs uppercase tracking-wide">Quick Filters</h4>
                </div>
                <div className="space-y-3.5 text-left text-xs font-semibold">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Lender</label>
                    <select className="w-full bg-slate-905 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500">
                      <option>All Lenders</option>
                      <option>ABC Finance</option>
                      <option>XYZ Bank</option>
                      <option>QuickFund Pvt Ltd</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Fee Type</label>
                    <select className="w-full bg-slate-905 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500">
                      <option>All Fee Types</option>
                      <option>Processing Fee</option>
                      <option>Platform Commission</option>
                      <option>Verification Charges</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Status</label>
                    <select className="w-full bg-slate-905 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500">
                      <option>All Status</option>
                      <option>Collected</option>
                      <option>Pending</option>
                      <option>Failed</option>
                      <option>Refunded</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 font-bold">
                    <button
                      onClick={() => setSuccessToast('🧹 Quick Filters reset.')}
                      className="py-2.5 rounded-xl border border-slate-800 hover:bg-white/5 text-slate-350 hover:text-white transition-all text-center cursor-pointer"
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => setSuccessToast('✓ Platform fee filters applied.')}
                      className="py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-all text-center shadow-md cursor-pointer"
                    >
                      Apply Filter
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ==================== 10. REPORTS GENERATOR TAB ==================== */}
        {activeTab === 'reports' && (
          <ReportsDashboard setSuccessToast={setSuccessToast} />
        )}

        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto dropdown-card p-6 sm:p-8 space-y-6 animate-fade-in text-left">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-900">
              <User className="text-indigo-400" size={20} />
              <h3 className="text-white font-bold text-lg">Admin Profile</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-800 bg-white/1">
                <img src="/avatar.png" alt="Avatar" className="w-16 h-16 rounded-full object-cover border border-indigo-500/20" />
                <div>
                  <h4 className="text-white font-semibold text-base">Arjun Sharma</h4>
                  <p className="text-xs text-slate-500">arjun@example.com</p>
                  <span className="badge-purple mt-2.5 inline-block">Admin</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">First Name</label>
                  <input type="text" value="Arjun" readOnly className="w-full text-sm px-4 py-2.5 rounded-xl text-white bg-white/2 border border-slate-800 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Last Name</label>
                  <input type="text" value="Sharma" readOnly className="w-full text-sm px-4 py-2.5 rounded-xl text-white bg-white/2 border border-slate-800 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
                <input type="email" value="arjun@example.com" readOnly className="w-full text-sm px-4 py-2.5 rounded-xl text-white bg-white/2 border border-slate-800 outline-none" />
              </div>
            </div>
          </div>
        )}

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
      </div>
    </DashboardLayout>
  );
}
