
# Album Effects: Android Photo Collage & Carousel App (2025)

This mobile app applies **album-style effects** to your uploaded pictures and automatically generates **random layouts**: 4-in-1 frames, collages, carousels, and fresh 2025-style templates. Built with **Kotlin** and **Jetpack Compose (Material 3)** for a modern, fast, and maintainable Android experience.

---

## 🌐 Web Prototype (Quick Preview)

Before building the full Android app, try our **React-based web prototype** to test the album effects in your browser!

### Quick Start
```bash
cd web-prototype
npm install
npm start
```

The app will open at **http://localhost:3000**

### Web Prototype Features
- ✨ **Upload multiple images** (drag & drop or file picker)
- 🎨 **Three album effects:**
  - **4-in-1 Collage**: Classic 2x2 grid with framed borders
  - **Carousel Slider**: Auto-playing horizontal carousel with smooth transitions
  - **Polaroid Frames**: Overlapping polaroid-style frames at artistic angles
- 🎲 **Random effect generator** with popularity-weighted selection
- 📱 **Material Design 3** inspired UI
- 🔄 **Reusable architecture** - layout logic structured for future Android (Compose) implementation

### Folder Structure
```
web-prototype/
├── src/
│   ├── components/
│   │   ├── ImageUploader.jsx      # Upload UI with drag & drop
│   │   ├── EffectDisplay.jsx      # Main display controller
│   │   ├── CollageEffect.jsx      # 4-in-1 grid layout
│   │   ├── CarouselEffect.jsx     # Swiper-based carousel
│   │   └── FramedEffect.jsx       # Polaroid composite
│   ├── utils/
│   │   ├── layoutEngine.js        # Random effect selection logic
│   │   └── imageProcessing.js     # Image handling utilities
│   ├── App.jsx                    # Main app component
│   └── index.jsx                  # Entry point
├── package.json
└── vite.config.js
```

### Tech Stack (Web)
- **Framework**: React 18 + Vite
- **UI Library**: Material-UI (MUI) v5
- **Carousel**: Swiper.js
- **Build Tool**: Vite (fast development server)

---

## Why this app (and why these effects)?
- **Collages & carousels are trending in 2025** for storytelling and engaging posts; our app leans into those patterns.
- **Material 3 carousels** in Compose provide native, adaptive UI for multi-browse, uncontained, hero, and full‑screen galleries, perfect for dynamic photo showcases.

---

## Tech Stack (2025‑ready)
- **Language:** Kotlin — Google’s preferred modern language for Android development; concise, safe, interoperable with Java. citeturn1search15
- **UI:** Jetpack Compose with **Material Design 3** (M3) — expressive theming, dynamic color, and updated components. citeturn1search31
- **Carousels:** Compose **HorizontalMultiBrowseCarousel**, **HorizontalUncontainedCarousel**, and (M3 1.4.0) **HorizontalCenteredHeroCarousel** for hero layouts. citeturn1search7turn1search9turn1search36
- **IDE:** Android Studio **Otter 2 Feature Drop (2025.2.2)** — latest stable channel. citeturn1search20turn1search22
- **Android OS/APIs:** Target **Android 15 (API level 35)** per Google Play requirements effective **Aug 31, 2025**; compileSdk 35; recommended **minSdk 23+** to align with current AndroidX/Compose baselines. citeturn1search38turn1search37turn1search39
- **AI assistance:** GitHub Copilot **Chat & Agent mode** integrated with VS Code for multi‑step coding tasks and automated PRs. citeturn1search43turn1search44

---

## Features
- **Auto‑random album effects**: one‑tap generation of collage grids (e.g., 4‑in‑1), framed composites, and carousels.
- **Smart layout engine**: picks a layout based on photo count, aspect ratio, and popularity trends (collages/carousels).
- **Composable frames & themes**: Material 3 theming with dynamic color and brand palettes.
- **Adaptive carousel types**: multi‑browse (many items visible), uncontained (flow past edges), hero (centered emphasis), and full‑screen.

---

## System Requirements
- **Android OS**: target **Android 15 (API 35)**; support devices down to **Android 6.0 (API 23)** or higher. Set `compileSdk=35`, `targetSdk=35`, `minSdk>=23`.
- **Android Studio**: **Otter 2 Feature Drop (2025.2.2)** or newer (stable).
- **Language**: **Kotlin**.

---

