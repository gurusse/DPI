import Anthropic from '@anthropic-ai/sdk';
import type { ClaudeAnalysisResponse } from '../types';

const MODEL = 'claude-sonnet-4-20250514';

let client: Anthropic | null = null;

export function initClaudeClient(apiKey: string): void {
  client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
}

function getClient(): Anthropic {
  if (!client) throw new Error('Cliente de Claude no inicializado. Ingresá tu API key.');
  return client;
}

function cleanJSON(raw: string): string {
  // Remove markdown code fences if present
  let cleaned = raw.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
  }
  return cleaned.trim();
}

async function callClaude(prompt: string, maxRetries = 2): Promise<string> {
  const cl = getClient();
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await cl.messages.create({
        model: MODEL,
        max_tokens: 4096,
        messages: [{ role: 'user', content: prompt }],
      });
      
      const textContent = response.content.find(c => c.type === 'text');
      if (!textContent || textContent.type !== 'text') {
        throw new Error('Respuesta vacía de Claude');
      }
      return textContent.text;
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      if (attempt < maxRetries - 1) {
        await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
      }
    }
  }
  throw lastError;
}

export async function analizarCanal(prompt: string): Promise<ClaudeAnalysisResponse> {
  const raw = await callClaude(prompt);
  const cleaned = cleanJSON(raw);
  
  try {
    return JSON.parse(cleaned) as ClaudeAnalysisResponse;
  } catch {
    // Retry with simplified prompt
    const retryPrompt = prompt + '\n\nIMPORTANTE: Respondé SOLO con JSON válido, sin texto adicional, sin bloques de código.';
    const raw2 = await callClaude(retryPrompt);
    const cleaned2 = cleanJSON(raw2);
    return JSON.parse(cleaned2) as ClaudeAnalysisResponse;
  }
}

export async function buscarEnPortal(prompt: string): Promise<{
  portal: string;
  url: string;
  tienePresencia: boolean;
  cantidadPublicaciones: number;
  fechaUltimaPublicacion: string;
  descripcionHallazgos: string;
}> {
  const raw = await callClaude(prompt);
  const cleaned = cleanJSON(raw);
  try {
    return JSON.parse(cleaned);
  } catch {
    return {
      portal: '',
      url: '',
      tienePresencia: false,
      cantidadPublicaciones: 0,
      fechaUltimaPublicacion: '',
      descripcionHallazgos: 'Error al procesar la respuesta del análisis.',
    };
  }
}

export async function generarResumenEjecutivo(prompt: string): Promise<{
  resumenEjecutivo: string;
  accionesPrioritarias: string[];
}> {
  const raw = await callClaude(prompt);
  const cleaned = cleanJSON(raw);
  try {
    return JSON.parse(cleaned);
  } catch {
    return {
      resumenEjecutivo: 'No se pudo generar el resumen ejecutivo.',
      accionesPrioritarias: [],
    };
  }
}
