import React, { useRef, useEffect } from 'react';
import { Box, Typography, IconButton, Paper } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

/**
 * CarouselEffect Component
 * Horizontal scrolling carousel with Material 3 carousel inspiration
 * Similar to HorizontalMultiBrowseCarousel in Compose
 */
const CarouselEffect = ({ images }) => {
  const swiperRef = useRef(null);
  
  // Use at least 3 images for carousel
  const displayImages = images.slice(0, Math.min(images.length, 12));

  return (
    <Box sx={{ width: '100%', maxWidth: 900, mx: 'auto' }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        Photo Carousel Slider
      </Typography>
      
      <Paper
        elevation={4}
        sx={{
          p: 3,
          backgroundColor: '#fafafa',
          borderRadius: 3,
          position: 'relative'
        }}
      >
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={16}
          slidesPerView={1}
          centeredSlides={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              centeredSlides: false
            },
            900: {
              slidesPerView: 3,
              centeredSlides: false
            }
          }}
          style={{
            padding: '20px 0 40px 0'
          }}
        >
          {displayImages.map((image, index) => (
            <SwiperSlide key={index}>
              <Box
                sx={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: 3,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  backgroundColor: '#fff',
                  aspectRatio: '3 / 4'
                }}
              >
                <img
                  src={image}
                  alt={`Carousel slide ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
        
        {/* Custom Navigation Buttons */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            transform: 'translateY(-50%)',
            display: 'flex',
            justifyContent: 'space-between',
            px: 1,
            pointerEvents: 'none',
            zIndex: 10
          }}
        >
          <IconButton
            onClick={() => swiperRef.current?.swiper?.slidePrev()}
            sx={{
              backgroundColor: 'rgba(255,255,255,0.9)',
              pointerEvents: 'auto',
              '&:hover': { backgroundColor: '#fff' }
            }}
          >
            <ChevronLeft />
          </IconButton>
          
          <IconButton
            onClick={() => swiperRef.current?.swiper?.slideNext()}
            sx={{
              backgroundColor: 'rgba(255,255,255,0.9)',
              pointerEvents: 'auto',
              '&:hover': { backgroundColor: '#fff' }
            }}
          >
            <ChevronRight />
          </IconButton>
        </Box>
      </Paper>
      
      <Typography
        variant="caption"
        sx={{ mt: 1, display: 'block', textAlign: 'center', color: 'text.secondary' }}
      >
        Auto-playing carousel with smooth transitions • {displayImages.length} photos
      </Typography>
    </Box>
  );
};

export default CarouselEffect;
