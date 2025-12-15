import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Chip,
  Stack,
  CircularProgress,
  Alert,
  IconButton,
  Tooltip,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import {
  AutoAwesome,
  Refresh,
  Lightbulb,
  Add,
  History,
  Delete
} from '@mui/icons-material';
import { generateMultipleAIImages, SAMPLE_PROMPTS, validatePrompt } from '../utils/aiImageGeneration';

// Local storage key for prompt history
const PROMPT_HISTORY_KEY = 'yellapp_prompt_history';
const MAX_HISTORY_ITEMS = 10;

/**
 * AIImageGenerator Component
 * Allows users to generate images using AI instead of uploading
 */
const AIImageGenerator = ({ onImagesGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [imageCount, setImageCount] = useState(4);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [promptHistory, setPromptHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [lastPrompt, setLastPrompt] = useState(''); // Track last generated prompt

  // Load prompt history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem(PROMPT_HISTORY_KEY);
    if (savedHistory) {
      try {
        setPromptHistory(JSON.parse(savedHistory));
      } catch (err) {
        console.error('Failed to load prompt history:', err);
      }
    }
  }, []);

  // Save prompt to history
  const saveToHistory = (promptText) => {
    if (!promptText || promptText.trim().length < 3) return;

    const newHistory = [
      promptText,
      ...promptHistory.filter(p => p !== promptText)
    ].slice(0, MAX_HISTORY_ITEMS);

    setPromptHistory(newHistory);
    localStorage.setItem(PROMPT_HISTORY_KEY, JSON.stringify(newHistory));
  };

  // Clear all history
  const clearHistory = () => {
    setPromptHistory([]);
    localStorage.removeItem(PROMPT_HISTORY_KEY);
  };

  const handleGenerate = async () => {
    setError('');
    
    // Validate prompt
    const validation = validatePrompt(prompt);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setIsGenerating(true);

    try {
      // Save to history before generating
      saveToHistory(prompt);
      setLastPrompt(prompt); // Save as last prompt for regenerate

      // Generate AI images
      const imageURLs = await generateMultipleAIImages(prompt, imageCount, {
        width: 1024,
        height: 1024,
        model: 'flux'
      });

      // Pass generated images to parent
      onImagesGenerated(imageURLs);
      
      // Clear prompt after successful generation
      setPrompt('');
    } catch (err) {
      console.error('Error generating images:', err);
      setError('Failed to generate images. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async () => {
    if (!lastPrompt) return;
    
    setError('');
    setIsGenerating(true);

    try {
      // Generate AI images with the last prompt but different seeds
      const imageURLs = await generateMultipleAIImages(lastPrompt, imageCount, {
        width: 1024,
        height: 1024,
        model: 'flux',
        // Use random seed for variation
        baseSeed: Math.floor(Math.random() * 1000000)
      });

      // Pass generated images to parent
      onImagesGenerated(imageURLs);
    } catch (err) {
      console.error('Error regenerating images:', err);
      setError('Failed to regenerate images. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSamplePrompt = () => {
    const randomPrompt = SAMPLE_PROMPTS[Math.floor(Math.random() * SAMPLE_PROMPTS.length)];
    setPrompt(randomPrompt);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 4,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: 2,
        color: '#fff'
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <AutoAwesome sx={{ fontSize: 32, mr: 1.5 }} />
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          AI Image Generator
        </Typography>
      </Box>

      <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
        Don't have photos? Generate stunning images with AI! Describe what you want and let AI create it.
      </Typography>

      {/* Prompt Input */}
      <TextField
        fullWidth
        multiline
        rows={3}
        placeholder="Describe the image you want to create... (e.g., 'A beautiful sunset over the ocean with vibrant colors')"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={isGenerating}
        sx={{
          mb: 2,
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255,255,255,0.95)',
            borderRadius: 2,
            '& fieldset': {
              borderColor: 'rgba(255,255,255,0.3)'
            },
            '&:hover fieldset': {
              borderColor: 'rgba(255,255,255,0.5)'
            }
          }
        }}
      />

      {/* Error Display */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Action Buttons */}
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Button
          variant="contained"
          startIcon={isGenerating ? <CircularProgress size={20} color="inherit" /> : <AutoAwesome />}
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim()}
          sx={{
            flex: 1,
            backgroundColor: 'rgba(255,255,255,0.95)',
            color: '#667eea',
            fontWeight: 600,
            py: 1.5,
            '&:hover': {
              backgroundColor: '#fff'
            },
            '&:disabled': {
              backgroundColor: 'rgba(255,255,255,0.5)'
            }
          }}
        >
          {isGenerating ? 'Generating...' : `Generate ${imageCount} Images`}
        </Button>

        {lastPrompt && (
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={handleRegenerate}
            disabled={isGenerating}
            sx={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.5)',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderColor: 'rgba(255,255,255,0.8)'
              },
              '&:disabled': {
                borderColor: 'rgba(255,255,255,0.3)'
              }
            }}
          >
            Regenerate
          </Button>
        )}

        <Tooltip title="Get random prompt idea">
          <IconButton
            onClick={handleSamplePrompt}
            disabled={isGenerating}
            sx={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: '#fff',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)'
              }
            }}
          >
            <Lightbulb />
          </IconButton>
        </Tooltip>

        <Tooltip title="Show prompt history">
          <IconButton
            onClick={() => setShowHistory(!showHistory)}
            disabled={isGenerating || promptHistory.length === 0}
            sx={{
              backgroundColor: showHistory ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.2)',
              color: '#fff',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)'
              }
            }}
          >
            <History />
          </IconButton>
        </Tooltip>
      </Stack>

      {/* Prompt History */}
      {showHistory && promptHistory.length > 0 && (
        <Paper
          elevation={2}
          sx={{
            mb: 2,
            backgroundColor: 'rgba(255,255,255,0.95)',
            borderRadius: 2,
            maxHeight: 200,
            overflow: 'auto'
          }}
        >
          <Box sx={{ p: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="caption" sx={{ fontWeight: 600, color: '#667eea' }}>
              Recent Prompts
            </Typography>
            <IconButton size="small" onClick={clearHistory}>
              <Delete fontSize="small" />
            </IconButton>
          </Box>
          <Divider />
          <List dense>
            {promptHistory.map((historyPrompt, index) => (
              <ListItem
                key={index}
                button
                onClick={() => {
                  setPrompt(historyPrompt);
                  setShowHistory(false);
                }}
                sx={{
                  '&:hover': {
                    backgroundColor: 'rgba(102, 126, 234, 0.1)'
                  }
                }}
              >
                <ListItemText
                  primary={historyPrompt}
                  primaryTypographyProps={{
                    variant: 'body2',
                    sx: {
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}

      {/* Image Count Selection */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="caption" sx={{ display: 'block', mb: 1, opacity: 0.9 }}>
          Number of images to generate:
        </Typography>
        <Stack direction="row" spacing={1}>
          {[1, 2, 4, 6, 8].map((count) => (
            <Chip
              key={count}
              label={count}
              onClick={() => setImageCount(count)}
              sx={{
                backgroundColor: imageCount === count 
                  ? 'rgba(255,255,255,0.95)' 
                  : 'rgba(255,255,255,0.2)',
                color: imageCount === count ? '#667eea' : '#fff',
                fontWeight: imageCount === count ? 700 : 400,
                cursor: 'pointer',
                '&:hover': {
                  backgroundColor: imageCount === count 
                    ? 'rgba(255,255,255,0.95)' 
                    : 'rgba(255,255,255,0.3)'
                }
              }}
            />
          ))}
        </Stack>
      </Box>

      {/* Quick Tips */}
      <Box
        sx={{
          p: 2,
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: 2,
          border: '1px solid rgba(255,255,255,0.2)'
        }}
      >
        <Typography variant="caption" sx={{ fontWeight: 600, display: 'block', mb: 1 }}>
          💡 Tips for better results:
        </Typography>
        <Typography variant="caption" sx={{ display: 'block', opacity: 0.9, lineHeight: 1.6 }}>
          • Be specific and descriptive<br/>
          • Include style keywords (photorealistic, artistic, minimalist)<br/>
          • Mention lighting, colors, and mood<br/>
          • Press Enter to generate quickly
        </Typography>
      </Box>
    </Paper>
  );
};

export default AIImageGenerator;
