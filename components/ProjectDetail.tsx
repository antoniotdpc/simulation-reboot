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
    description: "This workflow watches the GGWEB website for new jobs, reads the job sheets, and saves clean data into Supabase. Then it creates Trello cards with all the relevant information formatted, finds the correct Google Drive folder, generates file names with all the printing specifications, and sends everything you need to Telegram so each job is ready to produce.",
    showWorkflow: true,
    workflowType: "production" as const,
  },
  illustrator: {
    title: "ILLUSTRATOR TOOLS",
    showWorkflow: false,
    tools: [
      {
        name: "Automatic Tiling & Overlap Generator",
        description: "Automatically divides a large artwork into print-ready tiles based on your chosen vinyl width. You select one of three roll sizes, set the overlap value, and choose whether the tiling should run vertically or horizontally. The script then slices the artwork into perfectly aligned tiles with the exact overlap needed for printing and installation, removing all manual slicing work."
      },
      {
        name: "Manual Tiling Using Custom Cut Lines",
        description: "Generates tiles using custom cut lines you place directly in the file. Instead of selecting a roll size, the script reads your guide lines to determine the exact tile widths and heights, then applies the chosen overlap to every division. Ideal for cases where you want full control over tile sizes or need irregular divisions."
      },
      {
        name: "Auto-Fill Template Duplicator",
        description: "Duplicates a template artboard into many variations and fills each copy with different data you provide. You select the text fields, enter all the lists of values, and the script builds a grid of artboards, preserving all formatting, masks, groups, and layout while swapping only the text. Perfect for creating large batches of similar items — labels, IDs, tags, tickets, QR codes — in one single operation."
      },
      {
        name: "Validation Sheet Builder",
        description: "Creates a complete validation sheet automatically from multiple PDFs. It reads the filenames to extract client and job information, imports the artwork into a pre-built template, adds measurements and layout details, and exports a final validation PDF ready to send for approval. This eliminates all the repetitive tasks in validation-sheet creation: resizing artwork, placing files, labeling, adding dimensions, and exporting."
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

