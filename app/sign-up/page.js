'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';
import { User, Mail, Lock, CheckCircle2, ShieldCheck, Eye, EyeOff, Loader2, ArrowRight } from 'lucide-react';
import BoomerangBackground from '@/components/BoomerangBackground';
import Footer from '@/components/Footer';

export default function SignUp() {
  const router = useRouter();

  // Lifecycle States
  const [mounted, setMounted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isOtpStep, setIsOtpStep] = useState(false);
  const [verifying, setVerifying] = useState(false);

  // Form States
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');

  // Ref for card animations
  const cardRef = useRef(null);
  const otpCardRef = useRef(null);

  // 1. Mount Effect
  useEffect(() => {
    setMounted(true);

    // Initial fade in for the sign up container
    gsap.fromTo(cardRef.current,
      { opacity: 0, y: 30, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power4.out', delay: 0.2 }
    );
  }, []);

  // 2. Signup Submission
  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/sign-up', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setSuccessMsg(data.message);
      
      // Animate transition to OTP screen
      gsap.to(cardRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: 'power3.in',
        onComplete: () => {
          setIsOtpStep(true);
          // Small timeout to let state render before animating in
          setTimeout(() => {
            gsap.fromTo(otpCardRef.current,
              { opacity: 0, y: 30, scale: 0.95 },
              { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power4.out' }
            );
          }, 50);
        }
      });

    } catch (err) {
      setErrorMsg(err.message || 'An error occurred. Please try again.');
      // Shake animation on error
      gsap.fromTo(cardRef.current, 
        { x: -10 },
        { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' }
      );
    } finally {
      setLoading(false);
    }
  };

  // 3. OTP Verification Submission
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setVerifying(true);

    try {
      const res = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, code: otpCode }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'OTP verification failed');
      }

      setSuccessMsg(data.message);
      
      // Animate success transition to sign-in page
      gsap.to(otpCardRef.current, {
        scale: 0.96,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.in',
        onComplete: () => {
          router.push('/sign-in');
        }
      });

    } catch (err) {
      setErrorMsg(err.message || 'An error occurred. Please try again.');
      gsap.fromTo(otpCardRef.current, 
        { x: -10 },
        { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' }
      );
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-body overflow-hidden flex flex-col justify-between">
      
      {/* 1. Visually stunning unified background */}
      <BoomerangBackground videoOpacity={0.35} />

      {/* 2. Center Screen Main Content */}
      <div className="relative z-10 flex-grow flex items-center justify-center px-4 py-8">
        
        {/* Main Sign-Up Card */}
        {!isOtpStep ? (
          <div 
            ref={cardRef} 
            className="liquid-glass-strong w-full max-w-[400px] rounded-2xl p-6 sm:p-7 flex flex-col gap-4"
            style={{ opacity: 0 }}
          >
            <div className="flex flex-col gap-2 text-center">
              <span className="text-[11px] font-bold text-[#0a85ea] tracking-[2px] uppercase">
                Secure Onboarding
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-white font-body">
                Create your account
              </h2>
              <p className="text-xs text-white/50 leading-relaxed font-light">
                Join our visual generation interface. Simple, fast, and gorgeous.
              </p>
            </div>

            {errorMsg && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl px-4 py-3 flex gap-2 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
                <p className="leading-normal">{errorMsg}</p>
              </div>
            )}

            <form onSubmit={handleSignUp} className="flex flex-col gap-4">
              
              {/* Username Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-white/60 pl-1">Username</label>
                <div className="relative group">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/40 group-focus-within:text-[#0a85ea] transition-colors duration-200">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value.trim())}
                    placeholder="alex_smith"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#0a85ea] focus:ring-1 focus:ring-[#0a85ea]/30 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-white/60 pl-1">Email address</label>
                <div className="relative group">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/40 group-focus-within:text-[#0a85ea] transition-colors duration-200">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value.trim())}
                    placeholder="alex@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#0a85ea] focus:ring-1 focus:ring-[#0a85ea]/30 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-white/60 pl-1">Password</label>
                <div className="relative group">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-white/40 group-focus-within:text-[#0a85ea] transition-colors duration-200">
                    <Lock size={16} />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-11 pr-12 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#0a85ea] focus:ring-1 focus:ring-[#0a85ea]/30 transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-white/40 hover:text-white/70 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group w-full relative bg-white text-black text-sm font-medium rounded-2xl py-4 overflow-hidden mt-2 active:scale-[0.98] transition-all duration-200 shadow-none hover:shadow-[0_0_24px_4px_rgba(255,255,255,0.2)] hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span className="relative z-10 flex items-center gap-2 font-semibold">
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Start generating
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </span>
                <span className="absolute inset-0 bg-gradient-to-b from-white to-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </button>
            </form>

            <div className="text-center mt-2">
              <p className="text-xs text-white/40">
                Already have an account?{' '}
                <Link href="/sign-in" className="text-white hover:underline font-medium transition-all">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        ) : (
          
          /* OTP Verification Drawer Card */
          <div 
            ref={otpCardRef}
            className="liquid-glass-strong w-full max-w-[400px] rounded-2xl p-6 sm:p-7 flex flex-col gap-4"
            style={{ opacity: 0 }}
          >
            <div className="flex flex-col gap-2 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-[#0a85ea]/10 flex items-center justify-center text-[#0a85ea] border border-[#0a85ea]/20 mb-2">
                <ShieldCheck size={24} className="animate-pulse" />
              </div>
              <span className="text-[11px] font-bold text-[#0a85ea] tracking-[2px] uppercase">
                Verification Required
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-white font-body">
                Verify your identity
              </h2>
              <p className="text-xs text-white/50 leading-relaxed font-light px-4">
                We sent a 6-digit verification code to <span className="font-semibold text-white/80">{email}</span>. Please enter it below.
              </p>
            </div>

            {successMsg && !errorMsg && (
              <div className="bg-[#0a85ea]/10 border border-[#0a85ea]/20 text-[#0a85ea] text-xs rounded-xl px-4 py-3 flex gap-2 items-center">
                <CheckCircle2 size={16} className="flex-shrink-0" />
                <p className="leading-normal">{successMsg}</p>
              </div>
            )}

            {errorMsg && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl px-4 py-3 flex gap-2 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
                <p className="leading-normal">{errorMsg}</p>
              </div>
            )}

            <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-white/60 pl-1 text-center">6-Digit Code</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 text-center text-2xl font-mono font-bold tracking-[8px] text-white placeholder-white/20 focus:outline-none focus:border-[#0a85ea] focus:ring-1 focus:ring-[#0a85ea]/30 transition-all duration-200"
                />
              </div>

              <button
                type="submit"
                disabled={verifying || otpCode.length !== 6}
                className="group w-full relative bg-white text-black text-sm font-medium rounded-2xl py-4 overflow-hidden mt-2 active:scale-[0.98] transition-all duration-200 shadow-none hover:shadow-[0_0_24px_4px_rgba(255,255,255,0.2)] hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span className="relative z-10 flex items-center gap-2 font-semibold">
                  {verifying ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Confirm & verify
                      <CheckCircle2 size={16} />
                    </>
                  )}
                </span>
                <span className="absolute inset-0 bg-gradient-to-b from-white to-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </button>
            </form>

            <div className="text-center mt-2">
              <p className="text-xs text-white/40 leading-relaxed font-light">
                Didn&apos;t receive the code?{' '}
                <button 
                  type="button" 
                  onClick={handleSignUp}
                  className="text-white hover:underline font-medium transition-all focus:outline-none"
                >
                  Resend Email
                </button>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 4. Bottom Footer Layout */}
      <Footer className="pb-8" />

    </div>
  );
}
