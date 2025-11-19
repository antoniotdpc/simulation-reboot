"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import ContinuousDotField from "@/components/ContinuousDotField";
import LoadingScreen from "@/components/LoadingScreen";
import ErrorBoundary from "@/components/ErrorBoundary";

const Slide = dynamic(() => import("@/components/Slide"), { ssr: false });
const AIChat = dynamic(() => import("@/components/AIChat"), { ssr: false });
const ProjectDetail = dynamic(() => import("@/components/ProjectDetail"), { ssr: false });

// Animation constants
const SCROLL_DURATION = 2200; // Duration of smooth scroll animation (ms)
const CONTENT_SHOW_DELAY = 50; // Delay before showing content after loading (ms)
const WHEEL_DELTA_THRESHOLD = 1; // Minimum wheel delta to trigger slide change
const CHAT_VISIBILITY_THRESHOLD = 0.8; // Intersection ratio to show chat
const EASE_POWER = 2.5; // Easing curve power for scroll animation

export type ProjectType = "production" | "illustrator" | "fun";

const slides = [
  {
    id: 1,
    isTitle: true,
    content: [
      { text: "simulation reboot", image: null },
    ],
  },
  {
    id: 2,
    content: [
      { text: "You build expertise for years,", image: null },
      { text: "and then everything shifts.", image: null, bold: true },
      { text: "", image: null },
      { text: "", image: null },
      { text: "Every month, there's something", image: null },
      { text: "none of us were prepared for.", image: null },
    ],
  },
  {
    id: 3,
    content: [
      { text: "I followed the usual path:", image: null },
      { text: "good schools, a Design degree,", image: null },
      { text: "two years of Prepress work.", image: null },
      { text: "", image: null },
      { text: "Then it became clear:", image: null },
      { text: "the old pace was gone.", image: null, bold: true },
    ],
  },
  {
    id: 4,
    content: [
      { text: "So I adapted.", image: null, bold: true },
    ],
  },
  {
    id: 5,
    projectType: "production" as ProjectType,
    content: [
      { text: "For production,", image: null },
      { text: "I built an agent that reads job sheets,", image: null },
      { text: "extracts specs, connects tools,", image: null },
      { text: "and prepares the work early.", image: null },
    ],
  },
  {
    id: 6,
    projectType: "illustrator" as ProjectType,
    content: [
      { text: "In Illustrator,", image: null },
      { text: "I built tools that cut and duplicate artboards,", image: null },
      { text: "add cut lines and export with precision.", image: null },
    ],
  },
  {
    id: 7,
    projectType: "fun" as ProjectType,
    content: [
      { text: "For fun,", image: null },
      { text: "I built a system where reels make themselves,", image: null },
      { text: "scripts and voices generate,", image: null },
      { text: "and videos move from idea to upload.", image: null },
    ],
  },
  {
    id: 8,
    content: [
      { text: "And one thing became clear:", image: null },
      { text: "what matters now is curiosity, not certainty.", image: null, boldWords: ["curiosity, not certainty"] },
      { text: "Those who learn early become the reference.", image: null },
      { text: "Speed decides who leads.", image: null, bold: true },
    ],
  },
  {
    id: 9,
    content: [
      { text: "If you value action over words,", image: null, boldWords: ["action over words"] },
      { text: "solving over complaining,", image: null, boldWords: ["solving over complaining"] },
      { text: "", image: null },
      { text: "let's build what's next.", image: null, bold: true },
      { text: "", image: null },
      { text: "", image: null },
      { text: "António Portugal e Castro", image: null, thin: true, small: true },
      { text: "antonio.td.pc@gmail.com", image: null, thin: true, small: true },
      { text: "+351 910222344", image: null, thin: true, small: true },
    ],
  },
];

// Coletar todas as imagens para preload
const allImages: string[] = slides.flatMap(slide => 
  slide.content
    .filter(item => item.image !== null)
    .map(item => item.image!)
);

