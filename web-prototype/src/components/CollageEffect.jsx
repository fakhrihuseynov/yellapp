import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

/**
 * CollageEffect Component
 * Displays images in a 4-in-1 grid layout with frames
 * Mimics popular Instagram/social media collage style
 */
const CollageEffect = ({ images }) => {
  // Use first 4 images for the collage
  const displayImages = images.slice(0, 4);
  
  // Fill with placeholder if less than 4 images
  while (displayImages.length < 4) {
    displayImages.push(null);
  }

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        4-in-1 Collage Grid
      </Typography>
      
      <Paper
        elevation={4}
        sx={{
          p: 2,
          backgroundColor: '#fff',
          borderRadius: 2
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 2,
            aspectRatio: '1 / 1'
          }}
        >
          {displayImages.map((image, index) => (
            <Box
              key={index}
              sx={{
                position: 'relative',
                overflow: 'hidden',
                border: '4px solid #fff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                borderRadius: 2,
                backgroundColor: image ? 'transparent' : '#f5f5f5',
                aspectRatio: '1 / 1'
              }}
            >
              {image ? (
                <img
                  src={image}
                  alt={`Collage image ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              ) : (
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#bbb'
                  }}
                >
                  <Typography variant="body2">Empty</Typography>
                </Box>
              )}
            </Box>
          ))}
        </Box>
      </Paper>
      
      <Typography
        variant="caption"
        sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}
      >
        Classic 2x2 grid layout with framed borders
      </Typography>
    </Box>
  );
};

export default CollageEffect;
