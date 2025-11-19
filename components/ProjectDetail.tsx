"use client";

import { ProjectType } from "@/app/page";
import styles from "./ProjectDetail.module.css";
import WorkflowDiagram from "./WorkflowDiagram";
import WorkflowDiagramReels from "./WorkflowDiagramReels";

interface ProjectDetailProps {
  projectType: ProjectType;
  onClose: () => void;
}

const projectContent = {
  production: {
    title: "PRODUCTION AGENT",
    description: "This workflow monitors the GGWEB website for new jobs, reads the job sheets, and stores structured data in Supabase. It then creates formatted Trello cards, locates the corresponding Google Drive folder, generates standardized filenames with all printing specifications, and sends a complete summary to Telegram. Each job is delivered fully organized and ready for production.",
    showWorkflow: true,
    workflowType: "production" as const,
  },
  illustrator: {
    title: "ILLUSTRATOR TOOLS",
    showWorkflow: false,
    tools: [
      {
        name: "Automatic Tiling & Overlap Generator",
        description: "Divides large artwork into print-ready tiles based on a selected vinyl width. Offers three predefined roll sizes, customizable overlap, and a choice between vertical or horizontal tiling. Generates perfectly aligned tiles with the exact overlap needed for production and installation, removing all manual slicing work."
      },
      {
        name: "Manual Tiling Using Custom Cut Lines",
        description: "Creates tiles using custom cut lines placed directly inside the file. Instead of relying on roll sizes, the script reads guide lines to determine tile dimensions and applies the selected overlap to each division. Useful for layouts that require irregular tile sizes or complete manual control over the divisions."
      },
      {
        name: "Auto-Fill Template Duplicator",
        description: "Duplicates a template artboard into multiple variations and fills each copy with provided data values. After selecting the text fields, the script collects all lists of values, builds a grid of artboards, and preserves all formatting, masks, groups, and structure while replacing only the text. Ideal for generating large batches of similar designs such as labels, badges, tickets, or tags in one automated pass."
      },
      {
        name: "Validation Sheet Builder",
        description: "Creates a complete validation sheet automatically from multiple PDF files. Reads filenames to extract client and job details, imports artwork into a template, adds measurements and layout information, and exports a final validation PDF ready for approval. Eliminates repetitive steps such as resizing, positioning, labeling, adding dimensions, and exporting."
      }
    ]
  },
  fun: {
    title: "REELS SYSTEM",
    description: "This workflow automatically writes four new scripts, scores them to pick the best one, generates optimized YouTube metadata, and creates the voiceover and captions using ElevenLabs and OpenAI Whisper. Then it grabs a base video created with Higgsfield.ai and stored in Google Drive via Google Sheets, sends the video, voice, and subtitles to a Docker/FFmpeg microservice to render the final Short, uploads it to YouTube, and sends the Shorts link to Telegram while updating the tracker so that the base video is marked as used.",
    showWorkflow: true,
    workflowType: "reels" as const,
  },
};

export default function ProjectDetail({ projectType, onClose }: ProjectDetailProps) {
  const content = projectContent[projectType];

  return (
    <div className={styles.detailPanel}>
      <div className={styles.detailContent}>
        <div className={styles.header}>
          <h2 className={styles.detailTitle}>{content.title}</h2>
          <button 
            onClick={onClose} 
            className={styles.backButton}
            aria-label="Go back"
          >
            Go back
          </button>
        </div>
        <div className={styles.contentWrapper}>
          <div className={styles.leftSection}>
            {'description' in content && content.description && (
              <div className={styles.detailDescription}>
                {content.description}
              </div>
            )}
            {'tools' in content && content.tools && (
              <div className={styles.toolsContainer}>
                {content.tools.map((tool, index) => (
                  <div key={index} className={styles.toolItem}>
                    <h3 className={styles.toolName}>{tool.name}</h3>
                    <p className={styles.toolDescription}>{tool.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          {content.showWorkflow && 'workflowType' in content && (
            <div className={styles.workflowSection}>
              {content.workflowType === 'production' ? <WorkflowDiagram /> : <WorkflowDiagramReels />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

