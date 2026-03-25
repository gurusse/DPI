export function buildWebsitePrompt(url: string): string {
  return `Sos un analista experto en presencia digital para agencias de publicidad y empresas de comunicación en América Latina. 

TAREA: Analizá el website accesible en la URL: ${url}

INSTRUCCIÓN CRÍTICA: Analizá únicamente lo que es visible públicamente en esta URL. No inferir, asumir ni inventar datos que no estén presentes en la página. Si un elemento no es visible o accesible públicamente, indicá score bajo con observación explicativa.

Los benchmarks están calibrados para agencias de publicidad y empresas de comunicación en América Latina.

DIMENSIONES Y PARÁMETROS A EVALUAR (score 0.00 a 5.00):

DIMENSIÓN 1: SEO & Visibilidad Técnica (18% del canal)
- P1: Meta titles y descriptions (presencia y optimización)
- P2: Estructura de headings H1/H2
- P3: HTTPS/SSL activo
- P4: Adaptación mobile (señales visibles)
- P5: Performance técnica percibida (velocidad, elementos rotos)
- P6: Schema markup o datos estructurados

DIMENSIÓN 2: Posicionamiento & Propuesta de Valor (27% del canal)
- P7: Claridad del mensaje above the fold (¿se entiende en 5 segundos?)
- P8: Propuesta de valor diferenciada (¿específica o genérica?)
- P9: Especialización / nicho (¿o intenta ser todo para todos?)

DIMENSIÓN 3: Contenido & Credibilidad (27% del canal)
- P10: Completitud de secciones (Servicios, Nosotros, Portfolio, Contacto)
- P11: Casos de estudio con resultados concretos
- P12: Prueba social (testimonios, logos de clientes, premios)
- P13: Equipo visible (personas nombradas con roles y fotos)
- P14: Vigencia del contenido (fecha de último post o actualización)

DIMENSIÓN 4: Experiencia & Diseño (18% del canal)
- P15: Calidad visual y estándar de diseño
- P16: Coherencia de marca (colores, tipografía, tono)
- P17: CTAs presentes, claros y bien posicionados
- P18: Navegación intuitiva y estructura lógica

DIMENSIÓN 5: Contactabilidad & Conversión (10% del canal)
- P19: Datos de contacto visibles y múltiples opciones
- P20: Formulario de contacto funcional
- P21: Links a redes sociales y presencia digital complementaria

Respondé ÚNICAMENTE con el siguiente JSON (sin markdown, sin explicaciones adicionales, sin bloques de código):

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
    {
      "nombre": "SEO & Visibilidad Técnica",
      "score": 0.00,
      "peso": 0.18
    },
    {
      "nombre": "Posicionamiento & Propuesta de Valor",
      "score": 0.00,
      "peso": 0.27
    },
    {
      "nombre": "Contenido & Credibilidad",
      "score": 0.00,
      "peso": 0.27
    },
    {
      "nombre": "Experiencia & Diseño",
      "score": 0.00,
      "peso": 0.18
    },
    {
      "nombre": "Contactabilidad & Conversión",
      "score": 0.00,
      "peso": 0.10
    }
  ],
  "score_canal": 0.00,
  "fortalezas": ["Fortaleza 1 específica", "Fortaleza 2 específica"],
  "debilidades": ["Debilidad 1 específica", "Debilidad 2 específica"],
  "diagnostico": "Párrafo de 3-4 líneas directo y accionable en español rioplatense formal",
  "recomendaciones": [
    {
      "titulo": "Título de la recomendación",
      "descripcion": "Descripción de 2 líneas ordenada por ratio impacto/esfuerzo"
    }
  ]
}`;
}
