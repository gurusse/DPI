export function buildWebsitePrompt(url: string, contenidoPagina: string): string {
  return `Sos un analista experto en presencia digital para agencias de publicidad y empresas de comunicación en América Latina.

TAREA: Analizá el website de la empresa usando el contenido real de la página que se provee abajo.

URL: ${url}

CONTENIDO REAL DE LA PÁGINA (extraído automáticamente):
---
${contenidoPagina}
---

INSTRUCCIÓN: Analizá únicamente lo que está presente en el contenido provisto arriba. Si un elemento no está presente, asignale un score bajo con observación explicativa. No inventés datos que no estén en el contenido.

Los benchmarks están calibrados para agencias de publicidad y empresas de comunicación en América Latina.

DIMENSIONES Y PARÁMETROS A EVALUAR (score 0.00 a 5.00):

DIMENSIÓN 1: SEO & Visibilidad Técnica (18% del canal)
- P1: Meta titles y descriptions (presencia y optimización) — ver sección METADATOS
- P2: Estructura de headings H1/H2 — ver sección HEADINGS
- P3: HTTPS/SSL activo — ver dato técnico arriba
- P4: Adaptación mobile — ver dato técnico arriba
- P5: Performance técnica percibida (elementos rotos, velocidad percibida por el HTML)
- P6: Schema markup o datos estructurados — ver dato técnico arriba

DIMENSIÓN 2: Posicionamiento & Propuesta de Valor (27% del canal)
- P7: Claridad del mensaje above the fold (headings principales + primer contenido visible)
- P8: Propuesta de valor diferenciada (¿específica o genérica?)
- P9: Especialización / nicho (¿o intenta ser todo para todos?)

DIMENSIÓN 3: Contenido & Credibilidad (27% del canal)
- P10: Completitud de secciones (Servicios, Nosotros, Portfolio, Contacto)
- P11: Casos de estudio con resultados concretos
- P12: Prueba social (testimonios, logos de clientes, premios)
- P13: Equipo visible (personas nombradas con roles y fotos)
- P14: Vigencia del contenido (fecha de último post o actualización)

DIMENSIÓN 4: Experiencia & Diseño (18% del canal)
- P15: Calidad visual y estándar de diseño (inferir del HTML/estructura)
- P16: Coherencia de marca (colores, tipografía, tono en el contenido)
- P17: CTAs presentes, claros y bien posicionados
- P18: Navegación intuitiva y estructura lógica (inferir de headings y secciones)

DIMENSIÓN 5: Contactabilidad & Conversión (10% del canal)
- P19: Datos de contacto visibles — ver dato técnico arriba
- P20: Formulario de contacto funcional
- P21: Links a redes sociales — ver dato técnico arriba

Respondé ÚNICAMENTE con JSON (sin markdown, sin explicaciones):

{
  "parametros": [
    {
      "id": "P1",
      "nombre": "Meta titles y descriptions",
      "dimension": "SEO & Visibilidad Técnica",
      "score": 0.00,
      "fuente": "analizado",
      "observacion": "Observación específica de 1-2 líneas en español rioplatense"
    }
  ],
  "dimensiones": [
    { "nombre": "SEO & Visibilidad Técnica", "score": 0.00, "peso": 0.18 },
    { "nombre": "Posicionamiento & Propuesta de Valor", "score": 0.00, "peso": 0.27 },
    { "nombre": "Contenido & Credibilidad", "score": 0.00, "peso": 0.27 },
    { "nombre": "Experiencia & Diseño", "score": 0.00, "peso": 0.18 },
    { "nombre": "Contactabilidad & Conversión", "score": 0.00, "peso": 0.10 }
  ],
  "score_canal": 0.00,
  "fortalezas": ["Fortaleza 1 específica", "Fortaleza 2 específica"],
  "debilidades": ["Debilidad 1 específica", "Debilidad 2 específica"],
  "diagnostico": "Párrafo de 3-4 líneas directo y accionable en español rioplatense formal",
  "recomendaciones": [
    { "titulo": "Título", "descripcion": "Descripción de 2 líneas ordenada por ratio impacto/esfuerzo" }
  ]
}`;
}
