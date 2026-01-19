"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import styles from "./WorkflowDiagram.module.css";

// Node descriptions
const nodeDescriptions: Record<string, string> = {
  "node-0": "Starts the workflow automatically at the scheduled time.",
  "node-1": "Generates the voiceover audio using ElevenLabs.",
  "node-2": "Creates a transcript with timing by sending the audio to Whisper.",
  "node-3": "Splits the generated scripts into separate items for scoring.",
  "node-4": "Chooses the script with the highest score from the scoring step.",
  "node-5": "Organizes the metadata fields for YouTube.",
  "node-6": "Creates a public link for the uploaded voice file.",
  "node-7": "Uploads the voiceover file to Dropbox.",
  "node-8": "Creates a public link for the captions file.",
  "node-9": "Generates several new scripts in JSON format.",
  "node-10": "Scores all scripts and helps select the strongest one.",
  "node-11": "Polishes title, description, and other metadata for YouTube.",
  "node-12": "Turns timestamps into a proper SRT subtitle file.",
  "node-13": "Uploads the subtitles file to Dropbox.",
  "node-14": "Finds all base videos marked as used in Google Sheets.",
  "node-15": "Resets the used-videos list when needed.",
  "node-16": "Marks the selected base video as used.",
  "node-17": "Finds the next unused base video in Google Sheets.",
  "node-18": "Checks if the selected row has a valid video link.",
  "node-19": "Checks if the render service has finished the video.",
  "node-20": "Packages the audio, video, and subtitle URLs together.",
  "node-21": "Sends everything to the FFmpeg service to create the final Short.",
  "node-22": "Checks the render service to see the current progress of the video.",
  "node-23": "Merges all URLs into one item for the render step.",
  "node-24": "Downloads the rendered Short when it's ready.",
  "node-25": "Waits before asking YouTube for processing info.",
  "node-26": "Adds a delay between render status checks.",
  "node-27": "Builds the Shorts URL from the video ID.",
  "node-28": "Final cleanup step for generating the correct URL.",
  "node-29": "Uploads the finished Short to YouTube.",
  "node-30": "Sends the final YouTube link to Telegram.",
};

// Node positions - exact coordinates from "the quiet takeover worflow.svg"
// Different shapes: rectangles with rounded corners, some with special shapes
const nodePositions: Record<string, { x: number; y: number; width: number; height: number; shape?: string }> = {
  // Special first node - Clock/Time (rounded left corners like production)
  "node-0": { x: 619.65, y: 271.64, width: 203.16, height: 203.16, shape: "rounded-left" },
  
  // Row 1 - Top
  "node-1": { x: 558.63, y: 777.7, width: 203.16, height: 203.16 },        // Phone icon (2 bars)
  "node-2": { x: 558.63, y: 1294.56, width: 203.16, height: 203.16 },      // Globe (web)
  "node-3": { x: 1511.55, y: 271.64, width: 203.16, height: 203.16 },      // Code brackets
  "node-4": { x: 2466.13, y: 271.64, width: 203.16, height: 203.16 },      // Code brackets
  "node-5": { x: 3421.8, y: 271.64, width: 203.16, height: 203.16 },       // Code brackets
  
  // Row 2
  "node-6": { x: 3421.39, y: 777.7, width: 203.16, height: 203.16 },       // Globe (web)
  "node-7": { x: 2120.78, y: 777.7, width: 203.16, height: 203.16 },       // Database/storage
  "node-8": { x: 3421.39, y: 1294.56, width: 203.16, height: 203.16 },     // Globe (web)
  
  // Row 3 - AI nodes (OpenAI)
  "node-9": { x: 895.05, y: 271.64, width: 479.82, height: 203.16 },       // AI/OpenAI (wide)
  "node-10": { x: 1845.78, y: 271.64, width: 479.82, height: 203.16 },     // AI/OpenAI (wide)
  "node-11": { x: 2796.51, y: 271.64, width: 479.82, height: 203.16 },     // AI/OpenAI (wide)
  
  // Row 4 - Code nodes
  "node-12": { x: 1511.55, y: 1294.56, width: 203.16, height: 203.16 },    // Code brackets
  
  // Row 5 - Spreadsheets
  "node-13": { x: 2120.78, y: 1294.56, width: 203.16, height: 203.16 },    // Database/storage
  "node-14": { x: 2120.78, y: 1838.61, width: 203.16, height: 203.16 },    // Spreadsheet
  "node-15": { x: 2798.97, y: 1839.61, width: 203.16, height: 203.16 },    // Spreadsheet
  "node-16": { x: 3421.39, y: 1773.35, width: 203.16, height: 203.16 },    // Spreadsheet
  
  // Row 6 - More spreadsheets and storage
  "node-17": { x: 558.63, y: 1804.53, width: 203.16, height: 203.16 },     // Spreadsheet
  "node-18": { x: 1511.14, y: 1804.53, width: 203.16, height: 203.16 },    // Dollar sign
  
  // Row 7 - Code and workflow nodes
  "node-19": { x: 2798.97, y: 2384.85, width: 203.16, height: 203.16 },    // Dollar sign
  "node-20": { x: 1038.69, y: 2385.32, width: 203.16, height: 203.16 },    // Code brackets
  "node-21": { x: 1511.14, y: 2385.32, width: 203.16, height: 203.16 },    // Globe (web)
  "node-22": { x: 2120.78, y: 2385.32, width: 203.16, height: 203.16 },    // Globe (web)
  
  // Row 8 - Bottom section
  "node-23": { x: 558.64, y: 2349.89, width: 203.16, height: 273.06 },     // API/webhook (tall)
  "node-24": { x: 3417.39, y: 2350.28, width: 203.16, height: 203.16 },    // Globe (web)
  
  // Row 9 - Video and final output
  "node-25": { x: 1511.14, y: 3031.66, width: 203.16, height: 203.16 },    // Pause icon
  "node-26": { x: 2465.72, y: 2521.36, width: 203.16, height: 203.16 },    // Pause icon
  "node-27": { x: 2120.78, y: 3031.66, width: 203.16, height: 203.16 },    // Video/YouTube
  "node-28": { x: 2799.38, y: 3031.66, width: 203.16, height: 203.16 },    // Code brackets (before Telegram)
  "node-29": { x: 558.63, y: 3031.66, width: 203.16, height: 203.16 },     // Video/YouTube
  "node-30": { x: 3430, y: 3031.66, width: 203.16, height: 203.16 },       // Telegram
};

