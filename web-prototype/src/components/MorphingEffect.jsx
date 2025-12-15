import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography } from '@mui/material';

/**
 * MorphingEffect Component
 * Smooth transitions between different image states
 * Animated morphing with blend effects
 */
const MorphingEffect = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [morphProgress, setMorphProgress] = useState(0);

  const displayImages = images.slice(0, Math.min(images.length, 4));

  useEffect(() => {
    const morphInterval = setInterval(() => {
      setMorphProgress((prev) => {
        if (prev >= 1) {
          // Complete morph, switch images
          setCurrentIndex(nextIndex);
          setNextIndex((nextIndex + 1) % displayImages.length);
          return 0;
        }
        return prev + 0.02;
      });
    }, 50);

    return () => clearInterval(morphInterval);
  }, [nextIndex, displayImages.length]);

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Morphing Animation
      </Typography>
      
      <Paper elevation={4} sx={{ p: 3, backgroundColor: '#0f0f0f', borderRadius: 2 }}>
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1 / 1',
            borderRadius: 3,
            overflow: 'hidden',
            mb: 2
          }}
        >
          {/* Current Image */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              opacity: 1 - morphProgress,
              transition: 'opacity 0.05s linear'
            }}
          >
            <img
              src={displayImages[currentIndex]}
              alt="Current"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                filter: `blur(${morphProgress * 2}px)`
              }}
            />
          </Box>

          {/* Next Image (morphing in) */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              opacity: morphProgress,
              transition: 'opacity 0.05s linear',
              mixBlendMode: 'screen'
            }}
          >
            <img
              src={displayImages[nextIndex]}
              alt="Next"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                filter: `blur(${(1 - morphProgress) * 2}px)`,
                transform: `scale(${0.95 + morphProgress * 0.05})`
              }}
            />
          </Box>

          {/* Morphing Particle Effect */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `radial-gradient(
                circle at ${50 + Math.sin(morphProgress * Math.PI) * 20}% ${50 + Math.cos(morphProgress * Math.PI) * 20}%,
                rgba(103,80,164,${morphProgress * 0.3}) 0%,
                transparent 60%
              )`,
              mixBlendMode: 'overlay',
              pointerEvents: 'none'
            }}
          />

          {/* Progress Indicator */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 16,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 0.5
            }}
          >
            {displayImages.map((_, idx) => (
              <Box
                key={idx}
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: idx === currentIndex 
                    ? 'rgba(103,80,164,0.9)' 
                    : idx === nextIndex
                    ? `rgba(103,80,164,${morphProgress})`
                    : 'rgba(255,255,255,0.3)',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Progress Bar */}
        <Box sx={{ width: '100%', height: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
          <Box
            sx={{
              width: `${morphProgress * 100}%`,
              height: '100%',
              backgroundColor: '#6750A4',
              borderRadius: 2,
              transition: 'width 0.05s linear'
            }}
          />
        </Box>
      </Paper>
      
      <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}>
        Smooth morphing • Blend transitions • {displayImages.length} images cycling
      </Typography>
    </Box>
  );
};

export default MorphingEffect;
