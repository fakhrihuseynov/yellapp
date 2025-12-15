import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography } from '@mui/material';

/**
 * GlitchEffect Component
 * Intentional corruption/distortion for cyberpunk aesthetics
 * RGB shift, scan lines, and data corruption effects
 */
const GlitchEffect = ({ images }) => {
  const [glitchActive, setGlitchActive] = useState(false);
  const displayImage = images[0];

  // Random glitch animation
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Glitch / Distortion Effect
      </Typography>
      
      <Paper elevation={4} sx={{ p: 3, backgroundColor: '#0a0a0a', borderRadius: 2 }}>
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            borderRadius: 2,
            overflow: 'hidden',
            backgroundColor: '#000'
          }}
        >
          {/* Base Image */}
          <img
            src={displayImage}
            alt="Glitch base"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: 'contrast(1.2) brightness(1.1)'
            }}
          />
          
          {/* Red Channel Shift */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: glitchActive ? -5 : 0,
              right: 0,
              bottom: 0,
              mixBlendMode: 'screen',
              opacity: glitchActive ? 0.8 : 0,
              transition: 'all 0.1s ease'
            }}
          >
            <img
              src={displayImage}
              alt="Red channel"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'sepia(1) saturate(10) hue-rotate(330deg)',
                display: 'block'
              }}
            />
          </Box>

          {/* Cyan Channel Shift */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: glitchActive ? -5 : 0,
              bottom: 0,
              mixBlendMode: 'screen',
              opacity: glitchActive ? 0.8 : 0,
              transition: 'all 0.1s ease'
            }}
          >
            <img
              src={displayImage}
              alt="Cyan channel"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'sepia(1) saturate(10) hue-rotate(180deg)',
                display: 'block'
              }}
            />
          </Box>

          {/* Scan Lines */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, transparent 1px, transparent 2px, rgba(0,0,0,0.15) 3px)',
              pointerEvents: 'none',
              opacity: 0.5
            }}
          />

          {/* Glitch Bars */}
          {glitchActive && (
            <>
              <Box
                sx={{
                  position: 'absolute',
                  top: '20%',
                  left: 0,
                  right: 0,
                  height: '3px',
                  backgroundColor: '#0ff',
                  mixBlendMode: 'screen'
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  top: '60%',
                  left: 0,
                  right: 0,
                  height: '2px',
                  backgroundColor: '#f0f',
                  mixBlendMode: 'screen'
                }}
              />
            </>
          )}
        </Box>

        <Typography variant="caption" sx={{ mt: 2, display: 'block', textAlign: 'center', color: '#0ff' }}>
          {glitchActive ? '▓▓▒ CORRUPTION DETECTED ▒▓▓' : 'RGB channel shift • Scan lines • Cyberpunk aesthetic'}
        </Typography>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        Experimental distortion • Auto-glitch every 3s • Click to trigger
      </Typography>
    </Box>
  );
};

export default GlitchEffect;
