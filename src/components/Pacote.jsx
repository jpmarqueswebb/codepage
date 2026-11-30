import React, { useMemo, useState } from 'react';
import { Package, X, ArrowUp, ArrowDown, Trash2, Bot, Check, ChevronDown } from 'lucide-react';
import { buildPacotePrompt } from '../utils/buildPrompt';

// Barra fixa no rodapé enquanto houver itens no pacote.
export function PacoteBar({ itens, onAbrir, onLimpar }) {
  if (!itens.length) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] max-w-xl">
      <div className="flex items-center gap-3 rounded-2xl bg-white text-black pl-4 pr-2 py-2 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.2)]">
        <Package className="w-4 h-4 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold leading-tight">
            {itens.length} {itens.length === 1 ? 'item' : 'itens'} no pacote
          </p>
          <p className="text-[11px] text-neutral-500 truncate">{itens.map((i) => i.effect.name).join(' · ')}</p>
        </div>
        <button
          onClick={onLimpar}
          className="hidden sm:block text-[11px] text-neutral-500 hover:text-black px-2 py-1.5 rounded-lg cursor-pointer"
        >
          Limpar
        </button>
        <button
          onClick={onAbrir}
          className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black text-white text-xs font-bold hover:bg-neutral-800 active:scale-[0.98] transition-all cursor-pointer"
        >
          <Bot className="w-3.5 h-3.5" />
          Ver e copiar
        </button>
      </div>
    </div>
  );
}

// Janela do pacote: ordem, seção de cada item e o prompt único.
export function PacoteModal({ itens, onClose, onMudarSecao, onMover, onRemover, onLimpar, onCopiar }) {
  const [verPrompt, setVerPrompt] = useState(false);
  const [copied, setCopied] = useState(false);
  const prompt = useMemo(() => buildPacotePrompt(itens), [itens]);

  const copiar = () => {
    onCopiar(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={onClose}>
      <div
        className="relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-2xl bg-[#09090b] border border-white/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Pacote de efeitos e modelos"
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-neutral-950">
          <div>
            <h2 className="text-lg font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
              <Package className="w-5 h-5" /> Pacote
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">A IA aplica um item de cada vez, nesta ordem, num prompt só.</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer" aria-label="Fechar">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-2.5">
          {itens.length === 0 && <p className="text-sm text-neutral-400 text-center py-8">O pacote está vazio.</p>}
          {itens.map(({ effect, section }, i) => {
            const modelo = effect.kind === 'modelo';
            return (
              <div key={effect.id} className="flex items-start gap-3 p-3 rounded-xl bg-neutral-950 border border-white/10">
                <span className="shrink-0 w-6 h-6 grid place-items-center rounded-md bg-white text-black text-[11px] font-bold font-mono">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <p className="text-sm font-semibold text-white">{effect.name}</p>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                      {modelo ? 'Modelo pronto' : effect.badge || effect.categoryLabel}
                    </span>
                  </div>
                  <label className="mt-2 block">
                    <span className="block text-[10px] font-mono uppercase tracking-wide text-neutral-500 mb-1">
                      {modelo ? effect.inputLabel : 'Seção no seu site'}
                    </span>
                    <input
                      type="text"
                      value={section}
                      onChange={(e) => onMudarSecao(effect.id, e.target.value)}
                      placeholder={effect.inputPlaceholder || 'Ex: Hero Principal, Seção de Preços...'}
                      className="w-full px-3 py-1.5 bg-black border border-white/15 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white/60"
                    />
                  </label>
                </div>
                <div className="shrink-0 flex flex-col gap-1">
                  <button onClick={() => onMover(i, -1)} disabled={i === 0} className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 disabled:opacity-25 disabled:pointer-events-none cursor-pointer" aria-label="Subir">
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => onMover(i, 1)} disabled={i === itens.length - 1} className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 disabled:opacity-25 disabled:pointer-events-none cursor-pointer" aria-label="Descer">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => onRemover(effect.id)} className="p-1 rounded-md text-neutral-400 hover:text-red-300 hover:bg-white/10 cursor-pointer" aria-label="Tirar do pacote">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}

          {itens.length > 0 && (
            <div className="pt-2">
              <button onClick={() => setVerPrompt((v) => !v)} className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white cursor-pointer">
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${verPrompt ? 'rotate-180' : ''}`} />
                {verPrompt ? 'Esconder o prompt' : 'Ver o prompt completo'}
              </button>
              {verPrompt && (
                <pre className="mt-2 p-4 rounded-xl bg-black border border-white/10 text-xs text-neutral-300 font-mono whitespace-pre-wrap max-h-72 overflow-y-auto leading-relaxed">
                  {prompt}
                </pre>
              )}
            </div>
          )}
        </div>

        <div className="p-5 border-t border-white/10 bg-neutral-950 flex items-center justify-between gap-3">
          <button onClick={onLimpar} className="text-xs text-neutral-400 hover:text-white cursor-pointer">Limpar pacote</button>
          <button
            onClick={copiar}
            disabled={!itens.length}
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-black text-xs font-bold rounded-xl hover:bg-neutral-200 active:scale-95 transition-all cursor-pointer disabled:opacity-40"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Bot className="w-4 h-4" />}
            {copied ? 'Prompt copiado!' : `Copiar prompt do pacote (${itens.length})`}
          </button>
        </div>
      </div>
    </div>
  );
}
