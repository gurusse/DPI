import React from 'react';

interface SpinnerProps {
  size?: number;
  color?: string;
  label?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 24, color = '#6366F1', label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ animation: 'spin 1s linear infinite' }}
    >
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="3" strokeOpacity="0.2" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
    {label && <span style={{ color: '#64748B', fontSize: '0.9rem' }}>{label}</span>}
  </div>
);
