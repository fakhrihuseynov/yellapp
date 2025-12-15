import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

/**
 * LightLeaksEffect Component
 * Simulates film light leaks and flares
 * Creates nostalgic, vintage, analog photography feel
 */
const LightLeaksEffect = ({ images }) => {
  const displayImage = images[0];

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Light Leaks / Film Effect
      </Typography>
      
      <Paper elevation={4} sx={{ p: 3, backgroundColor: '#2a2a2a', borderRadius: 2 }}>
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '3 / 2',
            borderRadius: 2,
            overflow: 'hidden'
          }}
        >
          {/* Base Image with Film Look */}
          <img
            src={displayImage}
            alt="Film base"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              filter: 'contrast(1.1) saturate(0.9) brightness(1.05)'
            }}
          />

          {/* Light Leak Gradient 1 - Orange */}
          <Box
            sx={{
              position: 'absolute',
              top: -50,
              right: -50,
              width: 300,
              height: 300,
              background: 'radial-gradient(circle, rgba(255,150,50,0.6) 0%, transparent 70%)',
              mixBlendMode: 'screen',
              filter: 'blur(40px)'
            }}
          />

          {/* Light Leak Gradient 2 - Pink */}
          <Box
            sx={{
              position: 'absolute',
              bottom: -30,
              left: -30,
              width: 250,
              height: 250,
              background: 'radial-gradient(circle, rgba(255,100,150,0.5) 0%, transparent 70%)',
              mixBlendMode: 'screen',
              filter: 'blur(50px)'
            }}
          />

          {/* Light Leak Gradient 3 - Yellow */}
          <Box
            sx={{
              position: 'absolute',
              top: '40%',
              left: '60%',
              width: 200,
              height: 200,
              background: 'radial-gradient(circle, rgba(255,220,100,0.4) 0%, transparent 60%)',
              mixBlendMode: 'screen',
              filter: 'blur(35px)',
              opacity: 0.8
            }}
          />

          {/* Film Grain Overlay */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
              opacity: 0.15,
              mixBlendMode: 'overlay',
              pointerEvents: 'none'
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
              background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)',
              pointerEvents: 'none'
            }}
          />
        </Box>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        Analog film simulation • Color light leaks • Film grain • Nostalgic vibe
      </Typography>
    </Box>
  );
};

export default LightLeaksEffect;
