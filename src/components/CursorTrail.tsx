import React, { useEffect, useRef, useState } from 'react';
import { useMousePosition } from '../hooks/useMousePosition';

const CursorTrail: React.FC = () => {
  const { x, y } = useMousePosition();
  const [isClicking, setIsClicking] = useState(false);
  
  // Refs for cursor elements
  const arrowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const clickRingRef = useRef<HTMLDivElement>(null);
  
  // Animation frame reference
  const animationRef = useRef<number>();
  
  // Ultra-smooth cursor physics with enhanced smoothness
  const cursorPhysics = useRef({
    arrow: { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 },
    dot: { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 },
    glow: { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 }
  });
  
  // Target positions
  const targets = useRef({
    arrow: { x: 0, y: 0 },
    dot: { x: 0, y: 0 },
    glow: { x: 0, y: 0 }
  });

  // Enhanced click detection
  useEffect(() => {
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Update targets when mouse moves
  useEffect(() => {
    targets.current.arrow = { x: x - 12, y: y - 12 };
    targets.current.dot = { x: x - 2, y: y - 2 };
    targets.current.glow = { x: x - 8, y: y - 8 };
  }, [x, y]);

  // Ultra-smooth animation loop with enhanced physics
  useEffect(() => {
    const animateCursor = () => {
      // Enhanced spring physics for ultra-smooth movement
      const springStrength = 0.08; // Reduced for even smoother movement
      const damping = 0.88; // Increased for more stability
      const mass = 0.95; // Added mass for more natural movement
      
      // Animate arrow cursor (main) with enhanced physics
      const arrow = cursorPhysics.current.arrow;
      const arrowTarget = targets.current.arrow;
      const dx = arrowTarget.x - arrow.x;
      const dy = arrowTarget.y - arrow.y;
      
      // Enhanced spring physics with acceleration
      arrow.ax = dx * springStrength / mass;
      arrow.ay = dy * springStrength / mass;
      arrow.vx += arrow.ax;
      arrow.vy += arrow.ay;
      arrow.vx *= damping;
      arrow.vy *= damping;
      arrow.x += arrow.vx;
      arrow.y += arrow.vy;
      
      // Animate dot cursor (trail) with enhanced smoothness
      const dot = cursorPhysics.current.dot;
      const dotTarget = targets.current.dot;
      const dotDx = dotTarget.x - dot.x;
      const dotDy = dotTarget.y - dot.y;
      
      dot.ax = dotDx * (springStrength * 0.7) / mass;
      dot.ay = dotDy * (springStrength * 0.7) / mass;
      dot.vx += dot.ax;
      dot.vy += dot.ay;
      dot.vx *= damping;
      dot.vy *= damping;
      dot.x += dot.vx;
      dot.y += dot.vy;
      
      // Animate glow effect (background) with enhanced smoothness
      const glow = cursorPhysics.current.glow;
      const glowTarget = targets.current.glow;
      const glowDx = glowTarget.x - glow.x;
      const glowDy = glowTarget.y - glow.y;
      
      glow.ax = glowDx * (springStrength * 0.5) / mass;
      glow.ay = glowDy * (springStrength * 0.5) / mass;
      glow.vx += glow.ax;
      glow.vy += glow.ay;
      glow.vx *= damping;
      glow.vy *= damping;
      glow.x += glow.vx;
      glow.y += glow.vy;
      
      // Apply transforms with hardware acceleration and click effects
      if (arrowRef.current) {
        const scale = isClicking ? 0.8 : 1;
        const brightness = isClicking ? 1.4 : 1;
        arrowRef.current.style.transform = `translate3d(${arrow.x}px, ${arrow.y}px, 0) scale(${scale})`;
        arrowRef.current.style.filter = `brightness(${brightness}) drop-shadow(0 0 ${isClicking ? '20px' : '12px'} rgba(15, 95, 217, 0.8))`;
      }
      
      if (dotRef.current) {
        const scale = isClicking ? 1.3 : 1;
        dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) scale(${scale})`;
        dotRef.current.style.opacity = isClicking ? '1' : '0.8';
      }
      
      if (glowRef.current) {
        const scale = isClicking ? 1.5 : 1;
        const opacity = isClicking ? '0.3' : '0.15';
        glowRef.current.style.transform = `translate3d(${glow.x}px, ${glow.y}px, 0) scale(${scale})`;
        glowRef.current.style.opacity = opacity;
      }
      
      // Animate click ring effect
      if (clickRingRef.current) {
        if (isClicking) {
          clickRingRef.current.style.transform = `translate3d(${x - 20}px, ${y - 20}px, 0) scale(1)`;
          clickRingRef.current.style.opacity = '1';
        } else {
          clickRingRef.current.style.transform = `translate3d(${x - 20}px, ${y - 20}px, 0) scale(0.8)`;
          clickRingRef.current.style.opacity = '0';
        }
      }
      
      // Continue animation loop
      animationRef.current = requestAnimationFrame(animateCursor);
    };
    
    // Start ultra-smooth animation
    animationRef.current = requestAnimationFrame(animateCursor);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isClicking, x, y]);

  return (
    <>
      {/* Enhanced background glow effect */}
      <div
        ref={glowRef}
        className="fixed w-16 h-16 pointer-events-none z-40 cursor-ultra-smooth"
        style={{
          background: 'radial-gradient(circle, rgba(15, 95, 217, 0.15) 0%, rgba(7, 116, 140, 0.08) 50%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(8px)',
          transition: 'opacity 0.1s ease-out, transform 0.1s ease-out',
        }}
      />
      
      {/* Click ring effect */}
      <div
        ref={clickRingRef}
        className="fixed w-10 h-10 pointer-events-none z-45 cursor-ultra-smooth"
        style={{
          border: '2px solid rgba(0, 255, 255, 0.8)',
          borderRadius: '50%',
          opacity: '0',
          transition: 'all 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          filter: 'blur(0.5px)',
        }}
      />
      
      {/* Main arrow cursor with enhanced effects */}
      <div
        ref={arrowRef}
        className="fixed w-6 h-6 pointer-events-none z-50 cursor-ultra-smooth"
        style={{
          clipPath: 'polygon(0% 0%, 100% 50%, 0% 100%, 20% 50%)',
          background: 'linear-gradient(135deg, #0F5FD9 0%, #07748C 100%)',
          transition: 'transform 0.1s ease-out, filter 0.1s ease-out',
        }}
      />
      
      {/* Ultra-smooth dot trail with enhanced effects */}
      <div
        ref={dotRef}
        className="fixed w-2 h-2 pointer-events-none z-50 cursor-ultra-smooth"
        style={{
          background: 'radial-gradient(circle, #00FFFF 0%, rgba(0, 255, 255, 0.7) 60%, transparent 100%)',
          borderRadius: '50%',
          filter: 'blur(1px)',
          boxShadow: '0 0 8px rgba(0, 255, 255, 0.6)',
          transition: 'transform 0.1s ease-out, opacity 0.1s ease-out',
        }}
      />
    </>
  );
};

export default CursorTrail;