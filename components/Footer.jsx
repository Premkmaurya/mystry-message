import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Footer({ children, className = '' }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={`relative px-10 transition-all duration-1000 delay-300 flex flex-col md:flex-row items-center md:items-end justify-between z-20 gap-6 md:gap-0 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${className}`}>
      
      {/* Left Copy block */}
      <p className="text-xs md:text-sm font-body font-light text-white/75 max-w-[220px] leading-relaxed text-center md:text-left">
        Forma&apos;s AI understands context, composition, and style like a creative director would.
      </p>

      {/* Center slot */}
      {children || (
        <div className="flex items-center gap-3">
          <Link href="#" className="liquid-glass text-xs text-white/80 font-body font-medium rounded-full px-5 py-2.5 active:scale-[0.97] transition-all duration-200 hover:scale-[1.03] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_0_20px_2px_rgba(255,255,255,0.07)]">
            See templates
          </Link>
        </div>
      )}

      {/* Right Copy block */}
      <p className="text-xs md:text-sm font-body font-light text-white/75 max-w-[220px] leading-relaxed text-center md:text-right">
        Describe what you see in your head — get images that actually match.
      </p>
    </div>
  );
}
