import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import CollageEffect from './CollageEffect';
import CarouselEffect from './CarouselEffect';
import FramedEffect from './FramedEffect';
import { EFFECT_TYPES } from '../utils/layoutEngine';

/**
 * EffectDisplay Component
 * Main display area that renders the selected album effect
 */
const EffectDisplay = ({ images, currentEffect }) => {
  if (!images || images.length === 0) {
    return (
      <Paper
        elevation={2}
        sx={{
          p: 6,
          textAlign: 'center',
          backgroundColor: '#fafafa',
          borderRadius: 2,
          border: '2px dashed #ddd'
        }}
      >
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No images uploaded
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Upload some photos to see album effects
        </Typography>
      </Paper>
    );
  }

  if (!currentEffect) {
    return (
      <Paper
        elevation={2}
        sx={{
          p: 6,
          textAlign: 'center',
          backgroundColor: '#fafafa',
          borderRadius: 2
        }}
      >
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Ready to create!
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Click "Generate Random Effect" to start
        </Typography>
      </Paper>
    );
  }

  // Render the appropriate effect component
  const renderEffect = () => {
    switch (currentEffect.type) {
      case EFFECT_TYPES.COLLAGE:
        return <CollageEffect images={images} />;
      
      case EFFECT_TYPES.CAROUSEL:
        return <CarouselEffect images={images} />;
      
      case EFFECT_TYPES.FRAMED:
        return <FramedEffect images={images} />;
      
      default:
        return (
          <Typography color="error">
            Unknown effect type: {currentEffect.type}
          </Typography>
        );
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      {renderEffect()}
    </Box>
  );
};

export default EffectDisplay;
