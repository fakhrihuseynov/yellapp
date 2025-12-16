package com.yellapp.data.model

/**
 * Available effect types - matches web prototype layoutEngine.js
 */
enum class EffectType {
    COLLAGE,
    CAROUSEL,
    FRAMED,
    OVERLAY_SCRIM,
    DOUBLE_EXPOSURE,
    COLOR_SPLASH,
    GLITCH,
    SOFT_FOCUS,
    LIGHT_LEAKS,
    GLASSMORPHISM,
    PERSPECTIVE_3D,
    MORPHING,
    HIGH_LOW_KEY
}

/**
 * Effect configuration with metadata
 */
data class EffectConfig(
    val type: EffectType,
    val name: String,
    val weight: Float,
    val minImages: Int
)

/**
 * Selected effect result
 */
data class SelectedEffect(
    val type: EffectType,
    val name: String
)
