import React from 'react';
import type { EstadoApp } from '../../types';

interface StepIndicatorProps {
  estado: EstadoApp;
}

const pasos = [
  { id: 'formulario', label: 'Datos de entrada', num: 1 },
  { id: 'analizando', label: 'Análisis', num: 2 },
  { id: 'reporte', label: 'Reporte DPI', num: 3 },
];

export const StepIndicator: React.FC<StepIndicatorProps> = ({ estado }) => {
  const currentIdx = pasos.findIndex(p => p.id === estado);

  return (
    <div
      style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #E2E8F0',
        padding: '1rem 2rem',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          gap: '0',
        }}
      >
        {pasos.map((paso, idx) => {
          const isActive = idx === currentIdx;
          const isCompleted = idx < currentIdx;

          return (
            <React.Fragment key={paso.id}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    backgroundColor: isCompleted ? '#22C55E' : isActive ? '#6366F1' : '#E2E8F0',
                    color: isCompleted || isActive ? 'white' : '#94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {isCompleted ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    paso.num
                  )}
                </div>
                <span
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? '#1E293B' : isCompleted ? '#64748B' : '#94A3B8',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {paso.label}
                </span>
              </div>
              {idx < pasos.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: '2px',
                    backgroundColor: idx < currentIdx ? '#22C55E' : '#E2E8F0',
                    margin: '0 16px',
                    minWidth: '40px',
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
