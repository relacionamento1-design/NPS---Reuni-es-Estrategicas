/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { NPSResponse, NPSCategory } from '../types';
import { calculateNPSStats, downloadCSV, clearAllStoredResponses } from '../utils';
import { 
  Building, 
  Calendar, 
  Download, 
  Filter, 
  Laptop, 
  Mail, 
  MessageSquare, 
  Search, 
  Smartphone, 
  Smartphone as Tablet, 
  Trash2, 
  User, 
  X,
  TrendingUp,
  Smile,
  Meh,
  Frown,
  Activity,
  ArrowUpDown
} from 'lucide-react';

interface NPSSummaryDashboardProps {
  responses: NPSResponse[];
  onRefresh: () => void;
  onClose: () => void;
}

export default function NPSSummaryDashboard({ responses, onRefresh, onClose }: NPSSummaryDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<NPSCategory | 'all'>('all');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Compute stats on-the-fly
  const stats = useMemo(() => calculateNPSStats(responses), [responses]);

  // Filtered and sorted responses
  const processedResponses = useMemo(() => {
    let result = [...responses];

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(r => 
        (r.respondentName?.toLowerCase().includes(term)) ||
        (r.respondentEmail?.toLowerCase().includes(term)) ||
        (r.respondentCompany?.toLowerCase().includes(term)) ||
        (r.comment.toLowerCase().includes(term)) ||
        (r.scoreReception.toString() === term) ||
        (r.scoreReturn.toString() === term)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(r => r.category === selectedCategory);
    }

    // Sort order
    result.sort((a, b) => {
      const dateA = new Date(a.timestamp).getTime();
      const dateB = new Date(b.timestamp).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [responses, searchTerm, selectedCategory, sortOrder]);

  const handleClearData = async () => {
    try {
      await clearAllStoredResponses();
      onRefresh();
      setShowClearConfirm(false);
    } catch (err) {
      console.error('Erro ao limpar dados:', err);
    }
  };

  // Helper colors for score pills
  const getScoreBadgeStyles = (score: number) => {
    if (score >= 4) return 'bg-csc-green/20 text-csc-green border-csc-green/30';
    if (score === 3) return 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30';
    return 'bg-red-500/20 text-red-400 border-red-400/30';
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6 bg-csc-navy-900 rounded-2xl border border-csc-navy-800 shadow-2xl relative overflow-hidden">
      {/* Background Subtle Gradient Lines */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-csc-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-csc-green/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-csc-navy-800 relative z-10">
        <div>
          <div className="flex items-center gap-2 text-csc-blue text-sm font-semibold uppercase tracking-wider font-mono">
            <Activity className="h-4 w-4 text-csc-blue" />
            <span>Painel de Resultados</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-white mt-1">
            Métricas de Satisfação 2026
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Resultados consolidados de hospitalidade, engajamento e feedback qualitativo.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="download_csv_btn"
            onClick={() => downloadCSV(responses)}
            disabled={responses.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 bg-csc-blue/20 hover:bg-csc-blue hover:text-csc-navy-950 text-csc-blue font-bold rounded-lg transition-all duration-300 border border-csc-blue/30 text-xs md:text-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Exportar para CSV (Excel)</span>
          </button>

          <button
            id="clear_data_btn"
            onClick={() => setShowClearConfirm(true)}
            disabled={responses.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 font-bold rounded-lg transition-all duration-300 border border-red-500/20 text-xs md:text-sm disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
            <span>Limpar Dados</span>
          </button>

          <button
            id="close_dashboard_btn"
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-2.5 bg-csc-navy-800 hover:bg-csc-navy-700 text-gray-300 rounded-lg transition-all border border-csc-navy-700 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
            <span className="sr-only font-semibold">Fechar</span>
          </button>
        </div>
      </div>

      {/* Main KPI Card Block */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-6 relative z-10">
        {/* Returning Intent NPS score Card */}
        <div className="md:col-span-1 bg-csc-navy-950 p-6 rounded-xl border border-csc-navy-800 flex flex-col justify-between items-center text-center relative overflow-hidden">
          <div className={`absolute top-0 inset-x-0 h-1.5 ${
            stats.npsScore >= 75 ? 'bg-csc-green' : stats.npsScore >= 50 ? 'bg-csc-blue' : stats.npsScore >= 0 ? 'bg-yellow-500' : 'bg-red-500'
          }`} />

          <span className="text-gray-400 text-xs font-semibold uppercase tracking-widest mt-2">
            NPS de Retorno
          </span>
          <div className="my-4">
            <span className="text-5xl md:text-6xl font-heading font-black text-white block">
              {stats.npsScore > 0 ? `+${stats.npsScore}` : stats.npsScore}
            </span>
            <span className="text-xs text-gray-400 block mt-1.5">
              Zona de {stats.npsScore >= 75 ? 'Excelência' : stats.npsScore >= 50 ? 'Qualidade' : stats.npsScore >= 0 ? 'Melhoria' : 'Crítica'}
            </span>
          </div>

          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden mt-2 flex">
            <div className="h-full bg-red-400 flex-grow" style={{ width: '33.33%' }} />
            <div className="h-full bg-yellow-400 flex-grow" style={{ width: '33.33%' }} />
            <div className="h-full bg-csc-green flex-grow" style={{ width: '33.33%' }} />
          </div>
          <div className="flex justify-between w-full text-[9px] text-gray-500 mt-1 font-mono">
            <span>-100</span>
            <span>0</span>
            <span>+100</span>
          </div>
        </div>

        {/* Global KPIs cards list */}
        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* averageReception KPI Card */}
          <div className="bg-csc-navy-950 p-5 rounded-xl border border-csc-navy-800 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-csc-green font-bold text-xs uppercase tracking-wide block">
                  Média de Recepção
                </span>
                <span className="text-3xl font-heading font-extrabold text-white mt-1 block">
                  {stats.averageReception} <span className="text-xs text-gray-500 font-normal">/ 5.0</span>
                </span>
              </div>
              <div className="p-2.5 bg-csc-green/10 rounded-lg text-csc-green">
                <Smile className="h-5 w-5" />
              </div>
            </div>
            <p className="text-[10px] text-gray-400 leading-normal mt-2">
              Avaliação média de hospitalidade e entrosamento da equipe participante.
            </p>
          </div>

          {/* averageReturn KPI Card */}
          <div className="bg-csc-navy-950 p-5 rounded-xl border border-csc-navy-800 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-csc-blue font-bold text-xs uppercase tracking-wide block">
                  Desejo de Reencontro
                </span>
                <span className="text-3xl font-heading font-extrabold text-white mt-1 block">
                  {stats.averageReturn} <span className="text-xs text-gray-500 font-normal">/ 5.0</span>
                </span>
              </div>
              <div className="p-2.5 bg-csc-blue/10 rounded-lg text-csc-blue">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <p className="text-[10px] text-gray-400 leading-normal mt-2">
              Disposição e interesse declarado em participar da próxima edição.
            </p>
          </div>

          {/* total responses Card */}
          <div className="bg-csc-navy-950 p-5 rounded-xl border border-csc-navy-800 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-yellow-400 font-bold text-xs uppercase tracking-wide block">
                  Participações
                </span>
                <span className="text-3xl font-heading font-extrabold text-white mt-1 block">
                  {stats.total}
                </span>
              </div>
              <div className="p-2.5 bg-yellow-400/10 rounded-lg text-yellow-500">
                <MessageSquare className="h-5 w-5" />
              </div>
            </div>
            <p className="text-[10px] text-gray-400 leading-normal mt-2">
              Quantitativo de respondentes ativos cadastrados localmente.
            </p>
          </div>

        </div>
      </div>

      {/* Two Distribution Charts Side-by-side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6 relative z-10">
        
        {/* Distribuição de Notas: Recepção e Relacionamento */}
        <div className="bg-csc-navy-950 p-5 rounded-xl border border-csc-navy-800">
          <h3 className="font-heading font-bold text-white text-base mb-4 flex items-center gap-2">
            <Smile className="h-4 w-4 text-csc-green" />
            <span>Recepção e Relacionamento (0 a 5)</span>
          </h3>
          <div className="space-y-2.5">
            {[5, 4, 3, 2, 1, 0].map((scoreValue) => {
              const item = stats.receptionCounts.find(c => c.score === scoreValue);
              const count = item ? item.count : 0;
              const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              let colorClass = "from-csc-green to-csc-green/80";
              if (scoreValue === 3) colorClass = "from-yellow-400 to-yellow-400/80";
              if (scoreValue <= 2) colorClass = "from-red-400 to-red-400/80";

              return (
                <div key={scoreValue} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-gray-400 w-12 font-mono text-right">Nota {scoreValue}</span>
                  <div className="flex-grow h-3 bg-csc-navy-900 rounded-full overflow-hidden relative border border-csc-navy-800/10">
                    <div 
                      className={`h-full bg-gradient-to-r ${colorClass} rounded-full transition-all duration-1000`} 
                      style={{ width: `${pct}%` }} 
                    />
                  </div>
                  <span className="text-xs text-gray-500 font-mono w-14 text-left">
                    {count} <span className="text-gray-600">({pct}%)</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Distribuição de Notas: Participar Novamente */}
        <div className="bg-csc-navy-950 p-5 rounded-xl border border-csc-navy-800">
          <h3 className="font-heading font-bold text-white text-base mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-csc-blue" />
            <span>Desejo de Participar Novamente (0 a 5)</span>
          </h3>
          <div className="space-y-2.5">
            {[5, 4, 3, 2, 1, 0].map((scoreValue) => {
              const item = stats.returnCounts.find(c => c.score === scoreValue);
              const count = item ? item.count : 0;
              const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              let colorClass = "from-csc-blue to-csc-blue/80";
              if (scoreValue === 3) colorClass = "from-yellow-400 to-yellow-400/80";
              if (scoreValue <= 2) colorClass = "from-red-400 to-red-400/80";

              return (
                <div key={scoreValue} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-gray-400 w-12 font-mono text-right">Nota {scoreValue}</span>
                  <div className="flex-grow h-3 bg-csc-navy-900 rounded-full overflow-hidden relative border border-csc-navy-800/10">
                    <div 
                      className={`h-full bg-gradient-to-r ${colorClass} rounded-full transition-all duration-1000`} 
                      style={{ width: `${pct}%` }} 
                    />
                  </div>
                  <span className="text-xs text-gray-500 font-mono w-14 text-left">
                    {count} <span className="text-gray-600">({pct}%)</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Device sub indicator list */}
      <div className="bg-csc-navy-950 py-3 px-5 mb-5 rounded-xl border border-csc-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
        <span className="text-gray-300 text-xs font-bold">
          Dispositivos Utilizados na Coleta:
        </span>
        <div className="flex flex-wrap gap-4 text-xs">
          {stats.deviceStats.map((d, index) => (
            <div key={index} className="flex items-center gap-1.5 text-gray-400">
              {d.name === 'Celular' ? (
                <Smartphone className="h-3.5 w-3.5 text-csc-blue animate-pulse" />
              ) : d.name === 'Computador' ? (
                <Laptop className="h-3.5 w-3.5 text-csc-green" />
              ) : (
                <Tablet className="h-3.5 w-3.5 text-csc-orange" />
              )}
              <span>
                {d.name}: <span className="text-white font-mono font-bold">{d.count}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters and search block */}
      <div className="bg-csc-navy-950 p-4 rounded-xl border border-csc-navy-800 mb-4 relative z-10">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          
          {/* Search bar input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              id="search_dashboard_input"
              type="text"
              placeholder="Buscar por nome, e-mail, texto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-csc-navy-900 text-sm pl-9 pr-4 py-2 rounded-lg border border-csc-navy-800 focus:outline-none focus:ring-1 focus:ring-csc-blue focus:border-csc-blue text-white"
            />
          </div>

          {/* Buttons category filters */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <span className="text-xs text-gray-400 font-medium mr-1 hidden sm:inline">
              <Filter className="h-3 w-3 inline mr-1 text-csc-blue" /> Categoria Retorno:
            </span>
            <button
              id="filter_all"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-csc-blue text-csc-navy-950 font-bold'
                  : 'bg-csc-navy-900 hover:bg-csc-navy-800 text-gray-400 border border-csc-navy-800'
              }`}
            >
              Todas ({responses.length})
            </button>
            <button
              id="filter_promoter"
              onClick={() => setSelectedCategory('promoter')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                selectedCategory === 'promoter'
                  ? 'bg-csc-green text-csc-navy-950 font-bold'
                  : 'bg-csc-navy-900 hover:bg-csc-navy-800 text-csc-green border border-csc-green/20'
              }`}
            >
              Promotores (4-5)
            </button>
            <button
              id="filter_passive"
              onClick={() => setSelectedCategory('passive')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                selectedCategory === 'passive'
                  ? 'bg-yellow-400 text-csc-navy-950'
                  : 'bg-csc-navy-900 hover:bg-csc-navy-800 text-yellow-400 border border-yellow-400/20'
              }`}
            >
              Neutros (3)
            </button>
            <button
              id="filter_detractor"
              onClick={() => setSelectedCategory('detractor')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                selectedCategory === 'detractor'
                  ? 'bg-red-400 text-csc-navy-950 font-bold'
                  : 'bg-csc-navy-900 hover:bg-csc-navy-800 text-red-400 border border-red-400/20'
              }`}
            >
              Detratores (0-2)
            </button>
          </div>

          {/* Time sorting order */}
          <button
            id="toggle_sort_order_btn"
            onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-csc-navy-900 hover:bg-csc-navy-800 text-gray-400 hover:text-white rounded-md border border-csc-navy-800 self-stretch md:self-auto justify-center cursor-pointer"
          >
            <ArrowUpDown className="h-3 w-3" />
            <span>{sortOrder === 'desc' ? 'Mais recentes' : 'Mais antigos'}</span>
          </button>
        </div>
      </div>

      {/* Feed list responses */}
      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {processedResponses.length === 0 ? (
          <div className="py-12 text-center bg-csc-navy-950 rounded-xl border border-csc-navy-800">
            <MessageSquare className="h-8 w-8 text-gray-500 mx-auto mb-2" />
            <p className="text-gray-400 text-sm">Nenhuma resposta corresponde aos filtros aplicados.</p>
          </div>
        ) : (
          processedResponses.map((r) => {
            const dateStr = new Date(r.timestamp).toLocaleDateString('pt-BR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });

            return (
              <div 
                key={r.id} 
                className="bg-csc-navy-950 p-4 rounded-xl border border-csc-navy-800 hover:border-csc-navy-700 transition"
              >
                {/* Header feed block info */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    
                    {/* Score badges section side-by-side */}
                    <div className="flex flex-col gap-1 flex-shrink-0">
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-gray-500 font-bold uppercase w-14 text-right">Recepção:</span>
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-heading font-extrabold text-xs border ${getScoreBadgeStyles(r.scoreReception)}`}>
                          {r.scoreReception}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-gray-500 font-bold uppercase w-14 text-right">Retorno:</span>
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-heading font-extrabold text-xs border ${getScoreBadgeStyles(r.scoreReturn)}`}>
                          {r.scoreReturn}
                        </span>
                      </div>
                    </div>
                    
                    {/* User display name */}
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-white text-sm">
                          {r.respondentName || 'Participante Anônimo'}
                        </span>
                        {r.respondentCompany && (
                          <span className="text-xs text-csc-blue font-semibold">
                            • {r.respondentCompany}
                          </span>
                        )}
                      </div>
                      
                      {/* Sub row - email and device info */}
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5 mt-1">
                        {r.respondentEmail && (
                          <span className="flex items-center gap-1 text-[11px] truncate max-w-[200px]">
                            <Mail className="h-3 w-3" />
                            {r.respondentEmail}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-[11px]">
                          {r.device === 'mobile' ? (
                            <Smartphone className="h-3 w-3" />
                          ) : r.device === 'desktop' ? (
                            <Laptop className="h-3 w-3" />
                          ) : (
                            <Tablet className="h-3 w-3" />
                          )}
                          {r.device === 'mobile' ? 'Celular' : r.device === 'desktop' ? 'Computador' : 'Tablet'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Date right indicator */}
                  <span className="text-xs text-gray-500 flex items-center gap-1 font-mono self-end sm:self-start">
                    <Calendar className="h-3.5 w-3.5" />
                    {dateStr}
                  </span>
                </div>

                {/* Comments text feedback */}
                {r.comment ? (
                  <div className="mt-3 text-sm text-gray-300 leading-relaxed bg-csc-navy-900 p-3 rounded-lg border border-csc-navy-800">
                    <span className="text-xs text-csc-blue font-bold uppercase tracking-wider block mb-1">Olhar Crítico:</span>
                    "{r.comment}"
                  </div>
                ) : (
                  <div className="mt-3 text-xs italic text-gray-500 bg-csc-navy-900/40 p-2 rounded border border-csc-navy-900">
                    Sem comentários qualitativos adicionais.
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Confirmation dialog modal override */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 bg-csc-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-csc-navy-900 border border-csc-navy-800 p-6 rounded-xl max-w-sm w-full text-center shadow-2xl relative z-55">
            <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
              <Trash2 className="h-6 w-6" />
            </div>
            
            <h4 className="font-heading font-extrabold text-white text-lg">
              Confirmar exclusão?
            </h4>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Isso apagará permanentemente todas as respostas gravadas localmente no navegador. Esta ação não poderá ser desfeita.
            </p>

            <div className="flex items-center gap-2 mt-5">
              <button
                id="cancel_clear_btn"
                onClick={() => setShowClearConfirm(false)}
                className="flex-grow py-2 px-4 bg-csc-navy-800 hover:bg-csc-navy-700 text-gray-300 rounded-lg transition text-sm font-semibold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                id="confirm_clear_btn"
                onClick={handleClearData}
                className="flex-grow py-2 px-4 bg-red-500 hover:bg-red-600 text-white rounded-lg transition text-sm font-bold cursor-pointer"
              >
                Excluir Todos
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
