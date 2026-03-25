import React from 'react';
import { getScoreColor, getScoreLabel, formatScore } from '../../utils/formatters';

interface BadgeScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
}

export const BadgeScore: React.FC<BadgeScoreProps> = ({ score, size = 'md', showLabel = true }) => {
  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  const sizeClasses = {
    sm: { pill: { fontSize: '0.75rem', padding: '2px 8px' }, score: '0.75rem' },
    md: { pill: { fontSize: '0.875rem', padding: '4px 12px' }, score: '0.875rem' },
    lg: { pill: { fontSize: '1rem', padding: '6px 16px' }, score: '1rem' },
    xl: { pill: { fontSize: '1.5rem', padding: '8px 20px' }, score: '1.5rem' },
  }[size];

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        backgroundColor: color,
        color: 'white',
        borderRadius: '9999px',
        fontWeight: 700,
        ...sizeClasses.pill,
      }}
    >
      <span>{formatScore(score)}</span>
      {showLabel && (
        <span style={{ fontWeight: 500, opacity: 0.9, fontSize: `calc(${sizeClasses.score} - 0.1rem)` }}>
          {label}
        </span>
      )}
    </span>
  );
};
