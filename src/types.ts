/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NPSResponse {
  id: string;
  selectedCity: string; // Cidade participante
  scoreReception: number; // 0 to 5 (Recepção e relacionamento)
  scoreReturn: number;    // 0 to 5 (Desejo de participar novamente)
  category: 'detractor' | 'passive' | 'promoter'; // derived from scoreReturn to preserve high-level metrics
  comment: string; // Olhar Crítico (pergunta aberta)
  respondentName?: string;
  respondentEmail?: string;
  respondentCompany?: string;
  timestamp: string; // ISO string
  device: 'mobile' | 'desktop' | 'tablet';
}

export type NPSCategory = 'detractor' | 'passive' | 'promoter';
