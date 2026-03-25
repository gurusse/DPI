import React from 'react';
import type { ProgresoAnalisis } from '../../types';
import { Spinner } from '../ui/Spinner';

interface PantallaProgresoProps {
  progreso: ProgresoAnalisis;
  mensajePortal?: string;
}

const canalesConfig = [
  {
    key: 'website' as const,
    label: 'Website',
    icono: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    key: 'linkedinCEO' as const,
    label: 'LinkedIn CEO',
    icono: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    key: 'linkedinEmpresa' as const,
    label: 'LinkedIn Empresa',
    icono: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    key: 'instagram' as const,
    label: 'Instagram',
    icono: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    key: 'presenciaMedia' as const,
    label: 'Presencia en Medios',
    icono: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 11a9 9 0 0 1 9 9" /><path d="M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="2" />
      </svg>
    ),
  },
];

function getEstadoConfig(estado: string) {
  switch (estado) {
    case 'completado':
      return { color: '#22C55E', bg: '#F0FDF4', label: 'Completado', icono: '✓' };
    case 'analizando':
      return { color: '#6366F1', bg: '#EEF2FF', label: 'Analizando...', icono: null };
    case 'error':
      return { color: '#EF4444', bg: '#FEF2F2', label: 'Error', icono: '✗' };
    default:
      return { color: '#CBD5E1', bg: '#F8FAFC', label: 'Pendiente', icono: '○' };
  }
}

export const PantallaProgreso: React.FC<PantallaProgresoProps> = ({ progreso, mensajePortal }) => {
  const completados = canalesConfig.filter(c => progreso[c.key] === 'completado').length;
  const porcentaje = Math.round((completados / canalesConfig.length) * 100);

  return (
    <div
      style={{
        maxWidth: '640px',
        margin: '0 auto',
        padding: '3rem 2rem',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0F172A', margin: '0 0 8px' }}>
          Generando diagnóstico
        </h2>
        <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
          Analizando la presencia digital mediante inteligencia artificial
        </p>
      </div>

      {/* Barra de progreso global */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.875rem', color: '#64748B' }}>{completados} de {canalesConfig.length} canales</span>
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#6366F1' }}>{porcentaje}%</span>
        </div>
        <div style={{ width: '100%', height: '10px', backgroundColor: '#E2E8F0', borderRadius: '9999px', overflow: 'hidden' }}>
          <div
            style={{
              width: `${porcentaje}%`,
              height: '100%',
              backgroundColor: '#6366F1',
              borderRadius: '9999px',
              transition: 'width 0.5s ease',
            }}
          />
        </div>
      </div>

      {/* Lista de canales */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {canalesConfig.map(canal => {
          const estado = progreso[canal.key];
          const cfg = getEstadoConfig(estado);

          return (
            <div
              key={canal.key}
              style={{
                backgroundColor: cfg.bg,
                border: `1px solid ${estado === 'pendiente' ? '#E2E8F0' : cfg.color}30`,
                borderRadius: '10px',
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                transition: 'all 0.3s',
              }}
            >
              <div style={{ color: cfg.color, flexShrink: 0 }}>
                {canal.icono}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1E293B', marginBottom: '2px' }}>
                  {canal.label}
                </div>
                {canal.key === 'presenciaMedia' && estado === 'analizando' && mensajePortal && (
                  <div style={{ fontSize: '0.75rem', color: '#64748B' }}>{mensajePortal}</div>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                {estado === 'analizando' ? (
                  <Spinner size={16} color={cfg.color} />
                ) : (
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: cfg.color }}>
                    {cfg.icono && cfg.icono}
                  </span>
                )}
                <span style={{ fontSize: '0.8rem', color: cfg.color, fontWeight: 500 }}>
                  {cfg.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <p style={{ fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.5 }}>
          El análisis puede demorar entre 3 y 5 minutos dependiendo de la cantidad de portales a verificar.
          <br />
          No cerrés esta ventana.
        </p>
      </div>
    </div>
  );
};
