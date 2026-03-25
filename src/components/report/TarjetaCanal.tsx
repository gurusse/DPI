import React, { useState } from 'react';
import type { Canal, ResultadoPortal } from '../../types';
import { BadgeScore } from '../ui/BadgeScore';
import { BarraProgreso } from '../ui/BarraProgreso';
import { GraficoDimensiones } from './GraficoDimensiones';
import { GraficoParametros } from './GraficoParametros';
import { TablaParametros } from './TablaParametros';
import { SeccionFortalezas } from './SeccionFortalezas';
import { RecomendacionesTop3 } from './RecomendacionesTop3';

interface TarjetaCanalProps {
  canal: Canal;
  numero: number;
  icono: React.ReactNode;
  portalesAnalizados?: ResultadoPortal[];
  portalesSeleccionados?: ResultadoPortal[];
}

export const TarjetaCanal: React.FC<TarjetaCanalProps> = ({
  canal,
  numero,
  icono,
  portalesAnalizados,
  portalesSeleccionados,
}) => {
  const [tabActiva, setTabActiva] = useState<'dimensiones' | 'parametros' | 'tabla' | 'diagnostico'>('dimensiones');

  const tabs = [
    { id: 'dimensiones' as const, label: 'Por Dimensión' },
    { id: 'parametros' as const, label: 'Por Parámetro' },
    { id: 'tabla' as const, label: 'Desglose' },
    { id: 'diagnostico' as const, label: 'Diagnóstico' },
  ];

  return (
    <div
      id={`canal-${numero}`}
      style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid #E2E8F0',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        marginBottom: '24px',
      }}
    >
      {/* Header del canal */}
      <div
        style={{
          backgroundColor: '#F8F9FC',
          borderBottom: '1px solid #E2E8F0',
          padding: '20px 24px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#1E293B',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                flexShrink: 0,
              }}
            >
              {icono}
            </div>
            <div>
              <div style={{ color: '#94A3B8', fontSize: '0.72rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Canal {numero}
              </div>
              <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: '#1E293B' }}>
                {canal.nombre}
              </h3>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {canal.completitudDatos.total > 0 && (
              <span style={{ fontSize: '0.75rem', color: '#64748B', backgroundColor: '#F1F5F9', padding: '4px 10px', borderRadius: '9999px' }}>
                {canal.completitudDatos.confirmados} / {canal.completitudDatos.total} datos confirmados
              </span>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', minWidth: '120px' }}>
              <BadgeScore score={canal.score} size="lg" />
              <BarraProgreso score={canal.score} height={6} />
            </div>
          </div>
        </div>
      </div>

      {/* Portales (solo para Presencia en Medios) */}
      {portalesAnalizados && portalesAnalizados.length > 0 && (
        <div style={{ padding: '16px 24px', backgroundColor: '#FAFAFA', borderBottom: '1px solid #E2E8F0' }}>
          <div style={{ fontWeight: 600, color: '#374151', fontSize: '0.85rem', marginBottom: '10px' }}>
            Portales analizados ({portalesAnalizados.length})
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {portalesAnalizados.map(portal => (
              <span
                key={portal.portal}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '3px 10px',
                  borderRadius: '9999px',
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  backgroundColor: portal.tienePresencia ? '#F0FDF4' : '#F8FAFC',
                  border: `1px solid ${portal.tienePresencia ? '#BBF7D0' : '#E2E8F0'}`,
                  color: portal.tienePresencia ? '#15803D' : '#94A3B8',
                }}
              >
                {portal.tienePresencia ? '✓' : '—'} {portal.portal}
                {portalesSeleccionados?.find(p => p.portal === portal.portal) && (
                  <span style={{ backgroundColor: '#6366F1', color: 'white', padding: '1px 5px', borderRadius: '4px', fontSize: '0.65rem', marginLeft: '2px' }}>
                    Seleccionado
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid #E2E8F0', padding: '0 24px', display: 'flex', gap: '0' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setTabActiva(tab.id)}
            style={{
              padding: '12px 16px',
              fontSize: '0.82rem',
              fontWeight: tabActiva === tab.id ? 600 : 400,
              color: tabActiva === tab.id ? '#6366F1' : '#64748B',
              backgroundColor: 'transparent',
              border: 'none',
              borderBottom: tabActiva === tab.id ? '2px solid #6366F1' : '2px solid transparent',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              transition: 'all 0.15s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contenido de tabs */}
      <div style={{ padding: '24px' }}>
        {tabActiva === 'dimensiones' && (
          <GraficoDimensiones dimensiones={canal.dimensiones} titulo="Scores por dimensión" />
        )}
        {tabActiva === 'parametros' && (
          <GraficoParametros parametros={canal.parametros} />
        )}
        {tabActiva === 'tabla' && (
          <TablaParametros parametros={canal.parametros} />
        )}
        {tabActiva === 'diagnostico' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <SeccionFortalezas
              fortalezas={canal.fortalezas}
              debilidades={canal.debilidades}
              diagnostico={canal.diagnostico}
            />
            <div>
              <div style={{ fontWeight: 600, color: '#1E293B', marginBottom: '12px' }}>
                Top 3 Recomendaciones
              </div>
              <RecomendacionesTop3 recomendaciones={canal.recomendaciones} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
