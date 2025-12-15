import React, { useState } from 'react';
import { Box, Paper, Typography, ToggleButtonGroup, ToggleButton } from '@mui/material';

/**
 * HighLowKeyEffect Component
 * High key: Bright, airy, minimal shadows
 * Low key: Dark, moody, deep shadows
 */
const HighLowKeyEffect = ({ images }) => {
  const [keyType, setKeyType] = useState('high');
  const displayImage = images[0];

  const effectStyles = {
    high: {
      filter: 'brightness(1.3) contrast(0.85) saturate(0.9)',
      background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%)',
      vignette: 'radial-gradient(ellipse at center, transparent 60%, rgba(255,255,255,0.4) 100%)'
    },
    low: {
      filter: 'brightness(0.7) contrast(1.4) saturate(1.1)',
      background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 100%)',
      vignette: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.8) 100%)'
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        High Key / Low Key Lighting
      </Typography>
      
      <Paper 
        elevation={4} 
        sx={{ 
          p: 3, 
          backgroundColor: keyType === 'high' ? '#f5f5f5' : '#0a0a0a',
          borderRadius: 2 
        }}
      >
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '3 / 2',
            borderRadius: 2,
            overflow: 'hidden',
            mb: 3
          }}
        >
          {/* Base Image */}
          <img
            src={displayImage}
            alt={`${keyType} key lighting`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: effectStyles[keyType].filter,
              transition: 'filter 0.5s ease'
            }}
          />

          {/* Gradient Overlay */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: effectStyles[keyType].background,
              pointerEvents: 'none',
              transition: 'background 0.5s ease'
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
              background: effectStyles[keyType].vignette,
              pointerEvents: 'none',
              transition: 'background 0.5s ease'
            }}
          />

          {/* Label Badge */}
          <Box
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              padding: '8px 16px',
              backgroundColor: keyType === 'high' 
                ? 'rgba(255,255,255,0.9)' 
                : 'rgba(0,0,0,0.8)',
              color: keyType === 'high' ? '#333' : '#fff',
              borderRadius: 2,
              backdropFilter: 'blur(10px)',
              fontWeight: 600,
              fontSize: '0.875rem',
              textTransform: 'uppercase',
              letterSpacing: 1
            }}
          >
            {keyType === 'high' ? '☀️ High Key' : '🌙 Low Key'}
          </Box>
        </Box>

        {/* Key Type Selection */}
        <Box>
          <Typography 
            variant="body2" 
            gutterBottom 
            sx={{ 
              textAlign: 'center', 
              mb: 1,
              color: keyType === 'high' ? '#333' : '#fff'
            }}
          >
            Select Lighting Style
          </Typography>
          <ToggleButtonGroup
            value={keyType}
            exclusive
            onChange={(e, val) => val && setKeyType(val)}
            size="medium"
            fullWidth
          >
            <ToggleButton value="high" sx={{ py: 1.5 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body1">☀️ High Key</Typography>
                <Typography variant="caption" sx={{ display: 'block', opacity: 0.7 }}>
                  Bright & Airy
                </Typography>
              </Box>
            </ToggleButton>
            <ToggleButton value="low" sx={{ py: 1.5 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body1">🌙 Low Key</Typography>
                <Typography variant="caption" sx={{ display: 'block', opacity: 0.7 }}>
                  Dark & Moody
                </Typography>
              </Box>
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        {keyType === 'high' 
          ? 'Minimal shadows • Bright atmosphere • Clean aesthetic' 
          : 'Deep shadows • Dramatic mood • Cinematic feel'}
      </Typography>
    </Box>
  );
};

export default HighLowKeyEffect;
