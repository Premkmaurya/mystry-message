import React from 'react';

export default function BackgroundBlobs() {
  return (
    <>
      <div className="fixed top-[-25%] left-[-15%] w-[60%] h-[60%] bg-[#0a85ea]/10 rounded-full blur-[180px] pointer-events-none z-0" />
      <div className="fixed bottom-[-25%] right-[-15%] w-[60%] h-[60%] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none z-0" />
    </>
  );
}
