/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { type MotionValue } from 'framer-motion';
import { useTheme } from '../../Theme.tsx';
import { MetaButtonProps, CardVariant } from '../../types/index.tsx';
import Select from '../Core/Select.tsx';

interface ControlPanelProps {
  btnProps: MetaButtonProps;
  onPropChange: (keyOrObj: string | Partial<MetaButtonProps>, value?: any) => void;
  radiusMotionValue: MotionValue<number>;
  onRadiusCommit: (value: number) => void;
  showMeasurements: boolean;
  onToggleMeasurements: () => void;
  showTokens: boolean;
  onToggleTokens: () => void;
  // 3D View Props
  view3D: boolean;
  onToggleView3D: () => void;
  layerSpacing: MotionValue<number>;
  viewRotateX: MotionValue<number>;
  viewRotateZ: MotionValue<number>;
  // Card Props
  cardVariant: CardVariant;
  onVariantChange: (v: CardVariant) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ 
  cardVariant,
  onVariantChange
}) => {
  const { theme } = useTheme();

  return (
    <>
      <div style={{ marginBottom: theme.spacing['Space.L'] }}>
          <p style={{ ...theme.Type.Readable.Body.M, color: theme.Color.Base.Content[2], marginBottom: theme.spacing['Space.M'] }}>
              ROTATING SPLIT TRANSITION
          </p>
          <p style={{ ...theme.Type.Readable.Body.S, color: theme.Color.Base.Content[3] }}>
              Hover over the card to see the concentric layers rotate. Click the card to cycle through variants with a blur and rotation transition.
          </p>
      </div>

      <Select
        label="Card Variant"
        value={cardVariant}
        onChange={(e) => onVariantChange(e.target.value)}
        options={[
          { value: '1', label: 'Variant 1: Geometric' },
          { value: '2', label: 'Variant 2: Liquid' },
          { value: '3', label: 'Variant 3: Nebula' },
        ]}
      />
      
      <div style={{ marginTop: theme.spacing['Space.L'] }}>
          <p style={{ ...theme.Type.Readable.Label.S, color: theme.Color.Base.Content[2] }}>
              INSTRUCTIONS
          </p>
          <ul style={{ ...theme.Type.Readable.Body.S, color: theme.Color.Base.Content[2], paddingLeft: '20px', lineHeight: '1.6' }}>
              <li>Hover to trigger rotation</li>
              <li>Tap/Click to switch variant</li>
          </ul>
      </div>
    </>
  );
};

export default ControlPanel;