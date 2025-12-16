# YellApp - Complete Project Overview

## Project Structure

```
yellapp/
├── README.md                    # Original project description
├── web-prototype/               # ✅ COMPLETE - React web app
│   ├── src/
│   │   ├── App.jsx             # Main component (tabs, effects, zoom)
│   │   ├── components/         # ImageUploader, AIImageGenerator, EffectDisplay
│   │   └── utils/              # layoutEngine, imageProcessing, aiImageGeneration
│   ├── package.json
│   └── vite.config.js
│
└── android/                     # 🚧 IN PROGRESS - Native Android app
    ├── app/
    │   ├── src/main/
    │   │   ├── java/com/yellapp/
    │   │   │   ├── MainActivity.kt            ✅ Complete
    │   │   │   ├── Navigation.kt              ✅ Complete
    │   │   │   ├── ui/
    │   │   │   │   ├── screens/
    │   │   │   │   │   └── HomeScreen.kt      🔄 Basic structure (needs UI)
    │   │   │   │   └── theme/                 ✅ Complete (M3 theme)
    │   │   │   ├── viewmodel/                 ✅ Complete
    │   │   │   ├── data/
    │   │   │   │   ├── model/                 ✅ Complete
    │   │   │   │   └── api/                   ✅ Complete
    │   │   │   └── utils/                     ✅ Complete
    │   │   └── AndroidManifest.xml            ✅ Complete
    │   └── build.gradle.kts                   ✅ Complete
    ├── build.gradle.kts                       ✅ Complete
    ├── settings.gradle.kts                    ✅ Complete
    ├── gradle.properties                      ✅ Complete
    ├── gradlew                                ✅ Complete
    ├── README.md                              ✅ Complete
    └── SETUP.md                               ✅ Complete
```

## Feature Comparison

