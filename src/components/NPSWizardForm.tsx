/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NPSResponse } from '../types';
import { saveResponse, detectDevice } from '../utils';
import { 
  Smile, 
  Frown, 
  ArrowRight, 
  Check, 
  ChevronLeft, 
  Building2, 
  User, 
  Mail, 
  CornerDownLeft, 
  Sparkles,
  MapPin,
  Search,
  Ticket,
  ExternalLink
} from 'lucide-react';

interface NPSWizardFormProps {
  onSuccess: () => void;
}

const CITIES = [
  'Ponta Porã',
  'Santana de Parnaíba',
  'Santos',
  'São José dos Pinhais',
  'Niterói',
  'Porto Alegre',
  'Senador Canedo',
  'São Luís',
  'Criciúma',
  'Caxias do Sul',
  'Lucas do Rio Verde',
  'Santa Rita do Sapucaí',
  'Aracaju',
  'Pato Branco',
  'São José dos Campos',
  'Belém'
].sort((a, b) => a.localeCompare(b, 'pt-BR'));

export default function NPSWizardForm({ onSuccess }: NPSWizardFormProps) {
  const [step, setStep] = useState<number>(0);
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [citySearch, setCitySearch] = useState<string>('');
  const [scoreReception, setScoreReception] = useState<number | null>(null);
  const [scoreReturn, setScoreReturn] = useState<number | null>(null);
  const [comment, setComment] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Restart complete survey state
  const handleReset = () => {
    setStep(1); // Advancing immediately to city selection on restart
    setSelectedCity('');
    setCitySearch('');
    setScoreReception(null);
    setScoreReturn(null);
    setComment('');
    setName('');
    setEmail('');
    setCompany('');
  };

  // City selection handler
  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setTimeout(() => {
      setStep(2);
    }, 280);
  };

  // Score selection for Question 1 (Recepção)
  const handleReceptionScoreSelect = (value: number) => {
    setScoreReception(value);
    setTimeout(() => {
      setStep(3);
    }, 280);
  };

  // Score selection for Question 2 (Participar Novamente)
  const handleReturnScoreSelect = (value: number) => {
    setScoreReturn(value);
    setTimeout(() => {
      setStep(4);
    }, 280);
  };

  // General submission handler saving to LocalStorage
  const handleSubmitSurvey = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedCity || scoreReception === null || scoreReturn === null) return;

    setIsSubmitting(true);

    try {
      // Form complete response data
      const data: Omit<NPSResponse, 'id' | 'timestamp' | 'category'> = {
        selectedCity,
        scoreReception,
        scoreReturn,
        comment,
        respondentName: name.trim() || undefined,
        respondentEmail: email.trim() || undefined,
        respondentCompany: company.trim() || undefined,
        device: detectDevice()
      };

      // Store response locally
      saveResponse(data);
      
      // Advance to success screen
      setStep(6);
      onSuccess();
    } catch (err) {
      console.error('Erro ao guardar avaliação:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredCities = CITIES.filter(city =>
    city.toLowerCase().includes(citySearch.toLowerCase())
  );

  return (
    <div className="w-full max-w-xl mx-auto bg-csc-navy-900 border border-csc-navy-800 rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl relative overflow-hidden transition-all duration-300 animate-fade-in">
      
      {/* Tiny subtle top progress bar starting from step 1 to 5 */}
      {step >= 1 && step <= 5 && (
        <div className="absolute top-0 inset-x-0 h-1 bg-csc-navy-950 flex">
          <div 
            className="h-full bg-gradient-to-r from-csc-blue to-csc-green transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      )}

      {/* Decorative Brand Accents */}
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-csc-blue/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-csc-green/10 rounded-full blur-2xl pointer-events-none" />

      {/* STEP 0: WELCOME CARD SLIDE */}
      {step === 0 && (
        <div className="flex flex-col items-center text-center py-4 sm:py-6 animate-fade-in">
          <div className="relative mb-4 sm:mb-6">
            <div className="absolute inset-0 bg-csc-blue/20 blur-lg rounded-full" />
            <div className="h-12 w-12 sm:h-14 sm:w-14 bg-csc-blue/10 border border-csc-blue/30 rounded-full flex items-center justify-center text-csc-blue relative z-10">
              <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 animate-pulse" />
            </div>
          </div>
          
          <h1 className="text-xl sm:text-2xl md:text-3xl font-heading font-black text-white leading-tight">
            Queremos ouvir você,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-csc-blue to-csc-green">
              palestrante!
            </span>
          </h1>
          
          <p className="text-gray-400 text-xs sm:text-sm mt-3.5 leading-relaxed max-w-sm">
            Como participante das <strong>Reuniões Estratégicas 2026</strong>, seu feedback é fundamental para moldar o futuro das nossas ações.
          </p>

          <p className="text-[10px] sm:text-xs text-csc-blue mt-4 sm:mt-5 flex items-center gap-1.5 font-medium px-2.5 py-1 bg-csc-blue/5 border border-csc-blue/10 rounded-full">
            <span>⏱️ Leva menos de 1 minuto</span>
          </p>

          <button
            id="start_survey_btn"
            onClick={() => setStep(1)}
            className="w-full mt-6 sm:mt-8 py-3 bg-gradient-to-r from-csc-blue to-csc-green text-csc-navy-950 font-bold tracking-wide rounded-xl shadow-lg hover:shadow-csc-blue/20 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base"
          >
            <span>Iniciar Pesquisa</span>
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      )}

      {/* STEP 1: CITY SELECTION */}
      {step === 1 && (
        <div className="animate-fade-in">
          {/* Back button */}
          <button 
            type="button"
            id="back_to_welcome_btn" 
            onClick={() => setStep(0)}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-white transition mb-6"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Voltar ao início</span>
          </button>

          <span className="text-csc-blue text-xs font-semibold uppercase tracking-wider block font-mono">
            Etapa 1 de 5
          </span>
          <h2 className="text-lg md:text-xl font-heading font-extrabold text-white mt-1 leading-snug">
            Em qual cidade você participou do evento?
          </h2>

          {/* Search input */}
          <div className="mt-4 relative">
            <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-gray-500" />
            <input
              id="city_search_input"
              type="text"
              placeholder="Buscar cidade..."
              value={citySearch}
              onChange={(e) => setCitySearch(e.target.value)}
              className="w-full bg-csc-navy-950 text-sm pl-11 pr-4 py-2.5 rounded-xl border border-csc-navy-800 focus:outline-none focus:ring-1 focus:ring-csc-blue focus:border-csc-blue text-white placeholder-gray-500"
            />
          </div>

          {/* Scrollable list or grid of cities */}
          <div className="mt-4 max-h-[220px] overflow-y-auto pr-1 space-y-1.5 scrollbar-thin scrollbar-thumb-csc-navy-800 hover:scrollbar-thumb-csc-navy-700">
            {filteredCities.length > 0 ? (
              filteredCities.map((city) => {
                const isSelected = selectedCity === city;
                return (
                  <button
                    key={city}
                    type="button"
                    id={`city_btn_${city.replace(/\s+/g, '_').toLowerCase()}`}
                    onClick={() => handleCitySelect(city)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 flex items-center justify-between text-sm group ${
                      isSelected 
                        ? 'bg-csc-blue/15 border-csc-blue text-white font-medium' 
                        : 'bg-csc-navy-950 border-csc-navy-800 hover:border-csc-navy-700 text-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className={`h-4.5 w-4.5 transition-colors ${isSelected ? 'text-csc-blue' : 'text-gray-500 group-hover:text-csc-blue'}`} />
                      <span>{city}</span>
                    </div>
                    {isSelected && (
                      <Check className="h-4.5 w-4.5 text-csc-blue" />
                    )}
                  </button>
                );
              })
            ) : (
              <p className="text-gray-500 text-xs text-center py-4">Nenhuma cidade encontrada.</p>
            )}
          </div>

          {/* Confirm Button */}
          <div className="mt-6 flex justify-end">
            <button
              id="city_confirm_btn"
              type="button"
              disabled={!selectedCity}
              onClick={() => setStep(2)}
              className="w-full sm:w-auto px-6 py-3 bg-csc-blue disabled:bg-csc-navy-850 hover:bg-csc-blue/90 text-csc-navy-950 disabled:text-gray-600 font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed text-xs sm:text-sm"
            >
              <span>Avançar para Perguntas</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: SCORE COOPERATIVE RECEPTION EVALUATION (0 to 5) */}
      {step === 2 && (
        <div className="animate-fade-in">
          {/* Back button */}
          <button 
            type="button"
            id="back_to_city_btn" 
            onClick={() => setStep(1)}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-white transition mb-6"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Voltar para escolha de cidade ({selectedCity})</span>
          </button>

          <span className="text-csc-blue text-xs font-semibold uppercase tracking-wider block font-mono">
            Etapa 2 de 5
          </span>
          <h2 className="text-lg md:text-xl font-heading font-extrabold text-white mt-1 leading-snug">
            De 0 a 5, como você avalia a recepção e o relacionamento com a nossa equipe durante todo o evento?
          </h2>

          {/* Scale 0 to 5 buttons */}
          <div className="grid grid-cols-6 gap-2 md:gap-3 mt-8">
            {[0, 1, 2, 3, 4, 5].map((num) => {
              const isSelected = scoreReception === num;
              let bgHoverClass = "hover:bg-csc-blue/10 hover:border-csc-blue/30 text-gray-300 border-csc-navy-800";
              let activeBgClass = "";

              if (num >= 4) {
                bgHoverClass = "hover:bg-csc-green/20 hover:border-csc-green/40 text-gray-300 hover:text-csc-green border-csc-navy-800";
                activeBgClass = "bg-csc-green text-csc-navy-950 border-csc-green font-bold shadow-lg shadow-csc-green/20 scale-105 z-10";
              } else if (num === 3) {
                bgHoverClass = "hover:bg-yellow-400/20 hover:border-yellow-400/40 text-gray-300 hover:text-yellow-400 border-csc-navy-800";
                activeBgClass = "bg-yellow-400 text-csc-navy-950 border-yellow-400 font-bold shadow-lg shadow-yellow-400/20 scale-105 z-10";
              } else {
                bgHoverClass = "hover:bg-red-400/20 hover:border-red-400/40 text-gray-300 hover:text-red-400 border-csc-navy-800";
                activeBgClass = "bg-red-400 text-csc-navy-950 border-red-400 font-bold shadow-lg shadow-red-400/20 scale-105 z-10";
              }

              return (
                <button
                  type="button"
                  key={num}
                  id={`reception_btn_${num}`}
                  onClick={() => handleReceptionScoreSelect(num)}
                  className={`h-12 md:h-14 w-full rounded-xl border transition-all duration-200 font-heading font-extrabold text-lg md:text-xl flex items-center justify-center cursor-pointer ${isSelected ? activeBgClass : bgHoverClass}`}
                >
                  {num}
                </button>
              );
            })}
          </div>

          {/* Explanatory Ranges */}
          <div className="flex justify-between items-start text-[11px] md:text-xs text-gray-400 mt-4 px-1 leading-snug">
            <span className="flex items-center gap-1 max-w-[180px] text-red-400/90 font-medium">
              <Frown className="h-3.5 w-3.5 flex-shrink-0" /> Deixou muito a desejar
            </span>
            <span className="flex items-center gap-1 text-right max-w-[200px] justify-end text-csc-green font-medium">
              Excelente recepção e suporte <Smile className="h-3.5 w-3.5 flex-shrink-0" />
            </span>
          </div>

          <p className="text-gray-500 text-[11px] text-center mt-8 italic">
            * Clique em uma nota para avançar de forma automática
          </p>
        </div>
      )}

      {/* STEP 3: QUESTION 2 - RETURN INTERACTIVE INVOLVEMENT (0 to 5) */}
      {step === 3 && (
        <div className="animate-fade-in">
          {/* Back button */}
          <button 
            type="button"
            id="back_to_reception_btn" 
            onClick={() => setStep(2)}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-white transition mb-6"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Mudar nota da recepção ({scoreReception})</span>
          </button>

          <span className="text-csc-blue text-xs font-semibold uppercase tracking-wider block font-mono">
            Etapa 3 de 5
          </span>
          <h2 className="text-lg md:text-xl font-heading font-extrabold text-white mt-1 leading-snug">
            Grandes parcerias merecem novos capítulos. De 0 a 5, qual é o seu interesse em participar novamente de uma próxima edição do nosso evento?
          </h2>

          {/* Scale 0 to 5 return buttons */}
          <div className="grid grid-cols-6 gap-2 md:gap-3 mt-8">
            {[0, 1, 2, 3, 4, 5].map((num) => {
              const isSelected = scoreReturn === num;
              let bgHoverClass = "hover:bg-csc-blue/10 hover:border-csc-blue/30 text-gray-300 border-csc-navy-800";
              let activeBgClass = "";

              if (num >= 4) {
                bgHoverClass = "hover:bg-csc-green/20 hover:border-csc-green/40 text-gray-300 hover:text-csc-green border-csc-navy-800";
                activeBgClass = "bg-csc-green text-csc-navy-950 border-csc-green font-bold shadow-lg shadow-csc-green/20 scale-105 z-10";
              } else if (num === 3) {
                bgHoverClass = "hover:bg-yellow-400/20 hover:border-yellow-400/40 text-gray-300 hover:text-yellow-400 border-csc-navy-800";
                activeBgClass = "bg-yellow-400 text-csc-navy-950 border-yellow-400 font-bold shadow-lg shadow-yellow-400/20 scale-105 z-10";
              } else {
                bgHoverClass = "hover:bg-red-400/20 hover:border-red-400/40 text-gray-300 hover:text-red-400 border-csc-navy-800";
                activeBgClass = "bg-red-400 text-csc-navy-950 border-red-400 font-bold shadow-lg shadow-red-400/20 scale-105 z-10";
              }

              return (
                <button
                  type="button"
                  key={num}
                  id={`return_btn_${num}`}
                  onClick={() => handleReturnScoreSelect(num)}
                  className={`h-12 md:h-14 w-full rounded-xl border transition-all duration-200 font-heading font-extrabold text-lg md:text-xl flex items-center justify-center cursor-pointer ${isSelected ? activeBgClass : bgHoverClass}`}
                >
                  {num}
                </button>
              );
            })}
          </div>

          {/* Explanatory Ranges */}
          <div className="flex justify-between items-start text-[11px] md:text-xs text-gray-400 mt-4 px-1 leading-snug">
            <span className="flex items-center gap-1 max-w-[180px] text-red-400/90 font-medium">
              <Frown className="h-3.5 w-3.5 flex-shrink-0" /> Nenhum interesse
            </span>
            <span className="flex items-center gap-1 text-right max-w-[200px] justify-end text-csc-green font-medium">
              Com certeza, quero muito! <Smile className="h-3.5 w-3.5 flex-shrink-0" />
            </span>
          </div>

          <p className="text-gray-500 text-[11px] text-center mt-8 italic">
            * Clique em uma nota para avançar de forma automática
          </p>
        </div>
      )}

      {/* STEP 4: QUESTION 3 - QUALITATIVE COMMENTARY TEXTAREA */}
      {step === 4 && (
        <div className="animate-fade-in">
          {/* Back button */}
          <button 
            type="button"
            id="back_to_return_btn" 
            onClick={() => setStep(3)}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-white transition mb-6"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Mudar nota do interesse ({scoreReturn})</span>
          </button>

          <span className="text-csc-blue text-xs font-semibold uppercase tracking-wider block font-mono">
            Etapa 4 de 5
          </span>
          <h2 className="text-lg md:text-xl font-heading font-extrabold text-white mt-1 leading-snug">
            Para nos ajudar a evoluir: qual detalhe correu muito bem na sua participação e o que podemos melhorar na organização do evento para as próximas edições?
          </h2>

          <div className="mt-6 relative">
            <textarea
              id="comment_textarea"
              placeholder="Ex: O credenciamento e relacionamento com os palestrantes foram ótimos! Sugiro incluir mais painéis práticos de prefeituras inovadoras..."
              rows={5}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={1000}
              className="w-full bg-csc-navy-950 border border-csc-navy-800 rounded-xl p-4 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-csc-blue focus:border-csc-blue transition resize-none leading-relaxed"
            />
            <span className="absolute bottom-3 right-3 text-[10px] font-mono text-gray-500 font-medium bg-csc-navy-900 border border-csc-navy-800/60 px-1.5 py-0.5 rounded">
              {comment.length} / 1000
            </span>
          </div>

          <div className="flex gap-3 mt-8">
            <button
              type="button"
              id="comment_skip_btn"
              onClick={() => setStep(5)}
              className="flex-1 py-3.5 bg-csc-navy-950 border border-csc-navy-800 hover:border-csc-navy-700 hover:bg-csc-navy-900 text-gray-400 font-bold rounded-xl transition text-sm cursor-pointer"
            >
              Pular comentário
            </button>
            <button
              type="button"
              id="comment_continue_btn"
              onClick={() => setStep(5)}
              className="flex-1 py-3.5 bg-csc-blue hover:bg-csc-blue/90 text-csc-navy-950 font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: CONTACT IDENTIFICATION (OPTIONAL) */}
      {step === 5 && (
        <form onSubmit={handleSubmitSurvey} className="animate-fade-in block">
          {/* Back button */}
          <button 
            id="back_to_comment_btn"
            type="button" 
            onClick={() => setStep(4)}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-white transition mb-6"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Voltar ao comentário</span>
          </button>

          <span className="text-csc-blue text-xs font-semibold uppercase tracking-wider block font-mono">
            Etapa 5 de 5
          </span>
          <h2 className="text-lg md:text-xl font-heading font-extrabold text-white mt-1 leading-snug">
            Quer se identificar? (Opcional)
          </h2>
          <p className="text-gray-400 text-xs mt-1.5 leading-relaxed">
            Ao deixar seus contatos, nossa equipe de relacionamento poderá enviar o balanço consolidado das deliberações e avisos sobre as próximas agendas do Cidade CSC.
          </p>

          <div className="space-y-4 mt-6">
            {/* Participant Name */}
            <div>
              <label htmlFor="name_input" className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Nome Completo <span className="text-gray-500 font-medium normal-case text-[10px]">(Opcional)</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 h-4.5 w-4.5 text-gray-500" />
                <input
                  id="name_input"
                  type="text"
                  placeholder="Ex: Ana Souza"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-csc-navy-950 text-sm pl-11 pr-4 py-2.5 rounded-xl border border-csc-navy-800 focus:outline-none focus:ring-1 focus:ring-csc-blue focus:border-csc-blue text-white"
                />
              </div>
            </div>

            {/* Participant Email */}
            <div>
              <label htmlFor="email_input" className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                E-mail Profissional <span className="text-gray-500 font-medium normal-case text-[10px]">(Opcional)</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4.5 w-4.5 text-gray-500" />
                <input
                  id="email_input"
                  type="email"
                  placeholder="Ex: ana.souza@prefeitura.gov.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-csc-navy-950 text-sm pl-11 pr-4 py-2.5 rounded-xl border border-csc-navy-800 focus:outline-none focus:ring-1 focus:ring-csc-blue focus:border-csc-blue text-white"
                />
              </div>
            </div>

            {/* Participant Company */}
            <div>
              <label htmlFor="company_input" className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">
                Prefeitura ou Organização <span className="text-gray-500 font-medium normal-case text-[10px]">(Opcional)</span>
              </label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-3 h-4.5 w-4.5 text-gray-500" />
                <input
                  id="company_input"
                  type="text"
                  placeholder="Ex: Prefeitura de Bento Gonçalves"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-csc-navy-950 text-sm pl-11 pr-4 py-2.5 rounded-xl border border-csc-navy-800 focus:outline-none focus:ring-1 focus:ring-csc-blue focus:border-csc-blue text-white"
                />
              </div>
            </div>
          </div>

          <button
            id="submit_survey_btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-8 py-3.5 bg-csc-green disabled:bg-csc-navy-850 hover:bg-csc-green/90 text-csc-navy-950 disabled:text-gray-600 font-heading font-extrabold tracking-wide rounded-xl transition flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed text-sm"
          >
            {isSubmitting ? (
              <span>Gravando sua avaliação...</span>
            ) : (
              <>
                <span>Enviar Minhas Respostas</span>
                <Check className="h-4.5 w-4.5" />
              </>
            )}
          </button>
        </form>
      )}

      {/* STEP 6: SUCCESS & FEEDBACK THANK YOU */}
      {step === 6 && (
        <div className="flex flex-col items-center text-center py-4 animate-fade-in">
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-csc-green/20 blur-xl rounded-full" />
            <div className="h-14 w-14 bg-csc-green/10 border border-csc-green/30 rounded-full flex items-center justify-center text-csc-green relative z-10 animate-scale-up">
              <Check className="h-7 w-7 stroke-[3]" />
            </div>
          </div>

          <h2 className="text-xl md:text-2xl font-heading font-extrabold text-white">
            Avaliação Registrada!
          </h2>
          
          <p className="text-gray-300 text-xs sm:text-sm mt-3 leading-relaxed max-w-sm">
            Muito obrigado por compartilhar sua experiência de participar das <strong>Reuniões Estratégicas 2026</strong> na cidade de <strong>{selectedCity}</strong>! Suas respostas ajudam a consolidar e planejar as futuras ações da nossa rede.
          </p>

          {/* Courtesy Ticket Reward Banner */}
          <div className="w-full mt-6 p-5 bg-gradient-to-br from-csc-navy-950 to-csc-navy-900 border border-csc-blue/30 rounded-2xl text-left relative overflow-hidden group">
            <div className="absolute -top-6 -right-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <Ticket className="h-24 w-24 text-csc-blue" />
            </div>
            
            <div className="flex items-center gap-1.5 text-csc-blue font-bold text-[10px] uppercase tracking-wider mb-2 font-mono">
              <Ticket className="h-4 w-4 animate-pulse text-csc-green" />
              <span>Sua Cortesia Exclusiva</span>
            </div>
            
            <h3 className="text-white font-heading font-extrabold text-base mb-1">
              Ingresso Cortesia - Cidade CSC
            </h3>
            
            <p className="text-gray-400 text-[11px] sm:text-xs leading-relaxed mb-4">
              Garantimos seu acesso gratuito para o <strong>Cidade CSC</strong> nos dias <strong>17 e 18 de novembro</strong>. Retire sua cortesia clicando no botão abaixo:
            </p>
            
            <div className="flex justify-center w-full mt-2">
              <a
                id="redeem_ticket_btn"
                href="https://www.sympla.com.br/evento/p3c-regional-nordeste-2026/3289120?d=25OFFREVISTAOEMPREITEIRO"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-csc-blue to-csc-green hover:from-csc-blue/90 hover:to-csc-green/90 text-csc-navy-950 font-heading font-bold rounded-lg text-xs tracking-wide shadow-lg shadow-csc-blue/10 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <span>Clique aqui para resgatar seu ingresso</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <p className="text-[10px] text-gray-500 mt-6 font-mono">
            Conformidade LGPD: Respostas criptografadas localmente.
          </p>

          <div className="w-full h-[1px] bg-csc-navy-800 my-6" />

          {/* Quick restart option */}
          <button
            id="restart_survey_btn"
            onClick={handleReset}
            className="px-6 py-2.5 bg-csc-navy-950 hover:bg-csc-navy-800 text-csc-blue border border-csc-blue/20 hover:border-csc-blue/40 font-bold rounded-lg transition-all duration-300 text-xs uppercase tracking-wider flex items-center gap-2 justify-center cursor-pointer"
          >
            <CornerDownLeft className="h-3.5 w-3.5" />
            <span>Nova Resposta</span>
          </button>
        </div>
      )}
    </div>
  );
}
