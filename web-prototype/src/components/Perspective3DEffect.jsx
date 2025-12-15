import React, { useState } from 'react';
import { Box, Paper, Typography } from '@mui/material';

/**
 * Perspective3DEffect Component
 * Image tilts/reacts to cursor movement
 * Creates interactive 3D depth illusion
 */
const Perspective3DEffect = ({ images }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const displayImage = images[0];

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        3D Perspective Tilt
      </Typography>
      
      <Paper elevation={4} sx={{ p: 4, backgroundColor: '#1a1a1a', borderRadius: 2 }}>
        <Box
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          sx={{
            perspective: '1000px',
            width: '100%',
            aspectRatio: '4 / 3',
            cursor: 'pointer'
          }}
        >
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '100%',
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
              transition: 'transform 0.1s ease-out',
              borderRadius: 2,
              overflow: 'hidden',
              boxShadow: `
                ${rotation.y * 2}px ${rotation.x * 2}px 40px rgba(0,0,0,0.5),
                0 0 80px rgba(103,80,164,0.3)
              `
            }}
          >
            {/* Main Image */}
            <img
              src={displayImage}
              alt="3D perspective"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
            />

            {/* Shine/Reflection Effect */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `linear-gradient(
                  ${rotation.y + 90}deg, 
                  rgba(255,255,255,0) 30%, 
                  rgba(255,255,255,0.2) 50%, 
                  rgba(255,255,255,0) 70%
                )`,
                pointerEvents: 'none',
                opacity: Math.abs(rotation.x) + Math.abs(rotation.y) > 5 ? 0.5 : 0,
                transition: 'opacity 0.1s ease-out'
              }}
            />

            {/* Border Glow */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                border: '2px solid rgba(103,80,164,0.5)',
                borderRadius: 2,
                pointerEvents: 'none'
              }}
            />

            {/* 3D Depth Layers */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 20,
                left: 20,
                padding: 2,
                background: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(10px)',
                borderRadius: 1,
                transform: 'translateZ(30px)',
                transformStyle: 'preserve-3d'
              }}
            >
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                Interactive 3D
              </Typography>
              <Typography variant="caption" sx={{ color: '#aaa' }}>
                Move your cursor
              </Typography>
            </Box>
          </Box>
        </Box>

        <Typography 
          variant="caption" 
          sx={{ 
            mt: 2, 
            display: 'block', 
            textAlign: 'center', 
            color: '#6750A4',
            fontFamily: 'monospace'
          }}
        >
          X: {rotation.x.toFixed(1)}° | Y: {rotation.y.toFixed(1)}°
        </Typography>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        Cursor-reactive • 3D transform • Shine effect • Interactive depth
      </Typography>
    </Box>
  );
};

export default Perspective3DEffect;
