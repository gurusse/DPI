import React from 'react';
import type { Parametro } from '../../types';
import { getScoreColor, getFuenteColor, getFuenteLabel } from '../../utils/formatters';

interface TablaParametrosProps {
  parametros: Parametro[];
}

export const TablaParametros: React.FC<TablaParametrosProps> = ({ parametros }) => {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
        <thead>
          <tr style={{ backgroundColor: '#F8FAFC' }}>
            {['ID', 'Parámetro', 'Dimensión', 'Score', 'Fuente', 'Observación'].map(col => (
              <th
                key={col}
                style={{
                  padding: '8px 12px',
                  textAlign: 'left',
                  color: '#64748B',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  borderBottom: '2px solid #E2E8F0',
                  whiteSpace: 'nowrap',
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {parametros.map((param, idx) => (
            <tr
              key={param.id}
              style={{
                backgroundColor: idx % 2 === 0 ? 'white' : '#FAFAFA',
                borderBottom: '1px solid #F1F5F9',
              }}
            >
              <td style={{ padding: '8px 12px', fontWeight: 700, color: '#475569', whiteSpace: 'nowrap' }}>
                {param.id}
              </td>
              <td style={{ padding: '8px 12px', color: '#374151', maxWidth: '180px' }}>
                {param.nombre}
              </td>
              <td style={{ padding: '8px 12px' }}>
                <span
                  style={{
                    backgroundColor: '#F1F5F9',
                    color: '#475569',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {param.dimension.length > 22 ? param.dimension.substring(0, 20) + '…' : param.dimension}
                </span>
              </td>
              <td style={{ padding: '8px 12px', whiteSpace: 'nowrap' }}>
                {param.fuente === 'nd' ? (
                  <span style={{ color: '#94A3B8', fontStyle: 'italic', fontSize: '0.75rem' }}>N/D</span>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontWeight: 700, color: getScoreColor(param.score), minWidth: '30px' }}>
                      {param.score.toFixed(2)}
                    </span>
                    <div style={{ width: '40px', height: '5px', backgroundColor: '#E2E8F0', borderRadius: '9999px', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${(param.score / 5) * 100}%`,
                          height: '100%',
                          backgroundColor: getScoreColor(param.score),
                          borderRadius: '9999px',
                        }}
                      />
                    </div>
                  </div>
                )}
              </td>
              <td style={{ padding: '8px 12px' }}>
                <span
                  style={{
                    backgroundColor: `${getFuenteColor(param.fuente)}18`,
                    color: getFuenteColor(param.fuente),
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {getFuenteLabel(param.fuente)}
                </span>
              </td>
              <td
                style={{
                  padding: '8px 12px',
                  color: '#475569',
                  lineHeight: 1.5,
                  maxWidth: '300px',
                  fontSize: '0.78rem',
                }}
              >
                {param.observacion}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