// Node display names
const nodeNames: Record<string, string> = {
  "node-0": "Schedule Trigger",
  "node-1": "Voice Creation",
  "node-2": "Get Timestamps",
  "node-3": "Parse Scripts",
  "node-4": "Select Winner",
  "node-5": "Format Metadata",
  "node-6": "Request Voice",
  "node-7": "Upload Voice",
  "node-8": "Request Captions",
  "node-9": "Script Generation",
  "node-10": "Score and Pick",
  "node-11": "Finalize Metadata",
  "node-12": "Make Captions",
  "node-13": "Upload Captions",
  "node-14": "Look for List",
  "node-15": "Reset List",
  "node-16": "Mark Video",
  "node-17": "Look for Video",
  "node-18": "Check Video",
  "node-19": "If Done",
  "node-20": "Format URL",
  "node-21": "Render Video",
  "node-22": "Get Status",
  "node-23": "Merge URLs",
  "node-24": "Download Results",
  "node-25": "Wait 5 Minutes",
  "node-26": "Wait 5 Seconds",
  "node-27": "Extract URL",
  "node-28": "Extract URL",
  "node-29": "Upload Video",
  "node-30": "Send Notification",
};

export default function WorkflowDiagramReels() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [zoom, setZoom] = useState(0.45);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [lastTouchDistance, setLastTouchDistance] = useState<number | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const handleNodeClick = (nodeId: string) => {
    console.log(`Clicked ${nodeId}`);
  };

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  }, [position]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  }, [isDragging, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Touch handlers for mobile pinch-to-zoom and drag
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      // Pinch zoom
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      setLastTouchDistance(distance);
    } else if (e.touches.length === 1) {
      // Single touch drag
      setIsDragging(true);
      setDragStart({ 
        x: e.touches[0].clientX - position.x, 
        y: e.touches[0].clientY - position.y 
      });
    }
  }, [position]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    
    if (e.touches.length === 2 && lastTouchDistance !== null) {
      // Pinch zoom
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );
      
      const delta = (distance - lastTouchDistance) * 0.01;
      setZoom((prev) => Math.min(Math.max(prev + delta, 0.3), 4));
      setLastTouchDistance(distance);
    } else if (e.touches.length === 1 && isDragging) {
      // Single touch drag
      setPosition({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y,
      });
    }
  }, [isDragging, dragStart, lastTouchDistance]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    setLastTouchDistance(null);
  }, []);

  // Center content on mount
  useEffect(() => {
    if (!isInitialized && containerRef.current) {
      const container = containerRef.current;
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      // SVG aspect ratio (must match actual SVG viewBox)
      const svgWidth = 4180.47;
      const svgHeight = 3507.05;
      const aspectRatio = svgHeight / svgWidth;

      // Content renders at container width (CSS width: 100%)
      // Height is determined by aspect ratio
      const contentWidth = containerWidth;
      const contentHeight = containerWidth * aspectRatio;

      // After scale(zoom) with transformOrigin: 0 0
      const scaledWidth = contentWidth * zoom;
      const scaledHeight = contentHeight * zoom;

      // Center the scaled content
      const x = (containerWidth - scaledWidth) / 2;
      const y = (containerHeight - scaledHeight) / 2;

      setPosition({ x, y });
      setIsInitialized(true);
    }
  }, [isInitialized, zoom]);

  useEffect(() => {
    const viewport = containerRef.current;
    if (!viewport) return;

    const wheelHandler = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      // Get mouse position relative to container
      const rect = viewport.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Determine zoom delta - trackpad pinch sends ctrlKey with smaller deltaY
      const isTrackpad = e.ctrlKey || Math.abs(e.deltaY) < 50;
      const delta = isTrackpad ? e.deltaY * -0.01 : e.deltaY * -0.002;

      setZoom((prevZoom) => {
        const newZoom = Math.min(Math.max(prevZoom + delta, 0.3), 4);
        const zoomRatio = newZoom / prevZoom;

        // Adjust position to zoom towards mouse point
        setPosition((prevPos) => ({
          x: mouseX - (mouseX - prevPos.x) * zoomRatio,
          y: mouseY - (mouseY - prevPos.y) * zoomRatio,
        }));

        return newZoom;
      });
    };

    viewport.addEventListener('wheel', wheelHandler, { passive: false });

    return () => {
      viewport.removeEventListener('wheel', wheelHandler);
    };
  }, []);

  const currentDescription = hoveredNode && nodeDescriptions[hoveredNode] 
    ? nodeDescriptions[hoveredNode]
    : "Hover a node to see what it does.";

  return (
    <div className={styles.diagramContainer}>
      <div 
        ref={containerRef}
        className={styles.svgViewport}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div
          className={styles.svgWrapper}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
            transformOrigin: '0 0',
          }}
        >
          {/* Load the SVG as an image */}
          <img 
            src="/the%20quiet%20takeover%20worflow.svg"
            alt="Reels System Workflow Diagram"
            className={styles.workflowSvg}
            draggable={false}
          />
          
          {/* Overlay invisible hover zones on top of the SVG */}
          <svg 
            className={styles.hoverOverlay}
            viewBox="0 0 4180.47 3507.05"
            preserveAspectRatio="xMidYMid meet"
          >
            {Object.entries(nodePositions).map(([nodeId, pos]) => (
              <g
                key={nodeId}
                id={nodeId}
                onMouseEnter={() => !isDragging && setHoveredNode(nodeId)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => handleNodeClick(nodeId)}
                style={{ cursor: isDragging ? 'grabbing' : 'pointer' }}
              >
                {nodeId === "node-0" ? (
                  // Special path for node-0 with rounded left corners (Clock/Time trigger)
                  <path
                    d="M619.65,271.64h116.11c6.9,0,12.5,5.6,12.5,12.5v178.15c0,6.9-5.6,12.5-12.5,12.5h-116.11c-41.14,0-74.54-33.4-74.54-74.54v-54.08c0-41.14,33.4-74.54,74.54-74.54h0Z"
                    fill="transparent"
                    className={styles.hoverZone}
                  />
                ) : (
                  <rect
                    x={pos.x}
                    y={pos.y}
                    width={pos.width}
                    height={pos.height}
                    rx="12.5"
                    ry="12.5"
                    fill="transparent"
                    className={styles.hoverZone}
                  />
                )}
                {/* Text label below the node */}
                <text
                  x={
                    (nodeId === "node-9" || nodeId === "node-10" || nodeId === "node-11")
                      ? pos.x + pos.width - 330
                      : nodeId === "node-0"
                      ? pos.x + pos.width / 2 - 50
                      : pos.x + pos.width / 2
                  }
                  y={
                    (nodeId === "node-9" || nodeId === "node-10" || nodeId === "node-11")
                      ? pos.y + pos.height / 2 - 40
                      : pos.y + pos.height + 35
                  }
                  textAnchor={
                    (nodeId === "node-9" || nodeId === "node-10" || nodeId === "node-11")
                      ? "start"
                      : "middle"
                  }
                  dominantBaseline="hanging"
                  className={styles.nodeLabel}
                  style={{ 
                    fontSize: 
                      // Wide AI nodes (9, 10, 11) - medium font
                      (nodeId === "node-9" || nodeId === "node-10" || nodeId === "node-11")
                        ? '45px'
                        // Tall webhook node (23)
                        : (nodeId === "node-23")
                        ? '45px'
                        // Longer names - slightly smaller
                        : (nodeId === "node-24" || nodeId === "node-25" || nodeId === "node-26" || nodeId === "node-30")
                        ? '45px'
                        // All other nodes
                        : '50px',
                    filter: (nodeId === "node-9" || nodeId === "node-10" || nodeId === "node-11") ? 'none' : undefined
                  }}
                >
                  {nodeId === "node-9" ? (
                    <>
                      <tspan x={pos.x + pos.width - 330} dy="0">Script</tspan>
                      <tspan x={pos.x + pos.width - 330} dy="1.2em">Generation</tspan>
                    </>
                  ) : nodeId === "node-10" ? (
                    <>
                      <tspan x={pos.x + pos.width - 330} dy="0">Score and</tspan>
                      <tspan x={pos.x + pos.width - 330} dy="1.2em">Pick</tspan>
                    </>
                  ) : nodeId === "node-11" ? (
                    <>
                      <tspan x={pos.x + pos.width - 330} dy="0">Finalize</tspan>
                      <tspan x={pos.x + pos.width - 330} dy="1.2em">Metadata</tspan>
                    </>
                  ) : (
                    nodeNames[nodeId]
                  )}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
      
      <div className={styles.descriptionBox}>
        <p className={styles.descriptionText}>{currentDescription}</p>
      </div>
    </div>
  );
}

