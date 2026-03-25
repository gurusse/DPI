// ============================================================
// TIPOS CENTRALES — Digital Presence Index
// ============================================================

export type ScoreBand = 'critico' | 'en_desarrollo' | 'funcional' | 'solido' | 'excelente';

export type FuenteParametro = 'analizado' | 'manual' | 'estimado' | 'nd';

export interface Parametro {
  id: string;
  nombre: string;
  dimension: string;
  score: number;
  fuente: FuenteParametro;
  observacion: string;
}

export interface Dimension {
  nombre: string;
  score: number;
  peso: number;
}

export interface Canal {
  nombre: string;
  score: number;
  parametros: Parametro[];
  dimensiones: Dimension[];
  fortalezas: string[];
  debilidades: string[];
  diagnostico: string;
  recomendaciones: Recomendacion[];
  completitudDatos: { confirmados: number; total: number };
  estado: 'pendiente' | 'analizando' | 'completado' | 'error';
  error?: string;
}

export interface Recomendacion {
  titulo: string;
  descripcion: string;
}

export interface ResultadoPortal {
  portal: string;
  url: string;
  tienePresencia: boolean;
  cantidadPublicaciones: number;
  fechaUltimaPublicacion: string;
  descripcionHallazgos: string;
}

export interface DatosEmpresa {
  nombreEmpresa: string;
  nombreCEO: string;
  urlWebsite: string;
  urlLinkedInCEO: string;
  urlLinkedInEmpresa: string;
  urlInstagram: string;
}

export interface DatosManualesLinkedInCEO {
  seguidores?: number | null;
  conexiones?: number | null;
  ssiScore?: number | null;
  postsUltimos90Dias?: number | null;
  promedioInteracciones?: number | null;
  // flags N/D
  seguidoresND?: boolean;
  conexionesND?: boolean;
  ssiScoreND?: boolean;
  postsND?: boolean;
  promedioInteraccionesND?: boolean;
}

export interface DatosManualesLinkedInEmpresa {
  seguidores?: number | null;
  postsUltimos90Dias?: number | null;
  promedioInteracciones?: number | null;
  seguidoresND?: boolean;
  postsND?: boolean;
  promedioInteraccionesND?: boolean;
}

export interface DatosManualesInstagram {
  seguidores?: number | null;
  postsUltimos90Dias?: number | null;
  engagementRate?: number | null;
  seguidoresND?: boolean;
  postsND?: boolean;
  engagementRateND?: boolean;
}

export interface DatosFormulario {
  empresa: DatosEmpresa;
  apiKey: string;
  datosManualCEO: DatosManualesLinkedInCEO;
  datosManualEmpresa: DatosManualesLinkedInEmpresa;
  datosManualInstagram: DatosManualesInstagram;
}

export interface ResultadoDPI {
  empresa: DatosEmpresa;
  fechaAnalisis: string;
  scoreGlobal: number;
  canales: {
    website: Canal;
    linkedinCEO: Canal;
    linkedinEmpresa: Canal;
    instagram: Canal;
    presenciaMedia: Canal & { portalesAnalizados: ResultadoPortal[]; portalesSeleccionados: ResultadoPortal[] };
  };
  resumenEjecutivo: string;
  accionesPrioritarias: string[];
}

export type EstadoApp = 'formulario' | 'analizando' | 'reporte';

export interface ProgresoAnalisis {
  website: 'pendiente' | 'analizando' | 'completado' | 'error';
  linkedinCEO: 'pendiente' | 'analizando' | 'completado' | 'error';
  linkedinEmpresa: 'pendiente' | 'analizando' | 'completado' | 'error';
  instagram: 'pendiente' | 'analizando' | 'completado' | 'error';
  presenciaMedia: 'pendiente' | 'analizando' | 'completado' | 'error';
  mensajeActual: string;
}

export interface ClaudeAnalysisResponse {
  parametros: Parametro[];
  dimensiones: Dimension[];
  score_canal: number;
  fortalezas: string[];
  debilidades: string[];
  diagnostico: string;
  recomendaciones: Recomendacion[];
}

export interface ClaudePortalResponse {
  portal: string;
  url: string;
  tienePresencia: boolean;
  cantidadPublicaciones: number;
  fechaUltimaPublicacion: string;
  descripcionHallazgos: string;
}
