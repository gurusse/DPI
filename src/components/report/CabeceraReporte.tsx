import React from 'react';
import type { ResultadoDPI } from '../../types';
import { BarraProgreso } from '../ui/BarraProgreso';
import { formatPorcentaje, getScoreColor, getScoreLabel } from '../../utils/formatters';


interface CabeceraReporteProps {
  resultado: ResultadoDPI;
}

export const CabeceraReporte: React.FC<CabeceraReporteProps> = ({ resultado }) => {
  const { empresa, scoreGlobal, fechaAnalisis } = resultado;
  const pct = formatPorcentaje(scoreGlobal);

  const canales = [
    { nombre: 'Website', score: resultado.canales.website.score, peso: '30%' },
    { nombre: 'LinkedIn CEO', score: resultado.canales.linkedinCEO.score, peso: '20%' },
    { nombre: 'LinkedIn Empresa', score: resultado.canales.linkedinEmpresa.score, peso: '22%' },
    { nombre: 'Instagram', score: resultado.canales.instagram.score, peso: '13%' },
    { nombre: 'Presencia en Medios', score: resultado.canales.presenciaMedia.score, peso: '15%' },
  ];

  return (
    <div
      style={{
        backgroundColor: '#1E293B',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '24px',
        color: 'white',
      }}
      id="cabecera-reporte"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ flex: 1, minWidth: '280px' }}>
          <div style={{ color: '#94A3B8', fontSize: '0.8rem', fontWeight: 500, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Diagnóstico de Presencia Digital
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 6px', color: 'white', lineHeight: 1.2 }}>
            {empresa.nombreEmpresa}
          </h1>
          <div style={{ color: '#94A3B8', fontSize: '0.85rem', marginBottom: '4px' }}>
            {empresa.urlWebsite}
          </div>
          <div style={{ color: '#64748B', fontSize: '0.8rem' }}>
            Análisis: {new Date(fechaAnalisis).toLocaleDateString('es-AR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#94A3B8', fontSize: '0.75rem', fontWeight: 500, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Score DPI
          </div>
          <div
            style={{
              fontSize: '4rem',
              fontWeight: 700,
              lineHeight: 1,
              color: getScoreColor(scoreGlobal),
              marginBottom: '8px',
            }}
          >
            {scoreGlobal.toFixed(2)}
          </div>
          <div style={{ color: '#94A3B8', fontSize: '0.85rem', marginBottom: '8px' }}>/ 5.00</div>
          <span
            style={{
              backgroundColor: getScoreColor(scoreGlobal),
              color: 'white',
              padding: '4px 14px',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 600,
            }}
          >
            {pct} — {getScoreLabel(scoreGlobal)}
          </span>
        </div>
      </div>

      {/* Mini resumen de canales */}
      <div
        style={{
          marginTop: '24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '12px',
        }}
      >
        {canales.map(canal => (
          <div
            key={canal.nombre}
            style={{
              backgroundColor: '#0F172A',
              borderRadius: '8px',
              padding: '12px',
              textAlign: 'center',
            }}
          >
            <div style={{ color: '#64748B', fontSize: '0.7rem', marginBottom: '4px' }}>{canal.peso}</div>
            <div style={{ color: getScoreColor(canal.score), fontSize: '1.4rem', fontWeight: 700, marginBottom: '4px' }}>
              {canal.score.toFixed(2)}
            </div>
            <div style={{ color: '#94A3B8', fontSize: '0.7rem', lineHeight: 1.3 }}>{canal.nombre}</div>
            <div style={{ marginTop: '6px' }}>
              <BarraProgreso score={canal.score} height={4} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
