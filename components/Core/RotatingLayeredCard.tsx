/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../Theme.tsx';
import { CardVariant } from '../../types/index.tsx';

interface RotatingLayeredCardProps {
  variant: CardVariant;
  size?: number;
}

const RotatingLayeredCard: React.FC<RotatingLayeredCardProps> = ({ variant, size = 400 }) => {
  const { theme } = useTheme();

  // Variant Image Configuration
  const images: Record<CardVariant, string> = {
    '1': 'https://images.unsplash.com/photo-1567359781514-3b964e2b04d6?q=80&w=1000&auto=format&fit=crop', // Geometric
    '2': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop', // Liquid Oil
    '3': 'https://images.unsplash.com/photo-1506443432602-ac2fcd6f54e0?q=80&w=1000&auto=format&fit=crop', // Nebula
  };

  const currentImage = `url(${images[variant]})`;

  // Layer Configuration
  const layers = [
    { id: 'large', sizePercent: 1.0, rotate: 45, zIndex: 1 },
    { id: 'mid', sizePercent: 0.65, rotate: -45, zIndex: 2 },
    { id: 'small', sizePercent: 0.35, rotate: 45, zIndex: 3 },
  ];

  const cardTransitionVariants = {
    initial: {
      opacity: 0,
      filter: 'blur(20px)',
      scale: 0.9,
    },
    animate: {
      opacity: 1,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.43, 0.13, 0.23, 0.96], // "Quint Out" ease
      },
    },
    exit: {
      opacity: 0,
      filter: 'blur(20px)',
      scale: 0.9,
      transition: {
        duration: 0.4,
        ease: [0.55, 0.055, 0.675, 0.19], // "Quint In" ease
      },
    },
  };

  return (
    <motion.div
      style={{
        width: size,
        height: size,
        position: 'relative',
        cursor: 'pointer',
      }}
      variants={cardTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      whileHover="hover"
      whileTap="hover"
    >
      {layers.map((layer) => {
        const layerSize = size * layer.sizePercent;
        
        return (
          <motion.div
            key={layer.id}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: layerSize,
              height: layerSize,
              borderRadius: '50%',
              backgroundImage: currentImage,
              backgroundSize: `${size}px ${size}px`,
              backgroundPosition: 'center',
              zIndex: layer.zIndex,
              x: '-50%',
              y: '-50%',
            }}
            variants={{
              // Mount animation
              initial: { rotate: layer.rotate * 1.5 },
              // Resting state
              animate: { 
                rotate: 0,
                transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }
              },
              // Unmount animation
              exit: {
                rotate: layer.rotate * -1.5,
                transition: { duration: 0.4, ease: 'easeIn' }
              },
              // Hover state (works when in 'animate' state)
              hover: { 
                rotate: layer.rotate, 
                scale: 1.05,
                filter: 'brightness(1.1)',
                transition: { 
                  type: 'spring', 
                  stiffness: 100, 
                  damping: 20,
                  mass: 1 
                }
              }
            }}
          />
        );
      })}
    </motion.div>
  );
};

export default RotatingLayeredCard;