import React from 'react';
import type { ResultadoDPI } from '../../types';
import { CabeceraReporte } from './CabeceraReporte';
import { RadarCombinado } from './RadarCombinado';
import { TarjetaCanal } from './TarjetaCanal';
import { ResumenEjecutivo } from './ResumenEjecutivo';
import { HojaCriterios } from './HojaCriterios';

interface ReporteCompletoProps {
  resultado: ResultadoDPI;
}

const iconoWebsite = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);
const iconoLinkedIn = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
  </svg>
);
const iconoInstagram = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
  </svg>
);
const iconoMedios = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 11a9 9 0 0 1 9 9" /><path d="M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="2" />
  </svg>
);

export const ReporteCompleto: React.FC<ReporteCompletoProps> = ({ resultado }) => {
  const presenciaMedia = resultado.canales.presenciaMedia as any;

  return (
    <div id="reporte-completo" style={{ maxWidth: '1180px', margin: '0 auto', padding: '2rem' }}>
      {/* Sección A — Cabecera */}
      <CabeceraReporte resultado={resultado} />

      {/* Sección B — Radar */}
      <RadarCombinado resultado={resultado} />

      {/* Sección C — Por canal */}
      <div style={{ marginBottom: '8px' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '16px' }}>
          Análisis por canal
        </div>
      </div>

      <TarjetaCanal
        canal={resultado.canales.website}
        numero={1}
        icono={iconoWebsite}
      />
      <TarjetaCanal
        canal={resultado.canales.linkedinCEO}
        numero={2}
        icono={iconoLinkedIn}
      />
      <TarjetaCanal
        canal={resultado.canales.linkedinEmpresa}
        numero={3}
        icono={iconoLinkedIn}
      />
      <TarjetaCanal
        canal={resultado.canales.instagram}
        numero={4}
        icono={iconoInstagram}
      />
      <TarjetaCanal
        canal={presenciaMedia}
        numero={5}
        icono={iconoMedios}
        portalesAnalizados={presenciaMedia.portalesAnalizados}
        portalesSeleccionados={presenciaMedia.portalesSeleccionados}
      />

      {/* Sección D — Resumen Ejecutivo */}
      <div style={{ marginTop: '32px', marginBottom: '8px' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '16px' }}>
          Resumen ejecutivo
        </div>
      </div>
      <ResumenEjecutivo resultado={resultado} />

      {/* Sección E — Hoja de Criterios */}
      <div style={{ marginTop: '40px', marginBottom: '8px' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '16px' }}>
          Apéndice metodológico
        </div>
      </div>
      <HojaCriterios />

      {/* Disclaimer footer */}
      <div
        style={{
          marginTop: '32px',
          padding: '16px 20px',
          backgroundColor: '#F8FAFC',
          borderRadius: '8px',
          borderTop: '2px solid #E2E8F0',
        }}
      >
        <p style={{ fontSize: '0.75rem', color: '#94A3B8', lineHeight: 1.6, margin: 0, textAlign: 'center' }}>
          Los scores de métricas que requieren acceso autenticado (seguidores, engagement, SSI) reflejan datos ingresados manualmente donde fueron provistos, y estimaciones a partir de señales públicas en caso contrario. Este reporte es un diagnóstico externo, no una auditoría de analytics.
        </p>
      </div>
    </div>
  );
};
