import type { Parametro, Dimension } from '../types';

export function calcularScoreDimension(parametros: Parametro[], nombreDimension: string): number {
  const params = parametros.filter(p => p.dimension === nombreDimension && p.fuente !== 'nd');
  if (params.length === 0) return 0;
  const suma = params.reduce((acc, p) => acc + p.score, 0);
  return Math.round((suma / params.length) * 100) / 100;
}

export function calcularScoreCanal(dimensiones: Dimension[]): number {
  const dimensionesActivas = dimensiones.filter(d => d.score > 0);
  if (dimensionesActivas.length === 0) return 0;

  // Renormalizar pesos si hay dimensiones inactivas
  const pesoTotal = dimensionesActivas.reduce((acc, d) => acc + d.peso, 0);
  const scoreCanal = dimensionesActivas.reduce((acc, d) => acc + (d.score * d.peso / pesoTotal), 0);
  return Math.round(scoreCanal * 100) / 100;
}

export function calcularScoreCombinado(scores: {
  website: number;
  linkedinEmpresa: number;
  linkedinCEO: number;
  presenciaMedia: number;
  instagram: number;
}): number {
  const score =
    scores.website * 0.30 +
    scores.linkedinEmpresa * 0.22 +
    scores.linkedinCEO * 0.20 +
    scores.presenciaMedia * 0.15 +
    scores.instagram * 0.13;
  return Math.round(score * 100) / 100;
}

export function clampScore(score: number): number {
  return Math.max(0, Math.min(5, score));
}

export function contarParametrosConfirmados(parametros: Parametro[]): { confirmados: number; total: number } {
  const total = parametros.length;
  const confirmados = parametros.filter(p => p.fuente !== 'nd' && p.fuente !== 'estimado').length;
  return { confirmados, total };
}
