import React, { useState } from 'react';
import { Box, Paper, Typography, Slider } from '@mui/material';

/**
 * DoubleExposureEffect Component
 * Blends two or more images for symbolic/surreal visuals
 * Popular in artistic and futuristic designs
 */
const DoubleExposureEffect = ({ images }) => {
  const [blendOpacity, setBlendOpacity] = useState(0.5);
  
  const image1 = images[0];
  const image2 = images[1] || images[0];

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Double Exposure Blend
      </Typography>
      
      <Paper elevation={4} sx={{ p: 3, backgroundColor: '#000', borderRadius: 2 }}>
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '3 / 4',
            borderRadius: 2,
            overflow: 'hidden',
            mb: 3
          }}
        >
          {/* Base Image */}
          <img
            src={image1}
            alt="Base layer"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />
          
          {/* Blended Image */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              opacity: blendOpacity,
              mixBlendMode: 'screen',
              transition: 'opacity 0.3s ease'
            }}
          >
            <img
              src={image2}
              alt="Blend layer"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                filter: 'contrast(1.2) brightness(1.1)'
              }}
            />
          </Box>

          {/* Artistic Gradient Overlay */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle, transparent 30%, rgba(0,0,0,0.4) 100%)',
              pointerEvents: 'none'
            }}
          />
        </Box>

        {/* Control */}
        <Box>
          <Typography variant="body2" gutterBottom sx={{ color: '#fff' }}>
            Blend Intensity: {Math.round(blendOpacity * 100)}%
          </Typography>
          <Slider
            value={blendOpacity}
            onChange={(e, val) => setBlendOpacity(val)}
            min={0}
            max={1}
            step={0.05}
            sx={{ color: '#6750A4' }}
          />
        </Box>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        Surreal blending • Screen blend mode • Symbolic visuals
      </Typography>
    </Box>
  );
};

export default DoubleExposureEffect;
