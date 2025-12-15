import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

/**
 * GlassmorphismEffect Component
 * Translucent, glassy UI with blur backdrop
 * Modern 2025 design trend with depth and layers
 */
const GlassmorphismEffect = ({ images }) => {
  const displayImage = images[0];

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Glassmorphism Effect
      </Typography>
      
      <Paper 
        elevation={4} 
        sx={{ 
          p: 3, 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 2 
        }}
      >
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            borderRadius: 2,
            overflow: 'hidden'
          }}
        >
          {/* Background Image */}
          <img
            src={displayImage}
            alt="Background"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          />

          {/* Glass Card 1 - Large */}
          <Box
            sx={{
              position: 'absolute',
              top: '20%',
              left: '10%',
              width: '40%',
              padding: 3,
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: 3,
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
            }}
          >
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
              Glass Card
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
              Translucent blur effect
            </Typography>
          </Box>

          {/* Glass Card 2 - Medium */}
          <Box
            sx={{
              position: 'absolute',
              bottom: '15%',
              right: '12%',
              width: '35%',
              padding: 2.5,
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              borderRadius: 2.5,
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
            }}
          >
            <Typography variant="body1" sx={{ color: '#fff', fontWeight: 500, mb: 0.5 }}>
              Frosted Glass
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.85)' }}>
              Modern UI element
            </Typography>
          </Box>

          {/* Glass Card 3 - Small Button */}
          <Box
            sx={{
              position: 'absolute',
              top: '10%',
              right: '15%',
              padding: '12px 24px',
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              borderRadius: 8,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.3)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
              Glass Button
            </Typography>
          </Box>

          {/* Floating Glass Orb */}
          <Box
            sx={{
              position: 'absolute',
              bottom: '40%',
              left: '50%',
              width: 80,
              height: 80,
              background: 'rgba(255, 255, 255, 0.12)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '50%',
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'float 3s ease-in-out infinite',
              '@keyframes float': {
                '0%, 100%': { transform: 'translateY(0px)' },
                '50%': { transform: 'translateY(-15px)' }
              }
            }}
          >
            <Typography variant="h5" sx={{ color: '#fff' }}>✨</Typography>
          </Box>
        </Box>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        Frosted glass • Backdrop blur • Layered depth • Modern UI trend
      </Typography>
    </Box>
  );
};

export default GlassmorphismEffect;
