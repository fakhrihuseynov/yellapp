import React, { useCallback } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { CloudUpload, Image as ImageIcon } from '@mui/icons-material';
import { processImageFiles } from '../utils/imageProcessing';

/**
 * ImageUploader Component
 * Handles file selection via drag & drop or file picker
 */
const ImageUploader = ({ onImagesSelected }) => {
  const [isDragging, setIsDragging] = React.useState(false);

  const handleFiles = useCallback(async (files) => {
    if (files && files.length > 0) {
      try {
        const imageURLs = await processImageFiles(files);
        onImagesSelected(imageURLs);
      } catch (error) {
        console.error('Error processing images:', error);
        alert('Error loading images. Please try again.');
      }
    }
  }, [onImagesSelected]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e) => {
    handleFiles(e.target.files);
  }, [handleFiles]);

  return (
    <Paper
      elevation={3}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      sx={{
        p: 4,
        textAlign: 'center',
        border: isDragging ? '3px dashed #1976d2' : '3px dashed #ccc',
        backgroundColor: isDragging ? '#e3f2fd' : '#fafafa',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        minHeight: 200,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 2
      }}
    >
      <ImageIcon sx={{ fontSize: 64, color: '#1976d2', opacity: 0.6 }} />
      
      <Typography variant="h6" gutterBottom>
        Upload Your Photos
      </Typography>
      
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Drag & drop images here or click to browse
      </Typography>
      
      <Button
        variant="contained"
        component="label"
        startIcon={<CloudUpload />}
        sx={{ textTransform: 'none' }}
      >
        Choose Images
        <input
          type="file"
          hidden
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFileInput}
        />
      </Button>
      
      <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
        Supports: JPEG, PNG, WebP, GIF (max 16 images)
      </Typography>
    </Paper>
  );
};

export default ImageUploader;
