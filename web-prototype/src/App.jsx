import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  AppBar,
  Toolbar,
  Chip,
  Stack,
  Paper,
  ThemeProvider,
  createTheme,
  CssBaseline
} from '@mui/material';
import {
  Shuffle,
  PhotoLibrary,
  Refresh,
  Info
} from '@mui/icons-material';
import ImageUploader from './components/ImageUploader';
import EffectDisplay from './components/EffectDisplay';
import { selectRandomEffect, getAvailableEffects } from './utils/layoutEngine';
import { limitImages } from './utils/imageProcessing';

// Material Design 3 inspired theme
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6750A4',
    },
    secondary: {
      main: '#625B71',
    },
    background: {
      default: '#FFFBFE',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 20,
          padding: '10px 24px',
        },
      },
    },
  },
});

/**
 * Main App Component
 * YellApp Web Prototype - Album Effects Generator
 */
function App() {
  const [images, setImages] = useState([]);
  const [currentEffect, setCurrentEffect] = useState(null);

  const handleImagesSelected = (newImages) => {
    const limited = limitImages(newImages, 16);
    setImages(limited);
    setCurrentEffect(null); // Reset effect when new images uploaded
  };

  const handleGenerateEffect = () => {
    if (images.length === 0) {
      alert('Please upload some images first!');
      return;
    }

    const effect = selectRandomEffect(images.length);
    
    if (!effect) {
      alert('Need at least 2 images to generate effects');
      return;
    }

    setCurrentEffect(effect);
  };

  const handleClearImages = () => {
    setImages([]);
    setCurrentEffect(null);
  };

  const availableEffects = getAvailableEffects(images.length);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* App Bar */}
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <PhotoLibrary sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            YellApp - Album Effects Prototype
          </Typography>
          <Chip
            label="Web Preview"
            color="secondary"
            size="small"
            sx={{ fontWeight: 600 }}
          />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Info Banner */}
        <Paper
          elevation={1}
          sx={{
            p: 2,
            mb: 4,
            backgroundColor: '#E8DEF8',
            display: 'flex',
            alignItems: 'center',
            gap: 2
          }}
        >
          <Info color="primary" />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              Web Prototype for Android App Development
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Testing album effects: collages, carousels, and framed composites • Built with React & Material UI
            </Typography>
          </Box>
        </Paper>

        {/* Upload Section */}
        <Box sx={{ mb: 4 }}>
          <ImageUploader onImagesSelected={handleImagesSelected} />
          
          {images.length > 0 && (
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Chip
                label={`${images.length} image${images.length !== 1 ? 's' : ''} uploaded`}
                color="success"
                sx={{ mr: 1 }}
              />
              <Chip
                label={`${availableEffects.length} effect${availableEffects.length !== 1 ? 's' : ''} available`}
                color="info"
              />
            </Box>
          )}
        </Box>

        {/* Control Buttons */}
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          sx={{ mb: 4 }}
        >
          <Button
            variant="contained"
            size="large"
            startIcon={<Shuffle />}
            onClick={handleGenerateEffect}
            disabled={images.length === 0}
          >
            Generate Random Effect
          </Button>
          
          {currentEffect && (
            <Button
              variant="outlined"
              size="large"
              startIcon={<Refresh />}
              onClick={handleGenerateEffect}
            >
              Regenerate
            </Button>
          )}
          
          {images.length > 0 && (
            <Button
              variant="outlined"
              size="large"
              color="error"
              onClick={handleClearImages}
            >
              Clear All
            </Button>
          )}
        </Stack>

        {/* Current Effect Label */}
        {currentEffect && (
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Chip
              label={`Current Effect: ${currentEffect.name}`}
              color="primary"
              variant="outlined"
              size="medium"
              sx={{ fontSize: '1rem', py: 2.5, px: 1 }}
            />
          </Box>
        )}

        {/* Effect Display Area */}
        <Box sx={{ mb: 4 }}>
          <EffectDisplay images={images} currentEffect={currentEffect} />
        </Box>

        {/* Footer */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mt: 6,
            textAlign: 'center',
            backgroundColor: '#F3EDF7'
          }}
        >
          <Typography variant="body2" color="text.secondary">
            YellApp © 2025 • Album Effects for Android
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Built with Kotlin & Jetpack Compose (Material 3) • This is a web prototype
          </Typography>
        </Paper>
      </Container>
    </ThemeProvider>
  );
}

export default App;
