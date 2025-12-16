package com.yellapp.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.yellapp.data.api.AIImageGenerator
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class AIGenerateUiState(
    val prompt: String = "",
    val imageCount: Int = 2,
    val generatedImageUrls: List<String> = emptyList(),
    val isGenerating: Boolean = false,
    val errorMessage: String? = null,
    val promptHistory: List<String> = emptyList(),
    val expandedImageUrl: String? = null,
    val saveMessage: String? = null
)

class AIGenerateViewModel(
    private val aiGenerator: AIImageGenerator = AIImageGenerator()
) : ViewModel() {
    
    private val _uiState = MutableStateFlow(AIGenerateUiState())
    val uiState: StateFlow<AIGenerateUiState> = _uiState.asStateFlow()
    
    init {
        loadPromptHistory()
    }
    
    fun onPromptChanged(prompt: String) {
        _uiState.value = _uiState.value.copy(prompt = prompt, errorMessage = null)
    }
    
    fun onImageCountChanged(count: Int) {
        _uiState.value = _uiState.value.copy(imageCount = count.coerceIn(1, 6))
    }
    
    fun generateImage() {
        val prompt = _uiState.value.prompt.trim()
        if (prompt.isEmpty()) {
            _uiState.value = _uiState.value.copy(errorMessage = "Please enter a prompt")
            return
        }
        
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(
                isGenerating = true,
                errorMessage = null
            )
            
            try {
                // Generate multiple images
                val imageUrls = mutableListOf<String>()
                repeat(_uiState.value.imageCount) {
                    val imageUrl = aiGenerator.generateImage(prompt)
                    imageUrls.add(imageUrl)
                }
                
                // Add to history
                val updatedHistory = (_uiState.value.promptHistory + prompt)
                    .distinct()
                    .takeLast(10)
                
                _uiState.value = _uiState.value.copy(
                    generatedImageUrls = imageUrls,
                    isGenerating = false,
                    promptHistory = updatedHistory
                )
                
                savePromptHistory(updatedHistory)
            } catch (e: Exception) {
                _uiState.value = _uiState.value.copy(
                    isGenerating = false,
                    errorMessage = "Failed to generate image: ${e.message}"
                )
            }
        }
    }
    
    fun regenerateImage() {
        generateImage()
    }
    
    fun selectPromptFromHistory(prompt: String) {
        _uiState.value = _uiState.value.copy(prompt = prompt)
    }
    
    fun expandImage(url: String?) {
        _uiState.value = _uiState.value.copy(expandedImageUrl = url)
    }
    
    fun downloadImage(imageUrl: String) {
        viewModelScope.launch {
            try {
                // TODO: Implement actual download to gallery
                // For now, show a helpful message
                _uiState.value = _uiState.value.copy(
                    saveMessage = "💾 To save: Long-press image → Save, or take a screenshot!"
                )
                
                // Clear message after 4 seconds
                kotlinx.coroutines.delay(4000)
                _uiState.value = _uiState.value.copy(saveMessage = null)
            } catch (e: Exception) {
                _uiState.value = _uiState.value.copy(
                    errorMessage = "Failed to save image: ${e.message}"
                )
            }
        }
    }
    
    fun clearSaveMessage() {
        _uiState.value = _uiState.value.copy(saveMessage = null)
    }
    
    private fun loadPromptHistory() {
        // TODO: Load from DataStore/SharedPreferences
        // For now, using sample prompts
        val samplePrompts = listOf(
            "Azərbaycan bayrağı",
            "beautiful sunset over mountains",
            "gözəl çiçək"
        )
        _uiState.value = _uiState.value.copy(promptHistory = samplePrompts)
    }
    
    private fun savePromptHistory(history: List<String>) {
        // TODO: Save to DataStore/SharedPreferences
    }
}
