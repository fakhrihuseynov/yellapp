# YellApp Web Prototype

Web-based preview of the YellApp album effects application. Built with React and Material-UI to demonstrate the core features before Android development.

## Features

- 📸 **Image Upload**: Drag & drop or file picker for multiple images
- 🤖 **AI Image Generation**: Generate images from text prompts using AI (no upload needed!)
- 🎨 **13 Advanced Album Effects**:
  - **4-in-1 Collage**: Classic 2x2 grid with framed borders
  - **Carousel Slider**: Auto-playing horizontal carousel with smooth transitions  
  - **Polaroid Frames**: Overlapping polaroid-style frames at artistic angles
  - **Overlay & Scrim**: Brand color tints and gradient overlays
  - **Double Exposure**: Surreal blending of multiple images
  - **Color Splash**: Selective coloring on grayscale
  - **Glitch Effect**: Cyberpunk RGB distortion and corruption
  - **Soft Focus**: Dreamy, minimal, vintage moods
  - **Light Leaks**: Film flare simulation with nostalgic feel
  - **Glassmorphism**: Modern frosted glass UI elements
  - **3D Perspective**: Interactive cursor-reactive tilt
  - **Morphing Animation**: Smooth transitions between images
  - **High/Low Key**: Bright airy vs dark moody lighting
- 🎲 **Smart Random Generator**: Weighted selection based on 2025 trends
- 📱 **Material Design 3**: Modern, clean UI inspired by Material 3

## Quick Start

```bash
# Install dependencies
npm install

# Start development server (opens at http://localhost:3000)
npm start

# Or use
npm run dev
```

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Material-UI (MUI) v5** - Material Design components
- **Swiper.js** - Touch-enabled carousel
- **Emotion** - CSS-in-JS styling
- **Pollinations.AI** - Free AI image generation API

## Project Structure

src/
├── components/
│   ├── ImageUploader.jsx      # Drag & drop file upload
│   ├── AIImageGenerator.jsx   # AI image generation with prompts
│   ├── EffectDisplay.jsx      # Main display controller
│   ├── CollageEffect.jsx      # 4-in-1 grid layout
│   ├── CarouselEffect.jsx     # Swiper carousel
│   ├── FramedEffect.jsx       # Polaroid composite
│   ├── OverlayScrimEffect.jsx # Brand overlays & gradients
│   ├── DoubleExposureEffect.jsx # Surreal blending
│   ├── ColorSplashEffect.jsx  # Selective coloring
│   ├── GlitchEffect.jsx       # Cyberpunk distortion
│   ├── SoftFocusEffect.jsx    # Dreamy moods
│   ├── LightLeaksEffect.jsx   # Film flare simulation
│   ├── GlassmorphismEffect.jsx # Frosted glass UI
│   ├── Perspective3DEffect.jsx # Interactive 3D tilt
│   ├── MorphingEffect.jsx     # Smooth transitions
│   └── HighLowKeyEffect.jsx   # Lighting styles
├── utils/
│   ├── layoutEngine.js        # Effect selection logic (reusable for Android)
│   ├── imageProcessing.js     # Image validation & processing
│   └── aiImageGeneration.js   # AI generation utilities
├── App.jsx                    # Main application
└── index.jsx                  # Entry pointation
└── index.jsx                  # Entry point
```

## How to Use

### Option 1: Upload Photos
1. Click on the **"Upload Photos"** tab
2. Drag & drop images or click "Choose Images"
3. Upload 1-16 photos (JPEG, PNG, WebP, GIF)
4. Click "Generate Random Effect" to apply effects

### Option 2: AI Generate Images
1. Click on the **"AI Generate"** tab
2. Enter a text prompt describing your desired image
   - Example: "A beautiful sunset over mountain peaks, vibrant colors"
3. Select how many images to generate (1-8)
4. Click "Generate" or press Enter
5. Wait a few seconds for AI to create your images
6. Click "Generate Random Effect" to apply effects

### Tips for AI Generation
- Be descriptive and specific
- Include style keywords (photorealistic, artistic, minimalist, cyberpunk)
- Mention colors, lighting, and mood
- Click the lightbulb icon 💡 for random prompt ideas
- Each generation uses a random seed for variety

## Reusable Architecture

The layout logic in `utils/layoutEngine.js` is designed to be portable to Android (Kotlin/Compose):

- **Effect Registry**: Centralized effect definitions with popularity weights
- **Random Selection**: Weighted random algorithm for effect choice
- **Validation**: Image count requirements per effect
- **Modular Components**: Each effect is self-contained

## Available Scripts

- `npm start` - Start dev server on port 3000
- `npm run dev` - Alternative to npm start
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari 14+

## Next Steps

1. ✅ Test album effects in browser
2. 🔄 Refine UI/UX based on feedback
3. 📱 Port logic to Android (Kotlin + Compose)
4. 🎨 Add more effect types (scrapbook, filmstrip, story reels)

## License

MIT
