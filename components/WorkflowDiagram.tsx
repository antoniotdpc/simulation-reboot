"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import styles from "./WorkflowDiagram.module.css";

// Node descriptions mapped to positions based on workflow step
const nodeDescriptions: Record<string, string> = {
  "node-1": "Checks on a time schedule if there is new work to process, so the workflow starts automatically.",
  "node-2": "Looks at the GGWEB production page and collects all the jobs that are currently listed there.",
  "node-3": "Cleans the GGWEB data and turns it into a simple list of jobs with their codes and PDF links.",
  "node-4": "Checks the Supabase database to see which jobs are already stored.",
  "node-5": "Tidies the Supabase results so each job is in a clear format that can be compared with GGWEB.",
  "node-6": "Compares GGWEB jobs with Supabase jobs and keeps only the jobs that are new.",
  "node-7": "Waits a short time so GGWEB can finish loading all job information before the next steps run.",
  "node-8": "For each new job, downloads its job sheet as a PDF file from the GGWEB link.",
  "node-9": "Opens each downloaded PDF and pulls out the text so the system can read it.",
  "node-10": "Takes the raw text and picks out useful details like client, quantities, dates, and notes.",
  "node-11": "Saves those cleaned job details into the ggweb_jobs table in Supabase.",
  "node-12": "If one Obra has several VObra lines, groups them into a single, easy-to-read job summary.",
  "node-13": "Converts internal client IDs into clear client names using a mapping table.",
  "node-14": "Creates a card on the Trello board for each job, so the task appears in the production pipeline.",
  "node-15": "Searches Google Drive for the folder that matches the job code.",
  "node-16": "Builds a direct Google Drive link to the job folder so it can be opened with one click.",
  "node-17": "Creates a standard filename prefix from job details, keeping names consistent.",
  "node-18": "Sends an error message to the Telegram chat if something fails at this stage.",
  "node-19": "Uses an AI model to suggest clear, detailed AF file names based on the job information.",
  "node-20": "Combines client, job details, folder link, and AF names into one short summary message.",
  "node-21": "Sends that final summary message to the Telegram chat so all key info is in one place.",
};

// Node positions - exact coordinates from the SVG file
// Each rect class="st15" represents a node background
const nodePositions: Record<string, { x: number; y: number; width: number; height: number }> = {
  "node-1": { x: 274.07, y: 324.53, width: 203.16, height: 203.16 },    // 1. Schedule Trigger
  "node-2": { x: 965.27, y: 324.53, width: 203.16, height: 203.16 },    // 2. Get GGWEB Jobs (was node-4)
  "node-3": { x: 1657.27, y: 324.53, width: 203.16, height: 203.16 },   // 3. Format GGWEB Jobs (was node-6)
  "node-4": { x: 2181.68, y: 116.88, width: 203.16, height: 203.16 },   // 4. Get Supabase Jobs (was node-10)
  "node-5": { x: 2588.18, y: 116.7, width: 203.16, height: 203.16 },    // 5. Format Supabase Jobs (was node-12)
  "node-6": { x: 3037.38, y: 290.24, width: 203.16, height: 203.16 },   // 6. Find GGWEB Jobs Missing (was node-15)
  "node-7": { x: 274.07, y: 774.6, width: 203.16, height: 203.16 },     // 7. Wait (was node-2)
  "node-8": { x: 965.27, y: 774.6, width: 203.16, height: 203.16 },     // 8. Download PDF (was node-5)
  "node-9": { x: 1657.08, y: 774.6, width: 203.16, height: 203.16 },    // 9. Extract Text
  "node-10": { x: 2386.27, y: 774.6, width: 203.16, height: 203.16 },   // 10. Format PDF (was node-13)
  "node-11": { x: 3037.96, y: 774.6, width: 203.16, height: 203.16 },   // 11. Insert in Supabase (was node-16)
  "node-12": { x: 269.87, y: 1254.59, width: 203.16, height: 203.16 },  // 12. Group VObra (was node-3)
  "node-13": { x: 1653.57, y: 1254.59, width: 203.16, height: 203.16 }, // 13. Client Names (was node-11)
  "node-14": { x: 3037.52, y: 1254.59, width: 203.16, height: 203.16 }, // 14. Create a card (was node-17)
  "node-15": { x: 274.51, y: 1774.47, width: 203.16, height: 203.16 },  // 15. Search Job Folder (was node-7)
  "node-16": { x: 759.12, y: 1774.47, width: 203.16, height: 203.16 },  // 16. Create Folder Link (was node-8)
  "node-17": { x: 1241.02, y: 1774.47, width: 203.16, height: 203.16 }, // 17. Build Prefix (was node-14)
  "node-18": { x: 1243.24, y: 2088.84, width: 203.16, height: 203.16 }, // 18. Send Error Message
  "node-19": { x: 1656.46, y: 1774.47, width: 479.82, height: 203.16 }, // 19. Create File Names
  "node-20": { x: 2485.04, y: 1774.47, width: 203.16, height: 203.16 }, // 20. Format Message
  "node-21": { x: 3037.25, y: 1774.47, width: 203.16, height: 203.16 }, // 21. Send Message
};

