/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NPSResponse, NPSCategory } from './types';

// Unique localStorage key
const LOCAL_STORAGE_KEY = 'csc_nps_survey_responses_v2'; // Bumped version for new schema

// Seed initial mock data so the platform doesn't start completely blank, allowing the client to test dashboards immediately
const MOCK_DAYS_AGO = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
};

const INITIAL_MOCK_RESPONSES: NPSResponse[] = [
  {
    id: 'mock-1',
    selectedCity: 'Niterói',
    scoreReception: 5,
    scoreReturn: 5,
    category: 'promoter',
    comment: 'A recepção foi brilhante! Desde a entrada fomos muito bem identificados e o acolhimento da equipe foi maravilhoso. Evento impecável.',
    respondentName: 'Ana Paula Silva',
    respondentEmail: 'anapaula@smartcities.com.br',
    respondentCompany: 'Cidades Sustentáveis Consultoria',
    timestamp: MOCK_DAYS_AGO(1),
    device: 'desktop'
  },
  {
    id: 'mock-2',
    selectedCity: 'Santos',
    scoreReception: 5,
    scoreReturn: 4,
    category: 'promoter',
    comment: 'Equipe super atenciosa e prestativa em todas as dúvidas de localização das salas de reuniões estratégicas. Com certeza estarei de volta em 2027.',
    respondentName: 'Roberto Albuquerque',
    respondentEmail: 'roberto.albuquerque@gov.br',
    respondentCompany: 'Prefeitura de Inovação',
    timestamp: MOCK_DAYS_AGO(1),
    device: 'mobile'
  },
  {
    id: 'mock-3',
    selectedCity: 'São José dos Campos',
    scoreReception: 4,
    scoreReturn: 3,
    category: 'passive',
    comment: 'Fomos bem recebidos, mas o credenciamento de última hora teve uma pequena fila. A equipe de apoio foi rápida em nos direcionar.',
    respondentName: 'Mariana Costa',
    respondentEmail: 'mariana.costa@techcity.io',
    respondentCompany: 'TechCity Solutions',
    timestamp: MOCK_DAYS_AGO(2),
    device: 'desktop'
  },
  {
    id: 'mock-4',
    selectedCity: 'Porto Alegre',
    scoreReception: 3,
    scoreReturn: 2,
    category: 'detractor',
    comment: 'Tivemos dificuldades de encontrar o local correto no início e o primeiro atendente não soube informar. Depois, outro funcionário ajudou super bem.',
    respondentName: 'Felipe Mendes',
    respondentEmail: 'mendes.felipe@engurban.com',
    respondentCompany: 'Engenharia Urbana LTDA',
    timestamp: MOCK_DAYS_AGO(3),
    device: 'mobile'
  },
  {
    id: 'mock-5',
    selectedCity: 'Belém',
    scoreReception: 5,
    scoreReturn: 5,
    category: 'promoter',
    comment: 'Parabéns a toda a equipe de relacionamento! O carinho, atenção e suporte pré, durante e pós evento estão em nível altíssimo.',
    respondentName: 'Clarice Werneck',
    respondentEmail: 'claricew@urbansolutions.org',
    respondentCompany: 'Urban Solution Hub',
    timestamp: MOCK_DAYS_AGO(3),
    device: 'tablet'
  },
  {
    id: 'mock-6',
    selectedCity: 'Aracaju',
    scoreReception: 4,
    scoreReturn: 3,
    category: 'passive',
    comment: 'Recepção calorosa e de primeira. Gostaria de mais tempo de networking guiado entre as delegações.',
    respondentName: 'João Carlos Ramos',
    respondentEmail: 'joao.ramos@planejamento.gov',
    respondentCompany: 'Secretaria de Planejamento Estreito',
    timestamp: MOCK_DAYS_AGO(4),
    device: 'mobile'
  }
];

