# Site Description - User Experience
## **simulation reboot** – A Visual Journey

---

## Visual Design

### Colors
- **Background**: Pure black
- **Text**: Pure white
- **Accent Color**: Bright purple - used only for the dot grid
- **Interactive Elements**: Gray buttons that turn white when you hover over them

### Typography
- **Font**: Space Grotesk - a clean, modern geometric typeface
- **Styles**:
  - Regular weight for reading text
  - Bold for the title and emphasized phrases
  - Thin, delicate weight for contact information
- **Sizing**:
  - The title "simulation reboot" is very large and commanding
  - Body text is comfortably readable, scaling smoothly from desktop to mobile
  - Contact information is noticeably smaller and lighter
  - Buttons are subtle and understated

---

## The Animated Dot Grid Background

### What You See
A perfect grid of tiny purple dots covers the entire screen. The dots are small, delicate, and evenly spaced - like a constellation pattern. They glow with a soft purple light that's bright enough to see but dim enough not to distract from the text.

### How It Moves

**When Loading:**
1. You arrive at a pure black screen
2. Over about 2 seconds, purple dots begin appearing randomly across the space
3. Each dot fades in smoothly, glowing slightly brighter as it appears
4. They don't appear in any predictable order - it feels organic, like stars emerging at dusk
5. Once all dots have appeared, they settle into a calm, steady glow

**When Scrolling:**
- As you scroll down through the slides, the dot grid moves with you
- The dots slide upward as you scroll down, creating a sense of depth
- It feels like you're moving through an infinite space filled with dots
- The grid maintains perfect spacing - dots never bunch up or spread apart
- The movement is perfectly smooth and fluid
- The same dot grid continues seamlessly when you slide to the project detail pages

---

## How the Site is Organized

### Two Screens That Slide

The site has two full screens that slide horizontally:

**Left Screen - The Main Story**
- Contains 9 slides that scroll vertically
- Each slide fills your entire screen
- This is what you see first when you arrive

**Right Screen - Project Details**
- Shows detailed information about each project
- Hidden off to the right at first
- Slides into view when you click "Go deeper" on a project

**The Sliding Movement:**
- When you open project details, the entire view smoothly slides left
- It takes less than a second to complete the slide
- The purple dot grid continues seamlessly across both screens
- It feels like physically sliding a panel to reveal what's behind it

### Where Things Appear

**Main Story Slides:**
- Text sits in the left third of the screen
- The right side remains open and spacious
- The title slide is centered perfectly in the middle of the screen
- On mobile, text expands to fill most of the width

**Project Details:**
- Title appears at the top
- Description or tool information on the left
- Interactive workflow diagram on the right (for Production Agent and Reels System)
- Everything is arranged in two columns for easy reading

---

## How You Navigate

### Moving Through Slides

**On Desktop:**
- **Mouse wheel**: Scroll smoothly between slides - each transition takes about 2 seconds and feels cinematic
- **Arrow keys**: Use Up/Down to move between slides, Left to close project details, Right to open them
- The scrolling is highly responsive - even the slightest wheel movement triggers a slide change
- The movement has a pleasant easing that starts fast and slows down smoothly

**On Mobile:**
- **Touch and swipe**: Scroll naturally with your finger
- Each slide snaps perfectly into place as you scroll
- Swiping feels smooth and responsive