// Node display names - mapping position to the correct workflow step
// Based on user's mapping: position -> workflow step number
const nodeNames: Record<string, string> = {
  "node-1": "1. Schedule Trigger",
  "node-2": "2. Get GGWEB Jobs",
  "node-3": "3. Format GGWEB Jobs",
  "node-4": "4. Get Supabase Jobs",
  "node-5": "5. Format Supabase Jobs",
  "node-6": "6. Find GGWEB Jobs Missing in Supabase",
  "node-7": "7. Wait",
  "node-8": "8. Download PDF",
  "node-9": "9. Extract Text",
  "node-10": "10. Format PDF",
  "node-11": "11. Insert in Supabase",
  "node-12": "12. Group VObra",
  "node-13": "13. Client Names",
  "node-14": "14. Create a card",
  "node-15": "15. Search Job Folder",
  "node-16": "16. Create Folder Link",
  "node-17": "17. Build Prefix",
  "node-18": "18. Send Error Message",
  "node-19": "19. Create File Names",
  "node-20": "20. Format Message",
  "node-21": "21. Send Message",
};

export default function WorkflowDiagram() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [zoom, setZoom] = useState(0.5);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [lastTouchDistance, setLastTouchDistance] = useState<number | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const handleNodeClick = (nodeId: string) => {
    // Optional: could add click behavior
    console.log(`Clicked ${nodeId}`);
  };

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 0) { // Left click only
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
      setZoom((prev) => Math.min(Math.max(prev + delta, 0.5), 3));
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
      const svgWidth = 3598.03;
      const svgHeight = 2462.12;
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

  // Prevent page scroll and handle zoom with native wheel event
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
      const delta = isTrackpad ? e.deltaY * -0.01 : e.deltaY * -0.001;

      setZoom((prevZoom) => {
        const newZoom = Math.min(Math.max(prevZoom + delta, 0.3), 3);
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
            src="/SPA%20worflow.svg"
            alt="n8n Workflow Diagram"
            className={styles.workflowSvg}
            draggable={false}
          />
          
          {/* Overlay invisible hover zones on top of the SVG */}
          <svg 
            className={styles.hoverOverlay}
            viewBox="0 0 3598.03 2462.12"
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
                {nodeId === "node-1" ? (
                  // Special path for Schedule Trigger with rounded left corners
                  <path
                    d="M348.61,324.53h116.11c6.9,0,12.5,5.6,12.5,12.5v178.15c0,6.9-5.6,12.5-12.5,12.5h-116.11c-41.14,0-74.54-33.4-74.54-74.54v-54.08c0-41.14,33.4-74.54,74.54-74.54h0Z"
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
                  x={nodeId === "node-19" ? pos.x + pos.width - 330 : pos.x + pos.width / 2}
                  y={nodeId === "node-19" ? pos.y + pos.height / 2 - 40 : pos.y + pos.height + 35}
                  textAnchor={nodeId === "node-19" ? "start" : "middle"}
                  dominantBaseline="hanging"
                  className={styles.nodeLabel}
                  style={{ 
                    fontSize: 
                      // node 19 inside the node
                      (nodeId === "node-19")
                        ? '45px'
                        // nodes 4 and 5 need smallest font
                        : (nodeId === "node-4" || nodeId === "node-5")
                        ? '35px'
                        // nodes 15 and 16 need medium font
                        : (nodeId === "node-15" || nodeId === "node-16")
                        ? '45px'
                        // All other nodes
                        : '50px',
                    filter: nodeId === "node-19" ? 'none' : undefined
                  }}
                >
                  {nodeId === "node-6" ? (
                    <>
                      <tspan x={pos.x + pos.width / 2} dy="0">6. Find GGWEB Jobs</tspan>
                      <tspan x={pos.x + pos.width / 2} dy="1.2em">Missing in Supabase</tspan>
                    </>
                  ) : nodeId === "node-19" ? (
                    <>
                      <tspan x={pos.x + pos.width - 330} dy="0">19. Create File</tspan>
                      <tspan x={pos.x + pos.width - 330} dy="1.2em">Names</tspan>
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

