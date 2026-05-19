import React from 'react';
import useBoomerangPlayer from '@/hooks/useBoomerangPlayer';
import useMouseParallax from '@/hooks/useMouseParallax';
import BackgroundBlobs from './BackgroundBlobs';

const VIDEO_SRC = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_080827_a9e5ad52-b6ee-4e79-b393-d936f179cfd7.mp4';

export default function BoomerangBackground({ videoOpacity = 0.35 }) {
  const { videoRef, displayCanvasRef, framesReady } = useBoomerangPlayer(VIDEO_SRC);
  const videoBgRef = useMouseParallax(35, 0.05);

  return (
    <>
      {/* 1. Video background parallax layer */}
      <div ref={videoBgRef} className="fixed top-0 left-0 w-full h-full z-0 scale-[1.08] origin-center pointer-events-none">
        <video 
          ref={videoRef}
          src={VIDEO_SRC}
          muted
          playsInline
          autoPlay
          preload="auto"
          crossOrigin="anonymous"
          className="w-full h-full object-cover"
          style={{ 
            opacity: videoOpacity,
            display: framesReady ? 'none' : 'block' 
          }}
        />
        <canvas 
          ref={displayCanvasRef}
          className="w-full h-full object-cover"
          style={{ 
            opacity: videoOpacity,
            display: framesReady ? 'block' : 'none' 
          }}
        />
      </div>

      {/* 2. Colorful background blur blobs */}
      <BackgroundBlobs />
    </>
  );
}
