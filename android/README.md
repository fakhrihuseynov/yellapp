# YellApp Android

Native Android version of YellApp album effects application.

## Project Structure

```
android/
├── app/
│   ├── src/main/
│   │   ├── java/com/yellapp/
│   │   │   ├── MainActivity.kt           # Entry point
│   │   │   ├── Navigation.kt             # Navigation setup
│   │   │   ├── ui/
│   │   │   │   ├── screens/
│   │   │   │   │   └── HomeScreen.kt     # Main screen with tabs
│   │   │   │   └── theme/                # Material Design 3 theme
│   │   │   │       ├── Color.kt
│   │   │   │       ├── Theme.kt
│   │   │   │       └── Type.kt
│   │   │   ├── viewmodel/
│   │   │   │   ├── HomeViewModel.kt      # Upload photos state
│   │   │   │   └── AIGenerateViewModel.kt # AI generation state
│   │   │   ├── data/
│   │   │   │   ├── model/
│   │   │   │   │   └── EffectConfig.kt   # Effect data models
│   │   │   │   └── api/
│   │   │   │       └── AIImageGenerator.kt # Pollinations.AI integration
│   │   │   └── utils/
│   │   │       └── LayoutEngine.kt       # Effect selection logic
│   │   └── AndroidManifest.xml
│   └── build.gradle.kts                  # App build configuration
├── build.gradle.kts                      # Root build configuration
└── settings.gradle.kts                   # Project settings
```

## Tech Stack

- **Language**: Kotlin 1.9.20
- **UI Framework**: Jetpack Compose (BOM 2024.01.00)
- **Architecture**: MVVM with ViewModels
- **Image Loading**: Coil 2.5.0
- **HTTP Client**: Ktor 2.3.7
- **Navigation**: Navigation Compose 2.7.6
- **Material Design**: Material 3
- **Min SDK**: 26 (Android 8.0)
- **Target SDK**: 34 (Android 14)

## Features

### ✅ Implemented
- Material Design 3 theme matching web prototype
- Navigation framework with NavHost
- Data models for 13 effect types
- LayoutEngine with weighted random selection
- HomeViewModel for image state management
- AIGenerateViewModel for AI generation
- AIImageGenerator with Pollinations.AI API
- Azerbaijani language translation (50+ words)

### 🚧 In Progress
- HomeScreen UI (tabs, image display)
- Image picker with permissions
- Effect rendering composables (13 effects)
- Prompt history persistence
- Image zoom dialog

## Effect Types

1. **Collage** - 4-in-1 grid layout
2. **Carousel** - Swipeable slider
3. **Framed** - Decorative borders
4. **Overlay & Scrim** - Text overlays with gradient
5. **Double Exposure** - Blended images
6. **Color Splash** - Selective color
7. **Glitch** - Digital distortion
8. **Soft Focus** - Dreamy blur
9. **Light Leaks** - Film-inspired effects
10. **Glassmorphism** - Frosted glass UI
11. **3D Perspective** - Depth illusion
12. **Morphing** - Animated transitions
13. **High/Low Key** - Extreme contrast

## Setup Instructions

### Prerequisites
- Android Studio Hedgehog (2023.1.1) or later
- JDK 17 or later
- Android SDK with API 34

### Build & Run

1. **Open in Android Studio**
   ```bash
   cd android
   # Open this folder in Android Studio
   ```

2. **Sync Gradle**
   - Android Studio will automatically sync dependencies
   - Wait for Gradle build to complete

3. **Run on Device/Emulator**
   - Select device from toolbar
   - Click Run (▶️) button
   - Or use: `./gradlew installDebug`

### Build Commands

```bash
# Debug build
./gradlew assembleDebug

# Release build
./gradlew assembleRelease

# Run tests
./gradlew test

# Clean build
./gradlew clean build
```

## Development Status

**Current Phase**: Core Architecture Complete

**Next Steps**:
1. Implement HomeScreen UI with image picker
2. Create effect rendering composables
3. Add permission handling for storage access
4. Implement prompt history with DataStore
5. Create image zoom dialog
6. Test all 13 effects on device

## Dependencies

```kotlin
// Jetpack Compose
implementation(platform("androidx.compose:compose-bom:2024.01.00"))
implementation("androidx.compose.ui:ui")
implementation("androidx.compose.material3:material3")
implementation("androidx.compose.ui:ui-tooling-preview")

// Image loading
implementation("io.coil-kt:coil-compose:2.5.0")

// HTTP client
implementation("io.ktor:ktor-client-core:2.3.7")
implementation("io.ktor:ktor-client-cio:2.3.7")

// Navigation
implementation("androidx.navigation:navigation-compose:2.7.6")

// Lifecycle
implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.7.0")
```

## AI Image Generation

- **Service**: Pollinations.AI (free, no API key required)
- **Endpoint**: `https://image.pollinations.ai/prompt/{encoded_prompt}`
- **Translation**: Azerbaijani -> English (50+ word dictionary)
- **Special Handling**: Azerbaijan flag prompts with detailed descriptors

## Azerbaijani Support

Supported words include:
- **Nature**: dağ (mountain), göl (lake), çiçək (flower)
- **Colors**: qırmızı (red), göy (blue), yaşıl (green)
- **Common**: gözəl (beautiful), şəhər (city)
- **Flag**: Azərbaycan bayrağı -> detailed flag description

## Theme Colors

```kotlin
Primary: #6750A4        // Purple
Secondary: #625B71      // Muted purple
Tertiary: #7D5260       // Mauve
```

Matches web prototype Material Design 3 theme.

## License

Private project - YellApp album effects application.
