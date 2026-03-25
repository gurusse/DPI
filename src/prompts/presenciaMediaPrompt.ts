export interface Portal {
  nombre: string;
  url: string;
  tipo: 'industria' | 'plataforma';
}

export const PORTALES_LATAM: Portal[] = [
  { nombre: 'Adlatina', url: 'https://www.adlatina.com/', tipo: 'industria' },
  { nombre: 'Latin Spots', url: 'https://www.latinspots.com/', tipo: 'industria' },
  { nombre: 'Total Medios', url: 'https://www.totalmedios.com/', tipo: 'industria' },
  { nombre: 'Editorial Dossier', url: 'https://dossiernet.com/', tipo: 'industria' },
  { nombre: 'Portal Indie', url: 'https://portalindie.com/', tipo: 'industria' },
  { nombre: 'Produ.com', url: 'https://www.produ.com/', tipo: 'industria' },
  { nombre: 'Portal Publicitario', url: 'https://portalpublicitario.com/', tipo: 'industria' },
  { nombre: 'Insights Latam', url: 'https://www.insights.la/', tipo: 'industria' },
  { nombre: 'Roastbrief', url: 'https://roastbrief.com.mx/', tipo: 'industria' },
  { nombre: 'Revista P&M', url: 'https://www.revistapym.com.co/', tipo: 'industria' },
  { nombre: 'Publimark', url: 'https://publimark.cl/', tipo: 'industria' },
  { nombre: 'COPU Media', url: 'https://copu.media/', tipo: 'industria' },
  { nombre: 'Reporte Publicidad', url: 'https://reportepublicidad.com/revista/', tipo: 'industria' },
  { nombre: 'YouTube', url: 'https://www.youtube.com/', tipo: 'plataforma' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/', tipo: 'plataforma' },
  { nombre: 'Google Business', url: 'https://business.google.com/', tipo: 'plataforma' },
  { nombre: 'Clutch.co', url: 'https://clutch.co/', tipo: 'plataforma' },
  { nombre: 'AgencySpotter', url: 'https://www.agencyspotter.com/', tipo: 'plataforma' },
];

export function buildPortalSearchPrompt(
  portal: Portal,
  nombreEmpresa: string,
  nombreCEO: string
): string {
  return `Sos un investigador de presencia digital especializado en agencias de publicidad latinoamericanas.

TAREA: Buscá presencia de la empresa y su CEO en el portal indicado.

EMPRESA: "${nombreEmpresa}"
CEO: "${nombreCEO}"
PORTAL: ${portal.nombre} (${portal.url})

INSTRUCCIONES:
1. Simulá una búsqueda en ${portal.url} usando términos: "${nombreEmpresa}" y "${nombreCEO}"
2. Evaluá si hay presencia en los últimos 90 días
3. Basate en tu conocimiento actualizado de ese portal y en patrones típicos de presencia de agencias similares en LATAM
4. Sé honesto: si no tenés información específica de esta empresa en este portal, indicá tienePresencia: false

Respondé ÚNICAMENTE con JSON (sin markdown):

{
  "portal": "${portal.nombre}",
  "url": "${portal.url}",
  "tienePresencia": false,
  "cantidadPublicaciones": 0,
  "fechaUltimaPublicacion": "",
  "descripcionHallazgos": "Descripción breve de lo encontrado o no encontrado"
}`;
}

export function buildPortalScoringPrompt(
  portal: Portal,
  hallazgos: string,
  nombreEmpresa: string
): string {
  return `Sos un analista de presencia digital para agencias de publicidad en América Latina.

TAREA: Evaluá la presencia de "${nombreEmpresa}" en el portal ${portal.nombre}.

HALLAZGOS PREVIOS: ${hallazgos}

BENCHMARKS: Calibrados para agencias de comunicación LATAM.

DIMENSIONES A EVALUAR:

DIMENSIÓN 1: Relevancia Estratégica (15%)
- P1: ¿Es un portal donde está la audiencia objetivo de la empresa?
- P2: ¿La empresa aparece como protagonista o solo mencionada de pasada?

DIMENSIÓN 2: Completitud del Perfil/Listing (25%)
- P3: Perfil o ficha completa (logo, descripción, links, contacto)
- P4: Información actualizada y coherente con el resto de canales

DIMENSIÓN 3: Actividad Reciente (25%)
- P5: Fecha de la publicación más reciente (últimos 90 días)
- P6: Frecuencia de apariciones en últimos 6 meses

DIMENSIÓN 4: Calidad del Contenido (20%)
- P7: Relevancia del contenido publicado/mencionado
- P8: Alineación con la identidad y propuesta de valor de la empresa

DIMENSIÓN 5: Señales Sociales (15%)
- P9: Reviews, ratings o comentarios si la plataforma lo permite
- P10: Nivel de interacción visible (likes, shares, comentarios)

Respondé ÚNICAMENTE con JSON (sin markdown):

{
  "parametros": [
    { "id": "P1", "nombre": "nombre", "dimension": "dimensión", "score": 0.00, "fuente": "analizado", "observacion": "observación" }
  ],
  "dimensiones": [
    { "nombre": "Relevancia Estratégica", "score": 0.00, "peso": 0.15 },
    { "nombre": "Completitud del Perfil", "score": 0.00, "peso": 0.25 },
    { "nombre": "Actividad Reciente", "score": 0.00, "peso": 0.25 },
    { "nombre": "Calidad del Contenido", "score": 0.00, "peso": 0.20 },
    { "nombre": "Señales Sociales", "score": 0.00, "peso": 0.15 }
  ],
  "score_canal": 0.00,
  "fortalezas": ["fortaleza 1", "fortaleza 2"],
  "debilidades": ["debilidad 1", "debilidad 2"],
  "diagnostico": "Diagnóstico 3-4 líneas",
  "recomendaciones": [
    { "titulo": "Título", "descripcion": "Descripción" }
  ]
}`;
}

export function buildResumenEjecutivoPrompt(
  nombreEmpresa: string,
  scoreGlobal: number,
  canales: Array<{ nombre: string; score: number }>,
  diagnosticos: string[]
): string {
  const canalTexto = canales.map(c => `- ${c.nombre}: ${c.score.toFixed(2)}`).join('\n');
  const diagTexto = diagnosticos.join('\n\n');
  
  return `Sos un consultor senior de comunicación digital para agencias de publicidad latinoamericanas.

EMPRESA ANALIZADA: ${nombreEmpresa}
SCORE GLOBAL DPI: ${scoreGlobal.toFixed(2)} / 5.00

SCORES POR CANAL:
${canalTexto}

DIAGNÓSTICOS POR CANAL:
${diagTexto}

TAREA: Redactá en español rioplatense formal (vos/ustedes):
1. Un resumen ejecutivo de 4-5 líneas sobre el estado general de la presencia digital
2. Las 5 acciones prioritarias globales más impactantes (cross-canal), ordenadas por ratio impacto/esfuerzo

Respondé ÚNICAMENTE con JSON (sin markdown):

{
  "resumenEjecutivo": "Párrafo de 4-5 líneas en español rioplatense formal",
  "accionesPrioritarias": [
    "Acción 1 específica y accionable",
    "Acción 2",
    "Acción 3",
    "Acción 4",
    "Acción 5"
  ]
}`;
}
