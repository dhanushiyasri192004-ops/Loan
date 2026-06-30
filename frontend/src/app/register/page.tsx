'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  User, Lock, Mail, Phone, ArrowRight, Building2, 
  ShieldCheck, FileText, CheckCircle2, Home, Key
} from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<'borrower' | 'lender'>('borrower');
  
  // Registration Form States
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  // Borrower Specific States
  const [aadhaar, setAadhaar] = useState('');
  const [pan, setPan] = useState('');
  const [address, setAddress] = useState('');
  
  // OTP States
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);

  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successToast, setSuccessToast] = useState('');

  const triggerSendOtp = () => {
    if (!phone || phone.length < 10) {
      setError('Please enter a valid phone number to receive OTP.');
      return;
    }
    setError('');
    setOtpLoading(true);
    setTimeout(() => {
      setOtpLoading(false);
      setOtpSent(true);
      setSuccessToast('✉️ SMS OTP sent to ' + phone + '. Use verification code 123456.');
    }, 800);
  };

  const handleVerifyOtp = () => {
    if (otp === '123456' || otp.length === 6) {
      setIsPhoneVerified(true);
      setOtpSent(false);
      setSuccessToast('✓ Phone number verified successfully.');
      setError('');
    } else {
      setError('Invalid OTP code. Please enter 123456.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (role === 'borrower') {
      if (!fullName || !aadhaar || !pan || !phone || !email || !address || !password) {
        setError('Please fill in all details.');
        return;
      }
      if (aadhaar.replace(/\s/g, '').length !== 12) {
        setError('Please enter a valid 12-digit Aadhaar number.');
        return;
      }
      if (pan.length !== 10) {
        setError('Please enter a valid 10-character PAN number.');
        return;
      }
      if (!isPhoneVerified) {
        setError('Please verify your phone number via OTP.');
        return;
      }
    } else {
      // Lender Form
      if (!fullName || !email || !phone || !password) {
        setError('Please fill in all details.');
        return;
      }
    }

    if (!agree) {
      setError('You must agree to the Terms of Service and Privacy Policy.');
      return;
    }

    setLoading(true);

    // Simulate signup
    setTimeout(() => {
      setLoading(false);
      // Route borrower to dashboard immediately
      if (role === 'borrower') {
        router.push('/borrower/dashboard');
      } else {
        router.push('/login');
      }
    }, 1200);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-y-auto" style={{ background: '#080d1a' }}>
      {/* Background orbs */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="orb orb-purple w-[600px] h-[600px] -top-64 -left-64 opacity-50 pointer-events-none" />
      <div className="orb orb-blue w-[500px] h-[500px] -bottom-48 -right-48 opacity-50 pointer-events-none" />

      {/* Floating success toast notification */}
      {successToast && (
        <div className="fixed top-5 right-5 z-50 px-4 py-3 rounded-xl border border-indigo-500/30 bg-slate-900/90 text-xs font-semibold text-white shadow-2xl flex items-center gap-2 animate-fade-in">
          <span>{successToast}</span>
          <button onClick={() => setSuccessToast('')} className="text-slate-400 hover:text-white font-bold ml-1.5">×</button>
        </div>
      )}

      <div className="relative w-full max-w-lg z-10 py-8">
        <div className="glass-card p-6 sm:p-8 space-y-5">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center border border-indigo-500/20">
                <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Loan Bridge</span>
            </Link>
            <span className="text-xs text-slate-500 font-mono">Sign up</span>
          </div>

          <div>
            <h3 className="text-2xl font-black text-white leading-none" style={{ fontFamily: 'Outfit' }}>Create Account</h3>
            <p className="text-xs text-slate-500 mt-1.5">Register to access property-backed loan plans</p>
          </div>

          {/* Role selector tab */}
          <div className="grid grid-cols-2 p-1 rounded-xl" style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.12)' }}>
            <button
              type="button"
              onClick={() => {
                setRole('borrower');
                setError('');
              }}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'borrower' ? 'bg-indigo-650 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <User size={14} /> Borrower
            </button>
            <button
              type="button"
              onClick={() => {
                setRole('lender');
                setError('');
              }}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'lender' ? 'bg-indigo-650 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building2 size={14} /> Lender
            </button>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl text-xs font-bold text-rose-400" style={{ background: 'rgba(244,63,94,0.06)', border: '1px solid rgba(244,63,94,0.15)' }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4 text-xs text-left">
            {role === 'borrower' ? (
              <>
                {/* ── BORROWER FORM FIELDS ── */}
                
                {/* Name */}
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Name</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Enter Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                      style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                    />
                  </div>
                </div>

                {/* Aadhaar and PAN (Grid) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Aadhaar number */}
                  <div>
                    <label className="block font-bold text-slate-400 mb-1.5">Aadhaar Number</label>
                    <div className="relative">
                      <ShieldCheck size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        placeholder="12-digit Aadhaar"
                        maxLength={14} // space formatted 1234 5678 9012
                        value={aadhaar}
                        onChange={(e) => {
                          // Allow digits only and format with spaces every 4 digits
                          const val = e.target.value.replace(/\D/g, '');
                          const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
                          setAadhaar(formatted.substring(0, 14));
                        }}
                        className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                        style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                      />
                    </div>
                  </div>

                  {/* PAN number */}
                  <div>
                    <label className="block font-bold text-slate-400 mb-1.5">PAN Number</label>
                    <div className="relative">
                      <FileText size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        placeholder="Enter PAN Number"
                        maxLength={10}
                        value={pan}
                        onChange={(e) => setPan(e.target.value.toUpperCase())}
                        className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                        style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Phone Number & OTP verification row */}
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Phone Number</label>
                  <div className="flex gap-2">
                    {/* 10-digit Phone input */}
                    <div className="relative flex-[2]">
                      <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="tel"
                        placeholder="10-digit Phone Number"
                        value={phone}
                        disabled={isPhoneVerified}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').substring(0, 10))}
                        className={`w-full text-xs pl-10 pr-2 py-2.5 rounded-xl outline-none border ${
                          isPhoneVerified ? 'bg-slate-900/60 text-slate-500 border-slate-850 cursor-not-allowed' : 'bg-white/2 text-white border-slate-800'
                        }`}
                        style={!isPhoneVerified ? { background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' } : undefined}
                      />
                    </div>

                    {/* 6-digit OTP input */}
                    <div className="relative w-24">
                      <input
                        type="text"
                        placeholder="OTP"
                        maxLength={6}
                        value={otp}
                        disabled={isPhoneVerified || !otpSent}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        className={`w-full text-xs px-2.5 py-2.5 rounded-xl text-center outline-none border ${
                          isPhoneVerified 
                            ? 'bg-slate-900/60 text-slate-500 border-slate-850 cursor-not-allowed' 
                            : !otpSent 
                              ? 'bg-slate-900/40 text-slate-600 border-slate-850/60 cursor-not-allowed' 
                              : 'bg-white/2 text-white border-slate-800'
                        }`}
                        style={otpSent && !isPhoneVerified ? { background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' } : undefined}
                      />
                    </div>

                    {/* Action Button */}
                    <div className="w-24 flex-shrink-0">
                      {isPhoneVerified ? (
                        <span className="w-full h-full flex items-center justify-center gap-1 text-[10px] font-bold text-emerald-450 bg-emerald-500/10 border border-emerald-500/20 py-2.5 rounded-xl">
                          <CheckCircle2 size={12} /> Verified
                        </span>
                      ) : !otpSent ? (
                        <button
                          type="button"
                          onClick={triggerSendOtp}
                          disabled={otpLoading}
                          className="w-full py-2.5 bg-indigo-650 hover:bg-indigo-600 font-bold rounded-xl text-white transition-all text-center cursor-pointer"
                        >
                          {otpLoading ? '...' : 'Send OTP'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 font-bold rounded-xl text-white transition-all text-center cursor-pointer animate-pulse"
                        >
                          Verify
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Mail id */}
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Mail id</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="email"
                      placeholder="Enter Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                      style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Address</label>
                  <div className="relative">
                    <Home size={14} className="absolute left-3.5 top-3.5 text-slate-500" />
                    <textarea
                      placeholder="Enter Full Address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2 resize-none leading-relaxed"
                      style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* ── LENDER FORM FIELDS ── */}
                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Full Name</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Enter Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                      style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="email"
                      placeholder="lender@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                      style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-400 mb-1.5">Phone Number</label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                      style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Password */}
            <div>
              <label className="block font-bold text-slate-400 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl text-white outline-none border border-slate-800 bg-white/2"
                  style={{ background: 'rgba(99,102,241,0.02)', border: '1px solid rgba(99,102,241,0.1)' }}
                />
              </div>
            </div>

            {/* Agree Terms */}
            <div className="flex items-start gap-2 pt-1.5">
              <input
                type="checkbox"
                id="terms"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-0.5 cursor-pointer accent-indigo-500"
              />
              <label htmlFor="terms" className="text-[11px] text-slate-500 cursor-pointer select-none leading-relaxed">
                I agree to the{' '}
                <span className="text-indigo-400 hover:text-indigo-300">Terms of Service</span> and{' '}
                <span className="text-indigo-400 hover:text-indigo-300">Privacy Policy</span>.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 justify-center text-xs font-bold mt-2"
            >
              {loading ? 'Creating Account...' : 'Sign Up'} <ArrowRight size={14} />
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 pt-2">
            Already have an account?{' '}
            <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-bold">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
