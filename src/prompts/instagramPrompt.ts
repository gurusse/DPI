import type { DatosManualesInstagram } from '../types';

function buildDatosTexto(datos: DatosManualesInstagram): string {
  const lineas: string[] = [];
  if (datos.seguidoresND) lineas.push('- Seguidores: N/D (excluir del cálculo)');
  else if (datos.seguidores != null) lineas.push(`- Seguidores: ${datos.seguidores}`);
  else lineas.push('- Seguidores: no informado');
  if (datos.postsND) lineas.push('- Posts últimos 90 días: N/D (excluir del cálculo)');
  else if (datos.postsUltimos90Dias != null) lineas.push(`- Posts últimos 90 días: ${datos.postsUltimos90Dias}`);
  if (datos.engagementRateND) lineas.push('- Engagement rate: N/D (excluir del cálculo)');
  else if (datos.engagementRate != null) lineas.push(`- Engagement rate: ${datos.engagementRate}%`);
  return lineas.join('\n') || 'Sin datos manuales provistos.';
}

export function buildInstagramPrompt(url: string, nombreEmpresa: string, datos: DatosManualesInstagram): string {
  // Extract username from URL
  const usernameMatch = url.match(/instagram\.com\/([^/?]+)/);
  const username = usernameMatch ? usernameMatch[1] : nombreEmpresa;

  return `Sos un analista experto en presencia digital para agencias de publicidad y empresas de comunicación en América Latina.

TAREA: Evaluá el perfil de Instagram de la empresa.

IMPORTANTE: No podés acceder a URLs directamente. Hacé tu análisis basándote en:
1. Los datos manuales provistos por el usuario (son datos reales)
2. Tu conocimiento general sobre perfiles de Instagram de agencias de comunicación LATAM
3. El username del perfil como señal de alineación de marca
4. Para campos sin datos: score conservador (2.00-2.50) y fuente "estimado"

PERFIL A ANALIZAR:
- URL: ${url}
- Username: @${username}
- Empresa: ${nombreEmpresa}

DATOS PROVISTOS POR EL USUARIO:
${buildDatosTexto(datos)}

BENCHMARKS:
- Seguidores: <500=1.00 | 500-2K=2.00 | 2K-10K=3.00 | 10K-50K=4.00 | 50K+=5.00
- Posts 90 días: 0-2=1.00 | 3-6=2.00 | 7-15=3.00 | 16-30=4.00 | 31+=5.00
- Engagement rate: <1%=1.00 | 1-3%=2.00 | 3-6%=3.00 | 6-10%=4.00 | 10%+=5.00

DIMENSIONES Y PARÁMETROS:

DIMENSIÓN 1: Perfil & Setup (20%)
- P1: Foto de perfil coherente con la marca
- P2: Bio: claridad + CTA + keywords relevantes
- P3: Link en bio presente y activo
- P4: Highlights organizados y con nombre
- P5: Username alineado con la marca (analizá @${username})

DIMENSIÓN 2: Audiencia (18%)
- P6: Seguidores (usar dato manual si disponible)
- P7: Ratio seguidores/seguidos (señal de crecimiento orgánico)

DIMENSIÓN 3: Actividad & Consistencia (27%)
- P8: Frecuencia de posts últimos 90 días
- P9: Uso de Reels
- P10: Stories activas y regulares
- P11: Regularidad del calendario editorial

DIMENSIÓN 4: Calidad Visual & Coherencia (22%)
- P12: Estética del feed (coherencia visual general)
- P13: Consistencia de marca (colores, tipografía, tono)
- P14: Calidad de producción del contenido

DIMENSIÓN 5: Engagement & Comunidad (13%)
- P15: Engagement rate (usar dato manual si disponible)
- P16: Calidad de comentarios (sustantivos vs solo emojis)
- P17: Respuestas visibles a comentarios

Respondé ÚNICAMENTE con JSON (sin markdown):

{
  "parametros": [
    { "id": "P1", "nombre": "nombre", "dimension": "dimensión", "score": 0.00, "fuente": "estimado", "observacion": "observación" }
  ],
  "dimensiones": [
    { "nombre": "Perfil & Setup", "score": 0.00, "peso": 0.20 },
    { "nombre": "Audiencia", "score": 0.00, "peso": 0.18 },
    { "nombre": "Actividad & Consistencia", "score": 0.00, "peso": 0.27 },
    { "nombre": "Calidad Visual & Coherencia", "score": 0.00, "peso": 0.22 },
    { "nombre": "Engagement & Comunidad", "score": 0.00, "peso": 0.13 }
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
