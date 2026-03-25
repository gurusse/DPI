import React from 'react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { ResultadoDPI } from '../../types';

interface RadarCombinadoProps {
  resultado: ResultadoDPI;
}

const CANAL_COLORS = ['#6366F1', '#3B82F6', '#14B8A6', '#A855F7', '#F97316'];

export const RadarCombinado: React.FC<RadarCombinadoProps> = ({ resultado }) => {
  const canalesData = [
    { canal: 'Website', score: resultado.canales.website.score, color: CANAL_COLORS[0] },
    { canal: 'LinkedIn CEO', score: resultado.canales.linkedinCEO.score, color: CANAL_COLORS[1] },
    { canal: 'LinkedIn\nEmpresa', score: resultado.canales.linkedinEmpresa.score, color: CANAL_COLORS[2] },
    { canal: 'Instagram', score: resultado.canales.instagram.score, color: CANAL_COLORS[3] },
    { canal: 'Medios', score: resultado.canales.presenciaMedia.score, color: CANAL_COLORS[4] },
  ];

  const data = [
    { subject: 'Website', score: resultado.canales.website.score, fullMark: 5 },
    { subject: 'LinkedIn CEO', score: resultado.canales.linkedinCEO.score, fullMark: 5 },
    { subject: 'LinkedIn Empresa', score: resultado.canales.linkedinEmpresa.score, fullMark: 5 },
    { subject: 'Instagram', score: resultado.canales.instagram.score, fullMark: 5 },
    { subject: 'Medios', score: resultado.canales.presenciaMedia.score, fullMark: 5 },
  ];

  return (
    <div
      id="radar-chart"
      style={{
        backgroundColor: '#1E293B',
        borderRadius: '16px',
        padding: '28px',
        marginBottom: '24px',
      }}
    >
      <div style={{ color: 'white', fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px' }}>
        Radar de Presencia Digital
      </div>
      <div style={{ color: '#64748B', fontSize: '0.8rem', marginBottom: '20px' }}>
        Score combinado por canal — Digital Presence Index
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Radar */}
        <div style={{ flex: '1 1 300px', minWidth: '280px', height: '320px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'Inter' }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 5]}
                tick={{ fill: '#64748B', fontSize: 9 }}
                axisLine={false}
                tickCount={6}
              />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#6366F1"
                fill="#6366F1"
                fillOpacity={0.25}
                strokeWidth={2}
                dot={{ fill: '#6366F1', r: 4 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '0.8rem',
                }}
                formatter={(value: any) => [Number(value).toFixed(2), 'Score'] as any}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Leyenda de canales */}
        <div style={{ flex: '0 0 auto', display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '200px' }}>
          {canalesData.map(canal => (
            <div key={canal.canal} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: canal.color,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ color: '#CBD5E1', fontSize: '0.8rem', fontWeight: 500 }}>{canal.canal.replace('\n', ' ')}</div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginTop: '2px',
                  }}
                >
                  <span style={{ color: canal.color, fontWeight: 700, fontSize: '0.9rem' }}>
                    {canal.score.toFixed(2)}
                  </span>
                  <div style={{ flex: 1, height: '4px', backgroundColor: '#334155', borderRadius: '9999px', minWidth: '60px' }}>
                    <div
                      style={{
                        width: `${(canal.score / 5) * 100}%`,
                        height: '100%',
                        backgroundColor: canal.color,
                        borderRadius: '9999px',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
