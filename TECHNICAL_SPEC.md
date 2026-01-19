# Technical Specification
## **simulation reboot** - Implementation Details

---

## Color System

```
Background:      #000000 (Pure Black)
Text:            #FFFFFF (Pure White)
Accent:          RGB(168, 85, 247) (Purple - dot grid only)
Button Idle:     #666666 (Gray)
Button Hover:    #FFFFFF (White)
```

---

## Typography

**Font Family**: Space Grotesk (Google Fonts)

**Font Weights**:
- `200` - Thin (contact information)
- `400` - Regular (body text)
- `700` - Bold (title slide, emphasized phrases)

**Font Sizes** (responsive):
```css
Title Slide:     clamp(2rem, 5vw, 6rem)
Body Text:       clamp(0.6rem, 1.4vw, 2.2rem)
Mobile Body:     4.5vw
Contact Info:    0.75em (75% of body)
Go Deeper Btn:   clamp(0.5rem, 1vw, 1.6rem)
Go Back Btn:     clamp(0.6rem, 1.2vw, 1rem)
```

**Letter Spacing**:
- Body text: `normal`
- Buttons: `0.05em`
- Title: `normal`

---

## Dot Grid System

### Technical Specifications

```javascript
GRID_SPACING:              48px
DOT_RADIUS:                1px (2px diameter)
DOT_COLOR:                 RGB(168, 85, 247)
DOT_OPACITY_BASE:          0.40
DOT_OPACITY_FADE_IN:       0.75
```

### Rendering

- **Technology**: HTML5 Canvas API
- **Pixel Ratio**: Adapts to `window.devicePixelRatio` (Retina support)
- **Redraw Trigger**: Scroll change ≥ 0.5px
- **Animation Loop**: `requestAnimationFrame` at 60fps
- **Scroll Offset**: `scrollTop % GRID_SPACING` for infinite scroll effect

### Loading Animation

```javascript
GRID_ANIMATION_DURATION:   2000ms (total appearance time)
DOT_FADE_DURATION:         300ms (individual dot fade-in)
DOT_SCALE_MULTIPLIER:      0.8 (scale effect during fade-in)
```

**Algorithm**:
1. Generate all dot positions in grid pattern
2. Shuffle array for random appearance order
3. Distribute appearance over 2000ms using `msPerDot = 2000 / totalDots`
4. Each dot fades in over 300ms with cubic ease-out
5. Temporary opacity boost to 0.75, then settles to 0.40
6. Slight scale effect (1.8x) during fade-in

### Scroll Behavior

- Dots move vertically with scroll offset
- Position calculated: `adjustedY = y - (scrollOffset % GRID_SPACING)`
- Creates infinite parallax effect
- Canvas clears and redraws on each scroll change
- Maintains consistent 48px spacing at all times

---

## Background

```css
background-color: #000000;
```

Single solid color, no gradients or patterns. Dot grid rendered separately on canvas overlay.

---

## Animation System

### Scroll Transitions

```javascript
SCROLL_DURATION:           2200ms
EASE_POWER:                2.5 (cubic ease-out)
WHEEL_DELTA_THRESHOLD:     1 (minimum to trigger)
```

**Easing Function**:
```javascript
customEase(t) = 1 - Math.pow(1 - t, 2.5)
```

**Implementation**:
- Custom `smoothScrollTo()` using `requestAnimationFrame`
- Calculates progress: `elapsed / SCROLL_DURATION`
- Applies easing to progress
- Updates `scrollTop` per frame
- Cancels previous animation if new scroll initiated

### Panel Slide Transition

```css
transition: transform 700ms ease-in-out;
transform: translateX(-100vw);  /* when detail open */
transform: translateX(0);       /* when detail closed */
```

**Container Width**: `200vw` (two 100vw panels side by side)

### Title Slide Animation

```javascript
TITLE_OPACITY_DURATION:    3000ms
TITLE_MASK_DURATION:       5000ms
TITLE_GRADIENT_DURATION:   15000ms (infinite loop)
```

**Gradient Drift Keyframes**:
```css
@keyframes gradientDrift {
  0%, 100% { background-position: 0% 0%; }
  50%      { background-position: 100% 0%; }
}
```

**Gradient Composition**:
```css
background: linear-gradient(90deg, 
  rgba(255,255,255,0.5) 0%, 
  rgba(255,255,255,0.75) 20%, 
  rgba(255,255,255,1) 40%, 
  rgba(255,255,255,0.75) 60%, 
  rgba(255,255,255,0.5) 80%
);
background-size: 200% 100%;
```

### Button Hover Transitions

```css
transition: color 0.3s ease, transform 0.3s ease;

/* Go Deeper */
transform: translateX(2px);  /* on hover */

/* Go Back */
transform: translateX(-2px);  /* on hover */
```

---

## Layout System

### Two-Panel Architecture

```javascript
Container:     width: 200vw
Panel A:       width: 100vw (left)
Panel B:       width: 100vw (right)
Transform:     translateX(-100vw) when detail open
```

### Main Slides Layout (Panel A)

```css
Content Width:         33.33vw
Padding Top:           12vw
Padding Left:          13vw
Padding Right:         2vw
Empty Line Height:     1.5em
```

**Title Slide**:
```css
position: absolute;
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
text-align: center;
```

### Project Detail Layout (Panel B)

