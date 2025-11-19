# Portfolio Presentation Site

Interactive scroll-based presentation website with animated dot field, hover images, and AI chat integration.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## ✨ Features

### 📜 Scroll Experience
- **7 slides** with vertical scroll
- Custom smooth scroll with snap behavior (2.2s duration)
- Cinematic scroll speed with immediate response
- First slide is a centered title with fade-in animation

### 🎨 Visual Design
- **Space Grotesk** font (bold for title, regular for content)
- White text on black background
- Responsive typography with fluid scaling
- Animated purple dot field background (rgba(168, 85, 247, 0.40))

### 🖼️ Interactive Images
- Hover over any phrase to reveal image
- Images appear on right 60% of screen
- Smooth fade transitions (1200ms)
- Left edge fade effect using CSS mask
- Mobile tap support
- Images hidden during scroll, reappear on scroll stop

### 📱 Loading Experience
- Animated dot grid appearing point-by-point
- Random appearance order over 2+ seconds
- All images preloaded before site display
- Each dot has temporary visibility boost on appearance

### 🤖 AI Chat (Placeholder)
- Lazy-loaded on last slide (80% visibility)
- Bottom-right corner placement
- Responsive width (420-520px)
- ~60% viewport height
- Ready for AI integration

## 📁 Project Structure

```
site 4/
├── app/
│   ├── layout.tsx              # Root layout with Space Grotesk font
│   ├── page.tsx                # Main page with scroll logic
│   └── globals.css             # Global styles (simplified)
│
├── components/
│   ├── Slide.tsx               # Individual slide component
│   ├── ContinuousDotField.tsx  # Continuous dot field across all slides
│   ├── HoverImage.tsx          # Hover image with fade effects
│   ├── LoadingScreen.tsx       # Initial loading animation
│   └── AIChat.tsx              # AI chat interface (placeholder)
│
├── public/
│   └── images/                 # Slide images (23 JPG files)
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
└── README.md
```

## 🎯 Slide Content

### Slide 1 (Title)
- Centered, large text
- "SIMULATION REBOOTING"
- Fade-in animation (2s)

### Slides 2-7 (Content)
- Text positioned at left 1/3 of screen
- Images appear on right 3/5 of screen
- Each phrase can trigger an image on hover
- Text in English (portfolio narrative)

## 🖼️ Images

Images are stored in `public/images/` with Portuguese filenames matching the original content structure. Examples:
- `Passou a vida a aperfeiçoar o que sabia.jpg`
- `E um dia… o mundo mudou.jpg`
- `resolver problemas que ainda não têm solução.jpg`
- etc.

**Total:** 23 images (all preloaded on site entry)

## ⚙️ Technical Details

### Technologies
- **Next.js 14.2.0** - React framework
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS

### Key Features
- Canvas API for dot field rendering
- Custom scroll handling with `requestAnimationFrame`
- Image preloading with `<link rel="preload">` and `new Image()`
- CSS `mask-image` for fade effects
- `IntersectionObserver` for lazy loading
- Responsive typography with `clamp()`

### Performance
- ✅ All images preloaded before display
- ✅ Lazy-loaded AI chat component
- ✅ Optimized canvas rendering
- ✅ `prefers-reduced-motion` support
- ✅ No layout shifts

## 🔧 Customization

### Modify Slide Content
Edit `app/page.tsx`:

```typescript
const slides = [
  {
    id: 1,
    isTitle: true,
    content: [
      { text: "your title here", image: null },
    ],
  },
  {
    id: 2,
    content: [
      { text: "Your phrase", image: "/images/your-image.jpg" },
      { text: "Bold phrase", image: "/images/img2.jpg", bold: true },
      { text: "", image: null }, // empty line
    ],
  },
  // ... more slides
];
```

### Add Images
1. Place images in `public/images/`
2. Reference in slide content: `image: "/images/filename.jpg"`
3. Supported formats: JPG, PNG, WebP

### Integrate Real AI
Edit `components/AIChat.tsx` - replace placeholder `handleSend()` with your API:

```typescript
const handleSend = async () => {
  const response = await fetch('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message: input }),
  });
  // ... process response
};
```

## 🎨 Design Specifications

| Element | Value |
|---------|-------|
| **Typography** | Space Grotesk, responsive sizing |
| **Layout** | Text: 33.33vw, Images: 60vw |
| **Dot Grid** | 48×48px spacing, 2px diameter |
| **Dot Color** | rgba(168, 85, 247, 0.40) |
| **Scroll Duration** | 2200ms per slide |
| **Image Transition** | 1200ms fade |
| **Background** | Pure black (#000) |
| **Text Color** | Pure white (#FFF) |

## 📦 Build & Deploy

### Production Build
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## 🐛 Known Issues & Notes

### Future Additions (Not Yet Implemented)
- ⏳ Real AI integration (placeholder exists)
- ⏳ Button to second part of site (not implemented)

### Browser Support
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+

## 📄 License

Custom portfolio project.

---

**Last Updated:** November 2024
**Status:** ✅ Ready for AI integration and second section
