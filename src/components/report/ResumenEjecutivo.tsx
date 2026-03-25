import React from 'react';
import type { ResultadoDPI } from '../../types';

import { getScoreColor, getScoreLabel } from '../../utils/formatters';

interface ResumenEjecutivoProps {
  resultado: ResultadoDPI;
}

export const ResumenEjecutivo: React.FC<ResumenEjecutivoProps> = ({ resultado }) => {
  const canales = [
    { nombre: 'Website', score: resultado.canales.website.score, peso: 0.30, params: resultado.canales.website.parametros.length },
    { nombre: 'LinkedIn CEO', score: resultado.canales.linkedinCEO.score, peso: 0.20, params: resultado.canales.linkedinCEO.parametros.length },
    { nombre: 'LinkedIn Empresa', score: resultado.canales.linkedinEmpresa.score, peso: 0.22, params: resultado.canales.linkedinEmpresa.parametros.length },
    { nombre: 'Instagram', score: resultado.canales.instagram.score, peso: 0.13, params: resultado.canales.instagram.parametros.length },
    { nombre: 'Presencia en Medios', score: resultado.canales.presenciaMedia.score, peso: 0.15, params: resultado.canales.presenciaMedia.parametros.length },
  ];

  return (
    <div id="resumen-ejecutivo">
      {/* Score prominente */}
      <div
        style={{
          backgroundColor: '#1E293B',
          borderRadius: '16px',
          padding: '32px',
          textAlign: 'center',
          marginBottom: '20px',
        }}
      >
        <div style={{ color: '#94A3B8', fontSize: '0.8rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
          Digital Presence Index — Score Global
        </div>
        <div style={{ fontSize: '5rem', fontWeight: 700, color: getScoreColor(resultado.scoreGlobal), lineHeight: 1, marginBottom: '8px' }}>
          {resultado.scoreGlobal.toFixed(2)}
        </div>
        <div style={{ color: '#94A3B8', marginBottom: '12px' }}>/ 5.00</div>
        <span
          style={{
            backgroundColor: getScoreColor(resultado.scoreGlobal),
            color: 'white',
            padding: '6px 20px',
            borderRadius: '9999px',
            fontSize: '0.9rem',
            fontWeight: 600,
          }}
        >
          {getScoreLabel(resultado.scoreGlobal)} — {Math.round((resultado.scoreGlobal / 5) * 100)}% de cumplimiento
        </span>
      </div>

      {/* Párrafo ejecutivo */}
      <div
        style={{
          backgroundColor: 'white',
          border: '1px solid #E2E8F0',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        }}
      >
        <div style={{ fontWeight: 600, color: '#1E293B', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
          </svg>
          Resumen Ejecutivo
        </div>
        <p style={{ color: '#374151', lineHeight: 1.8, fontSize: '0.9rem', margin: 0 }}>
          {resultado.resumenEjecutivo}
        </p>
      </div>

      {/* Top 5 acciones */}
      {resultado.accionesPrioritarias.length > 0 && (
        <div
          style={{
            backgroundColor: 'white',
            border: '1px solid #E2E8F0',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          }}
        >
          <div style={{ fontWeight: 600, color: '#1E293B', marginBottom: '16px' }}>
            Top 5 Acciones Prioritarias (Cross-Canal)
          </div>
          <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {resultado.accionesPrioritarias.slice(0, 5).map((accion, idx) => (
              <li
                key={idx}
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '10px 14px',
                  backgroundColor: '#F8F9FC',
                  borderRadius: '8px',
                }}
              >
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    backgroundColor: '#6366F1',
                    color: 'white',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {idx + 1}
                </span>
                <span style={{ color: '#374151', fontSize: '0.875rem', lineHeight: 1.5 }}>{accion}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Tabla resumen */}
      <div
        style={{
          backgroundColor: 'white',
          border: '1px solid #E2E8F0',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        }}
      >
        <div style={{ fontWeight: 600, color: '#1E293B', marginBottom: '16px' }}>
          Resumen por Canal
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#F8FAFC' }}>
              {['Canal', 'Score', 'Banda', 'Peso', 'Parámetros evaluados'].map(col => (
                <th
                  key={col}
                  style={{
                    padding: '10px 12px',
                    textAlign: 'left',
                    color: '#64748B',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    borderBottom: '2px solid #E2E8F0',
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {canales.map((canal, idx) => (
              <tr key={canal.nombre} style={{ borderBottom: '1px solid #F1F5F9', backgroundColor: idx % 2 === 0 ? 'white' : '#FAFAFA' }}>
                <td style={{ padding: '10px 12px', fontWeight: 600, color: '#1E293B' }}>{canal.nombre}</td>
                <td style={{ padding: '10px 12px' }}>
                  <span style={{ fontWeight: 700, color: getScoreColor(canal.score) }}>
                    {canal.score.toFixed(2)}
                  </span>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <span
                    style={{
                      backgroundColor: getScoreColor(canal.score),
                      color: 'white',
                      padding: '2px 10px',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                  >
                    {getScoreLabel(canal.score)}
                  </span>
                </td>
                <td style={{ padding: '10px 12px', color: '#64748B' }}>
                  {Math.round(canal.peso * 100)}%
                </td>
                <td style={{ padding: '10px 12px', color: '#64748B' }}>
                  {canal.params > 0 ? `${canal.params} parámetros` : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
