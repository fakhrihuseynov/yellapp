import React, { useState } from 'react';
import { Box, Paper, Typography, Slider, ToggleButtonGroup, ToggleButton } from '@mui/material';

/**
 * OverlayScrimEffect Component
 * Applies color overlays and gradient scrims to images
 * Improves text readability and brand color integration
 */
const OverlayScrimEffect = ({ images }) => {
  const [opacity, setOpacity] = useState(0.4);
  const [overlayType, setOverlayType] = useState('gradient');
  
  const displayImage = images[0];

  const overlayStyles = {
    brand: 'linear-gradient(135deg, rgba(103, 80, 164, 0.7), rgba(98, 91, 113, 0.7))',
    gradient: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)',
    tint: `rgba(103, 80, 164, ${opacity})`,
    dark: `rgba(0, 0, 0, ${opacity})`
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Overlay & Scrim Effect
      </Typography>
      
      <Paper elevation={4} sx={{ p: 3, backgroundColor: '#fafafa', borderRadius: 2 }}>
        {/* Main Image with Overlay */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            borderRadius: 2,
            overflow: 'hidden',
            mb: 3
          }}
        >
          <img
            src={displayImage}
            alt="Overlay effect"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />
          
          {/* Overlay/Scrim Layer */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: overlayStyles[overlayType],
              transition: 'all 0.3s ease'
            }}
          />
          
          {/* Sample Text on Overlay */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 24,
              left: 24,
              color: '#fff',
              zIndex: 2
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Enhanced Readability
            </Typography>
            <Typography variant="body1">
              Text stands out clearly with overlay effects
            </Typography>
          </Box>
        </Box>

        {/* Controls */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" gutterBottom>
            Overlay Type
          </Typography>
          <ToggleButtonGroup
            value={overlayType}
            exclusive
            onChange={(e, val) => val && setOverlayType(val)}
            size="small"
            fullWidth
          >
            <ToggleButton value="gradient">Gradient</ToggleButton>
            <ToggleButton value="brand">Brand</ToggleButton>
            <ToggleButton value="tint">Tint</ToggleButton>
            <ToggleButton value="dark">Dark</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Box>
          <Typography variant="body2" gutterBottom>
            Opacity: {Math.round(opacity * 100)}%
          </Typography>
          <Slider
            value={opacity}
            onChange={(e, val) => setOpacity(val)}
            min={0}
            max={1}
            step={0.05}
            marks={[
              { value: 0, label: '0%' },
              { value: 0.5, label: '50%' },
              { value: 1, label: '100%' }
            ]}
          />
        </Box>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        Brand color overlays • Gradient scrims • Enhanced text readability
      </Typography>
    </Box>
  );
};

export default OverlayScrimEffect;
