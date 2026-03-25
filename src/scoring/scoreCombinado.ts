import type { ResultadoDPI, Canal } from '../types';
import { calcularScoreCombinado } from './scoringHelpers';

export function calcularDPI(canales: ResultadoDPI['canales']): number {
  return calcularScoreCombinado({
    website: canales.website.score,
    linkedinEmpresa: canales.linkedinEmpresa.score,
    linkedinCEO: canales.linkedinCEO.score,
    presenciaMedia: canales.presenciaMedia.score,
    instagram: canales.instagram.score,
  });
}

export function canalVacio(nombre: string): Canal {
  return {
    nombre,
    score: 0,
    parametros: [],
    dimensiones: [],
    fortalezas: [],
    debilidades: [],
    diagnostico: '',
    recomendaciones: [],
    completitudDatos: { confirmados: 0, total: 0 },
    estado: 'pendiente',
  };
}
