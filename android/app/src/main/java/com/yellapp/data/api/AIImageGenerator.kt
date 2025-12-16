package com.yellapp.data.api

import io.ktor.client.*
import io.ktor.client.engine.android.Android

/**
 * AI Image Generator using Pollinations.AI API
 * Translated from web prototype aiImageGeneration.js
 */
class AIImageGenerator {
    
    private val client = HttpClient(Android)
    
    // Azerbaijani to English translation map (subset from web version)
    private val azerbaijaniDict = mapOf(
        // Flag
        "bayraq" to "flag",
        "bayrağı" to "flag",
        
        // Nature
        "dağ" to "mountain",
        "dağlar" to "mountains",
        "göl" to "lake",
        "çay" to "river",
        "dəniz" to "sea",
        "meşə" to "forest",
        "çiçək" to "flower",
        "ağac" to "tree",
        
        // Weather
        "günəş" to "sun",
        "ay" to "moon",
        "ulduz" to "star",
        "yağış" to "rain",
        "qar" to "snow",
        
        // Colors
        "qırmızı" to "red",
        "göy" to "blue",
        "yaşıl" to "green",
        "sarı" to "yellow",
        "ağ" to "white",
        "qara" to "black",
        
        // Adjectives
        "gözəl" to "beautiful",
        "böyük" to "big",
        "kiçik" to "small",
        "yeni" to "new",
        "köhnə" to "old",
        
        // Places
        "şəhər" to "city",
        "kənd" to "village",
        "ev" to "house",
        "bağ" to "garden",
        "park" to "park",
        
        // Animals
        "pişik" to "cat",
        "it" to "dog",
        "quş" to "bird",
        "at" to "horse",
        
        // Common words
        "və" to "and",
        "ilə" to "with",
        "üçün" to "for",
        "azərbaycan" to "azerbaijan",
        "bakı" to "baku"
    )
    
    /**
     * Translates Azerbaijani words to English
     */
    private fun translatePrompt(prompt: String): String {
        val lowerPrompt = prompt.lowercase()
        
        // Special handling for Azerbaijan flag
        if (lowerPrompt.contains("azərbaycan") && 
            (lowerPrompt.contains("bayraq") || lowerPrompt.contains("bayrağı"))) {
            return "Azerbaijan flag waving, national flag of Azerbaijan, three horizontal stripes blue red green with white crescent and star, high quality, realistic"
        }
        
        // Translate individual words
        var translated = lowerPrompt
        azerbaijaniDict.forEach { (az, en) ->
            translated = translated.replace(az, en)
        }
        
        // Add quality descriptors
        if (!translated.contains("high quality") && !translated.contains("detailed")) {
            translated = "$translated, high quality, detailed, vibrant colors"
        }
        
        return translated
    }
    
    /**
     * Generates image URL using Pollinations.AI
     */
    suspend fun generateImage(prompt: String): String {
        val translatedPrompt = translatePrompt(prompt)
        val encodedPrompt = java.net.URLEncoder.encode(translatedPrompt, "UTF-8")
        
        // Pollinations.AI free API endpoint
        return "https://image.pollinations.ai/prompt/$encodedPrompt"
    }
    
    fun close() {
        client.close()
    }
}
