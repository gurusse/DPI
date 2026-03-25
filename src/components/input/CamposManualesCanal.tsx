import React from 'react';
import { TooltipInfo } from '../ui/TooltipInfo';

interface Campo {
  key: string;
  label: string;
  placeholder: string;
  tipo?: 'number' | 'decimal';
  tooltip?: string;
}

interface CamposManualesCanalProps {
  titulo: string;
  icono: React.ReactNode;
  campos: Campo[];
  valores: Record<string, string | boolean>;
  onChange: (key: string, value: string | boolean) => void;
  abierto: boolean;
  onToggle: () => void;
}

export const CamposManualesCanal: React.FC<Omit<CamposManualesCanalProps, 'titulo'> & { titulo?: string }> = ({
  icono,
  campos,
  valores,
  onChange,
  abierto,
  onToggle,
}) => {
  return (
    <div
      style={{
        border: '1px solid #E2E8F0',
        borderRadius: '10px',
        overflow: 'hidden',
        marginTop: '8px',
      }}
    >
      <button
        onClick={onToggle}
        type="button"
        style={{
          width: '100%',
          padding: '12px 16px',
          backgroundColor: abierto ? '#F1F5F9' : '#F8F9FC',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: 'Inter, sans-serif',
          transition: 'background-color 0.2s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {icono}
          <span style={{ fontSize: '0.875rem', color: '#475569', fontWeight: 500 }}>
            Datos opcionales — mejoran la precisión del score
          </span>
        </div>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#64748B"
          strokeWidth="2"
          style={{ transform: abierto ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {abierto && (
        <div style={{ padding: '16px', backgroundColor: 'white' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '12px',
            }}
          >
            {campos.map(campo => {
              const ndKey = `${campo.key}ND`;
              const isND = Boolean(valores[ndKey]);

              return (
                <div key={campo.key}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '6px', gap: '4px' }}>
                    <label
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        color: '#374151',
                      }}
                    >
                      {campo.label}
                    </label>
                    {campo.tooltip && <TooltipInfo text={campo.tooltip} />}
                    <label
                      style={{
                        marginLeft: 'auto',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.75rem',
                        color: '#64748B',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={isND}
                        onChange={e => onChange(ndKey, e.target.checked)}
                        style={{ width: '14px', height: '14px', cursor: 'pointer' }}
                      />
                      N/D
                    </label>
                  </div>
                  <input
                    type={campo.tipo === 'decimal' ? 'number' : campo.tipo ?? 'text'}
                    step={campo.tipo === 'decimal' ? '0.1' : undefined}
                    className="input-field"
                    placeholder={isND ? 'Dato no disponible' : campo.placeholder}
                    disabled={isND}
                    value={isND ? '' : (String(valores[campo.key] ?? ''))}
                    onChange={e => onChange(campo.key, e.target.value)}
                    style={{ opacity: isND ? 0.5 : 1 }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
