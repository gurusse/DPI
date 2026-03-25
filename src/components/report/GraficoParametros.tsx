import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, LabelList, ResponsiveContainer } from 'recharts';
import type { Parametro } from '../../types';
import { getScoreColor, formatScore } from '../../utils/formatters';

interface GraficoParametrosProps {
  parametros: Parametro[];
}

const CustomLabel = (props: any) => {
  const { x, y, width, value } = props;
  return (
    <text x={x + width + 6} y={y + 10} fill="#374151" fontSize={10} fontFamily="Inter" fontWeight={600}>
      {value}
    </text>
  );
};

export const GraficoParametros: React.FC<GraficoParametrosProps> = ({ parametros }) => {
  const activos = parametros.filter(p => p.fuente !== 'nd');
  const data = activos.map(p => ({
    name: `${p.id}`,
    fullName: p.nombre,
    score: p.score,
    scoreLabel: formatScore(p.score),
    dimension: p.dimension,
  }));

  if (data.length === 0) return null;

  return (
    <div style={{ marginBottom: '16px' }}>
      <ResponsiveContainer width="100%" height={Math.max(data.length * 28 + 30, 180)}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 60, left: 36, bottom: 4 }}
          barCategoryGap="30%"
        >
          <CartesianGrid horizontal={false} stroke="#F8FAFC" />
          <XAxis
            type="number"
            domain={[0, 5]}
            tickCount={6}
            tick={{ fontSize: 9, fill: '#94A3B8', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={32}
            tick={{ fontSize: 10, fill: '#64748B', fontFamily: 'Inter', fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              fontSize: '0.75rem',
              fontFamily: 'Inter',
            }}
            formatter={(value: any, _: any, props: any) => [
              `${Number(value).toFixed(2)} / 5.00`,
              props?.payload?.fullName ?? '',
            ] as any}
          />
          <Bar dataKey="score" radius={[0, 4, 4, 0]} maxBarSize={18}>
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
