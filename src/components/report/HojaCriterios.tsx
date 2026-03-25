import React from 'react';

export const HojaCriterios: React.FC = () => {
  return (
    <div id="hoja-criterios" style={{ pageBreakBefore: 'always' }}>
      <div
        style={{
          backgroundColor: '#1E293B',
          borderRadius: '12px',
          padding: '24px 28px',
          marginBottom: '24px',
        }}
      >
        <div style={{ color: '#94A3B8', fontSize: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
          Apéndice metodológico
        </div>
        <h2 style={{ color: 'white', fontSize: '1.3rem', fontWeight: 700, margin: 0 }}>
          Metodología y Criterios de Evaluación — Digital Presence Index
        </h2>
      </div>

      {/* Nota metodológica */}
      <div
        style={{
          backgroundColor: '#EEF2FF',
          border: '1px solid #C7D2FE',
          borderRadius: '10px',
          padding: '16px 20px',
          marginBottom: '20px',
        }}
      >
        <div style={{ fontWeight: 600, color: '#4338CA', marginBottom: '6px', fontSize: '0.875rem' }}>
          Nota metodológica sobre tratamiento de datos faltantes
        </div>
        <ul style={{ margin: 0, padding: '0 0 0 16px', color: '#3730A3', fontSize: '0.82rem', lineHeight: 1.7 }}>
          <li><strong>Dato confirmado (manual):</strong> el usuario ingresó el valor. Se usa directamente con los benchmarks indicados.</li>
          <li><strong>Dato analizado:</strong> Claude evaluó el elemento directamente desde la URL pública.</li>
          <li><strong>Dato estimado:</strong> campo vacío sin marcar N/D. Claude estimó desde señales públicas. Se muestra badge naranja.</li>
          <li><strong>N/D (no disponible):</strong> el usuario marcó el campo como no disponible. El parámetro se excluye del cálculo y los pesos restantes se renormalizan al 100%.</li>
        </ul>
      </div>

      {/* Score combinado */}
      <div style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px', marginBottom: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ fontWeight: 600, color: '#1E293B', marginBottom: '10px' }}>Fórmula del Score Combinado</div>
        <div style={{ backgroundColor: '#F8F9FC', borderRadius: '8px', padding: '12px 16px', fontFamily: 'monospace', fontSize: '0.85rem', color: '#374151' }}>
          DPI = Website × 0.30 + LinkedIn Empresa × 0.22 + LinkedIn CEO × 0.20 + Presencia en Medios × 0.15 + Instagram × 0.13
        </div>
      </div>

      {/* Bandas de score */}
      <div style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px', marginBottom: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ fontWeight: 600, color: '#1E293B', marginBottom: '12px' }}>Bandas de Score</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px' }}>
          {[
            { rango: '0.00 – 1.50', label: 'Crítico', color: '#EF4444' },
            { rango: '1.51 – 2.50', label: 'En desarrollo', color: '#F97316' },
            { rango: '2.51 – 3.50', label: 'Funcional', color: '#EAB308' },
            { rango: '3.51 – 4.40', label: 'Sólido', color: '#14B8A6' },
            { rango: '4.41 – 5.00', label: 'Excelente', color: '#22C55E' },
          ].map(banda => (
            <div key={banda.label} style={{ textAlign: 'center', padding: '10px', borderRadius: '8px', backgroundColor: `${banda.color}15`, border: `1px solid ${banda.color}30` }}>
              <div style={{ fontSize: '0.7rem', color: banda.color, fontWeight: 700, marginBottom: '4px' }}>{banda.rango}</div>
              <div style={{ backgroundColor: banda.color, color: 'white', borderRadius: '9999px', padding: '2px 8px', fontSize: '0.75rem', fontWeight: 600 }}>{banda.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Canales y pesos */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {[
          {
            canal: 'Canal 1 — Website (30%)',
            dims: [
              'SEO & Visibilidad Técnica (18%) — P1 a P6',
              'Posicionamiento & Propuesta de Valor (27%) — P7 a P9',
              'Contenido & Credibilidad (27%) — P10 a P14',
              'Experiencia & Diseño (18%) — P15 a P18',
              'Contactabilidad & Conversión (10%) — P19 a P21',
            ],
          },
          {
            canal: 'Canal 2 — LinkedIn CEO (20%)',
            dims: [
              'Imagen & Perfil (20%) — P1 a P4',
              'Completitud & Posicionamiento (25%) — P5 a P9',
              'Audiencia (20%) — P10 a P12',
              'Actividad & Contenido (25%) — P13 a P16',
              'Influencia & Comunidad (10%) — P17 a P19',
            ],
          },
          {
            canal: 'Canal 3 — LinkedIn Empresa (22%)',
            dims: [
              'Identidad & Branding (18%) — P1 a P5',
              'Datos & Configuración (12%) — P6 a P9',
              'Audiencia (18%) — P10',
              'Actividad & Contenido (32%) — P11 a P15',
              'Employer Branding (20%) — P16 a P18',
            ],
          },
          {
            canal: 'Canal 4 — Instagram (13%)',
            dims: [
              'Perfil & Setup (20%) — P1 a P5',
              'Audiencia (18%) — P6 a P7',
              'Actividad & Consistencia (27%) — P8 a P11',
              'Calidad Visual & Coherencia (22%) — P12 a P14',
              'Engagement & Comunidad (13%) — P15 a P17',
            ],
          },
          {
            canal: 'Canal 5 — Presencia en Medios (15%)',
            dims: [
              'Relevancia Estratégica (15%) — P1 a P2',
              'Completitud del Perfil (25%) — P3 a P4',
              'Actividad Reciente (25%) — P5 a P6',
              'Calidad del Contenido (20%) — P7 a P8',
              'Señales Sociales (15%) — P9 a P10',
            ],
          },
        ].map(item => (
          <div
            key={item.canal}
            style={{
              backgroundColor: 'white',
              border: '1px solid #E2E8F0',
              borderRadius: '10px',
              padding: '16px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ fontWeight: 600, color: '#1E293B', fontSize: '0.85rem', marginBottom: '10px', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
              {item.canal}
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {item.dims.map((d, i) => (
                <li key={i} style={{ fontSize: '0.75rem', color: '#64748B', lineHeight: 1.4, display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }}>•</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Portales analizados */}
      <div style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '20px', marginTop: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ fontWeight: 600, color: '#1E293B', marginBottom: '12px' }}>Portales analizados — Canal 5</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          {[
            'Adlatina', 'Latin Spots', 'Total Medios', 'Editorial Dossier', 'Portal Indie',
            'Produ.com', 'Portal Publicitario', 'Insights Latam', 'Roastbrief',
            'Revista P&M', 'Publimark', 'COPU Media', 'Reporte Publicidad',
            'YouTube', 'TikTok', 'Google Business', 'Clutch.co', 'AgencySpotter',
          ].map(p => (
            <div key={p} style={{ fontSize: '0.78rem', color: '#475569', padding: '4px 10px', backgroundColor: '#F8FAFC', borderRadius: '4px', border: '1px solid #E2E8F0' }}>
              {p}
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div
        style={{
          backgroundColor: '#F8FAFC',
          borderRadius: '8px',
          padding: '14px 16px',
          marginTop: '16px',
          borderTop: '2px solid #E2E8F0',
        }}
      >
        <p style={{ fontSize: '0.75rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>
          <strong style={{ color: '#64748B' }}>Disclaimer:</strong> Los scores de métricas que requieren acceso autenticado (seguidores, engagement, SSI) reflejan datos ingresados manualmente donde fueron provistos, y estimaciones a partir de señales públicas en caso contrario. Este reporte es un diagnóstico externo, no una auditoría de analytics. Los benchmarks están calibrados para agencias de publicidad y empresas de comunicación en América Latina.
        </p>
      </div>
    </div>
  );
};
