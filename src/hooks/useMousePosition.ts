import { useState, useEffect, useRef, useCallback } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

interface SmoothPosition {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ax: number;
  ay: number;
}

export const useMousePosition = (): MousePosition => {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  
  // Enhanced smooth position with acceleration
  const smoothPos = useRef<SmoothPosition>({ x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0 });
  const targetPos = useRef<MousePosition>({ x: 0, y: 0 });
  const animationRef = useRef<number>();
  
  // Ultra-smooth interpolation function with enhanced physics
  const interpolatePosition = useCallback(() => {
    const dx = targetPos.current.x - smoothPos.current.x;
    const dy = targetPos.current.y - smoothPos.current.y;
    
    // Enhanced spring physics for ultra-smooth movement
    const springStrength = 0.06; // Reduced for even smoother movement
    const damping = 0.92; // Increased for more stability
    const mass = 0.98; // Added mass for more natural movement
    
    // Calculate acceleration with mass
    smoothPos.current.ax = dx * springStrength / mass;
    smoothPos.current.ay = dy * springStrength / mass;
    
    // Apply acceleration to velocity
    smoothPos.current.vx += smoothPos.current.ax;
    smoothPos.current.vy += smoothPos.current.ay;
    
    // Apply damping for smooth deceleration
    smoothPos.current.vx *= damping;
    smoothPos.current.vy *= damping;
    
    // Update position with velocity
    smoothPos.current.x += smoothPos.current.vx;
    smoothPos.current.y += smoothPos.current.vy;
    
    // Update state with smooth position
    setMousePosition({
      x: smoothPos.current.x,
      y: smoothPos.current.y
    });
    
    // Continue animation with requestAnimationFrame
    animationRef.current = requestAnimationFrame(interpolatePosition);
  }, []);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Update target position immediately for responsiveness
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      
      // Initialize smooth position if needed
      if (smoothPos.current.x === 0 && smoothPos.current.y === 0) {
        smoothPos.current.x = e.clientX;
        smoothPos.current.y = e.clientY;
      }
    };
    
    // Use passive listener for maximum performance
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    // Start ultra-smooth interpolation
    animationRef.current = requestAnimationFrame(interpolatePosition);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [interpolatePosition]);
  
  return mousePosition;
};