## Quick Start (Android Studio)
1. **Install Android Studio (stable)** — Otter 2 Feature Drop (2025.2.2).
2. **Create a new project** -> *Empty Compose Activity* -> Language: **Kotlin**.
3. **Configure Gradle (build.gradle.kts):**
   ```kotlin
   android {
       namespace = "com.example.albumeffects"
       compileSdk = 35 // Android 15
       defaultConfig {
           applicationId = "com.example.albumeffects"
           minSdk = 23
           targetSdk = 35
           versionCode = 1
           versionName = "1.0.0"
       }
       buildFeatures { compose = true }
       composeOptions { kotlinCompilerExtensionVersion = "<latest>" }
   }

   dependencies {
       // Compose BOM (Dec 2025)
       implementation(platform("androidx.compose:compose-bom:2025.12.00"))
       implementation("androidx.compose.ui:ui")
       implementation("androidx.compose.material3:material3:1.4.0")
       implementation("androidx.compose.ui:ui-tooling-preview")
       debugImplementation("androidx.compose.ui:ui-tooling")
   }
   ```
   Use the Compose **BOM 2025.12.00** and Material3 **1.4.0** (stable). Replace `<latest>` if needed per release notes.

4. **Enable carousel components** in UI code:
   ```kotlin
   @Composable
   fun GalleryCarousel(items: List<ImageBitmap>) {
       val state = rememberCarouselState { items.size }
       HorizontalMultiBrowseCarousel(
           state = state,
           preferredItemWidth = 320.dp,
           itemSpacing = 8.dp,
       ) { index ->
           Image(
               bitmap = items[index],
               contentDescription = "photo",
               modifier = Modifier
                   .fillMaxWidth()
                   .height(220.dp)
                   .clip(MaterialTheme.shapes.extraLarge),
               contentScale = ContentScale.Crop
           )
       }
   }
   ```
   Based on Material 3 carousel APIs.

---

## Alternative Setup (VS Code + GitHub Copilot Agent)
You can scaffold and iterate on the project in **VS Code** using **Copilot Chat & Agent mode**:

1. **Install** VS Code + *GitHub Copilot* and *GitHub Copilot Chat* extensions.
2. **Open Copilot Edits** -> select **Agent** mode; prompt it to *create an Android (Kotlin, Compose) app* with our Gradle config and dependencies.
3. To delegate background tasks (e.g., *add collage generator*, *write unit tests*), use the `#copilotCodingAgent` tool from Copilot Chat; Copilot opens a **draft PR** and works in a cloud dev environment you can review in VS Code.
4. For chat workflows and inline edits, follow the VS Code **Getting started with chat** tutorial.

---

## Implementing Album Effects

### 1) Random Layout Selection
- Build a layout registry (collage grids, framed composites, carousel types). Weight "popular 2025" patterns such as collages and carousels to appear more often.

### 2) Collage Engine (Compose)
- Use `LazyVerticalGrid` / custom Canvas to place 2–16 images per collage; apply frames via `Modifier.border` + shape masks.

### 3) Carousel Engine (Compose M3)
- Provide multiple carousel types:
  - **HorizontalMultiBrowseCarousel** for browsing many photos.
  - **HorizontalUncontainedCarousel** for edge‑overflow visuals.
  - **HorizontalCenteredHeroCarousel** (M3 1.4.0) for a centered focus item with side peeks.

### 4) Theming & Frames
- Use **Material 3** theming with dynamic color; define brand palettes via Theme Builder or Compose color schemes.

---

## Build & Run
```bash
# From Android Studio
Build -> Make Project
Run -> Select device/emulator

# From Gradle (CLI)
./gradlew assembleDebug
adb install app/build/outputs/apk/debug/app-debug.apk
```

---

## Publishing Checklist (Google Play, 2025)
- **Target API level 35** (Android 15) for new apps/updates by **Aug 31, 2025**; existing apps must target **API 34+** to remain discoverable.
- Align `compileSdk`, `targetSdk` to 35; choose `minSdk >= 23` for modern AndroidX support.

---

## Project Structure
```
app/
  src/main/
    java/com/example/albumeffects/
      ui/      # Compose screens, carousels, grids
      model/   # Photo, Effect, Layout models
      engine/  # Collage & carousel generators
    res/
      drawable/
      values/
      mipmap/
  build.gradle.kts
settings.gradle.kts
```

---

## Roadmap
- Advanced collage templates (scrapbook, filmstrip, story reels).
- Photo Picker integration and enhancements.
- Export/share presets (PNG/JPEG/WebP) and social‑ready sizes.

---

## Contributing
PRs welcome. Use GitHub Copilot Agent to propose multi‑file edits with draft PRs; review all changes locally.

---

## License
MIT (or your organization’s license).

