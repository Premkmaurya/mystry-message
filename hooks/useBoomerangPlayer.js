import { useState, useEffect, useRef } from 'react';

const DEFAULT_VIDEO_SRC = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_080827_a9e5ad52-b6ee-4e79-b393-d936f179cfd7.mp4';

export default function useBoomerangPlayer(videoSrc = DEFAULT_VIDEO_SRC) {
  const videoRef = useRef(null);
  const displayCanvasRef = useRef(null);
  const framesRef = useRef([]);
  const [framesReady, setFramesReady] = useState(false);

  // 1. Video Capture and Boomerang Loop setup
  useEffect(() => {
    let capturing = true;
    let lastTime = -1;
    const MAX_WIDTH = 960;
    const frames = [];
    const video = videoRef.current;
    let frameRequest;

    if (!video) return;

    const captureFrame = () => {
      if (!capturing || video.readyState < 2 || video.currentTime === lastTime) {
        if (capturing) {
          if (video.requestVideoFrameCallback) {
            frameRequest = video.requestVideoFrameCallback(captureFrame);
          } else {
            frameRequest = requestAnimationFrame(captureFrame);
          }
        }
        return;
      }

      lastTime = video.currentTime;
      const scale = Math.min(1, MAX_WIDTH / video.videoWidth);
      const w = video.videoWidth * scale;
      const h = video.videoHeight * scale;

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, w, h);
        frames.push(canvas);
      }

      if (video.requestVideoFrameCallback) {
        frameRequest = video.requestVideoFrameCallback(captureFrame);
      } else {
        frameRequest = requestAnimationFrame(captureFrame);
      }
    };

    const handleLoadedMetadata = () => {
      video.play().catch(() => {});
      if (video.requestVideoFrameCallback) {
        frameRequest = video.requestVideoFrameCallback(captureFrame);
      } else {
        frameRequest = requestAnimationFrame(captureFrame);
      }
    };

    const handleEnded = () => {
      capturing = false;
      framesRef.current = frames;
      setFramesReady(true);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    return () => {
      capturing = false;
      if (frameRequest) {
        if (video.cancelVideoFrameCallback) {
          video.cancelVideoFrameCallback(frameRequest);
        } else {
          cancelAnimationFrame(frameRequest);
        }
      }
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  // 2. Render Boomerang loop on Display Canvas
  useEffect(() => {
    if (!framesReady || framesRef.current.length === 0) return;

    const displayCanvas = displayCanvasRef.current;
    if (!displayCanvas) return;

    const frames = framesRef.current;
    displayCanvas.width = frames[0].width;
    displayCanvas.height = frames[0].height;
    const ctx = displayCanvas.getContext('2d');
    if (!ctx) return;

    let index = 0;
    let direction = 1;
    let last = performance.now();
    const interval = 1000 / 30; // 30 FPS
    let animationFrameId;

    const render = (now) => {
      animationFrameId = requestAnimationFrame(render);
      if (now - last >= interval) {
        ctx.clearRect(0, 0, displayCanvas.width, displayCanvas.height);
        ctx.drawImage(frames[index], 0, 0);

        index += direction;
        if (index >= frames.length - 1) {
          index = frames.length - 1;
          direction = -1;
        } else if (index <= 0) {
          index = 0;
          direction = 1;
        }
        last = now;
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [framesReady]);

  return {
    videoRef,
    displayCanvasRef,
    framesReady
  };
}
