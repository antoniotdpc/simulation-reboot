"use client";

import React, { useRef, useEffect, useState } from "react";

interface LoadingScreenProps {
  images: string[];
  onLoadingComplete: () => void;
}

// Visual constants
const DOT_RADIUS = 1;
const GRID_STEP = 48;
const DOT_COLOR_RGB = { r: 168, g: 85, b: 247 };
const DOT_OPACITY_BASE = 0.40;
const DOT_OPACITY_FADE_IN = 0.75;

// Animation timing constants
const GRID_ANIMATION_DURATION = 2000; // Total time for all dots to appear (ms)
const DOT_FADE_DURATION = 300; // Individual dot fade-in duration (ms)
const DOT_SCALE_MULTIPLIER = 0.8; // Scale effect during fade-in
const IMAGE_LOAD_DELAY = 100; // Delay before marking images as loaded (ms)
const COMPLETION_DELAY = 100; // Delay before calling onLoadingComplete (ms)

export default function LoadingScreen({ images, onLoadingComplete }: LoadingScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [gridComplete, setGridComplete] = useState(false);
  const animationFrameRef = useRef<number | null>(null);
  const dotsToShowRef = useRef<Set<string>>(new Set());
  const allDotsRef = useRef<Array<{ x: number; y: number }>>([]);
  const dotBirthTimeRef = useRef<Map<string, number>>(new Map());

  // Next.js Image components handle preloading automatically
  // Just track when we consider loading complete
  useEffect(() => {
    if (images.length === 0) {
      setImagesLoaded(true);
      return;
    }

    // Since Next.js Image handles loading efficiently with priority prop,
    // we'll mark as loaded after a short delay to ensure rendering starts
    const timer = setTimeout(() => {
      if (process.env.NODE_ENV === 'development') {
        console.log("✓ Images ready for optimization!");
      }
      setImagesLoaded(true);
    }, IMAGE_LOAD_DELAY);

    return () => clearTimeout(timer);
  }, [images]);

  // Initialize all possible dot positions
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const dots: Array<{ x: number; y: number }> = [];

    for (let x = 0; x < rect.width; x += GRID_STEP) {
      for (let y = 0; y < rect.height; y += GRID_STEP) {
        dots.push({ x: x + DOT_RADIUS, y: y + DOT_RADIUS });
      }
    }

    // Shuffle dots for random appearance
    for (let i = dots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [dots[i], dots[j]] = [dots[j], dots[i]];
    }

    allDotsRef.current = dots;
  }, []);

  // Animate dots appearing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || allDotsRef.current.length === 0) return;

    let currentIndex = 0;
    const totalDots = allDotsRef.current.length;
    const msPerDot = GRID_ANIMATION_DURATION / totalDots; // Tempo entre cada ponto
    const startTime = performance.now();
    let isMounted = true;

    const addDots = (currentTime: number) => {
      if (!isMounted || currentIndex >= allDotsRef.current.length) {
        if (currentIndex >= allDotsRef.current.length) {
          setGridComplete(true);
        }
        animationFrameRef.current = null;
        return;
      }

      const elapsed = currentTime - startTime;
      const targetIndex = Math.floor(elapsed / msPerDot);

      // Adicionar um ponto de cada vez conforme o tempo passa
      while (currentIndex <= targetIndex && currentIndex < allDotsRef.current.length) {
        const dot = allDotsRef.current[currentIndex];
        const dotKey = `${dot.x},${dot.y}`;
        dotsToShowRef.current.add(dotKey);
        dotBirthTimeRef.current.set(dotKey, currentTime);
        currentIndex++;
      }

      if (isMounted) {
        animationFrameRef.current = requestAnimationFrame(addDots);
      }
    };

    animationFrameRef.current = requestAnimationFrame(addDots);

    return () => {
      isMounted = false;
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, []);

  // Draw dots
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let drawFrameId: number | null = null;
    let isMounted = true;

    const draw = () => {
      if (!isMounted) {
        drawFrameId = null;
        return;
      }

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = performance.now();

      // Draw all dots that should be visible
      dotsToShowRef.current.forEach((dotKey) => {
        const [x, y] = dotKey.split(",").map(Number);
        const birthTime = dotBirthTimeRef.current.get(dotKey) || now;
        const age = now - birthTime;
        const progress = Math.min(age / DOT_FADE_DURATION, 1);

        // Fade in suave com ease-out
        const easeProgress = 1 - Math.pow(1 - progress, 2);
        
        // Durante o fade in, o ponto é mais visível e ligeiramente maior
        const opacity = progress < 1 
          ? DOT_OPACITY_FADE_IN * easeProgress // Mais visível durante aparição
          : DOT_OPACITY_BASE; // Depois estabiliza na opacidade normal
        
        const scale = progress < 1
          ? 1 + (DOT_SCALE_MULTIPLIER * (1 - easeProgress)) // Ligeiramente maior no início
          : 1; // Depois volta ao tamanho normal

        ctx.fillStyle = `rgba(${DOT_COLOR_RGB.r}, ${DOT_COLOR_RGB.g}, ${DOT_COLOR_RGB.b}, ${opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, DOT_RADIUS * scale, 0, Math.PI * 2);
        ctx.fill();
      });

      if (isMounted && (!gridComplete || !imagesLoaded)) {
        drawFrameId = requestAnimationFrame(draw);
      } else {
        drawFrameId = null;
      }
    };

    draw();

    return () => {
      isMounted = false;
      if (drawFrameId !== null) {
        cancelAnimationFrame(drawFrameId);
        drawFrameId = null;
      }
    };
  }, [gridComplete, imagesLoaded]);

  // Complete loading when both grid and images are ready
  useEffect(() => {
    if (gridComplete && imagesLoaded) {
      if (process.env.NODE_ENV === 'development') {
        console.log("✓ Loading completo - Grid e imagens prontas!");
      }
      // Pequeno delay para garantir que o texto começa invisível
      setTimeout(() => {
        onLoadingComplete();
      }, COMPLETION_DELAY);
    }
  }, [gridComplete, imagesLoaded, onLoadingComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full"
      />
    </div>
  );
}

