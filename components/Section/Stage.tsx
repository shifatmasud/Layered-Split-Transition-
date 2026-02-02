/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { motion, MotionValue, AnimatePresence } from 'framer-motion';
import { MetaButtonProps, CardVariant } from '../../types/index.tsx';
import RotatingLayeredCard from '../Core/RotatingLayeredCard.tsx';

// --- HELPER TYPES & COMPONENTS ---

type StageButtonProps = Omit<MetaButtonProps, 'customRadius'> & {
  customRadius: any; // Allow MotionValue
}

interface StageProps {
  btnProps: StageButtonProps;
  cardVariant: CardVariant;
  onButtonClick: () => void;
  showMeasurements: boolean;
  showTokens: boolean;
  view3D: boolean;
  viewRotateX: MotionValue<number>;
  viewRotateZ: MotionValue<number>;
  layerSpacing: MotionValue<number>;
}

// --- MAIN COMPONENT ---

const Stage: React.FC<StageProps> = ({ 
    cardVariant,
    onButtonClick
}) => {
  return (
    <div style={{ 
        position: 'relative', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '80px',
        width: '100%',
        height: '100%',
    }}>
        <div onClick={onButtonClick}>
             <AnimatePresence mode="wait">
                <RotatingLayeredCard key={cardVariant} variant={cardVariant} />
             </AnimatePresence>
        </div>
    </div>
  );
};

export default Stage;