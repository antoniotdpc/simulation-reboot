"use client";

import { forwardRef } from "react";
import { ProjectType } from "@/app/page";
import styles from "./Slide.module.css";

// Layout constants
const CONTENT_WIDTH = "33.33vw";
const CONTENT_PADDING_TOP = "12vw";
const CONTENT_PADDING_LEFT = "13vw";
const CONTENT_PADDING_RIGHT = "2vw";
const EMPTY_LINE_HEIGHT = "1.5em";

// Title slide animation constants
const TITLE_OPACITY_DURATION = "3s";
const TITLE_MASK_DURATION = "5s";
const TITLE_GRADIENT_DURATION = "15s";

interface PhraseContent {
  text: string;
  image: string | null;
  bold?: boolean;
  boldWords?: string[];
  thin?: boolean;
  small?: boolean;
}

interface SlideProps {
  content: PhraseContent[];
  isLoading?: boolean;
  showContent?: boolean;
  isFirstSlide?: boolean;
  isTitleSlide?: boolean;
  projectType?: ProjectType;
  onGoDeeper?: (projectType: ProjectType) => void;
}

const Slide = forwardRef<HTMLDivElement, SlideProps>(({ content, isLoading = false, showContent = true, isFirstSlide = false, isTitleSlide = false, projectType, onGoDeeper }, ref) => {

  const handleGoDeeper = () => {
    if (projectType && onGoDeeper) {
      onGoDeeper(projectType);
    }
  };

  const renderPhrase = (phrase: PhraseContent, index: number) => {
    if (!phrase.text) {
      return (
        <div 
          key={index} 
          className={styles.emptyLine}
          style={{ '--empty-line-height': EMPTY_LINE_HEIGHT } as React.CSSProperties}
        />
      );
    }

    let displayText = phrase.text;
    let parts: JSX.Element[] = [];

    if (phrase.bold) {
      parts = [<strong key={0}>{displayText}</strong>];
    } else if (phrase.boldWords && phrase.boldWords.length > 0) {
      let remainingText = displayText;
      let keyCounter = 0;

      phrase.boldWords.forEach((boldWord) => {
        const idx = remainingText.indexOf(boldWord);
        if (idx !== -1) {
          if (idx > 0) {
            parts.push(<span key={keyCounter++}>{remainingText.substring(0, idx)}</span>);
          }
          parts.push(<strong key={keyCounter++}>{boldWord}</strong>);
          remainingText = remainingText.substring(idx + boldWord.length);
        }
      });

      if (remainingText) {
        parts.push(<span key={keyCounter++}>{remainingText}</span>);
      }
    } else if (phrase.thin) {
      parts = [<span key={0} style={{ fontWeight: 200 }}>{displayText}</span>];
    } else {
      parts = [<span key={0}>{displayText}</span>];
    }

    const className = phrase.small ? `${styles.phrase} ${styles.phraseSmall}` : styles.phrase;
    const styleProps = phrase.small ? { fontSize: '0.75em' } : {};

    return (
      <div key={index} className={className} style={styleProps}>
        {parts}
      </div>
    );
  };

  // Layout do slide de título (centralizado)
  if (isTitleSlide) {
    const titleClasses = `relative z-10 ${styles.titleSlide} ${
      isFirstSlide && showContent ? styles.titleSlideVisible : styles.titleSlideHidden
    }`;

    return (
      <div ref={ref} className="relative h-screen w-screen overflow-hidden slide-snap">
        <div
          className={titleClasses}
          style={{
            '--opacity-duration': TITLE_OPACITY_DURATION,
            '--mask-duration': TITLE_MASK_DURATION,
            '--gradient-duration': TITLE_GRADIENT_DURATION,
            transition: isFirstSlide 
              ? `opacity ${TITLE_OPACITY_DURATION} ease-out, -webkit-mask-position ${TITLE_MASK_DURATION} cubic-bezier(0.7, 0, 0.9, 1), mask-position ${TITLE_MASK_DURATION} cubic-bezier(0.7, 0, 0.9, 1)`
              : 'none',
          } as React.CSSProperties}
        >
          {content[0]?.text}
        </div>
      </div>
    );
  }

  // Layout normal (esquerda)
  return (
    <div ref={ref} className="relative h-screen w-screen overflow-hidden slide-snap">
      <div
        className={`absolute top-0 left-0 h-screen box-border opacity-100 relative z-10 text-white text-responsive ${styles.contentContainer}`}
        style={{
          '--content-width': CONTENT_WIDTH,
          '--content-padding-top': CONTENT_PADDING_TOP,
          '--content-padding-left': CONTENT_PADDING_LEFT,
          '--content-padding-right': CONTENT_PADDING_RIGHT,
        } as React.CSSProperties}
      >
        {content.map((phrase, index) => renderPhrase(phrase, index))}
        
        {projectType && onGoDeeper && (
          <button 
            onClick={handleGoDeeper}
            className={styles.goDeeperButton}
            aria-label="Go deeper into project details"
          >
            Go deeper
          </button>
        )}
      </div>
    </div>
  );
});

Slide.displayName = "Slide";

export default Slide;

