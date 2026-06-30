'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Brain, ArrowLeft, Mail, ArrowRight } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden" style={{ background: '#080d1a' }}>
      {/* Background orbs */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="orb orb-purple w-[600px] h-[600px] -top-64 -left-64 opacity-50" />
      <div className="orb orb-blue w-[500px] h-[500px] -bottom-48 -right-48 opacity-50" />

      <div className="relative w-full max-w-md z-10">
        <div className="glass-card p-6 sm:p-8">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center border border-indigo-500/20">
                <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-white font-bold text-base" style={{ fontFamily: 'Outfit' }}>Loan Bridge AI</span>
            </Link>
          </div>

          {!submitted ? (
            <>
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit' }}>Reset Password</h3>
                <p className="text-xs text-slate-500 mt-1">Enter your email and we'll send reset instructions</p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-sm pl-11 pr-4 py-2.5 rounded-xl text-white outline-none"
                      style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.15)' }}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-3 justify-center text-sm font-semibold mt-2"
                >
                  {loading ? 'Sending Request...' : 'Send Instructions'} <ArrowRight size={16} />
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-4 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
                <Mail size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'Outfit' }}>Check Your Email</h3>
                <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto leading-relaxed">
                  We've sent recovery details to <strong className="text-slate-200">{email}</strong>. Follow the link inside to set up your new credentials.
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 text-center border-t border-slate-800">
            <Link href="/login" className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold">
              <ArrowLeft size={14} /> Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
