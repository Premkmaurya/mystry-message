import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function useMouseParallax(strength = 35, lerpFactor = 0.05) {
  const bgRef = useRef(null);
  const mouseRef = useRef({ currentX: 0, currentY: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;

    const mouse = mouseRef.current;
    let frameId;

    const handleMouseMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouse.targetX = ((e.clientX - cx) / cx) * strength;
      mouse.targetY = ((e.clientY - cy) / cy) * strength;
    };

    const updateParallax = () => {
      mouse.currentX += (mouse.targetX - mouse.currentX) * lerpFactor;
      mouse.currentY += (mouse.targetY - mouse.currentY) * lerpFactor;

      gsap.set(bg, {
        x: mouse.currentX,
        y: mouse.currentY,
        rotation: mouse.currentX * 0.05,
        scale: 1.08 + Math.abs(mouse.currentX) * 0.001
      });

      frameId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('mousemove', handleMouseMove);
    frameId = requestAnimationFrame(updateParallax);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, [strength, lerpFactor]);

  return bgRef;
}
