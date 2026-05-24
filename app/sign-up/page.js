'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';
import { ShieldCheck, Eye, EyeOff, Loader2, ArrowRight } from 'lucide-react';

export default function SignUp() {
  const router = useRouter();

  // Lifecycle States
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



  // 2. Signup Submission
  const handleSignUp = async (e) => {
    if (e) e.preventDefault();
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
        y: -15,
        duration: 0.4,
        ease: 'power3.in',
        onComplete: () => {
          setIsOtpStep(true);
          setTimeout(() => {
            gsap.fromTo(otpCardRef.current,
              { opacity: 0, y: 15, scale: 0.99 },
              { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power4.out' }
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
        scale: 0.99,
        opacity: 0,
        duration: 0.5,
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
    <div className="h-screen w-screen bg-white text-zinc-900 overflow-hidden font-body flex">
      
      {/* Main Sign-Up View */}
      {!isOtpStep ? (
        <div 
          ref={cardRef} 
          className="w-full h-full flex overflow-hidden"
        >
          {/* Left Panel: Vibrant Premium Gradient Canvas (Full Bleed) */}
          <div className="hidden lg:flex lg:w-1/2 h-full relative overflow-hidden flex-col justify-between p-12 text-white select-none">
            {/* Custom Mesh Gradient base and dynamic glowing blobs using hex colors: #0d1302, #0a0111, #000001 */}
            <div className="absolute inset-0 z-0 bg-[#000001]" />
            <div className="absolute -top-20 -left-20 w-[450px] h-[450px] rounded-full bg-[#0d1302] blur-[80px] opacity-90 animate-[pulse_6s_infinite_ease-in-out]" />
            <div className="absolute -right-20 -top-10 w-[550px] h-[550px] rounded-full bg-[#0a0111] blur-[100px] opacity-95 animate-[pulse_8s_infinite_ease-in-out]" />
            <div className="absolute -bottom-20 left-10 w-[450px] h-[450px] rounded-full bg-[#0d1302] blur-[90px] opacity-90 animate-[pulse_7s_infinite_ease-in-out]" />
            
            {/* Subtle light leak layer to lift the extremely dark colors and give a velvety shimmer */}
            <div className="absolute inset-0 z-0 bg-radial-[circle_at_50%_120%] from-white/3 via-transparent to-transparent pointer-events-none" />

            {/* Content Overlay */}
            <div className="relative z-10">
              {/* 8-pointed star/asterisk logo in white */}
              <svg viewBox="0 0 24 24" width="32" height="32" className="text-white fill-current">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </div>

            <div className="relative z-10 flex flex-col gap-2 max-w-md">
              <span className="text-xs font-body font-light text-white/80">You can easily</span>
              <h2 className="text-2xl font-body font-semibold tracking-tight leading-tight text-white/95">
                Get access your personal hub for clarity and productivity
              </h2>
            </div>
          </div>

          {/* Right Panel: Sign-up Form */}
          <div className="w-full lg:w-1/2 h-full flex flex-col justify-center px-6 py-6 sm:px-12 md:px-16 bg-white overflow-y-auto">
            <div className="w-full max-w-[380px] mx-auto flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                {/* 8-pointed star/asterisk logo in purple */}
                <svg viewBox="0 0 24 24" width="24" height="24" className="text-[#4e46e5] fill-current">
                  <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
                <h2 className="text-xl font-semibold tracking-tight text-zinc-900 font-body mt-1">
                  Create an account
                </h2>
                <p className="text-[11px] text-zinc-400 font-body leading-relaxed font-light">
                  Access your tasks, notes, and projects anytime, anywhere - and keep everything flowing in one place.
                </p>
              </div>

              {errorMsg && (
                <div className="bg-red-50 border border-red-100 text-red-500 text-[11px] rounded-lg px-3.5 py-2 flex gap-2 items-center">
                  <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
                  <p className="leading-normal">{errorMsg}</p>
                </div>
              )}

              <form onSubmit={handleSignUp} className="flex flex-col gap-2.5">
                {/* Username Input */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11px] font-semibold text-zinc-700 pl-0.5 font-body">Username</label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value.trim())}
                    placeholder="alex_smith"
                    className="w-full bg-transparent border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#4e46e5] focus:ring-1 focus:ring-[#4e46e5]/30 transition-all duration-200 font-body"
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11px] font-semibold text-zinc-700 pl-0.5 font-body">Your email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value.trim())}
                    placeholder="farazhaider786@gmail.com"
                    className="w-full bg-transparent border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#4e46e5] focus:ring-1 focus:ring-[#4e46e5]/30 transition-all duration-200 font-body"
                  />
                </div>

                {/* Password Input */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11px] font-semibold text-zinc-700 pl-0.5 font-body">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-transparent border border-zinc-200 rounded-lg px-3 py-2 pr-9 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#4e46e5] focus:ring-1 focus:ring-[#4e46e5]/30 transition-all duration-200 font-body"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-zinc-400 hover:text-zinc-600 transition-colors"
                    >
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#4e46e5] hover:bg-[#3c35c4] text-white text-xs font-semibold rounded-lg py-2.5 flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_3px_8px_rgba(78,70,229,0.2)] transition-all duration-200 active:scale-[0.98] disabled:opacity-50 mt-1 font-body"
                >
                  {loading ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Get Started
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </form>

              {/* Or continue with */}
              <div className="flex items-center my-0.5">
                <div className="flex-grow border-t border-zinc-200" />
                <span className="px-2 text-[9px] text-zinc-400 font-bold uppercase tracking-wider font-body">or continue with</span>
                <div className="flex-grow border-t border-zinc-200" />
              </div>

              {/* Social Login Buttons */}
              <div className="flex gap-2.5">
                <button type="button" className="flex-1 py-2 px-3 border border-zinc-200 rounded-lg flex items-center justify-center hover:bg-zinc-50 active:scale-[0.97] transition-all cursor-pointer font-body font-bold text-xs text-zinc-800">
                  Bē
                </button>
                <button type="button" className="flex-1 py-2 px-3 border border-zinc-200 rounded-lg flex items-center justify-center hover:bg-zinc-50 active:scale-[0.97] transition-all cursor-pointer">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </button>
                <button type="button" className="flex-1 py-2 px-3 border border-zinc-200 rounded-lg flex items-center justify-center hover:bg-zinc-50 active:scale-[0.97] transition-all cursor-pointer">
                  <svg width="14" height="14" fill="#1877F2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </button>
              </div>

              {/* Login toggle */}
              <div className="text-center mt-1">
                <p className="text-xs text-zinc-400 font-body">
                  Already have an account?{' '}
                  <Link href="/sign-in" className="text-[#4e46e5] hover:underline font-semibold transition-all">
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        
        /* OTP Verification styled as full screen split screen */
        <div 
          ref={otpCardRef}
          className="w-full h-full flex overflow-hidden"
          style={{ opacity: 0 }}
        >
          {/* Left Panel */}
          <div className="hidden lg:flex lg:w-1/2 h-full relative overflow-hidden flex-col justify-between p-12 text-white select-none">
            {/* Hex colors: #0d1302, #0a0111, #000001 */}
            <div className="absolute inset-0 z-0 bg-[#000001]" />
            <div className="absolute -top-20 -left-20 w-[450px] h-[450px] rounded-full bg-[#0d1302] blur-[80px] opacity-90 animate-[pulse_6s_infinite_ease-in-out]" />
            <div className="absolute -right-20 -top-10 w-[550px] h-[550px] rounded-full bg-[#0a0111] blur-[100px] opacity-95 animate-[pulse_8s_infinite_ease-in-out]" />
            <div className="absolute -bottom-20 left-10 w-[450px] h-[450px] rounded-full bg-[#0d1302] blur-[90px] opacity-90 animate-[pulse_7s_infinite_ease-in-out]" />
            
            <div className="relative z-10">
              <svg viewBox="0 0 24 24" width="32" height="32" className="text-white fill-current">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </div>

            <div className="relative z-10 flex flex-col gap-2 max-w-md">
              <span className="text-xs font-body font-light text-white/80">You can easily</span>
              <h2 className="text-2xl font-body font-semibold tracking-tight leading-tight text-white/95">
                Get access your personal hub for clarity and productivity
              </h2>
            </div>
          </div>

          {/* Right Panel: OTP Form */}
          <div className="w-full lg:w-1/2 h-full flex flex-col justify-center px-6 py-6 sm:px-12 md:px-16 bg-white overflow-y-auto">
            <div className="w-full max-w-[380px] mx-auto flex flex-col gap-4">
              <div className="flex flex-col gap-1 text-center items-center">
                <div className="w-10 h-10 rounded-full bg-[#4e46e5]/10 flex items-center justify-center text-[#4e46e5] border border-[#4e46e5]/20 mb-1">
                  <ShieldCheck size={20} className="animate-pulse" />
                </div>
                <span className="text-[10px] font-bold text-[#4e46e5] tracking-[2px] uppercase font-body">
                  Verification Required
                </span>
                <h2 className="text-lg font-semibold tracking-tight text-zinc-900 font-body">
                  Verify your identity
                </h2>
                <p className="text-xs text-zinc-400 leading-relaxed font-light px-4 font-body">
                  We sent a 6-digit verification code to <span className="font-semibold text-zinc-800">{email}</span>. Please enter it below.
                </p>
              </div>

              {successMsg && !errorMsg && (
                <div className="bg-green-50 border border-green-100 text-green-600 text-xs rounded-xl px-4 py-3 flex gap-2 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                  <p className="leading-normal">{successMsg}</p>
                </div>
              )}

              {errorMsg && (
                <div className="bg-red-50 border border-red-100 text-red-500 text-xs rounded-xl px-4 py-3 flex gap-2 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
                  <p className="leading-normal">{errorMsg}</p>
                </div>
              )}

              <form onSubmit={handleVerifyOtp} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-700 pl-1 text-center font-body">6-Digit Code</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="000000"
                    className="w-full bg-transparent border border-zinc-200 rounded-lg py-2.5 text-center text-xl font-mono font-bold tracking-[8px] text-zinc-900 placeholder-zinc-300 focus:outline-none focus:border-[#4e46e5] focus:ring-1 focus:ring-[#4e46e5]/30 transition-all duration-200"
                  />
                </div>

                <button
                  type="submit"
                  disabled={verifying || otpCode.length !== 6}
                  className="w-full bg-[#4e46e5] hover:bg-[#3c35c4] text-white text-xs font-semibold rounded-lg py-2.5 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_12px_rgba(78,70,229,0.25)] transition-all duration-200 active:scale-[0.98] disabled:opacity-50 font-body"
                >
                  {verifying ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Confirm & verify
                    </>
                  )}
                </button>
              </form>

              <div className="text-center">
                <p className="text-xs text-zinc-400 font-body">
                  Didn&apos;t receive the code?{' '}
                  <button 
                    type="button" 
                    onClick={handleSignUp}
                    className="text-[#4e46e5] hover:underline font-semibold transition-all focus:outline-none ml-1"
                  >
                    Resend Email
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
