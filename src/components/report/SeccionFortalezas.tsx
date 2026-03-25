import React from 'react';

interface SeccionFortalezasProps {
  fortalezas: string[];
  debilidades: string[];
  diagnostico: string;
}

export const SeccionFortalezas: React.FC<SeccionFortalezasProps> = ({
  fortalezas,
  debilidades,
  diagnostico,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Fortalezas y Debilidades */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div
          style={{
            backgroundColor: '#F0FDF4',
            border: '1px solid #BBF7D0',
            borderRadius: '10px',
            padding: '16px',
          }}
        >
          <div style={{ fontWeight: 600, color: '#15803D', fontSize: '0.875rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Fortalezas
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {fortalezas.map((f, i) => (
              <li key={i} style={{ display: 'flex', gap: '8px', fontSize: '0.82rem', color: '#166534', lineHeight: 1.4 }}>
                <span style={{ color: '#22C55E', flexShrink: 0, fontWeight: 700 }}>✓</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div
          style={{
            backgroundColor: '#FFF7ED',
            border: '1px solid #FED7AA',
            borderRadius: '10px',
            padding: '16px',
          }}
        >
          <div style={{ fontWeight: 600, color: '#C2410C', fontSize: '0.875rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            Oportunidades de mejora
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {debilidades.map((d, i) => (
              <li key={i} style={{ display: 'flex', gap: '8px', fontSize: '0.82rem', color: '#9A3412', lineHeight: 1.4 }}>
                <span style={{ color: '#F97316', flexShrink: 0, fontWeight: 700 }}>!</span>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Diagnóstico */}
      <div
        style={{
          backgroundColor: '#F8F9FC',
          border: '1px solid #E2E8F0',
          borderLeft: '4px solid #6366F1',
          borderRadius: '8px',
          padding: '16px 20px',
        }}
      >
        <div style={{ fontWeight: 600, color: '#374151', fontSize: '0.875rem', marginBottom: '8px' }}>
          Diagnóstico general
        </div>
        <p style={{ color: '#475569', lineHeight: 1.7, fontSize: '0.875rem', margin: 0 }}>
          {diagnostico}
        </p>
      </div>
    </div>
  );
};
