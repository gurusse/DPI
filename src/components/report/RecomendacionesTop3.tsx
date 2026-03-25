import React from 'react';
import type { Recomendacion } from '../../types';

interface RecomendacionesTop3Props {
  recomendaciones: Recomendacion[];
}

const colores = ['#6366F1', '#14B8A6', '#F97316'];

export const RecomendacionesTop3: React.FC<RecomendacionesTop3Props> = ({ recomendaciones }) => {
  const top3 = recomendaciones.slice(0, 3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {top3.map((rec, idx) => (
        <div
          key={idx}
          style={{
            display: 'flex',
            gap: '14px',
            padding: '14px 16px',
            backgroundColor: 'white',
            border: '1px solid #E2E8F0',
            borderLeft: `4px solid ${colores[idx]}`,
            borderRadius: '8px',
          }}
        >
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: colores[idx],
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.85rem',
              flexShrink: 0,
            }}
          >
            {idx + 1}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: '#1E293B', fontSize: '0.875rem', marginBottom: '4px' }}>
              {rec.titulo}
            </div>
            <p style={{ color: '#64748B', fontSize: '0.82rem', lineHeight: 1.6, margin: 0 }}>
              {rec.descripcion}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
