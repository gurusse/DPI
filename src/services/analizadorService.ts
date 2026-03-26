import type { DatosFormulario, ProgresoAnalisis, ResultadoDPI, Canal } from '../types';
import { initClaudeClient, analizarCanal, generarResumenEjecutivo } from './claudeService';
import { ejecutarBusquedaMediaCompleta } from './busquedaMediaService';
import { buildWebsitePrompt } from '../prompts/websitePrompt';
import { buildLinkedInCeoPrompt } from '../prompts/linkedinCeoPrompt';
import { buildLinkedInEmpresaPrompt } from '../prompts/linkedinEmpresaPrompt';
import { buildInstagramPrompt } from '../prompts/instagramPrompt';
import { buildResumenEjecutivoPrompt } from '../prompts/presenciaMediaPrompt';
import { calcularDPI } from '../scoring/scoreCombinado';
import { contarParametrosConfirmados } from '../scoring/scoringHelpers';
import { fetchWebsiteContent } from './webFetchService';

type SetProgresoFn = (updater: (prev: ProgresoAnalisis) => ProgresoAnalisis) => void;
type SetMensajePortalFn = (msg: string) => void;

function canalVacioConError(nombre: string, error: string): Canal {
  return {
    nombre,
    score: 1.00,
    parametros: [],
    dimensiones: [],
    fortalezas: [],
    debilidades: [],
    diagnostico: '',
    recomendaciones: [],
    completitudDatos: { confirmados: 0, total: 0 },
    estado: 'error',
    error,
  };
}

function parseCanal(analisis: any, nombre: string): Canal {
  const parametros = analisis.parametros ?? [];
  const dimensiones = analisis.dimensiones ?? [];
  const score = typeof analisis.score_canal === 'number' ? analisis.score_canal : 0;
  return {
    nombre,
    score,
    parametros,
    dimensiones,
    fortalezas: analisis.fortalezas ?? [],
    debilidades: analisis.debilidades ?? [],
    diagnostico: analisis.diagnostico ?? '',
    recomendaciones: analisis.recomendaciones ?? [],
    completitudDatos: contarParametrosConfirmados(parametros),
    estado: 'completado',
  };
}

export async function ejecutarAnalisisCompleto(
  datos: DatosFormulario,
  setProgreso: SetProgresoFn,
  setMensajePortal: SetMensajePortalFn
): Promise<ResultadoDPI> {
  initClaudeClient(datos.apiKey);
  sessionStorage.setItem('dpi_apikey', datos.apiKey);

  const updateEstado = (canal: keyof ProgresoAnalisis, estado: ProgresoAnalisis[keyof ProgresoAnalisis]) => {
    setProgreso(prev => ({ ...prev, [canal]: estado }));
  };

  // Canal 1 — Website (fetch real content first)
  updateEstado('website', 'analizando');
  let website: Canal;
  try {
    const contenido = await fetchWebsiteContent(datos.empresa.urlWebsite);
    const prompt = buildWebsitePrompt(datos.empresa.urlWebsite, contenido);
    const analisis = await analizarCanal(prompt);
    website = parseCanal(analisis, 'Website');
    updateEstado('website', 'completado');
  } catch (err) {
    website = canalVacioConError('Website', String(err));
    updateEstado('website', 'error');
  }

  // Canal 2 — LinkedIn CEO
  updateEstado('linkedinCEO', 'analizando');
  let linkedinCEO: Canal;
  try {
    const prompt = buildLinkedInCeoPrompt(
      datos.empresa.urlLinkedInCEO,
      datos.empresa.nombreCEO,
      datos.empresa.nombreEmpresa,
      datos.datosManualCEO
    );
    const analisis = await analizarCanal(prompt);
    linkedinCEO = parseCanal(analisis, 'LinkedIn CEO');
    updateEstado('linkedinCEO', 'completado');
  } catch (err) {
    linkedinCEO = canalVacioConError('LinkedIn CEO', String(err));
    updateEstado('linkedinCEO', 'error');
  }

  // Canal 3 — LinkedIn Empresa
  updateEstado('linkedinEmpresa', 'analizando');
  let linkedinEmpresa: Canal;
  try {
    const prompt = buildLinkedInEmpresaPrompt(
      datos.empresa.urlLinkedInEmpresa,
      datos.empresa.nombreEmpresa,
      datos.datosManualEmpresa
    );
    const analisis = await analizarCanal(prompt);
    linkedinEmpresa = parseCanal(analisis, 'LinkedIn Empresa');
    updateEstado('linkedinEmpresa', 'completado');
  } catch (err) {
    linkedinEmpresa = canalVacioConError('LinkedIn Empresa', String(err));
    updateEstado('linkedinEmpresa', 'error');
  }

  // Canal 4 — Instagram
  updateEstado('instagram', 'analizando');
  let instagram: Canal;
  try {
    const prompt = buildInstagramPrompt(datos.empresa.urlInstagram, datos.empresa.nombreEmpresa, datos.datosManualInstagram);
    const analisis = await analizarCanal(prompt);
    instagram = parseCanal(analisis, 'Instagram');
    updateEstado('instagram', 'completado');
  } catch (err) {
    instagram = canalVacioConError('Instagram', String(err));
    updateEstado('instagram', 'error');
  }

  // Canal 5 — Presencia en Medios
  updateEstado('presenciaMedia', 'analizando');
  let presenciaMedia: any;
  try {
    presenciaMedia = await ejecutarBusquedaMediaCompleta(
      datos.empresa.nombreEmpresa,
      datos.empresa.nombreCEO,
      (portal, _estado, idx, total) => {
        setMensajePortal(`Buscando en ${portal} (${idx + 1}/${total})...`);
      }
    );
    updateEstado('presenciaMedia', 'completado');
  } catch (err) {
    presenciaMedia = {
      ...canalVacioConError('Presencia en Medios', String(err)),
      portalesAnalizados: [],
      portalesSeleccionados: [],
    };
    updateEstado('presenciaMedia', 'error');
  }

  // Calcular score global
  const canales = { website, linkedinCEO, linkedinEmpresa, instagram, presenciaMedia };
  const scoreGlobal = calcularDPI(canales);

  // Generar resumen ejecutivo
  let resumenEjecutivo = '';
  let accionesPrioritarias: string[] = [];
  try {
    const prompt = buildResumenEjecutivoPrompt(
      datos.empresa.nombreEmpresa,
      scoreGlobal,
      [
        { nombre: 'Website', score: website.score },
        { nombre: 'LinkedIn CEO', score: linkedinCEO.score },
        { nombre: 'LinkedIn Empresa', score: linkedinEmpresa.score },
        { nombre: 'Instagram', score: instagram.score },
        { nombre: 'Presencia en Medios', score: presenciaMedia.score },
      ],
      [website, linkedinCEO, linkedinEmpresa, instagram, presenciaMedia]
        .filter(c => c.diagnostico)
        .map(c => `${c.nombre}: ${c.diagnostico}`)
    );
    const resumen = await generarResumenEjecutivo(prompt);
    resumenEjecutivo = resumen.resumenEjecutivo;
    accionesPrioritarias = resumen.accionesPrioritarias;
  } catch {
    resumenEjecutivo = 'El análisis de la presencia digital ha sido completado exitosamente.';
  }

  return {
    empresa: datos.empresa,
    fechaAnalisis: new Date().toISOString(),
    scoreGlobal,
    canales,
    resumenEjecutivo,
    accionesPrioritarias,
  };
}
