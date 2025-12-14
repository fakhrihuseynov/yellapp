# YellApp Web Prototype

Web-based preview of the YellApp album effects application. Built with React and Material-UI to demonstrate the core features before Android development.

## Features

- 📸 **Image Upload**: Drag & drop or file picker for multiple images
- 🎨 **Three Album Effects**:
  - **4-in-1 Collage**: Classic 2x2 grid with framed borders
  - **Carousel Slider**: Auto-playing horizontal carousel with smooth transitions  
  - **Polaroid Frames**: Overlapping polaroid-style frames at artistic angles
- 🎲 **Random Effect Generator**: Weighted random selection based on 2025 trends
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

## Project Structure

```
src/
├── components/
│   ├── ImageUploader.jsx      # Drag & drop file upload
│   ├── EffectDisplay.jsx      # Main display controller
│   ├── CollageEffect.jsx      # 4-in-1 grid layout
│   ├── CarouselEffect.jsx     # Swiper carousel
│   └── FramedEffect.jsx       # Polaroid composite
├── utils/
│   ├── layoutEngine.js        # Effect selection logic (reusable for Android)
│   └── imageProcessing.js     # Image validation & processing
├── App.jsx                    # Main application
└── index.jsx                  # Entry point
```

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
