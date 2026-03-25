import type { ScoreBand } from '../types';

export function getScoreBand(score: number): ScoreBand {
  if (score <= 1.50) return 'critico';
  if (score <= 2.50) return 'en_desarrollo';
  if (score <= 3.50) return 'funcional';
  if (score <= 4.40) return 'solido';
  return 'excelente';
}

export function getScoreColor(score: number): string {
  const band = getScoreBand(score);
  return {
    critico: '#EF4444',
    en_desarrollo: '#F97316',
    funcional: '#EAB308',
    solido: '#14B8A6',
    excelente: '#22C55E',
  }[band];
}

export function getScoreLabel(score: number): string {
  const band = getScoreBand(score);
  return {
    critico: 'Crítico',
    en_desarrollo: 'En desarrollo',
    funcional: 'Funcional',
    solido: 'Sólido',
    excelente: 'Excelente',
  }[band];
}

export function getScoreBgColor(score: number): string {
  const band = getScoreBand(score);
  return {
    critico: '#FEF2F2',
    en_desarrollo: '#FFF7ED',
    funcional: '#FEFCE8',
    solido: '#F0FDFA',
    excelente: '#F0FDF4',
  }[band];
}

export function formatScore(score: number): string {
  return score.toFixed(2);
}

export function formatPorcentaje(score: number): string {
  return `${Math.round((score / 5) * 100)}%`;
}

export function formatFecha(fecha: Date): string {
  return fecha.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function normalizeFileName(nombre: string): string {
  return nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');
}

export function getFuenteLabel(fuente: string): string {
  return {
    analizado: 'Analizado',
    manual: 'Manual',
    estimado: 'Estimado',
    nd: 'N/D',
  }[fuente] ?? fuente;
}

export function getFuenteColor(fuente: string): string {
  return {
    analizado: '#6366F1',
    manual: '#22C55E',
    estimado: '#F97316',
    nd: '#94A3B8',
  }[fuente] ?? '#94A3B8';
}
