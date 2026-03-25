import React from 'react';
import { getScoreColor } from '../../utils/formatters';

interface BarraProgresoProps {
  score: number;
  height?: number;
  showLabel?: boolean;
  animated?: boolean;
}

export const BarraProgreso: React.FC<BarraProgresoProps> = ({
  score,
  height = 8,
  showLabel = false,
  animated = true,
}) => {
  const color = getScoreColor(score);
  const pct = (score / 5) * 100;

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          width: '100%',
          height,
          backgroundColor: '#E2E8F0',
          borderRadius: 9999,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            backgroundColor: color,
            borderRadius: 9999,
            transition: animated ? 'width 0.6s ease' : undefined,
          }}
        />
      </div>
      {showLabel && (
        <span style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '2px', display: 'block' }}>
          {pct.toFixed(0)}%
        </span>
      )}
    </div>
  );
};
