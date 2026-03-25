import type { DatosManualesLinkedInCEO } from '../types';

function buildDatosManualesTexto(datos: DatosManualesLinkedInCEO): string {
  const lineas: string[] = [];
  
  if (datos.seguidoresND) lineas.push('- Seguidores: N/D (excluir del cálculo)');
  else if (datos.seguidores != null) lineas.push(`- Seguidores: ${datos.seguidores}`);
  
  if (datos.conexionesND) lineas.push('- Conexiones: N/D (excluir del cálculo)');
  else if (datos.conexiones != null) lineas.push(`- Conexiones: ${datos.conexiones}`);
  
  if (datos.ssiScoreND) lineas.push('- SSI Score: N/D (excluir del cálculo)');
  else if (datos.ssiScore != null) lineas.push(`- SSI Score: ${datos.ssiScore}/100`);
  
  if (datos.postsND) lineas.push('- Posts últimos 90 días: N/D (excluir del cálculo)');
  else if (datos.postsUltimos90Dias != null) lineas.push(`- Posts últimos 90 días: ${datos.postsUltimos90Dias}`);
  
  if (datos.promedioInteraccionesND) lineas.push('- Promedio de interacciones por post: N/D (excluir del cálculo)');
  else if (datos.promedioInteracciones != null) lineas.push(`- Promedio de interacciones por post: ${datos.promedioInteracciones}`);
  
  return lineas.length > 0 ? lineas.join('\n') : 'Sin datos manuales provistos.';
}

export function buildLinkedInCeoPrompt(url: string, datos: DatosManualesLinkedInCEO): string {
  const datosTexto = buildDatosManualesTexto(datos);
  
  return `Sos un analista experto en presencia digital para agencias de publicidad y empresas de comunicación en América Latina.

TAREA: Analizá el perfil de LinkedIn del CEO accesible en: ${url}

INSTRUCCIÓN CRÍTICA: Analizá únicamente lo que es visible públicamente en esta URL. No inferir, asumir ni inventar datos que no estén presentes en la página. Si algo no es visible públicamente, indicá fuente "estimado" con score conservador.

Los benchmarks están calibrados para agencias de publicidad y empresas de comunicación en América Latina.

DATOS MANUALES PROVISTOS POR EL USUARIO:
${datosTexto}

Para los parámetros cuantitativos (seguidores, conexiones, SSI, posts, interacciones):
- Si el campo fue marcado N/D: usar fuente "nd", score 0, excluir del promedio de la dimensión
- Si el campo tiene un valor: usar ese valor con los benchmarks indicados, fuente "manual"
- Si no se proveyó dato (campo vacío): estimá desde señales públicas visibles, fuente "estimado"

BENCHMARKS DE SCORING:
- Seguidores CEO LATAM: <500=1.00 | 500-2K=2.00 | 2K-5K=3.00 | 5K-15K=4.00 | 15K+=5.00
- SSI Score: <30=1.00 | 30-45=2.00 | 46-60=3.00 | 61-75=4.00 | 76+=5.00
- Posts 90 días: 0=1.00 | 1-3=2.00 | 4-8=3.00 | 9-15=4.00 | 16+=5.00
- Promedio interacciones: <5=1.00 | 5-20=2.00 | 21-60=3.00 | 61-150=4.00 | 151+=5.00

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
- P10: Seguidores (usar benchmark + dato manual si disponible)
- P11: Conexiones presentes y relevantes (señal cualitativa)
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

Respondé ÚNICAMENTE con JSON (sin markdown, sin explicaciones):

{
  "parametros": [
    {
      "id": "P1",
      "nombre": "nombre del parámetro",
      "dimension": "nombre de la dimensión",
      "score": 0.00,
      "fuente": "analizado|manual|estimado|nd",
      "observacion": "Observación específica de 1-2 líneas"
    }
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
