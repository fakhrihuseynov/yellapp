import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import CollageEffect from './CollageEffect';
import CarouselEffect from './CarouselEffect';
import FramedEffect from './FramedEffect';
import OverlayScrimEffect from './OverlayScrimEffect';
import DoubleExposureEffect from './DoubleExposureEffect';
import ColorSplashEffect from './ColorSplashEffect';
import GlitchEffect from './GlitchEffect';
import SoftFocusEffect from './SoftFocusEffect';
import LightLeaksEffect from './LightLeaksEffect';
import GlassmorphismEffect from './GlassmorphismEffect';
import Perspective3DEffect from './Perspective3DEffect';
import MorphingEffect from './MorphingEffect';
import HighLowKeyEffect from './HighLowKeyEffect';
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
      
      case EFFECT_TYPES.OVERLAY_SCRIM:
        return <OverlayScrimEffect images={images} />;
      
      case EFFECT_TYPES.DOUBLE_EXPOSURE:
        return <DoubleExposureEffect images={images} />;
      
      case EFFECT_TYPES.COLOR_SPLASH:
        return <ColorSplashEffect images={images} />;
      
      case EFFECT_TYPES.GLITCH:
        return <GlitchEffect images={images} />;
      
      case EFFECT_TYPES.SOFT_FOCUS:
        return <SoftFocusEffect images={images} />;
      
      case EFFECT_TYPES.LIGHT_LEAKS:
        return <LightLeaksEffect images={images} />;
      
      case EFFECT_TYPES.GLASSMORPHISM:
        return <GlassmorphismEffect images={images} />;
      
      case EFFECT_TYPES.PERSPECTIVE_3D:
        return <Perspective3DEffect images={images} />;
      
      case EFFECT_TYPES.MORPHING:
        return <MorphingEffect images={images} />;
      
      case EFFECT_TYPES.HIGH_LOW_KEY:
        return <HighLowKeyEffect images={images} />;
      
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