**Keyboard Shortcuts:**
- **↑/↓ arrows**: Move up and down through slides
- **→ arrow**: Open project details (when you're on a project slide)
- **← arrow**: Close project details and return to the main story

### Buttons You Can Click

**"Go deeper" Button:**
- Shows up on the three project slides (Production Agent, Illustrator Tools, Reels System)
- Appears in subtle gray below the project description
- When you hover: It turns bright white and shifts slightly to the right
- Clicking it slides the entire view left to reveal full project details

**"Go back" Button:**
- Appears on every project detail page
- Displays as semi-transparent white text
- When you hover: It becomes fully bright white and shifts slightly to the left
- Clicking it returns you to the main story slides

---

## The Nine Slides - Complete Text Content

### **Slide 1: Title Slide**
**Layout**: Centered on screen

**Text**:
```
simulation reboot
```

**Visual Effects**:
- Uppercase lettering
- Animated gradient background that drifts horizontally
- The gradient creates a shimmer effect moving across the text over 15 seconds
- Text appears with a 3-second fade-in
- Gradient colors: From 50% white → 75% white → 100% white → 75% white → 50% white
- The gradient travels continuously in an infinite loop

---

### **Slide 2**
**Layout**: Text positioned in left third of screen

**Text**:
```
You build expertise for years,
and then everything shifts.


Every month, there's something
none of us were prepared for.
```

**Formatting**:
- "and then everything shifts." - **Bold**
- Two empty lines separate the two thoughts

---

### **Slide 3**
**Layout**: Text positioned in left third of screen

**Text**:
```
I followed the usual path:
good schools, a Design degree,
two years of Prepress work.

Then it became clear:
the old pace was gone.
```

**Formatting**:
- "the old pace was gone." - **Bold**
- One empty line separates the background from the realization

---

### **Slide 4**
**Layout**: Text positioned in left third of screen

**Text**:
```
So I adapted.
```

**Formatting**:
- All text is **Bold**
- Single short statement for dramatic effect

---

### **Slide 5: Production Agent Project**
**Layout**: Text positioned in left third of screen, "Go deeper" button below

**Text**:
```
For production,
I built an agent that reads job sheets,
extracts specs, connects tools,
and prepares the work early.
```

**Interactive Element**: "Go deeper" button

**Detail Panel Content (when opened)**:

**Title**: `PRODUCTION AGENT`

**Description**:
```
This workflow watches the GGWEB website for new jobs, reads the job sheets, 
and saves clean data into Supabase. Then it creates Trello cards with all the 
relevant information formatted, finds the correct Google Drive folder, generates 
file names with all the printing specifications, and sends everything you need 
to Telegram so each job is ready to produce.
```

**Right Side**: Interactive workflow diagram with 21 numbered nodes showing the complete automation process

---

### **Slide 6: Illustrator Tools Project**
**Layout**: Text positioned in left third of screen, "Go deeper" button below

**Text**:
```
In Illustrator,
I built tools that cut and duplicate artboards,
add cut lines and export with precision.
```

**Interactive Element**: "Go deeper" button

**Detail Panel Content (when opened)**:

**Title**: `ILLUSTRATOR TOOLS`

**Four Tools in Two-Column Grid**:

**Tool 1: Automatic Tiling & Overlap Generator**
```
Automatically divides a large artwork into print-ready tiles based on your 
chosen vinyl width. You select one of three roll sizes, set the overlap value, 
and choose whether the tiling should run vertically or horizontally. The script 
then slices the artwork into perfectly aligned tiles with the exact overlap 
needed for printing and installation, removing all manual slicing work.
```

**Tool 2: Manual Tiling Using Custom Cut Lines**
```
Generates tiles using custom cut lines you place directly in the file. Instead 
of selecting a roll size, the script reads your guide lines to determine the 
exact tile widths and heights, then applies the chosen overlap to every division. 
Ideal for cases where you want full control over tile sizes or need irregular 
divisions.
```

**Tool 3: Auto-Fill Template Duplicator**
```
Duplicates a template artboard into many variations and fills each copy with 
different data you provide. You select the text fields, enter all the lists of 
values, and the script builds a grid of artboards, preserving all formatting, 
masks, groups, and layout while swapping only the text. Perfect for creating 
large batches of similar items — labels, IDs, tags, tickets, QR codes — in one 
single operation.
```

**Tool 4: Validation Sheet Builder**
```
Creates a complete validation sheet automatically from multiple PDFs. It reads 
the filenames to extract client and job information, imports the artwork into 
a pre-built template, adds measurements and layout details, and exports a final 
validation PDF ready to send for approval. This eliminates all the repetitive 
tasks in validation-sheet creation: resizing artwork, placing files, labeling, 
adding dimensions, and exporting.
```

---

### **Slide 7: Reels System Project**
**Layout**: Text positioned in left third of screen, "Go deeper" button below

**Text**:
```
For fun,
I built a system where reels make themselves,
scripts and voices generate,
and videos move from idea to upload.
```

**Interactive Element**: "Go deeper" button

**Detail Panel Content (when opened)**:

**Title**: `REELS SYSTEM`

**Description**:
```
This workflow automatically writes four new scripts, scores them to pick the 
best one, generates optimized YouTube metadata, and creates the voiceover and 
captions using ElevenLabs and OpenAI Whisper. Then it grabs a base video created 
with Higgsfield.ai and stored in Google Drive via Google Sheets, sends the video, 
voice, and subtitles to a Docker/FFmpeg microservice to render the final Short, 
uploads it to YouTube, and sends the Shorts link to Telegram while updating the 
tracker so that the base video is marked as used.
```

**Right Side**: Interactive workflow diagram showing the complete automation pipeline

---

### **Slide 8**
**Layout**: Text positioned in left third of screen

**Text**:
```
And one thing became clear:
what matters now is curiosity, not certainty.
Those who learn early become the reference.
Speed decides who leads.
```

**Formatting**:
- "curiosity, not certainty" - **Bold** (only these specific words)
- "Speed decides who leads." - **Bold** (entire line)

---

### **Slide 9: Contact & Call to Action**
**Layout**: Text positioned in left third of screen

**Text**:
```
If you value action over words,
solving over complaining,

let's build what's next.



António Portugal e Castro
antonio.td.pc@gmail.com
+351 910222344
```

**Formatting**:
- "action over words" - **Bold** (only these specific words)
- "solving over complaining" - **Bold** (only these specific words)
- "let's build what's next." - **Bold** (entire line)
- Contact information (last 3 lines) - **Thin weight (200)** and **75% font size**
- Three empty lines separate the call to action from contact details

---

## The Interactive Workflow Diagrams

**You'll see these for**: Production Agent and Reels System projects

### What They Look Like
The workflow diagram appears as a large flowchart on the right side of the detail page. For the Production Agent, there are 21 steps shown as rounded rectangles, each numbered and labeled. Connector lines show how information flows from one step to the next.

### How You Explore Them

**On Desktop:**
- **Click and drag** anywhere to move around the diagram
- **Scroll wheel** to zoom in and out - you can zoom up to 3 times larger or down to half size
- **Hover over any step** to see what it does

**On Mobile:**
- **Drag with one finger** to move around
- **Pinch with two fingers** to zoom in and out
- Everything is sized to be easy to touch

### What Happens When You Interact
When you first open the details, the diagram is centered and sized to fit nicely on your screen. At the bottom, you see the text: **"Hover a node to see what it does."**

As you move your mouse over any step in the workflow, the bottom panel immediately updates to show a detailed explanation of what that step does. The explanations are clear and describe the action in plain language.

You can zoom in to read small details, pan around to explore the full workflow, and hover over each step to understand the complete automation process from start to finish.

---

## What Makes It Feel Smooth

### The Experience
- **No scrollbars**: The interface is completely clean - no distracting scroll indicators
- **Buttery smooth animations**: Everything moves fluidly without any choppiness
- **Crystal clear on all screens**: Text and graphics look sharp on regular and high-resolution displays
- **Respects your preferences**: If you have motion sensitivity settings enabled on your device, animations adjust accordingly

### On Mobile
- **Natural touch**: Tapping and swiping feels responsive and immediate
- **No bounce effects**: The screen doesn't bounce when you reach the top or bottom
- **Smooth momentum**: Scrolling has a natural, physics-based feel
- **App-like interface**: You can't accidentally select text while navigating
- **No pull-to-refresh**: Pulling down at the top won't trigger a page reload

### When Loading
- The dot grid animation keeps you engaged while everything prepares
- The loading screen looks and feels like part of the main site - same black background, same purple dots
- When loading completes, the content fades in smoothly
- Nothing jumps around or shifts position as the page loads

---

## The Complete Experience

### What You See First
Pure black. Then, slowly, purple dots begin to appear - randomly scattered across the darkness, each one fading in with a gentle glow. It's mesmerizing, like watching stars emerge at twilight. After about two seconds, when all the dots have appeared, the words "simulation reboot" materialize at the center of your screen. The text shimmers with a subtle animated gradient that flows across the letters, making them come alive.

### Moving Through the Story
Scroll down or press the down arrow, and the entire screen glides smoothly to reveal the next slide. The movement takes about two seconds - slow enough to feel cinematic, fast enough to keep momentum. The purple dots slide upward with you, creating a sense of moving through space. 

Each slide delivers a single idea in clean, bold text positioned on the left:
- A reflection on how expertise becomes outdated
- A personal background story  
- A moment of decision: "So I adapted."
- Three concrete projects that demonstrate that adaptation
- A philosophy about what matters now
- An invitation to connect

### Diving Into Projects
On three slides, you'll see a gray "Go deeper" button below the text. When you hover over it, it lights up white and nudges slightly to the right, inviting you to click.

Click it, and something unexpected happens: the entire screen slides left, as if you're pulling open a drawer. The main story slides away, and detailed project information slides into view from the right. The purple dot background continues seamlessly - you're still in the same space, just viewing a different layer.

For the **Production Agent** and **Reels System**, you see large workflow diagrams on the right side showing all 21 automated steps. You can drag around the diagram, zoom in to examine details, and hover over any step to read exactly what it does.

For the **Illustrator Tools**, you see four tools arranged in a grid, each with a title and a detailed description of what it automates.

A subtle "Go back" button lets you return to the main story whenever you're ready.

### The Story It Tells
The narrative follows a clear arc:
1. The world changes faster than anyone can keep up
2. Traditional paths don't prepare you for constant disruption  
3. The solution is adaptation through action
4. Here are three concrete examples of building solutions to real problems
5. What matters now isn't certainty - it's curiosity and speed
6. An open invitation to collaborate with others who value action

### How It Feels
Everything about the experience feels **intentional**:

**Visually** - The stark contrast between pure black and pure white keeps your attention focused. The purple dots add just enough visual interest to make the space feel alive without ever competing with the text.

**Motion** - Every movement is smooth and purposeful. Scrolling feels cinematic. The slide transitions feel physical, like moving between rooms. Hovering over buttons provides immediate, satisfying feedback.

**Typography** - The Space Grotesk font is clean and modern. Bold text emphasizes key ideas. Thin text recedes for secondary information. Everything is effortlessly readable.

**Interaction** - Everything responds instantly to your input. Scroll a little, move a slide. Hover over a button, it reacts. Click a workflow step, the description appears immediately.

**Pacing** - The site controls the rhythm. You can't rush through slides. Each transition takes time, forcing you to pause and absorb each thought before moving to the next.

This isn't a typical portfolio website with sections and menus. It's a linear narrative experience that unfolds like a presentation, revealing information progressively. You're not browsing - you're being guided through a story about adaptation, with the execution of the site itself demonstrating the technical capability being described.

