package com.yellapp.utils

import android.net.Uri
import com.yellapp.data.model.EffectConfig
import com.yellapp.data.model.EffectType
import com.yellapp.data.model.SelectedEffect
import kotlin.random.Random

/**
 * Layout Engine - Core logic for selecting and generating album layouts
 * Translated from web prototype layoutEngine.js
 */
object LayoutEngine {
    
    // Effect metadata with popularity weights (2025 trends)
    private val effectRegistry = listOf(
        EffectConfig(EffectType.COLLAGE, "4-in-1 Collage", 0.15f, 4),
        EffectConfig(EffectType.CAROUSEL, "Carousel Slider", 0.15f, 3),
        EffectConfig(EffectType.FRAMED, "Framed Composite", 0.10f, 2),
        EffectConfig(EffectType.OVERLAY_SCRIM, "Overlay & Scrim", 0.12f, 1),
        EffectConfig(EffectType.DOUBLE_EXPOSURE, "Double Exposure", 0.08f, 2),
        EffectConfig(EffectType.COLOR_SPLASH, "Color Splash", 0.07f, 1),
        EffectConfig(EffectType.GLITCH, "Glitch Effect", 0.06f, 1),
        EffectConfig(EffectType.SOFT_FOCUS, "Soft Focus", 0.08f, 1),
        EffectConfig(EffectType.LIGHT_LEAKS, "Light Leaks", 0.07f, 1),
        EffectConfig(EffectType.GLASSMORPHISM, "Glassmorphism", 0.05f, 1),
        EffectConfig(EffectType.PERSPECTIVE_3D, "3D Perspective", 0.03f, 1),
        EffectConfig(EffectType.MORPHING, "Morphing Animation", 0.02f, 2),
        EffectConfig(EffectType.HIGH_LOW_KEY, "High/Low Key", 0.02f, 1)
    )
    
    /**
     * Selects a random layout effect based on popularity weights
     * and available images
     */
    fun selectRandomEffect(imageCount: Int): SelectedEffect? {
        // Filter effects that can work with current image count
        val availableEffects = effectRegistry.filter { 
            imageCount >= it.minImages 
        }
        
        if (availableEffects.isEmpty()) {
            return null
        }
        
        // Calculate total weight
        val totalWeight = availableEffects.sumOf { it.weight.toDouble() }.toFloat()
        
        // Generate random number
        val randomValue = Random.nextFloat() * totalWeight
        
        // Select effect based on weighted probability
        var cumulativeWeight = 0f
        for (effect in availableEffects) {
            cumulativeWeight += effect.weight
            if (randomValue <= cumulativeWeight) {
                return SelectedEffect(effect.type, effect.name)
            }
        }
        
        // Fallback to last effect
        return availableEffects.lastOrNull()?.let {
            SelectedEffect(it.type, it.name)
        }
    }
    
    /**
     * Get list of available effects for current image count
     */
    fun getAvailableEffects(imageCount: Int): List<EffectConfig> {
        return effectRegistry.filter { imageCount >= it.minImages }
    }
}
