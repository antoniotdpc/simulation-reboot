"use client";

import { useEffect, useRef, RefObject } from "react";

// Visual constants
const GRID_SPACING = 48;
const DOT_RADIUS = 1;
const DOT_OPACITY = 0.4;
const DOT_COLOR_RGB = { r: 168, g: 85, b: 247 };
const SCROLL_CHANGE_THRESHOLD = 0.5; // Minimum scroll change (px) to trigger redraw

interface ContinuousDotFieldProps {
  scrollRef: RefObject<HTMLDivElement>;
  paused?: boolean;
}

export default function ContinuousDotField({ scrollRef, paused = false }: ContinuousDotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const currentOpacityRef = useRef(DOT_OPACITY);
  const lastScrollOffset = useRef(0);
  const needsRedraw = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isUnmounted = false;

    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    updateCanvasSize();

    const drawDots = (scrollOffset: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const offsetY = scrollOffset % GRID_SPACING;

      ctx.fillStyle = `rgba(${DOT_COLOR_RGB.r}, ${DOT_COLOR_RGB.g}, ${DOT_COLOR_RGB.b}, ${currentOpacityRef.current})`;

      // Desenha a grid com offset baseado no scroll
      for (let x = 0; x < window.innerWidth; x += GRID_SPACING) {
        for (let y = -GRID_SPACING; y < window.innerHeight + GRID_SPACING; y += GRID_SPACING) {
          const adjustedY = y - offsetY;
          ctx.beginPath();
          ctx.arc(x, adjustedY, DOT_RADIUS, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const animate = () => {
      // Check if component is still mounted before continuing
      if (isUnmounted) {
        if (animationRef.current !== null) {
          cancelAnimationFrame(animationRef.current);
          animationRef.current = null;
        }
        return;
      }

      // Skip drawing when paused but keep loop alive
      if (pausedRef.current) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      const currentScrollOffset = scrollRef.current?.scrollTop || 0;
      
      // Only redraw if scroll changed or resize triggered redraw
      if (needsRedraw.current || Math.abs(currentScrollOffset - lastScrollOffset.current) >= SCROLL_CHANGE_THRESHOLD) {
        drawDots(currentScrollOffset);
        lastScrollOffset.current = currentScrollOffset;
        needsRedraw.current = false;
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    // Initial draw
    drawDots(0);

    // Start animation loop
    animate();

    const handleResize = () => {
      if (!isUnmounted) {
        updateCanvasSize();
        needsRedraw.current = true; // Force redraw on resize
      }
    };

    const handleScroll = () => {
      if (!isUnmounted) {
        needsRedraw.current = true;
      }
    };

    window.addEventListener("resize", handleResize);
    
    // Listen to scroll events from the scrollRef element
    const scrollElement = scrollRef.current;
    if (scrollElement) {
      scrollElement.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      // Cancel animation frame FIRST before setting unmounted flag
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      
      // Set flag to prevent new animation frames
      isUnmounted = true;
      
      // Remove event listeners
      window.removeEventListener("resize", handleResize);
      if (scrollElement) {
        scrollElement.removeEventListener("scroll", handleScroll);
      }
    };
  }, [scrollRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
}

