import React, { useState } from 'react';
import { Box, Paper, Typography, ToggleButtonGroup, ToggleButton } from '@mui/material';

/**
 * SoftFocusEffect Component
 * Reduces sharpness and desaturates colors
 * Creates dreamy, minimal, or vintage moods
 */
const SoftFocusEffect = ({ images }) => {
  const [mood, setMood] = useState('dreamy');
  const displayImage = images[0];

  const filterStyles = {
    dreamy: 'blur(2px) brightness(1.1) contrast(0.9) saturate(0.8)',
    minimal: 'blur(1px) saturate(0.5) brightness(1.05) contrast(0.95)',
    vintage: 'blur(1.5px) sepia(0.3) saturate(0.7) contrast(0.9) brightness(1.05)',
    ethereal: 'blur(3px) brightness(1.15) saturate(0.6) hue-rotate(10deg)'
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Soft Focus / Muted Tones
      </Typography>
      
      <Paper elevation={4} sx={{ p: 3, backgroundColor: '#f8f8f8', borderRadius: 2 }}>
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '4 / 3',
            borderRadius: 2,
            overflow: 'hidden',
            mb: 3
          }}
        >
          {/* Soft Focus Image */}
          <img
            src={displayImage}
            alt="Soft focus"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: filterStyles[mood],
              transition: 'filter 0.5s ease'
            }}
          />

          {/* Vignette */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(ellipse at center, transparent 50%, rgba(255,255,255,0.3) 100%)',
              pointerEvents: 'none'
            }}
          />
        </Box>

        {/* Mood Selection */}
        <Box>
          <Typography variant="body2" gutterBottom sx={{ textAlign: 'center', mb: 1 }}>
            Select Mood
          </Typography>
          <ToggleButtonGroup
            value={mood}
            exclusive
            onChange={(e, val) => val && setMood(val)}
            size="small"
            fullWidth
          >
            <ToggleButton value="dreamy">Dreamy</ToggleButton>
            <ToggleButton value="minimal">Minimal</ToggleButton>
            <ToggleButton value="vintage">Vintage</ToggleButton>
            <ToggleButton value="ethereal">Ethereal</ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        Soft blur • Desaturated colors • {mood.charAt(0).toUpperCase() + mood.slice(1)} mood
      </Typography>
    </Box>
  );
};

export default SoftFocusEffect;
