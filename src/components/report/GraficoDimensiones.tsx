import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, LabelList, ResponsiveContainer } from 'recharts';
import type { Dimension } from '../../types';
import { getScoreColor, formatScore } from '../../utils/formatters';

interface GraficoDimensionesProps {
  dimensiones: Dimension[];
  titulo?: string;
}

const CustomLabel = (props: any) => {
  const { x, y, width, value } = props;
  return (
    <text x={x + width + 6} y={y + 10} fill="#374151" fontSize={11} fontFamily="Inter" fontWeight={600}>
      {value}
    </text>
  );
};

export const GraficoDimensiones: React.FC<GraficoDimensionesProps> = ({ dimensiones, titulo }) => {
  const sorted = [...dimensiones].sort((a, b) => b.score - a.score);
  const data = sorted.map(d => ({
    name: d.nombre.length > 28 ? d.nombre.substring(0, 26) + '…' : d.nombre,
    fullName: d.nombre,
    score: d.score,
    scoreLabel: formatScore(d.score),
    peso: Math.round(d.peso * 100),
  }));

  return (
    <div style={{ marginBottom: '16px' }}>
      {titulo && (
        <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#374151', marginBottom: '12px' }}>
          {titulo}
        </div>
      )}
      <ResponsiveContainer width="100%" height={Math.max(data.length * 44 + 20, 160)}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 60, left: 8, bottom: 4 }}
          barCategoryGap="25%"
        >
          <CartesianGrid horizontal={false} stroke="#F1F5F9" />
          <XAxis
            type="number"
            domain={[0, 5]}
            tickCount={6}
            tick={{ fontSize: 10, fill: '#94A3B8', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={160}
            tick={{ fontSize: 11, fill: '#374151', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontFamily: 'Inter',
            }}
            formatter={(value: any, _: any, props: any) => [
              `${Number(value).toFixed(2)} / 5.00`,
              props?.payload?.fullName ?? '',
            ] as any}
          />
          <Bar dataKey="score" radius={[0, 6, 6, 0]} maxBarSize={28}>
            {data.map((entry, index) => (
              <Cell key={index} fill={getScoreColor(entry.score)} />
            ))}
            <LabelList content={<CustomLabel />} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
