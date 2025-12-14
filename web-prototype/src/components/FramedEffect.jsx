import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

/**
 * FramedEffect Component
 * Creates a polaroid/scrapbook-style framed composite
 * with overlapping images at artistic angles
 */
const FramedEffect = ({ images }) => {
  // Use 2-6 images for framed effect
  const displayImages = images.slice(0, Math.min(images.length, 6));
  
  // Predefined positions and rotations for artistic layout
  const framePositions = [
    { top: '5%', left: '10%', rotate: -5, zIndex: 3 },
    { top: '15%', right: '15%', rotate: 8, zIndex: 2 },
    { top: '40%', left: '20%', rotate: -3, zIndex: 4 },
    { top: '35%', right: '10%', rotate: 5, zIndex: 1 },
    { top: '60%', left: '35%', rotate: -8, zIndex: 5 },
    { top: '55%', right: '25%', rotate: 3, zIndex: 2 }
  ];

  return (
    <Box sx={{ width: '100%', maxWidth: 900, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Polaroid-Style Framed Composite
      </Typography>
      
      <Paper
        elevation={4}
        sx={{
          p: 4,
          backgroundColor: '#f5f5f5',
          borderRadius: 2,
          minHeight: 600,
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)'
        }}
      >
        {displayImages.map((image, index) => {
          const position = framePositions[index] || framePositions[0];
          
          return (
            <Box
              key={index}
              sx={{
                position: 'absolute',
                ...position,
                transform: `rotate(${position.rotate}deg)`,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: `rotate(0deg) scale(1.05)`,
                  zIndex: 10
                }
              }}
            >
              {/* Polaroid frame */}
              <Paper
                elevation={6}
                sx={{
                  p: 1.5,
                  pb: 4,
                  backgroundColor: '#fff',
                  borderRadius: 1,
                  boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                  width: { xs: 180, sm: 220 }
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    overflow: 'hidden',
                    backgroundColor: '#f0f0f0'
                  }}
                >
                  <img
                    src={image}
                    alt={`Framed photo ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                </Box>
                
                {/* Polaroid bottom space - could add text/date */}
                <Box
                  sx={{
                    mt: 1,
                    textAlign: 'center',
                    color: '#999',
                    fontSize: '0.75rem',
                    fontFamily: 'cursive'
                  }}
                >
                  Memory #{index + 1}
                </Box>
              </Paper>
            </Box>
          );
        })}
        
        {/* Decorative background elements */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '120px',
            opacity: 0.05,
            pointerEvents: 'none',
            userSelect: 'none'
          }}
        >
          📸
        </Box>
      </Paper>
      
      <Typography
        variant="caption"
        sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}
      >
        Overlapping polaroid frames • Hover to straighten • {displayImages.length} photos
      </Typography>
    </Box>
  );
};

export default FramedEffect;
