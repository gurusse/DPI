import type { DatosManualesLinkedInCEO } from '../types';

function buildDatosManualesTexto(datos: DatosManualesLinkedInCEO): string {
  const lineas: string[] = [];
  if (datos.seguidoresND) lineas.push('- Seguidores: N/D (excluir del cálculo)');
  else if (datos.seguidores != null) lineas.push(`- Seguidores: ${datos.seguidores}`);
  else lineas.push('- Seguidores: no informado (estimá desde señales del perfil)');
  if (datos.conexionesND) lineas.push('- Conexiones: N/D (excluir del cálculo)');
  else if (datos.conexiones != null) lineas.push(`- Conexiones: ${datos.conexiones}`);
  if (datos.ssiScoreND) lineas.push('- SSI Score: N/D (excluir del cálculo)');
  else if (datos.ssiScore != null) lineas.push(`- SSI Score: ${datos.ssiScore}/100`);
  if (datos.postsND) lineas.push('- Posts últimos 90 días: N/D (excluir del cálculo)');
  else if (datos.postsUltimos90Dias != null) lineas.push(`- Posts últimos 90 días: ${datos.postsUltimos90Dias}`);
  if (datos.promedioInteraccionesND) lineas.push('- Promedio interacciones/post: N/D (excluir del cálculo)');
  else if (datos.promedioInteracciones != null) lineas.push(`- Promedio interacciones/post: ${datos.promedioInteracciones}`);
  return lineas.length > 0 ? lineas.join('\n') : 'Sin datos manuales provistos.';
}

export function buildLinkedInCeoPrompt(url: string, nombreCEO: string, nombreEmpresa: string, datos: DatosManualesLinkedInCEO): string {
  const datosTexto = buildDatosManualesTexto(datos);
  return `Sos un analista experto en presencia digital para agencias de publicidad y empresas de comunicación en América Latina.

TAREA: Evaluá el perfil de LinkedIn del CEO de la empresa.

IMPORTANTE: No podés acceder a URLs directamente. Hacé tu análisis basándote en:
1. Los datos manuales provistos por el usuario (son datos reales)
2. Tu conocimiento general sobre perfiles de LinkedIn de CEOs de agencias de comunicación LATAM
3. Señales inferibles del nombre y empresa
4. Para campos sin datos: asigná score conservador (2.00-2.50) y marcá como "estimado"

PERFIL A ANALIZAR:
- URL: ${url}
- Nombre del CEO: ${nombreCEO}
- Empresa: ${nombreEmpresa}

DATOS PROVISTOS POR EL USUARIO (valores reales confirmados):
${datosTexto}

BENCHMARKS:
- Seguidores CEO LATAM: <500=1.00 | 500-2K=2.00 | 2K-5K=3.00 | 5K-15K=4.00 | 15K+=5.00
- SSI Score: <30=1.00 | 30-45=2.00 | 46-60=3.00 | 61-75=4.00 | 76+=5.00
- Posts 90 días: 0=1.00 | 1-3=2.00 | 4-8=3.00 | 9-15=4.00 | 16+=5.00
- Promedio interacciones: <5=1.00 | 5-20=2.00 | 21-60=3.00 | 61-150=4.00 | 151+=5.00

REGLAS DE FUENTE:
- Dato manual provisto por usuario → fuente: "manual"
- Campo marcado N/D → fuente: "nd", score: 0 (excluir del promedio)
- Campo sin dato → Claude estima conservadoramente → fuente: "estimado"
- Análisis cualitativo general → fuente: "estimado"

DIMENSIONES Y PARÁMETROS (score 0.00 a 5.00):

DIMENSIÓN 1: Imagen & Perfil (20%)
- P1: Foto profesional de calidad
- P2: Banner personalizado y alineado con la empresa
- P3: Headline específico (¿cargo genérico o propuesta de valor?)
- P4: URL personalizada

DIMENSIÓN 2: Completitud & Posicionamiento (25%)
- P5: Sección "Acerca de": extensión, claridad, CTA implícito
- P6: Experiencia laboral descripta con detalle
- P7: Skills y certificaciones presentes
- P8: Link al website de la empresa
- P9: Datos de contacto visibles

DIMENSIÓN 3: Audiencia (20%)
- P10: Seguidores (usar dato manual si disponible, sino estimado)
- P11: Conexiones presentes y relevantes
- P12: SSI score (usar dato manual si disponible)

DIMENSIÓN 4: Actividad & Contenido (25%)
- P13: Frecuencia de posts últimos 90 días (usar dato manual si disponible)
- P14: Variedad de formatos (texto, carrusel, video, artículo)
- P15: Calidad editorial y relevancia estratégica del contenido
- P16: Promedio de interacciones por post (usar dato manual si disponible)

DIMENSIÓN 5: Influencia & Comunidad (10%)
- P17: Recomendaciones recibidas
- P18: Respuestas visibles a comentarios propios
- P19: Menciones o etiquetas de terceros

Respondé ÚNICAMENTE con JSON (sin markdown):

{
  "parametros": [
    { "id": "P1", "nombre": "nombre", "dimension": "dimensión", "score": 0.00, "fuente": "estimado", "observacion": "observación" }
  ],
  "dimensiones": [
    { "nombre": "Imagen & Perfil", "score": 0.00, "peso": 0.20 },
    { "nombre": "Completitud & Posicionamiento", "score": 0.00, "peso": 0.25 },
    { "nombre": "Audiencia", "score": 0.00, "peso": 0.20 },
    { "nombre": "Actividad & Contenido", "score": 0.00, "peso": 0.25 },
    { "nombre": "Influencia & Comunidad", "score": 0.00, "peso": 0.10 }
  ],
  "score_canal": 0.00,
  "fortalezas": ["fortaleza 1", "fortaleza 2"],
  "debilidades": ["debilidad 1", "debilidad 2"],
  "diagnostico": "Diagnóstico de 3-4 líneas",
  "recomendaciones": [
    { "titulo": "Título", "descripcion": "Descripción de 2 líneas" }
  ]
}`;
}