export default function Home() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [showChat, setShowChat] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const lastSlideRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<ProjectType | null>(null);
  const [renderedProject, setRenderedProject] = useState<ProjectType | null>(null);
  const isDetailOpen = activeProject !== null;

  useEffect(() => {
    if (!isLoading) {
      // Simple timeout ensures DOM has rendered before starting fade
      const timer = setTimeout(() => {
        setShowContent(true);
      }, CONTENT_SHOW_DELAY);

      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  // Sync rendered project with active project, but delay unmounting
  useEffect(() => {
    if (activeProject !== null) {
      // Opening: immediately show the new project
      setRenderedProject(activeProject);
    } else {
      // Closing: delay unmounting until transition completes
      const timer = setTimeout(() => {
        setRenderedProject(null);
      }, 700); // Match transition duration
      return () => clearTimeout(timer);
    }
  }, [activeProject]);

  useEffect(() => {
    let isAnimating = false;
    let animationFrame: number | null = null;
    let isMounted = true;
    let touchStartY = 0;
    let touchStartTime = 0;
    
    const customEase = (t: number): number => {
      // Começa mais rápido, depois desacelera suavemente
      // Usa cubic ease-out para suavidade sem quebras
      return 1 - Math.pow(1 - t, EASE_POWER);
    };

    const smoothScrollTo = (targetPosition: number, duration: number) => {
      const scroller = scrollerRef.current;
      if (!scroller || !isMounted) return;

      // Cancel any existing animation first
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }

      const startPosition = scroller.scrollTop;
      const distance = targetPosition - startPosition;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        // Early exit if component unmounted
        if (!isMounted) {
          animationFrame = null;
          isAnimating = false;
          return;
        }

        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = customEase(progress);

        if (scroller) {
          scroller.scrollTop = startPosition + distance * easeProgress;
        }

        if (progress < 1 && isMounted) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          isAnimating = false;
          animationFrame = null;
        }
      };

      animationFrame = requestAnimationFrame(animate);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      if (isAnimating || !isMounted) {
        return;
      }
      
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const delta = e.deltaY;
      const slideHeight = window.innerHeight;
      const currentScroll = scroller.scrollTop;
      const currentSlide = Math.round(currentScroll / slideHeight);
      
      let targetSlide = currentSlide;
      // Reage a qualquer movimento, mesmo pequeno
      if (Math.abs(delta) > WHEEL_DELTA_THRESHOLD) {
          if (delta > 0) {
            targetSlide = Math.min(currentSlide + 1, slides.length - 1);
          } else {
            targetSlide = Math.max(currentSlide - 1, 0);
          }
      }
      
          if (targetSlide !== currentSlide) {
            isAnimating = true;
            smoothScrollTo(targetSlide * slideHeight, SCROLL_DURATION);
          }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
    };

    const handleTouchMove = (e: TouchEvent) => {
      // Allow scrolling but prevent browser pull-to-refresh on some devices
      if (scrollerRef.current && scrollerRef.current.scrollTop === 0 && e.touches[0].clientY > touchStartY) {
        e.preventDefault();
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isAnimating || !isMounted) {
        return;
      }

      const scroller = scrollerRef.current;
      if (!scroller) return;

      const touchEndY = e.changedTouches[0].clientY;
      const touchDuration = Date.now() - touchStartTime;
      const touchDistance = touchStartY - touchEndY;
      
      // Minimum swipe distance (50px) and maximum duration (300ms) for gesture detection
      const minSwipeDistance = 50;
      const maxSwipeDuration = 300;

      if (Math.abs(touchDistance) > minSwipeDistance && touchDuration < maxSwipeDuration) {
        const slideHeight = window.innerHeight;
        const currentScroll = scroller.scrollTop;
        const currentSlide = Math.round(currentScroll / slideHeight);
        
        let targetSlide = currentSlide;
        
        if (touchDistance > 0) {
          // Swiped up - go to next slide
          targetSlide = Math.min(currentSlide + 1, slides.length - 1);
        } else {
          // Swiped down - go to previous slide
          targetSlide = Math.max(currentSlide - 1, 0);
        }
        
        if (targetSlide !== currentSlide) {
          isAnimating = true;
          smoothScrollTo(targetSlide * slideHeight, SCROLL_DURATION);
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle arrow keys
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        return;
      }

      // Horizontal navigation (Left/Right arrows) - handle detail panel
      if (e.key === 'ArrowLeft') {
        if (isDetailOpen) {
          e.preventDefault();
          setActiveProject(null);
        }
        return;
      } else if (e.key === 'ArrowRight') {
        if (!isDetailOpen) {
          // Find current slide and check if it has a project
          const scroller = scrollerRef.current;
          if (scroller) {
            const slideHeight = window.innerHeight;
            const currentScroll = scroller.scrollTop;
            const currentSlide = Math.round(currentScroll / slideHeight);
            const slide = slides[currentSlide];
            if (slide && 'projectType' in slide && slide.projectType) {
              e.preventDefault();
              setActiveProject(slide.projectType);
            }
          }
        }
        return;
      }

      // Prevent default scroll behavior for vertical arrows
      e.preventDefault();

      if (isAnimating || !isMounted) {
        return;
      }

      const scroller = scrollerRef.current;
      if (!scroller) return;

      const slideHeight = window.innerHeight;
      const currentScroll = scroller.scrollTop;
      const currentSlide = Math.round(currentScroll / slideHeight);

      let targetSlide = currentSlide;

      // Vertical navigation (Up/Down arrows)
      if (e.key === 'ArrowDown') {
        targetSlide = Math.min(currentSlide + 1, slides.length - 1);
      } else if (e.key === 'ArrowUp') {
        targetSlide = Math.max(currentSlide - 1, 0);
      }

      // Only animate if target changed (vertical navigation)
      if (targetSlide !== currentSlide) {
        isAnimating = true;
        smoothScrollTo(targetSlide * slideHeight, SCROLL_DURATION);
      }
    };

    const scroller = scrollerRef.current;
    if (scroller) {
      scroller.addEventListener("wheel", handleWheel, { passive: false });
      scroller.addEventListener("touchstart", handleTouchStart, { passive: false });
      scroller.addEventListener("touchmove", handleTouchMove, { passive: false });
      scroller.addEventListener("touchend", handleTouchEnd, { passive: false });
    }

    // Add keyboard listener to window
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      // Set unmounted flag first to stop any running animations
      isMounted = false;
      isAnimating = false;
      
      // Cancel any pending animation frame
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
      
      // Remove event listeners
      if (scroller) {
        scroller.removeEventListener("wheel", handleWheel);
        scroller.removeEventListener("touchstart", handleTouchStart);
        scroller.removeEventListener("touchmove", handleTouchMove);
        scroller.removeEventListener("touchend", handleTouchEnd);
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDetailOpen, activeProject]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= CHAT_VISIBILITY_THRESHOLD) {
            setShowChat(true);
          }
        });
      },
      { threshold: CHAT_VISIBILITY_THRESHOLD }
    );

    if (lastSlideRef.current) {
      observer.observe(lastSlideRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {isLoading && (
        <ErrorBoundary
          componentName="Loading Screen"
          fallback={
            <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
              <p className="text-white">Loading...</p>
            </div>
          }
        >
          <LoadingScreen
            images={allImages}
            onLoadingComplete={() => setIsLoading(false)}
          />
        </ErrorBoundary>
      )}
      <div 
        className={`fixed top-0 left-0 w-[200vw] h-screen flex transition-transform duration-700 ease-in-out ${isLoading ? "hidden" : "block"}`}
        style={{ transform: isDetailOpen ? 'translateX(-100vw)' : 'translateX(0)' }}
      >
        {/* Panel A: Main slides */}
        <div className="w-screen h-screen relative flex-shrink-0">
          {/* Dot grid background for Panel A */}
          <div className="absolute top-0 left-0 w-screen h-screen z-0 pointer-events-none">
            <ErrorBoundary
              componentName="Dot Field Animation"
              fallback={<div />}
            >
              <ContinuousDotField scrollRef={scrollerRef} />
            </ErrorBoundary>
          </div>
          <div
            ref={scrollerRef}
            className="h-screen overflow-y-scroll scroll-container scroll-auto scrollbar-none [&::-webkit-scrollbar]:hidden [&::-webkit-scrollbar-track]:hidden [&::-webkit-scrollbar-thumb]:hidden relative"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              scrollbarColor: 'transparent transparent'
            }}
          >
            <ErrorBoundary
              componentName="Slides"
              fallback={
                <div className="h-screen w-screen flex items-center justify-center text-white">
                  <p>Unable to load presentation slides</p>
                </div>
              }
            >
              {slides.map((slide, index) => (
                <Slide
                  key={slide.id}
                  content={slide.content}
                  isLoading={isLoading}
                  showContent={showContent}
                  isFirstSlide={index === 0}
                  isTitleSlide={slide.isTitle}
                  projectType={'projectType' in slide ? slide.projectType : undefined}
                  onGoDeeper={setActiveProject}
                  ref={index === slides.length - 1 ? lastSlideRef : undefined}
                />
              ))}
            </ErrorBoundary>
            
            {showChat && !isDetailOpen && (
              <ErrorBoundary
                componentName="AI Chat"
                fallback={
                  <div className="fixed bottom-6 right-6 w-[420px] bg-black border border-red-500/30 rounded-lg p-4 text-white text-sm z-[100]">
                    Chat temporarily unavailable
                  </div>
                }
              >
                <AIChat />
              </ErrorBoundary>
            )}
          </div>
        </div>

        {/* Panel B: Project detail */}
        <div className="w-screen h-screen relative flex-shrink-0">
          {/* Dot grid background for Panel B */}
          <div className="absolute top-0 left-0 w-screen h-screen z-0 pointer-events-none">
            <ErrorBoundary
              componentName="Dot Field Animation"
              fallback={<div />}
            >
              <ContinuousDotField scrollRef={scrollerRef} />
            </ErrorBoundary>
          </div>
          
          {renderedProject && (
            <ErrorBoundary
              componentName="Project Detail"
              fallback={
                <div className="h-screen w-screen flex items-center justify-center text-white">
                  <p>Unable to load project details</p>
                </div>
              }
            >
              <ProjectDetail 
                projectType={renderedProject} 
                onClose={() => setActiveProject(null)} 
              />
            </ErrorBoundary>
          )}
        </div>
      </div>
    </>
  );
}