| Feature | Web Prototype | Android App |
|---------|--------------|-------------|
| **UI Framework** | React + Material-UI | Jetpack Compose + M3 |
| **Language** | JavaScript | Kotlin |
| **13 Effects** | ✅ All implemented | ⏳ Data models ready, rendering TODO |
| **Image Upload** | ✅ Drag & drop | ⏳ Picker launcher TODO |
| **AI Generation** | ✅ Pollinations.AI | ✅ Logic ready, UI TODO |
| **Azerbaijani Support** | ✅ 100+ word dict | ✅ 50+ word dict |
| **Prompt History** | ✅ localStorage | ⏳ DataStore TODO |
| **Image Zoom** | ✅ Dialog | ⏳ Dialog TODO |
| **Effect Selection** | ✅ Weighted random | ✅ LayoutEngine ready |
| **Tab Navigation** | ✅ MUI Tabs | ✅ NavHost + TabRow |
| **Theme** | ✅ M3 Purple (#6750A4) | ✅ Matching M3 theme |

## Architecture

### Web Prototype (React)
```
User Interaction
    ↓
App.jsx (State: selected tab, images, effect, zoom)
    ├─→ Upload Tab → ImageUploader → layoutEngine.js → EffectDisplay
    └─→ AI Tab → AIImageGenerator → aiImageGeneration.js → Image Grid
```

### Android App (Kotlin)
```
User Interaction
    ↓
MainActivity → YellAppTheme
    ↓
YellAppNavigation → HomeScreen
    ├─→ Upload Tab → ViewModel → LayoutEngine → EffectRenderer
    └─→ AI Tab → AIViewModel → AIImageGenerator → Coil AsyncImage
```

## Implementation Status

### ✅ Completed Components

#### Android Core
1. **MainActivity.kt** - ComponentActivity with edge-to-edge
2. **Navigation.kt** - NavHost setup with Screen sealed class
3. **Theme files** - Color.kt, Theme.kt, Type.kt (M3 purple theme)

#### Data Layer
4. **EffectConfig.kt** - EffectType enum, EffectConfig data class
5. **LayoutEngine.kt** - Weighted random selection, 13 effects with weights
6. **AIImageGenerator.kt** - Pollinations.AI client, Azerbaijani translation

#### State Management
7. **HomeViewModel.kt** - Image selection, effect generation state
8. **AIGenerateViewModel.kt** - Prompt, generation, history state

#### Build System
9. **build.gradle.kts** (root) - AGP 8.2.0, Kotlin 1.9.20
10. **app/build.gradle.kts** - All dependencies (Compose, Coil, Ktor)
11. **AndroidManifest.xml** - Permissions, activity declarations
12. **gradle.properties** - JVM args, AndroidX, parallel builds

### 🔄 Partially Complete

13. **HomeScreen.kt** - Basic tab structure, needs:
    - Image picker implementation
    - LazyGrid for images
    - Effect display integration
    - Image click handlers

### ⏳ TODO (Critical Path)

#### UI Components
14. **EffectRenderer.kt** - Router composable for 13 effects
15. **ImageDialog.kt** - Full-screen zoom with pinch gestures
16. **Upload tab full UI** - Grid, buttons, effect display area
17. **AI tab full UI** - TextField, history chips, AsyncImage

#### Effect Composables (13 files needed)
18-30. Create all effect composables:
    - CollageEffect.kt (LazyGrid 2x2)
    - CarouselEffect.kt (HorizontalPager)
    - FramedEffect.kt (Box with border)
    - OverlayScrimEffect.kt (Box + gradient)
    - DoubleExposureEffect.kt (Alpha blending)
    - ColorSplashEffect.kt (Grayscale + color)
    - GlitchEffect.kt (RGB channel shift)
    - SoftFocusEffect.kt (Blur)
    - LightLeaksEffect.kt (Gradient overlay)
    - GlassmorphismEffect.kt (Blur + transparency)
    - Perspective3DEffect.kt (GraphicsLayer rotationY)
    - MorphingEffect.kt (Animated crossfade)
    - HighLowKeyEffect.kt (Contrast adjustment)

#### Data Persistence
31. **DataStore integration** - Save/load prompt history
32. **Permission handling** - Runtime storage permissions

## Effect Details

### Effect Registry (from LayoutEngine.kt)

| # | Effect Type | Weight | Min Images | Complexity |
|---|-------------|--------|------------|------------|
| 1 | Collage | 15% | 4 | Medium |
| 2 | Carousel | 15% | 3 | Low |
| 3 | Framed | 10% | 2 | Low |
| 4 | Overlay & Scrim | 12% | 1 | Medium |
| 5 | Double Exposure | 8% | 2 | High |
| 6 | Color Splash | 7% | 1 | High |
| 7 | Glitch | 6% | 1 | High |
| 8 | Soft Focus | 8% | 1 | Medium |
| 9 | Light Leaks | 7% | 1 | Medium |
| 10 | Glassmorphism | 5% | 1 | High |
| 11 | 3D Perspective | 3% | 1 | High |
| 12 | Morphing | 2% | 2 | Very High |
| 13 | High/Low Key | 2% | 1 | High |

## Technical Specifications

### Web Prototype
- **React**: 18.3.1
- **Build Tool**: Vite 5.0.12
- **UI Library**: Material-UI 5.15.5
- **Carousel**: Swiper.js 11.0.5
- **Port**: 3001
- **AI API**: Pollinations.AI (no auth)
- **Storage**: localStorage

### Android App
- **Kotlin**: 1.9.20
- **AGP**: 8.2.0
- **Compose BOM**: 2024.01.00
- **Min SDK**: 26 (Android 8.0)
- **Target SDK**: 34 (Android 14)
- **Image Loading**: Coil 2.5.0
- **HTTP Client**: Ktor 2.3.7
- **Navigation**: Navigation Compose 2.7.6
- **Storage**: DataStore (planned)

## Azerbaijani Translation

### Common Words (Subset)
- **bayraq/bayrağı** → flag
- **dağ/dağlar** → mountain/mountains
- **göl** → lake
- **çiçək** → flower
- **gözəl** → beautiful
- **qırmızı** → red
- **göy** → blue
- **yaşıl** → green
- **şəhər** → city
- **azərbaycan** → azerbaijan

### Special Handling
**"Azərbaycan bayrağı"** → Enhanced prompt:
> "Azerbaijan flag waving, national flag of Azerbaijan, three horizontal stripes blue red green with white crescent and star, high quality, realistic"

## Next Steps for Android Development

### Immediate Actions (Priority Order)

1. **Open in Android Studio**
   ```bash
   # Open folder: /Users/fakhri/Desktop/Git/yellapp/android
   ```

2. **Sync Gradle** (automatic in Android Studio)
   - Downloads all dependencies
   - Indexes project
   - Ready to code

3. **Implement HomeScreen UI**
   - Add image picker launcher
   - Create LazyGrid for images
   - Add Generate Effect button
   - Integrate EffectRenderer

4. **Create EffectRenderer.kt**
   - Router for 13 effect types
   - Receives effectType + imageUris
   - Renders appropriate composable

5. **Build First Effect**
   - Start with CollageEffect (simplest)
   - Test with 4 images
   - Validate rendering

6. **Iterate Through Effects**
   - Create remaining 12 effects
   - Test each individually
   - Handle edge cases

7. **Complete AI Tab**
   - TextField for prompt
   - History chips
   - Generate button
   - AsyncImage display
   - Regenerate functionality

8. **Add Persistence**
   - DataStore for prompt history
   - Save/load on app lifecycle

9. **Test End-to-End**
   - Upload photos → Generate effect → View
   - AI prompt → Generate image → View
   - Click images to zoom

### Development Commands

```bash
# Build project
./gradlew build

# Install on device
./gradlew installDebug

# Run tests
./gradlew test

# Clean build
./gradlew clean build

# View logs
adb logcat -s YellApp
```

## Key Differences Web vs Android

| Aspect | Web (React) | Android (Kotlin) |
|--------|-------------|------------------|
| **Image Loading** | `<img src={url}>` | `AsyncImage(model = url)` |
| **State** | `useState` | `StateFlow` in ViewModel |
| **Effects** | React components | Jetpack Composables |
| **Navigation** | MUI Tabs | Navigation Compose |
| **HTTP** | fetch API | Ktor Client |
| **Storage** | localStorage | DataStore |
| **Styling** | CSS/Emotion | Modifier chains |
| **Layout** | Flexbox/Grid | Column/Row/Box |

## Resources & Documentation

- **Android README**: `/android/README.md`
- **Setup Guide**: `/android/SETUP.md`
- **Web Prototype**: Runs on `http://localhost:3001`
- **Main README**: `/README.md`

## Project Timeline

1. **Phase 1**: Web Prototype Creation ✅ (Complete)
2. **Phase 2**: Android Foundation ✅ (Complete - Current)
3. **Phase 3**: Android UI Implementation ⏳ (Next)
4. **Phase 4**: Effect Rendering ⏳ (Upcoming)
5. **Phase 5**: Testing & Polish ⏳ (Future)

## Success Criteria

### Web App ✅
- [x] 13 effects working
- [x] AI generation functional
- [x] Azerbaijani translation
- [x] Prompt history
- [x] Image zoom
- [x] Runs on localhost:3001

### Android App 🎯
- [x] Project compiles
- [x] Material 3 theme
- [x] Navigation works
- [ ] Image picker functional
- [ ] 13 effects render correctly
- [ ] AI generation works
- [ ] Prompt history persists
- [ ] Image zoom works
- [ ] Runs on physical device

---

**Current Status**: Android project foundation complete. Ready for UI implementation in Android Studio.

**Next Action**: Open `/Users/fakhri/Desktop/Git/yellapp/android` in Android Studio and begin implementing HomeScreen.kt
