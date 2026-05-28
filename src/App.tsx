/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { getStoredResponses, calculateNPSStats } from './utils';
import { NPSResponse } from './types';
import BrandHeader from './components/BrandHeader';
import NPSWizardForm from './components/NPSWizardForm';
import NPSSummaryDashboard from './components/NPSSummaryDashboard';
import { 
  Shield, 
  Settings, 
  Unlock, 
  X, 
  HelpCircle,
  Database,
  Info,
  Check
} from 'lucide-react';

export default function App() {
  const [responses, setResponses] = useState<NPSResponse[]>([]);
  const [showDashboard, setShowDashboard] = useState<boolean>(false);
  const [showPasscodeModal, setShowPasscodeModal] = useState<boolean>(false);
  const [passcodeInput, setPasscodeInput] = useState<string>('');
  const [passcodeError, setPasscodeError] = useState<string>('');
  
  // Custom temporary notification after a successful survey submission
  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(false);

  // Load responses from LocalStorage on mount
  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    const data = getStoredResponses();
    setResponses(data);
  };

  // Submit survey webhook / handler
  const handleSurveySuccess = () => {
    refreshData();
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 4000);
  };

  // Validate passcode gate to enter the dashboard
  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default master password "csc2026"
    if (passcodeInput.trim() === 'csc2026') {
      setShowDashboard(true);
      setShowPasscodeModal(false);
      setPasscodeInput('');
      setPasscodeError('');
    } else {
      setPasscodeError('Código de segurança incorreto. Tente novamente.');
    }
  };

  // Calculate current global NPS to show small pill or header indicators
  const stats = calculateNPSStats(responses);

  return (
    <div className="min-h-screen bg-csc-navy-950 flex flex-col justify-between relative overflow-x-hidden">
      
      {/* City Connector Animated background layers */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="city-dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#00B5E2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#city-dots)" />
        </svg>
      </div>

      {/* Floating high-contrast neon blurred ambient lights */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-csc-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-csc-green/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Segment */}
      <header className="w-full max-w-6xl mx-auto px-4 pt-4 sm:pt-8 pb-2 sm:pb-4 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
        <BrandHeader compact={showDashboard} />
        
        {/* Quick info badges or quick back options */}
        <div className="flex items-center gap-2">
          {showDashboard ? (
            <button
              id="back_to_form_pill"
              onClick={() => setShowDashboard(false)}
              className="px-4 py-2 bg-csc-blue hover:bg-csc-blue/90 text-csc-navy-950 font-bold rounded-lg text-xs md:text-sm transition-all duration-300 shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <span>Voltar para Pesquisa</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              {/* Quick feedback score preview (Only visible to admin preview if responses exist) */}
              {responses.length > 0 && (
                <div 
                  id="admin_nps_badge_pill"
                  onClick={() => setShowPasscodeModal(true)}
                  className="px-3 py-1.5 bg-csc-navy-900 hover:bg-csc-navy-800 border border-csc-navy-800 rounded-lg text-[11px] text-gray-400 cursor-pointer flex items-center gap-1.5 transition-all duration-300"
                  title="Clique para ir ao painel administrativo"
                >
                  <Database className="h-3.5 w-3.5 text-csc-blue" />
                  <span>NPS:</span>
                  <span className={`font-bold ${stats.npsScore >= 75 ? 'text-csc-green' : stats.npsScore >= 50 ? 'text-csc-blue' : 'text-csc-orange'}`}>
                    {stats.npsScore > 0 ? `+${stats.npsScore}` : stats.npsScore}
                  </span>
                  <span>({responses.length} resp.)</span>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Container Core Slide */}
      <main className="flex-grow w-full max-w-6xl mx-auto px-4 py-2 sm:py-6 flex items-center justify-center relative z-20">
        <div className="w-full">
          {showDashboard ? (
            <div className="animate-fade-in">
              <NPSSummaryDashboard 
                responses={responses} 
                onRefresh={refreshData} 
                onClose={() => setShowDashboard(false)} 
              />
            </div>
          ) : (
            <div className="animate-fade-in">
              <NPSWizardForm onSuccess={handleSurveySuccess} />
            </div>
          )}
        </div>
      </main>

      {/* Footer copyright segment */}
      <footer className="w-full max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between border-t border-csc-navy-900 gap-3 relative z-20 text-xs text-gray-500">
        <div className="text-center md:text-left">
          <span>&copy; {new Date().getFullYear()} </span>
          <span className="font-semibold text-gray-400">Cidade CSC - Reuniões Estratégicas 2026.</span>
          <span> Todos os direitos reservados.</span>
        </div>
        
        {/* Passcode Trigger for administration */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-csc-navy-900 border border-csc-navy-800 px-2.5 py-1 rounded text-[10px] text-gray-400">
            <Info className="h-3 w-3 text-csc-blue flex-shrink-0" />
            <span>Código de acesso administrativo para testes: <strong className="text-white">csc2026</strong></span>
          </div>

          <button
            id="admin_access_trigger_btn"
            onClick={() => {
              if (showDashboard) {
                setShowDashboard(false);
              } else {
                setShowPasscodeModal(true);
              }
            }}
            className="flex items-center gap-1 text-gray-500 hover:text-csc-blue font-semibold transition"
            title="Acessar painel administrativo"
          >
            {showDashboard ? (
              <>
                <Unlock className="h-3.5 w-3.5" />
                <span>Bloquear</span>
              </>
            ) : (
              <>
                <Settings className="h-3.5 w-3.5" />
                <span>Painel</span>
              </>
            )}
          </button>
        </div>
      </footer>

      {/* PASSCODE INTERACTIVE TRIGGER DIALOG BLOCK */}
      {showPasscodeModal && (
        <div className="fixed inset-0 z-50 bg-csc-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-csc-navy-900 border border-csc-navy-800 p-6 rounded-2xl max-w-md w-full shadow-2xl relative">
            <button
              id="close_passcode_modal_btn"
              onClick={() => {
                setShowPasscodeModal(false);
                setPasscodeError('');
                setPasscodeInput('');
              }}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-csc-blue/10 text-csc-blue rounded-full flex items-center justify-center mx-auto mb-3 border border-csc-blue/20">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="font-heading font-extrabold text-white text-lg">
                Identificação Administrativa
              </h3>
              <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                Digite o código para visualizar as consolidações estatísticas de NPS e feedbacks coletados.
              </p>
            </div>

            <form onSubmit={handlePasscodeSubmit} className="space-y-4">
              <div>
                <input
                  id="passcode_input_field"
                  type="password"
                  placeholder="Senha padrão (csc2026)"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full bg-csc-navy-950 text-center py-3 text-lg border border-csc-navy-800 focus:outline-none focus:ring-1 focus:ring-csc-blue focus:border-csc-blue text-white rounded-xl placeholder-gray-600 tracking-widest font-mono"
                  autoFocus
                />
                
                {passcodeError && (
                  <p className="text-red-400 text-xs mt-2 text-center font-medium">
                    {passcodeError}
                  </p>
                )}
              </div>

              <button
                id="submit_passcode_btn"
                type="submit"
                className="w-full py-3 bg-csc-blue hover:bg-csc-blue/90 text-csc-navy-950 font-bold rounded-xl transition text-sm cursor-pointer"
              >
                Desbloquear Painel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SUCCESS POPUP TOAST NOTIFIER */}
      {showSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-csc-navy-900 border border-csc-green/30 px-4 py-3.5 rounded-xl shadow-2xl animate-fade-in flex items-center gap-3 max-w-sm">
          <div className="h-8 w-8 bg-csc-green/20 text-csc-green rounded-full flex items-center justify-center flex-shrink-0">
            <Check className="h-4.5 w-4.5 stroke-[3]" />
          </div>
          <div>
            <span className="font-bold text-white text-xs block">Obrigado pela sua resposta!</span>
            <span className="text-[11px] text-gray-400 block mt-0.5">Sua avaliação para as Reuniões Estratégicas 2026 foi gravada com sucesso.</span>
          </div>
        </div>
      )}
    </div>
  );
}