```css
Padding:               4rem 0 2rem 3rem
Gap:                   2rem (between sections)
Title Font Size:       clamp(1rem, 2vw, 1.8rem)
Description Font:      clamp(0.55rem, 1vw, 0.8rem)
Tool Name Font:        clamp(0.75rem, 1.3vw, 1rem)
Tool Description:      clamp(0.65rem, 1.15vw, 0.9rem)
```

**Tools Grid**:
```css
display: grid;
grid-template-columns: repeat(2, 1fr);
gap: 3rem 4rem;
```

### Mobile Breakpoint

```css
@media (max-width: 768px) {
  Content Width:       90vw
  Padding Top:         8vh
  Padding Left:        5vw
  Title Position:      15vh from top
  Tools Grid:          1 column
}
```

---

## Slide Structure

**Total Slides**: 9

### Slide Manifest

```
Slide 1:  Title Slide (centered)
          - "simulation reboot"
          - isTitle: true

Slide 2:  Content Slide
          - 6 text lines
          - 1 bold line
          - 2 empty lines

Slide 3:  Content Slide
          - 6 text lines
          - 1 bold line
          - 1 empty line

Slide 4:  Content Slide
          - 1 text line (bold)

Slide 5:  Project Slide - Production Agent
          - 4 text lines
          - projectType: "production"
          - Has "Go deeper" button
          - Shows workflow diagram when opened

Slide 6:  Project Slide - Illustrator Tools
          - 3 text lines
          - projectType: "illustrator"
          - Has "Go deeper" button
          - Shows 4 tools in grid when opened

Slide 7:  Project Slide - Reels System
          - 4 text lines
          - projectType: "fun"
          - Has "Go deeper" button
          - Shows workflow diagram when opened

Slide 8:  Content Slide
          - 4 text lines
          - 2 lines with partial bold (boldWords array)
          - 1 fully bold line

Slide 9:  Contact Slide
          - 8 text lines
          - 2 lines with partial bold
          - 1 fully bold line
          - 3 empty lines
          - 3 thin/small lines (contact info)
          - Chat trigger threshold: 80% intersection
```

---

## Interaction Constants

### Scroll

```javascript
SCROLL_DURATION:              2200ms
EASE_POWER:                   2.5
WHEEL_DELTA_THRESHOLD:        1
```

### Loading

```javascript
CONTENT_SHOW_DELAY:           50ms
IMAGE_LOAD_DELAY:             100ms
COMPLETION_DELAY:             100ms
```

### Chat Visibility

```javascript
CHAT_VISIBILITY_THRESHOLD:    0.8 (intersection ratio)
```

### Timeouts

```javascript
Detail Panel Unmount Delay:   700ms (matches transition)
```

---

## Event Listeners

### Desktop
- `wheel` event (passive: false) - custom scroll handler
- `keydown` event on window - arrow key navigation
- `mousedown`, `mousemove`, `mouseup`, `mouseleave` - drag on workflow diagram

### Mobile
- `touchstart` (passive: true) - capture start position
- `touchmove` (passive: false) - prevent pull-to-refresh
- `touchend` - native scroll-snap handles snapping

### Observers
- `IntersectionObserver` - chat visibility (threshold: 0.8)
- `resize` event - canvas redraw trigger

---

## Scroll Snap (Mobile Only)

```css
@media (max-width: 768px) {
  scroll-snap-type: y mandatory;
  scroll-snap-align: start;
  scroll-snap-stop: always;
}
```

---

## Performance Optimizations

- Scrollbar hidden: `scrollbar-width: none`, `-ms-overflow-style: none`
- Hardware acceleration: `transform: translateZ(0)`
- Canvas redraw throttling: Only on scroll change ≥ 0.5px
- Animation frame cancellation on unmount
- Lazy-loaded components: `dynamic(() => import())` with `ssr: false`
- Error boundaries wrap each major component

---

## Workflow Diagram (Production Agent)

**Total Nodes**: 21

**SVG ViewBox**: `0 0 3598.03 2462.12`

**Node Dimensions**:
- Standard: `203.16 x 203.16`
- Node 19 (AI): `479.82 x 203.16` (wider)
- Border Radius: `12.5px`
- Node 1: Custom path with rounded left corners

**Interaction**:
- Zoom Range: `0.5x` to `3x`
- Zoom Delta: `scrollDeltaY * -0.001`
- Pan: Mouse drag or single-finger touch
- Pinch Zoom: Two-finger touch with distance calculation
- Hover: Shows description in bottom panel

**Initial State**: Auto-centered and scaled to fit viewport

---

## Project Detail Types

```typescript
type ProjectType = "production" | "illustrator" | "fun"
```

**Content Structure**:
```typescript
{
  production: {
    title: string
    description: string
    showWorkflow: true
    workflowType: "production"
  },
  illustrator: {
    title: string
    showWorkflow: false
    tools: Array<{
      name: string
      description: string
    }>
  },
  fun: {
    title: string
    description: string
    showWorkflow: true
    workflowType: "reels"
  }
}
```

---

## Z-Index Layers

```
Loading Screen:           50
Dot Grid (both panels):   0
Slide Content:            10
Buttons:                  20
Chat (not implemented):   100
```

---

## Browser Support Requirements

- Canvas API
- `requestAnimationFrame`
- CSS Grid
- CSS Custom Properties
- CSS `clamp()`
- IntersectionObserver API
- ES6+ JavaScript
- CSS `scroll-snap` (mobile)
- CSS transforms and transitions

