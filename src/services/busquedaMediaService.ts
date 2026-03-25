import type { ResultadoPortal, Canal } from '../types';
import { PORTALES_LATAM, buildPortalSearchPrompt, buildPortalScoringPrompt } from '../prompts/presenciaMediaPrompt';
import { buscarEnPortal, analizarCanal } from './claudeService';

export type ProgresoPortalCallback = (
  portal: string,
  estado: 'buscando' | 'encontrado' | 'no_encontrado' | 'error',
  indice: number,
  total: number
) => void;

export async function ejecutarBusquedaMediaCompleta(
  nombreEmpresa: string,
  nombreCEO: string,
  onProgreso?: ProgresoPortalCallback
): Promise<Canal & { portalesAnalizados: ResultadoPortal[]; portalesSeleccionados: ResultadoPortal[] }> {
  const total = PORTALES_LATAM.length;
  const portalesAnalizados: ResultadoPortal[] = [];

  // Buscar en todos los portales secuencialmente
  for (let i = 0; i < total; i++) {
    const portal = PORTALES_LATAM[i];
    onProgreso?.(portal.nombre, 'buscando', i, total);
    
    try {
      const prompt = buildPortalSearchPrompt(portal, nombreEmpresa, nombreCEO);
      const resultado = await buscarEnPortal(prompt);
      resultado.portal = portal.nombre;
      resultado.url = portal.url;
      portalesAnalizados.push(resultado as ResultadoPortal);
      onProgreso?.(portal.nombre, resultado.tienePresencia ? 'encontrado' : 'no_encontrado', i, total);
    } catch {
      portalesAnalizados.push({
        portal: portal.nombre,
        url: portal.url,
        tienePresencia: false,
        cantidadPublicaciones: 0,
        fechaUltimaPublicacion: '',
        descripcionHallazgos: 'Error al consultar este portal.',
      });
      onProgreso?.(portal.nombre, 'error', i, total);
    }
    
    // Small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 300));
  }

  // Seleccionar los 3 mejores portales
  const portalesConPresencia = portalesAnalizados.filter(p => p.tienePresencia);
  
  // Ordenar: primero por cantidad de publicaciones, luego priorizar industria sobre plataforma
  portalesConPresencia.sort((a, b) => {
    if (b.cantidadPublicaciones !== a.cantidadPublicaciones) {
      return b.cantidadPublicaciones - a.cantidadPublicaciones;
    }
    const tipoA = PORTALES_LATAM.find(p => p.nombre === a.portal)?.tipo ?? 'plataforma';
    const tipoB = PORTALES_LATAM.find(p => p.nombre === b.portal)?.tipo ?? 'plataforma';
    if (tipoA === 'industria' && tipoB !== 'industria') return -1;
    if (tipoB === 'industria' && tipoA !== 'industria') return 1;
    return 0;
  });

  const portalesSeleccionados = portalesConPresencia.slice(0, 3);

  // Si no hay presencia, score mínimo
  if (portalesSeleccionados.length === 0) {
    return {
      nombre: 'Presencia en Medios',
      score: 1.00,
      parametros: [],
      dimensiones: [],
      fortalezas: ['Oportunidad de construir presencia en medios especializados'],
      debilidades: ['Sin presencia detectada en medios especializados de la industria'],
      diagnostico: 'No se detectó presencia de la empresa ni del CEO en ninguno de los portales especializados de la industria publicitaria latinoamericana analizados en los últimos 90 días. Esto representa una oportunidad significativa de mejora en visibilidad sectorial.',
      recomendaciones: [
        { titulo: 'Registrarse en portales clave', descripcion: 'Crear perfil en Adlatina, Latin Spots y Clutch.co como primer paso para ganar visibilidad en la industria.' },
        { titulo: 'Desarrollar estrategia de PR digital', descripcion: 'Definir una agenda de contenidos y comunicaciones para aparecer en medios especializados de manera regular.' },
        { titulo: 'Activar Google Business Profile', descripcion: 'Completar y optimizar el perfil de Google Business para mejorar la presencia en búsquedas locales.' },
      ],
      completitudDatos: { confirmados: 0, total: 0 },
      estado: 'completado',
      portalesAnalizados,
      portalesSeleccionados: [],
    };
  }

  // Analizar cada portal seleccionado
  const canalesPortales = [];
  for (const portal of portalesSeleccionados) {
    try {
      const portalObj = PORTALES_LATAM.find(p => p.nombre === portal.portal);
      if (!portalObj) continue;
      const prompt = buildPortalScoringPrompt(portalObj, portal.descripcionHallazgos, nombreEmpresa);
      const analisis = await analizarCanal(prompt);
      canalesPortales.push(analisis);
    } catch {
      // Skip failed portals
    }
  }

  // Score del canal = promedio de scores de los 3 portales
  const scoreCanal = canalesPortales.length > 0
    ? Math.round(canalesPortales.reduce((acc, c) => acc + c.score_canal, 0) / canalesPortales.length * 100) / 100
    : 1.00;

  // Combinar parámetros y dimensiones
  const todosParametros = canalesPortales.flatMap((c, idx) =>
    c.parametros.map(p => ({
      ...p,
      id: `${portalesSeleccionados[idx]?.portal?.substring(0, 3) ?? 'P'}_${p.id}`,
      dimension: `${portalesSeleccionados[idx]?.portal ?? 'Portal'} — ${p.dimension}`,
    }))
  );

  const todasDimensiones = canalesPortales.flatMap((c, idx) =>
    c.dimensiones.map(d => ({
      ...d,
      nombre: `${portalesSeleccionados[idx]?.portal ?? 'Portal'} — ${d.nombre}`,
    }))
  );

  const fortalezas = [...new Set(canalesPortales.flatMap(c => c.fortalezas))].slice(0, 3);
  const debilidades = [...new Set(canalesPortales.flatMap(c => c.debilidades))].slice(0, 3);
  const diagnostico = canalesPortales[0]?.diagnostico ?? 'Análisis completado.';
  const recomendaciones = canalesPortales.flatMap(c => c.recomendaciones).slice(0, 3);

  return {
    nombre: 'Presencia en Medios',
    score: scoreCanal,
    parametros: todosParametros,
    dimensiones: todasDimensiones,
    fortalezas,
    debilidades,
    diagnostico,
    recomendaciones,
    completitudDatos: { confirmados: todosParametros.filter(p => p.fuente !== 'nd').length, total: todosParametros.length },
    estado: 'completado',
    portalesAnalizados,
    portalesSeleccionados,
  };
}
