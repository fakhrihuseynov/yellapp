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
  CssBaseline,
  Tabs,
  Tab,
  Dialog,
  IconButton
} from '@mui/material';
import {
  Shuffle,
  PhotoLibrary,
  Refresh,
  Info,
  CloudUpload,
  AutoAwesome,
  Close
} from '@mui/icons-material';
import ImageUploader from './components/ImageUploader';
import AIImageGenerator from './components/AIImageGenerator';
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
function App() {
  const [images, setImages] = useState([]);
  const [currentEffect, setCurrentEffect] = useState(null);
  const [imageSource, setImageSource] = useState(0); // 0 = Upload, 1 = AI Generate
  const [selectedImage, setSelectedImage] = useState(null); // For image zoom dialog

  const handleImagesSelected = (newImages) => {
    const limited = limitImages(newImages, 16);
    setImages(limited);
    setCurrentEffect(null); // Reset effect when new images uploaded
  };

  const handleAIImagesGenerated = (aiImages) => {
    setImages(aiImages);
    setCurrentEffect(null); // AI images don't get effects automatically
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const handleCloseDialog = () => {
    setSelectedImage(null);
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
              Web Prototype with AI Image Generation
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Upload your photos OR generate images with AI • 13 advanced effects available
            </Typography>
          </Box>
        </Paper>

        {/* Image Source Tabs */}
        <Paper elevation={2} sx={{ mb: 4 }}>
          <Tabs
            value={imageSource}
            onChange={(e, newValue) => setImageSource(newValue)}
            variant="fullWidth"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab
              icon={<CloudUpload />}
              label="Upload Photos"
              iconPosition="start"
              sx={{ py: 2, textTransform: 'none', fontSize: '1rem' }}
            />
            <Tab
              icon={<AutoAwesome />}
              label="AI Generate"
              iconPosition="start"
              sx={{ py: 2, textTransform: 'none', fontSize: '1rem' }}
            />
          </Tabs>

          {/* Upload/Generate Section */}
          <Box sx={{ p: 3 }}>
            {imageSource === 0 ? (
              <ImageUploader onImagesSelected={handleImagesSelected} />
            ) : (
              <AIImageGenerator onImagesGenerated={handleAIImagesGenerated} />
            )}
          </Box>
        </Paper>

        {/* Image Status */}
        {images.length > 0 && (
          <Box sx={{ mb: 3, textAlign: 'center' }}>
            <Chip
              label={`${images.length} image${images.length !== 1 ? 's' : ''} ready`}
              color="success"
              sx={{ mr: 1 }}
              icon={imageSource === 1 ? <AutoAwesome /> : <PhotoLibrary />}
            />
            {imageSource === 0 && (
              <Chip
                label={`${availableEffects.length} effect${availableEffects.length !== 1 ? 's' : ''} available`}
                color="info"
              />
            )}
          </Box>
        )}

        {/* Control Buttons - Only show for uploaded photos */}
        {imageSource === 0 && (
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
        )}

        {/* Current Effect Label - Only show for uploaded photos */}
        {imageSource === 0 && currentEffect && (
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

        {/* Display Area */}
        <Box sx={{ mb: 4 }}>
          {imageSource === 0 ? (
            // Uploaded photos - show with effects
            <EffectDisplay images={images} currentEffect={currentEffect} />
          ) : (
            // AI Generated images - show directly without effects
            images.length > 0 && (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: 3,
                  p: 2
                }}
              >
                {images.map((img, index) => (
                  <Box
                    key={index}
                    onClick={() => handleImageClick(img)}
                    sx={{
                      position: 'relative',
                      paddingTop: '100%',
                      borderRadius: 2,
                      overflow: 'hidden',
                      boxShadow: 3,
                      cursor: 'pointer',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: 6
                      }
                    }}
                  >
                    <img
                      src={img}
                      alt={`AI Generated ${index + 1}`}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </Box>
                ))}
              </Box>
            )
          )}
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
            YellApp © 2025 • Album Effects for Android • Powered by AI
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Built with Kotlin & Jetpack Compose (Material 3) • AI by Pollinations.AI
          </Typography>
        </Paper>
      </Container>

      {/* Image Zoom Dialog */}
      <Dialog
        open={!!selectedImage}
        onClose={handleCloseDialog}
        maxWidth="lg"
        PaperProps={{
          sx: {
            backgroundColor: 'transparent',
            boxShadow: 'none',
            overflow: 'hidden'
          }
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <IconButton
            onClick={handleCloseDialog}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              backgroundColor: 'rgba(0,0,0,0.5)',
              color: '#fff',
              zIndex: 1,
              '&:hover': {
                backgroundColor: 'rgba(0,0,0,0.7)'
              }
            }}
          >
            <Close />
          </IconButton>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Enlarged view"
              style={{
                maxWidth: '90vw',
                maxHeight: '90vh',
                width: 'auto',
                height: 'auto',
                display: 'block',
                borderRadius: '12px'
              }}
            />
          )}
        </Box>
      </Dialog>
    </ThemeProvider>
  );
}

export default App;
