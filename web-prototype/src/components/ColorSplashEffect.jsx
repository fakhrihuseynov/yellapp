import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

/**
 * ColorSplashEffect Component
 * Selective coloring on grayscale - highlights specific subjects
 * Creates dramatic focus and artistic appeal
 */
const ColorSplashEffect = ({ images }) => {
  const displayImage = images[0];

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Color Splash Effect
      </Typography>
      
      <Paper elevation={4} sx={{ p: 3, backgroundColor: '#1a1a1a', borderRadius: 2 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 2,
            mb: 2
          }}
        >
          {/* Grayscale Version */}
          <Box>
            <Typography variant="caption" sx={{ color: '#aaa', mb: 1, display: 'block' }}>
              Grayscale Base
            </Typography>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: 2,
                overflow: 'hidden'
              }}
            >
              <img
                src={displayImage}
                alt="Grayscale"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'grayscale(100%) contrast(1.1)',
                  display: 'block'
                }}
              />
            </Box>
          </Box>

          {/* Color Splash Version */}
          <Box>
            <Typography variant="caption" sx={{ color: '#aaa', mb: 1, display: 'block' }}>
              Color Splash
            </Typography>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: 2,
                overflow: 'hidden'
              }}
            >
              {/* Grayscale base */}
              <img
                src={displayImage}
                alt="Base"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'grayscale(100%) contrast(1.1)',
                  display: 'block'
                }}
              />
              
              {/* Color overlay with radial mask */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0
                }}
              >
                <img
                  src={displayImage}
                  alt="Color layer"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    filter: 'saturate(1.5) contrast(1.2)',
                    clipPath: 'circle(40% at 50% 50%)',
                    WebkitClipPath: 'circle(40% at 50% 50%)'
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        Selective coloring • Grayscale with color highlight • Dramatic focus
      </Typography>
    </Box>
  );
};

export default ColorSplashEffect;
