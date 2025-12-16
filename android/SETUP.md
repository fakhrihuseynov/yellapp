# Android Project Setup Guide

## Quick Start

### Option 1: Open in Android Studio (Recommended)

1. **Open Android Studio**
2. **File → Open**
3. **Navigate to**: `/Users/fakhri/Desktop/Git/yellapp/android`
4. **Click "Open"**
5. **Wait for Gradle sync** (Android Studio will download dependencies automatically)
6. **Click Run** ▶️ button to build and run on device/emulator

### Option 2: Command Line Setup

```bash
cd /Users/fakhri/Desktop/Git/yellapp/android

# Download Gradle wrapper (if not present)
gradle wrapper --gradle-version 8.2

# Sync and build
./gradlew build

# Install on connected device
./gradlew installDebug
```

## Project Status

✅ **Completed**:
- Android project structure
- Gradle build configuration (AGP 8.2.0, Kotlin 1.9.20)
- Material Design 3 theme
- Navigation framework
- Data models (EffectType enum, EffectConfig)
- LayoutEngine utility (effect selection logic)
- ViewModels (HomeViewModel, AIGenerateViewModel)
- AIImageGenerator (Pollinations.AI + Azerbaijani translation)
- Basic HomeScreen composable structure

🚧 **Next Steps** (To Complete Full App):

### 1. Implement HomeScreen UI
Location: `app/src/main/java/com/yellapp/ui/screens/HomeScreen.kt`

Add:
- Image picker launcher with ActivityResultContracts
- LazyGrid for displaying selected images
- Effect generation button
- Effect display area
- Image click to enlarge

### 2. Create Effect Composables
Create 13 files in `app/src/main/java/com/yellapp/ui/effects/`:

- `CollageEffect.kt` - 4-in-1 grid layout
- `CarouselEffect.kt` - Horizontal pager with Accompanist
- `FramedEffect.kt` - Decorative borders with Box
- `OverlayScrimEffect.kt` - Gradient overlays
- `DoubleExposureEffect.kt` - Blended images with alpha
- `ColorSplashEffect.kt` - Grayscale with color accent
- `GlitchEffect.kt` - RGB channel shift
- `SoftFocusEffect.kt` - Blur effect
- `LightLeaksEffect.kt` - Gradient overlays (light simulation)
- `GlassmorphismEffect.kt` - Blur + semi-transparent box
- `Perspective3DEffect.kt` - GraphicsLayer transformations
- `MorphingEffect.kt` - Animated crossfade
- `HighLowKeyEffect.kt` - High contrast adjustments

### 3. Create EffectRenderer.kt
Location: `app/src/main/java/com/yellapp/ui/components/EffectRenderer.kt`

Router composable that renders the correct effect based on `EffectType`:

```kotlin
@Composable
fun EffectRenderer(
    effectType: EffectType,
    imageUris: List<Uri>,
    modifier: Modifier = Modifier
) {
    when (effectType) {
        EffectType.COLLAGE -> CollageEffect(imageUris, modifier)
        EffectType.CAROUSEL -> CarouselEffect(imageUris, modifier)
        // ... all 13 effects
    }
}
```

### 4. Add Image Picker Permissions
Update `AndroidManifest.xml` - Already added:
- ✅ `READ_MEDIA_IMAGES` (Android 13+)
- ✅ `READ_EXTERNAL_STORAGE` (Android 12 and below)

Add permission request in HomeScreen:
```kotlin
val launcher = rememberLauncherForActivityResult(
    ActivityResultContracts.PickMultipleVisualMedia()
) { uris ->
    viewModel.onImagesSelected(uris)
}
```

### 5. Implement AI Generate Tab
Update `AIGenerateTab` composable in HomeScreen.kt:

Add:
- TextField for prompt input
- Prompt history chips (clickable)
- Generate button
- Loading indicator
- AsyncImage from Coil to display generated image
- Regenerate button
- Click to enlarge

### 6. Add Image Zoom Dialog
Create: `app/src/main/java/com/yellapp/ui/components/ImageDialog.kt`

Full-screen dialog with:
- AsyncImage or Image composable
- Pinch to zoom (using Modifier.transformable)
- Close button

### 7. Add Prompt History Persistence
Update `AIGenerateViewModel.kt`:

Replace TODO methods with DataStore:
```kotlin
private val Context.dataStore by preferencesDataStore("prompt_history")

private fun loadPromptHistory() {
    viewModelScope.launch {
        context.dataStore.data.collect { prefs ->
            val history = prefs[PROMPT_HISTORY_KEY] ?: emptySet()
            _uiState.update { it.copy(promptHistory = history.toList()) }
        }
    }
}
```

### 8. Test Build

```bash
# Check for errors
./gradlew build

# Install on device
./gradlew installDebug

# View logs
adb logcat | grep YellApp
```

## Common Issues

### Gradle Sync Failed
- **Solution**: Invalidate Caches → File → Invalidate Caches / Restart
- Check internet connection for dependency downloads

### SDK Not Found
- **Solution**: Tools → SDK Manager → Install Android SDK 34
- Set `ANDROID_HOME` environment variable

### Kotlin Version Mismatch
- **Solution**: File → Project Structure → Use Kotlin 1.9.20

### Missing Dependencies
- **Solution**: Run `./gradlew --refresh-dependencies`

## Development Workflow

1. **Code**: Edit `.kt` files in Android Studio
2. **Build**: Gradle auto-builds on save (or Cmd+F9)
3. **Run**: Click Run button (Shift+F10)
4. **Debug**: Click Debug button (Ctrl+D)
5. **Logs**: View Logcat panel at bottom

## File Organization

```
app/src/main/java/com/yellapp/
├── MainActivity.kt              ← Entry point
├── Navigation.kt                ← Routes
├── ui/
│   ├── screens/
│   │   └── HomeScreen.kt        ← Main UI ⚠️ Needs completion
│   ├── components/              ← TODO: Create
│   │   ├── EffectRenderer.kt    ← Effect router
│   │   └── ImageDialog.kt       ← Zoom dialog
│   ├── effects/                 ← TODO: Create 13 files
│   │   ├── CollageEffect.kt
│   │   └── ...
│   └── theme/                   ← ✅ Complete
├── viewmodel/                   ← ✅ Complete
├── data/
│   ├── model/                   ← ✅ Complete
│   └── api/                     ← ✅ Complete
└── utils/                       ← ✅ Complete
```

## Resources

- [Jetpack Compose Docs](https://developer.android.com/jetpack/compose)
- [Coil Image Loading](https://coil-kt.github.io/coil/compose/)
- [Ktor Client](https://ktor.io/docs/client.html)
- [Material Design 3](https://m3.material.io/)

## Contact

For questions about web prototype → React code in `/web-prototype`
For Android development → Continue with steps above

---

**Next Command**: Open `/Users/fakhri/Desktop/Git/yellapp/android` in Android Studio
