package com.yellapp.viewmodel

import android.net.Uri
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.yellapp.data.model.EffectType
import com.yellapp.data.model.SelectedEffect
import com.yellapp.utils.LayoutEngine
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class HomeUiState(
    val selectedImages: List<Uri> = emptyList(),
    val selectedEffect: SelectedEffect? = null,
    val isGeneratingEffect: Boolean = false,
    val expandedImageUri: Uri? = null,
    val saveMessage: String? = null
)

class HomeViewModel : ViewModel() {
    
    private val _uiState = MutableStateFlow(HomeUiState())
    val uiState: StateFlow<HomeUiState> = _uiState.asStateFlow()
    
    fun onImagesSelected(uris: List<Uri>) {
        _uiState.value = _uiState.value.copy(
            selectedImages = uris,
            selectedEffect = null // Reset effect when new images selected
        )
    }
    
    fun generateEffect() {
        val imageCount = _uiState.value.selectedImages.size
        if (imageCount == 0) return
        
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(isGeneratingEffect = true)
            
            // Add small delay for visual feedback
            kotlinx.coroutines.delay(300)
            
            val effect = LayoutEngine.selectRandomEffect(imageCount)
            
            _uiState.value = _uiState.value.copy(
                selectedEffect = effect,
                isGeneratingEffect = false
            )
        }
    }
    
    fun clearImages() {
        _uiState.value = HomeUiState()
    }
    
    fun expandImage(uri: Uri?) {
        _uiState.value = _uiState.value.copy(expandedImageUri = uri)
    }
    
    fun saveEffect() {
        viewModelScope.launch {
            // TODO: Implement actual screenshot/save functionality
            // For now, show a message
            _uiState.value = _uiState.value.copy(
                saveMessage = "📸 Effect preview ready! Use screenshot to save."
            )
            
            // Clear message after 3 seconds
            kotlinx.coroutines.delay(3000)
            _uiState.value = _uiState.value.copy(saveMessage = null)
        }
    }
    
    fun clearSaveMessage() {
        _uiState.value = _uiState.value.copy(saveMessage = null)
    }
}