export async function getStoredResponses(): Promise<NPSResponse[]> {
  const { supabase } = await import('./supabaseClient');
  
  try {
    const { data, error } = await supabase
      .from('NPS Palestrantes Reuniões Estratégicas CSC')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Erro ao buscar respostas do Supabase:', error);
      const local = localStorage.getItem(LOCAL_STORAGE_KEY);
      return local ? JSON.parse(local) : [];
    }

    if (!data) return [];

    // Map Supabase columns to frontend expected types if needed
    return data.map((row: any) => ({
      id: row.id,
      selectedCity: row.selected_city || row.selectedCity || '',
      scoreReception: row.score_reception ?? row.scoreReception ?? 0,
      scoreReturn: row.score_return ?? row.scoreReturn ?? 0,
      category: row.category,
      comment: row.comment || '',
      respondentName: row.respondent_name || row.respondentName || '',
      respondentEmail: row.respondent_email || row.respondentEmail || '',
      respondentCompany: row.respondent_company || row.respondentCompany || '',
      timestamp: row.created_at || row.timestamp || new Date().toISOString(),
      device: row.device || 'desktop'
    }));
  } catch (error) {
    console.error('Erro de conexão ao buscar respostas:', error);
    try {
      const local = localStorage.getItem(LOCAL_STORAGE_KEY);
      return local ? JSON.parse(local) : [];
    } catch {
      return [];
    }
  }
}

export async function saveResponse(response: Omit<NPSResponse, 'id' | 'timestamp' | 'category'>): Promise<NPSResponse> {
  // Categorize based on scoreReturn: 4-5 is promoter, 3 is passive, 0-2 is detractor
  let category: NPSCategory = 'passive';
  if (response.scoreReturn >= 4) {
    category = 'promoter';
  } else if (response.scoreReturn <= 2) {
    category = 'detractor';
  }

  const payload = {
    selected_city: response.selectedCity,
    score_reception: response.scoreReception,
    score_return: response.scoreReturn,
    category,
    comment: response.comment,
    respondent_name: response.respondentName,
    respondent_email: response.respondentEmail,
    respondent_company: response.respondentCompany,
    device: response.device
  };

  try {
    const { supabase } = await import('./supabaseClient');
    const { data, error } = await supabase
      .from('NPS Palestrantes Reuniões Estratégicas CSC')
      .insert([payload])
      .select()
      .single();

    if (error) {
      throw error;
    }

    return {
      ...response,
      id: data.id,
      timestamp: data.created_at,
      category
    };
  } catch (err) {
    console.error('Erro ao salvar no Supabase, salvando localmente:', err);
    const fallbackResponse: NPSResponse = {
      ...response,
      id: `local-${Date.now()}`,
      timestamp: new Date().toISOString(),
      category
    };
    try {
      const existingRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
      const existing: NPSResponse[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([fallbackResponse, ...existing]));
    } catch (storageErr) {
      console.error('Erro ao salvar no localStorage:', storageErr);
    }
    return fallbackResponse;
  }
}

export interface NPSStats {
  total: number;
  averageReception: number;
  averageReturn: number;
  receptionCounts: { score: number; count: number }[];
  returnCounts: { score: number; count: number }[];
  promoters: number; // scoreReturn >= 4
  promotersPercent: number;
  passives: number; // scoreReturn === 3
  passivesPercent: number;
  detractors: number; // scoreReturn <= 2
  detractorsPercent: number;
  npsScore: number; // Promoters % - Detractors % (Desejo de retornar)
  deviceStats: { name: string; count: number }[];
}

