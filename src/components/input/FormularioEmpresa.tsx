import React, { useState } from 'react';
import type { DatosFormulario } from '../../types';
import { CamposManualesCanal } from './CamposManualesCanal';

interface FormularioEmpresaProps {
  onSubmit: (datos: DatosFormulario) => void;
}

export const FormularioEmpresa: React.FC<FormularioEmpresaProps> = ({ onSubmit }) => {
  const [apiKey, setApiKey] = useState('');
  const [empresa, setEmpresa] = useState({
    nombreEmpresa: '',
    nombreCEO: '',
    urlWebsite: '',
    urlLinkedInCEO: '',
    urlLinkedInEmpresa: '',
    urlInstagram: '',
  });
  
  // Toggles para secciones colapsables
  const [ceoOpen, setCeoOpen] = useState(false);
  const [empresaOpen, setEmpresaOpen] = useState(false);
  const [igOpen, setIgOpen] = useState(false);

  // Datos manuales
  const [datosCEO, setDatosCEO] = useState<Record<string, string | boolean>>({});
  const [datosEmpLI, setDatosEmpLI] = useState<Record<string, string | boolean>>({});
  const [datosIG, setDatosIG] = useState<Record<string, string | boolean>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const parseNum = (val: string | boolean | undefined): number | null => {
      if (val === undefined || val === '' || val === false) return null;
      const n = parseFloat(String(val));
      return isNaN(n) ? null : n;
    };

    onSubmit({
      empresa,
      apiKey,
      datosManualCEO: {
        seguidores: parseNum(datosCEO.seguidores),
        conexiones: parseNum(datosCEO.conexiones),
        ssiScore: parseNum(datosCEO.ssiScore),
        postsUltimos90Dias: parseNum(datosCEO.posts),
        promedioInteracciones: parseNum(datosCEO.promedioInteracciones),
        seguidoresND: Boolean(datosCEO.seguidoresND),
        conexionesND: Boolean(datosCEO.conexionesND),
        ssiScoreND: Boolean(datosCEO.ssiScoreND),
        postsND: Boolean(datosCEO.postsND),
        promedioInteraccionesND: Boolean(datosCEO.promedioInteraccionesND),
      },
      datosManualEmpresa: {
        seguidores: parseNum(datosEmpLI.seguidores),
        postsUltimos90Dias: parseNum(datosEmpLI.posts),
        promedioInteracciones: parseNum(datosEmpLI.promedioInteracciones),
        seguidoresND: Boolean(datosEmpLI.seguidoresND),
        postsND: Boolean(datosEmpLI.postsND),
        promedioInteraccionesND: Boolean(datosEmpLI.promedioInteraccionesND),
      },
      datosManualInstagram: {
        seguidores: parseNum(datosIG.seguidores),
        postsUltimos90Dias: parseNum(datosIG.posts),
        engagementRate: parseNum(datosIG.engagementRate),
        seguidoresND: Boolean(datosIG.seguidoresND),
        postsND: Boolean(datosIG.postsND),
        engagementRateND: Boolean(datosIG.engagementRateND),
      },
    });
  };

  const isValid = empresa.nombreEmpresa.trim() && empresa.nombreCEO.trim() &&
    empresa.urlWebsite.trim() && empresa.urlLinkedInCEO.trim() &&
    empresa.urlLinkedInEmpresa.trim() && empresa.urlInstagram.trim() &&
    apiKey.trim();

  const inputStyle: React.CSSProperties = {
    width: '100%',
    border: '1px solid #E2E8F0',
    borderRadius: '8px',
    padding: '10px 14px',
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.9rem',
    color: '#0F172A',
    backgroundColor: 'white',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#374151',
    marginBottom: '6px',
  };

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', padding: '3rem 2rem' }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#EEF2FF',
            color: '#6366F1',
            padding: '6px 14px',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 600,
            marginBottom: '16px',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          Diagnóstico profesional de presencia digital
        </div>
        <h1
          style={{
            fontSize: '2.25rem',
            fontWeight: 700,
            color: '#0F172A',
            margin: '0 0 12px',
            lineHeight: 1.2,
          }}
        >
          Digital Presence Index
        </h1>
        <p
          style={{
            fontSize: '1.05rem',
            color: '#64748B',
            maxWidth: '560px',
            margin: '0 auto',
            lineHeight: 1.6,
          }}
        >
          Evaluá la calidad de la comunicación digital de agencias de publicidad
          y empresas de comunicación en América Latina.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* API Key */}
        <div
          style={{
            backgroundColor: '#1E293B',
            borderRadius: '12px',
            padding: '20px 24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>
              API Key de Anthropic
            </span>
            <span
              style={{
                fontSize: '0.7rem',
                backgroundColor: '#334155',
                color: '#94A3B8',
                padding: '2px 8px',
                borderRadius: '4px',
              }}
            >
              Requerida
            </span>
          </div>
          <input
            type="password"
            placeholder="sk-ant-..."
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            style={{
              ...inputStyle,
              backgroundColor: '#0F172A',
              borderColor: '#334155',
              color: 'white',
            }}
            required
          />
          <p style={{ color: '#64748B', fontSize: '0.75rem', marginTop: '8px' }}>
            Tu key se guarda solo en la sesión actual y nunca se envía a ningún servidor propio.
          </p>
        </div>

        {/* Datos de la empresa */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #E2E8F0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#1E293B', margin: '0 0 20px' }}>
            Datos de la empresa
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Nombre de la empresa *</label>
              <input
                type="text"
                style={inputStyle}
                placeholder="ej. Agencia Creativa SA"
                value={empresa.nombreEmpresa}
                onChange={e => setEmpresa({ ...empresa, nombreEmpresa: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={labelStyle}>Nombre del CEO *</label>
              <input
                type="text"
                style={inputStyle}
                placeholder="ej. María González"
                value={empresa.nombreCEO}
                onChange={e => setEmpresa({ ...empresa, nombreCEO: e.target.value })}
                required
              />
            </div>
          </div>
        </div>

        {/* URLs de canales */}
        <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '24px', border: '1px solid #E2E8F0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#1E293B', margin: '0 0 20px' }}>
            URLs de canales digitales
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Website */}
            <div>
              <label style={labelStyle}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '20px', height: '20px', backgroundColor: '#EEF2FF', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2.5">
                      <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </span>
                  Website *
                </span>
              </label>
              <input
                type="url"
                style={inputStyle}
                placeholder="https://www.tuagencia.com"
                value={empresa.urlWebsite}
                onChange={e => setEmpresa({ ...empresa, urlWebsite: e.target.value })}
                required
              />
            </div>

            {/* LinkedIn CEO */}
            <div>
              <label style={labelStyle}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '20px', height: '20px', backgroundColor: '#EFF6FF', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="#3B82F6" stroke="none">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
                    </svg>
                  </span>
                  LinkedIn del CEO *
                </span>
              </label>
              <input
                type="url"
                style={inputStyle}
                placeholder="https://www.linkedin.com/in/nombre-ceo"
                value={empresa.urlLinkedInCEO}
                onChange={e => setEmpresa({ ...empresa, urlLinkedInCEO: e.target.value })}
                required
              />
              <CamposManualesCanal
                titulo="LinkedIn CEO"
                icono={null}
                campos={[
                  { key: 'seguidores', label: 'Seguidores', placeholder: 'ej. 3500', tipo: 'number', tooltip: 'Cantidad total de seguidores del perfil' },
                  { key: 'conexiones', label: 'Conexiones', placeholder: 'ej. 500+', tipo: 'number' },
                  { key: 'ssiScore', label: 'SSI Score', placeholder: 'ej. 68', tipo: 'number', tooltip: 'Social Selling Index (0-100)' },
                  { key: 'posts', label: 'Posts últimos 90 días', placeholder: 'ej. 12', tipo: 'number' },
                  { key: 'promedioInteracciones', label: 'Promedio interacciones/post', placeholder: 'ej. 45', tipo: 'number' },
                ]}
                valores={datosCEO}
                onChange={(k, v) => setDatosCEO(prev => ({ ...prev, [k]: v }))}
                abierto={ceoOpen}
                onToggle={() => setCeoOpen(o => !o)}
              />
            </div>

            {/* LinkedIn Empresa */}
            <div>
              <label style={labelStyle}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '20px', height: '20px', backgroundColor: '#EFF6FF', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="#3B82F6" stroke="none">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
                    </svg>
                  </span>
                  LinkedIn de la empresa *
                </span>
              </label>
              <input
                type="url"
                style={inputStyle}
                placeholder="https://www.linkedin.com/company/nombre-empresa"
                value={empresa.urlLinkedInEmpresa}
                onChange={e => setEmpresa({ ...empresa, urlLinkedInEmpresa: e.target.value })}
                required
              />
              <CamposManualesCanal
                titulo="LinkedIn Empresa"
                icono={null}
                campos={[
                  { key: 'seguidores', label: 'Seguidores', placeholder: 'ej. 1200', tipo: 'number' },
                  { key: 'posts', label: 'Posts últimos 90 días', placeholder: 'ej. 18', tipo: 'number' },
                  { key: 'promedioInteracciones', label: 'Promedio interacciones/post', placeholder: 'ej. 32', tipo: 'number' },
                ]}
                valores={datosEmpLI}
                onChange={(k, v) => setDatosEmpLI(prev => ({ ...prev, [k]: v }))}
                abierto={empresaOpen}
                onToggle={() => setEmpresaOpen(o => !o)}
              />
            </div>

            {/* Instagram */}
            <div>
              <label style={labelStyle}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '20px', height: '20px', backgroundColor: '#FDF4FF', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="#A855F7" />
                    </svg>
                  </span>
                  Instagram *
                </span>
              </label>
              <input
                type="url"
                style={inputStyle}
                placeholder="https://www.instagram.com/nombre_empresa"
                value={empresa.urlInstagram}
                onChange={e => setEmpresa({ ...empresa, urlInstagram: e.target.value })}
                required
              />
              <CamposManualesCanal
                titulo="Instagram"
                icono={null}
                campos={[
                  { key: 'seguidores', label: 'Seguidores', placeholder: 'ej. 8500', tipo: 'number' },
                  { key: 'posts', label: 'Posts últimos 90 días', placeholder: 'ej. 24', tipo: 'number' },
                  { key: 'engagementRate', label: 'Engagement rate %', placeholder: 'ej. 4.2', tipo: 'decimal', tooltip: 'Porcentaje de engagement (ej: 4.2 para 4.2%)' },
                ]}
                valores={datosIG}
                onChange={(k, v) => setDatosIG(prev => ({ ...prev, [k]: v }))}
                abierto={igOpen}
                onToggle={() => setIgOpen(o => !o)}
              />
            </div>

            {/* Presencia en medios */}
            <div
              style={{
                backgroundColor: '#F8F9FC',
                borderRadius: '8px',
                padding: '14px 16px',
                border: '1px solid #E2E8F0',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <div style={{ marginTop: '2px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2">
                  <path d="M4 11a9 9 0 0 1 9 9" /><path d="M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="2" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#374151', marginBottom: '4px' }}>
                  Presencia en Medios & Plataformas
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748B', lineHeight: 1.5 }}>
                  Búsqueda 100% automática. El sistema analizará 18 portales especializados de la industria latinoamericana (Adlatina, Latin Spots, Clutch, etc.) sin requerir ningún input adicional.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div style={{ textAlign: 'center', paddingTop: '8px' }}>
          <button
            type="submit"
            disabled={!isValid}
            style={{
              backgroundColor: isValid ? '#6366F1' : '#CBD5E1',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              padding: '14px 48px',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: isValid ? 'pointer' : 'not-allowed',
              fontFamily: 'Inter, sans-serif',
              transition: 'background-color 0.2s',
              boxShadow: isValid ? '0 4px 14px rgba(99, 102, 241, 0.4)' : 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
            Generar Diagnóstico
          </button>
          {!isValid && (
            <p style={{ color: '#94A3B8', fontSize: '0.8rem', marginTop: '8px' }}>
              Completá todos los campos requeridos y la API Key para continuar
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
