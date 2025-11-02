import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import vid1 from '../assets/1.mp4';
import vid2 from '../assets/2.mp4';
import vid3 from '../assets/3.mp4';
import Navbar from './Navbar';

export default function Landingpage() {
  const slides = [
    {
      video: vid1,
      heading: 'We reimagine',
      heading2: 'tomorrow',
      subheading: 'Driving growth and molding the future through transformative change',
      buttonText: 'Get in Touch',
    },
    {
      video: vid2,
      heading: 'AI that dares',
      heading2: 'to disrupt',
      subheading: 'Hyper-personalized at the pace of your thoughts',
      buttonText: 'Learn More',
    },
    {
      video: vid3,
      heading: 'Join the Movement',
      subheading: 'Be a part of something big',
      buttonText: 'Sign Up',
    },
  ];

  // ✅ Responsive Styles (auto adjusts on screen size)
  const getResponsiveStyles = () => {
    const width = window.innerWidth;
    if (width <= 480) {
      // 📱 Mobile
      return {
        headingFont: '2rem',
        subFont: '1rem',
        buttonFont: '1rem',
        leftPosition: '50%',
        textAlign: 'center',
        transform: 'translate(-50%, -50%)',
        width: '90%',
      };
    } else if (width <= 768) {
      // 📲 Tablet
      return {
        headingFont: '3rem',
        subFont: '1.2rem',
        buttonFont: '1.1rem',
        leftPosition: '40%',
        textAlign: 'start',
        transform: 'translate(-50%, -50%)',
        width: '80%',
      };
    } else {
      // 💻 Desktop
      return {
        headingFont: '6rem',
        subFont: '1.5rem',
        buttonFont: '1.5rem',
        leftPosition: '35%',
        textAlign: 'start',
        transform: 'translate(-50%, -50%)',
        width: '70%',
      };
    }
  };

  const styles = getResponsiveStyles();

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* ✅ Navbar stays fixed on top */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 100,
        }}
      >
        <Navbar />
      </div>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 10000 }}
        loop={true}
        spaceBetween={0}
        slidesPerView={1}
        style={{ width: '100%', height: '100%' }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <video
                src={slide.video}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                autoPlay
                muted
                loop
                playsInline
              />

              {/* ✅ Responsive text overlay */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: styles.leftPosition,
                  transform: styles.transform,
                  textAlign: styles.textAlign,
                  color: 'white',
                  zIndex: 10,
                  padding: '0 1rem',
                  width: styles.width,
                }}
              >
                <h1 style={{ fontSize: styles.headingFont, marginBottom: '1rem' }}>{slide.heading}</h1>
                <h1 style={{ fontSize: styles.headingFont, marginBottom: '1rem' }}>{slide.heading2}</h1>
                {slide.heading3 && (
                  <h1 style={{ fontSize: styles.headingFont, marginBottom: '1rem' }}>{slide.heading3}</h1>
                )}
                <p style={{ fontSize: styles.subFont, marginBottom: '2rem' }}>{slide.subheading}</p>
                {slide.subheading2 && (
                  <p style={{ fontSize: styles.subFont, marginBottom: '2rem' }}>{slide.subheading2}</p>
                )}
                <button
                  style={{
                    padding: '0.75rem 1.5rem',
                    fontSize: styles.buttonFont,
                    backgroundColor: '#007bff',
                    border: 'none',
                    borderRadius: '5px',
                    color: 'white',
                    cursor: 'pointer',
                  }}
                >
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
