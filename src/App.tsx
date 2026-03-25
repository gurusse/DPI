import { useState } from 'react';
import type { EstadoApp, DatosFormulario, ResultadoDPI, ProgresoAnalisis } from './types';
import { Header } from './components/layout/Header';
import { StepIndicator } from './components/layout/StepIndicator';
import { PantallaProgreso } from './components/layout/PantallaProgreso';
import { FormularioEmpresa } from './components/input/FormularioEmpresa';
import { ReporteCompleto } from './components/report/ReporteCompleto';
import { ejecutarAnalisisCompleto } from './services/analizadorService';
import { exportarPDF } from './utils/exportPDF';

const progresoInicial: ProgresoAnalisis = {
  website: 'pendiente',
  linkedinCEO: 'pendiente',
  linkedinEmpresa: 'pendiente',
  instagram: 'pendiente',
  presenciaMedia: 'pendiente',
  mensajeActual: '',
};

export default function App() {
  const [estado, setEstado] = useState<EstadoApp>('formulario');
  const [progreso, setProgreso] = useState<ProgresoAnalisis>(progresoInicial);
  const [mensajePortal, setMensajePortal] = useState('');
  const [resultado, setResultado] = useState<ResultadoDPI | null>(null);
  const [exportando, setExportando] = useState(false);
  const [errorGlobal, setErrorGlobal] = useState<string | null>(null);
  const [nombreEmpresa, setNombreEmpresa] = useState('');

  const handleSubmit = async (datos: DatosFormulario) => {
    setNombreEmpresa(datos.empresa.nombreEmpresa);
    setEstado('analizando');
    setProgreso(progresoInicial);
    setErrorGlobal(null);

    try {
      const res = await ejecutarAnalisisCompleto(
        datos,
        setProgreso,
        setMensajePortal
      );
      setResultado(res);
      setEstado('reporte');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setErrorGlobal(`Error durante el análisis: ${msg}`);
      setEstado('formulario');
    }
  };

  const handleExport = async () => {
    if (!resultado) return;
    setExportando(true);
    try {
      await exportarPDF(resultado.empresa.nombreEmpresa);
    } catch (err) {
      console.error('Error al exportar PDF:', err);
    } finally {
      setExportando(false);
    }
  };

  const handleNuevoAnalisis = () => {
    setEstado('formulario');
    setResultado(null);
    setProgreso(progresoInicial);
    setErrorGlobal(null);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8F9FC' }}>
      <Header
        showExportButton={estado === 'reporte'}
        onExport={handleExport}
        exporting={exportando}
        nombreEmpresa={nombreEmpresa || resultado?.empresa.nombreEmpresa}
      />
      <StepIndicator estado={estado} />

      <main>
        {estado === 'formulario' && (
          <>
            {errorGlobal && (
              <div
                style={{
                  maxWidth: '860px',
                  margin: '24px auto 0',
                  padding: '0 2rem',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#FEF2F2',
                    border: '1px solid #FECACA',
                    borderRadius: '10px',
                    padding: '14px 18px',
                    color: '#991B1B',
                    fontSize: '0.875rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0, marginTop: '2px' }}>
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {errorGlobal}
                </div>
              </div>
            )}
            <FormularioEmpresa onSubmit={handleSubmit} />
          </>
        )}

        {estado === 'analizando' && (
          <PantallaProgreso progreso={progreso} mensajePortal={mensajePortal} />
        )}

        {estado === 'reporte' && resultado && (
          <>
            <div style={{ padding: '16px 2rem 0', display: 'flex', justifyContent: 'flex-end', maxWidth: '1180px', margin: '0 auto' }} className="no-print">
              <button
                onClick={handleNuevoAnalisis}
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid #E2E8F0',
                  color: '#64748B',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
                </svg>
                Nuevo análisis
              </button>
            </div>
            <ReporteCompleto resultado={resultado} />
          </>
        )}
      </main>
    </div>
  );
}