export function calculateNPSStats(responses: NPSResponse[]): NPSStats {
  const total = responses.length;
  if (total === 0) {
    return {
      total: 0,
      averageReception: 0,
      averageReturn: 0,
      receptionCounts: Array.from({ length: 6 }, (_, i) => ({ score: i, count: 0 })),
      returnCounts: Array.from({ length: 6 }, (_, i) => ({ score: i, count: 0 })),
      promoters: 0,
      promotersPercent: 0,
      passives: 0,
      passivesPercent: 0,
      detractors: 0,
      detractorsPercent: 0,
      npsScore: 0,
      deviceStats: []
    };
  }

  const promoters = responses.filter(r => r.scoreReturn >= 4).length;
  const passives = responses.filter(r => r.scoreReturn === 3).length;
  const detractors = responses.filter(r => r.scoreReturn <= 2).length;

  const promotersPercent = Math.round((promoters / total) * 100);
  const passivesPercent = Math.round((passives / total) * 100);
  const detractorsPercent = Math.round((detractors / total) * 100);

  // Returning Index: % promoters - % detractors
  const npsScore = promotersPercent - detractorsPercent;

  // Initialize distributions for 0 to 5
  const receptionMap: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const returnMap: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const deviceMap: Record<string, number> = { mobile: 0, desktop: 0, tablet: 0 };

  let totalReception = 0;
  let totalReturn = 0;

  responses.forEach(r => {
    totalReception += r.scoreReception;
    totalReturn += r.scoreReturn;

    // Count score distributions
    receptionMap[r.scoreReception] = (receptionMap[r.scoreReception] || 0) + 1;
    returnMap[r.scoreReturn] = (returnMap[r.scoreReturn] || 0) + 1;

    // Count devices
    if (r.device) {
      deviceMap[r.device] = (deviceMap[r.device] || 0) + 1;
    }
  });

  const averageReception = Number((totalReception / total).toFixed(2));
  const averageReturn = Number((totalReturn / total).toFixed(2));

  // Build sequential arrays for Recharts
  const receptionCounts = Object.entries(receptionMap).map(([score, count]) => ({
    score: Number(score),
    count
  }));

  const returnCounts = Object.entries(returnMap).map(([score, count]) => ({
    score: Number(score),
    count
  }));

  const deviceStats = Object.entries(deviceMap)
    .map(([name, count]) => ({
      name: name === 'mobile' ? 'Celular' : name === 'desktop' ? 'Computador' : 'Tablet',
      count
    }))
    .sort((a, b) => b.count - a.count);

  return {
    total,
    averageReception,
    averageReturn,
    receptionCounts,
    returnCounts,
    promoters,
    promotersPercent,
    passives,
    passivesPercent,
    detractors,
    detractorsPercent,
    npsScore,
    deviceStats
  };
}

export function detectDevice(): 'mobile' | 'desktop' | 'tablet' {
  if (typeof window === 'undefined') return 'desktop';
  const ua = window.navigator.userAgent;
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'tablet';
  }
  if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/i.test(ua)) {
    return 'mobile';
  }
  return 'desktop';
}

export async function clearAllStoredResponses(): Promise<void> {
  const { supabase } = await import('./supabaseClient');
  const { error } = await supabase
    .from('NPS Palestrantes Reuniões Estratégicas CSC')
    .delete()
    .neq('id', -1); // Delete all records where ID != -1 (which effectively means all records for a bigint ID)
    
  if (error) {
    console.error('Erro ao limpar base no Supabase:', error);
    throw error;
  }
}

// Generates and triggers downloading a clean Excel-compatible CSV file of submissions
export function downloadCSV(responses: NPSResponse[]): void {
  const headers = [
    'ID',
    'Cidade Participante',
    'Nota Recepcao e Relacionamento (0 a 5)',
    'Nota Desejo de Participar Novamente (0 a 5)',
    'Categoria Retorno',
    'Olhar Critico (O que correu bem / Melhorias)',
    'Nome Respondente',
    'Email Respondente',
    'Empresa Respondente',
    'Data e Hora (UTC)',
    'Dispositivo'
  ];

  const rows = responses.map(r => [
    r.id,
    `"${(r.selectedCity || '').replace(/"/g, '""')}"`,
    r.scoreReception,
    r.scoreReturn,
    r.category === 'promoter' ? 'Promotor' : r.category === 'passive' ? 'Neutro' : 'Detrator',
    `"${(r.comment || '').replace(/"/g, '""')}"`,
    `"${(r.respondentName || '').replace(/"/g, '""')}"`,
    `"${r.respondentEmail || ''}"`,
    `"${(r.respondentCompany || '').replace(/"/g, '""')}"`,
    r.timestamp,
    r.device === 'mobile' ? 'Celular' : r.device === 'desktop' ? 'Computador' : 'Tablet'
  ]);

  // Use BOM for Excel compatibility in UTF-8
  const csvContent = '\uFEFF' + [
    headers.join(';'),
    ...rows.map(e => e.join(';'))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'Cidade_CSC_Avaliacoes_2026.csv');
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
