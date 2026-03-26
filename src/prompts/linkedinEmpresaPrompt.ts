import type { DatosManualesLinkedInEmpresa } from '../types';

function buildDatosTexto(datos: DatosManualesLinkedInEmpresa): string {
  const lineas: string[] = [];
  if (datos.seguidoresND) lineas.push('- Seguidores: N/D (excluir del cálculo)');
  else if (datos.seguidores != null) lineas.push(`- Seguidores: ${datos.seguidores}`);
  else lineas.push('- Seguidores: no informado');
  if (datos.postsND) lineas.push('- Posts últimos 90 días: N/D (excluir del cálculo)');
  else if (datos.postsUltimos90Dias != null) lineas.push(`- Posts últimos 90 días: ${datos.postsUltimos90Dias}`);
  if (datos.promedioInteraccionesND) lineas.push('- Promedio interacciones/post: N/D (excluir del cálculo)');
  else if (datos.promedioInteracciones != null) lineas.push(`- Promedio interacciones/post: ${datos.promedioInteracciones}`);
  return lineas.join('\n') || 'Sin datos manuales provistos.';
}

export function buildLinkedInEmpresaPrompt(url: string, nombreEmpresa: string, datos: DatosManualesLinkedInEmpresa): string {
  return `Sos un analista experto en presencia digital para agencias de publicidad y empresas de comunicación en América Latina.

TAREA: Evaluá la página de LinkedIn de la empresa.

IMPORTANTE: No podés acceder a URLs directamente. Hacé tu análisis basándote en:
1. Los datos manuales provistos por el usuario (son datos reales)
2. Tu conocimiento general sobre páginas de LinkedIn de agencias de comunicación LATAM
3. Para campos sin datos: score conservador (2.00-2.50) y fuente "estimado"

PÁGINA A ANALIZAR:
- URL: ${url}
- Empresa: ${nombreEmpresa}

DATOS PROVISTOS POR EL USUARIO:
${buildDatosTexto(datos)}

BENCHMARKS:
- Seguidores empresa LATAM: <200=1.00 | 200-500=2.00 | 500-2K=3.00 | 2K-10K=4.00 | 10K+=5.00
- Posts 90 días: 0=1.00 | 1-4=2.00 | 5-10=3.00 | 11-20=4.00 | 21+=5.00
- Promedio interacciones: <5=1.00 | 5-15=2.00 | 16-50=3.00 | 51-120=4.00 | 121+=5.00

DIMENSIONES Y PARÁMETROS:

DIMENSIÓN 1: Identidad & Branding (18%)
- P1: Logo presente y de calidad profesional
- P2: Banner corporativo diseñado
- P3: Descripción completa y diferenciada
- P4: Especialidades completadas
- P5: URL personalizada

DIMENSIÓN 2: Datos & Configuración (12%)
- P6: Website linkeado
- P7: Industria, tamaño y año de fundación completos
- P8: Sede/ubicación
- P9: Hashtags de seguimiento configurados

DIMENSIÓN 3: Audiencia (18%)
- P10: Seguidores (usar dato manual si disponible)

DIMENSIÓN 4: Actividad & Contenido (32%)
- P11: Frecuencia de posts últimos 90 días
- P12: Variedad de formatos utilizados
- P13: Calidad editorial y alineación estratégica
- P14: Promedio de interacciones por post
- P15: Comentarios y respuestas visibles

DIMENSIÓN 5: Employer Branding (20%)
- P16: Contenido de cultura y equipo
- P17: Publicación de vacantes
- P18: Logros, premios o reconocimientos destacados

Respondé ÚNICAMENTE con JSON (sin markdown):

{
  "parametros": [
    { "id": "P1", "nombre": "nombre", "dimension": "dimensión", "score": 0.00, "fuente": "estimado", "observacion": "observación" }
  ],
  "dimensiones": [
    { "nombre": "Identidad & Branding", "score": 0.00, "peso": 0.18 },
    { "nombre": "Datos & Configuración", "score": 0.00, "peso": 0.12 },
    { "nombre": "Audiencia", "score": 0.00, "peso": 0.18 },
    { "nombre": "Actividad & Contenido", "score": 0.00, "peso": 0.32 },
    { "nombre": "Employer Branding", "score": 0.00, "peso": 0.20 }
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
