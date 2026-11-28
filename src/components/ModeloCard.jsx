import React, { useState } from 'react';
import { Bot, Check, ArrowRight } from 'lucide-react';
import { modelosPreviews } from './ModelosPreviews';
import { paginasPreviews } from './PaginasPreviews';

const previews = { ...modelosPreviews, ...paginasPreviews };

// Card largo da seção "Modelos prontos": as telas do modelo lado a lado + informações e ações.
export function ModeloCard({ modelo, onOpenDetail, onCopyPrompt }) {
  const [autor, setAutor] = useState('');
  const [copied, setCopied] = useState(false);

  const copiar = () => {
    onCopyPrompt(modelo, autor);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-6 rounded-2xl bg-[#070709] border border-white/15 p-4 sm:p-5 shadow-xl">
      {/* Telas do modelo */}
      <div className={`grid grid-cols-1 gap-3 self-center ${(modelo.telas || []).length > 1 ? 'sm:grid-cols-2' : ''}`}>
        {(modelo.telas || []).map((tela) => {
          const Preview = previews[tela.preview];
          return (
            <figure key={tela.preview} className="min-w-0">
              <div className="rounded-xl overflow-hidden border border-white/10 bg-black">
                {Preview && <Preview />}
              </div>
              <figcaption className="mt-2 text-[11px] font-mono uppercase tracking-wide text-neutral-400">{tela.nome}</figcaption>
            </figure>
          );
        })}
      </div>

      {/* Informações */}
      <div className="flex flex-col min-w-0">
        <span className="self-start text-[10px] font-mono uppercase tracking-wider text-neutral-300 bg-white/5 px-2 py-0.5 rounded-md border border-white/15">
          {modelo.badge}
        </span>
        <h3 className="mt-3 text-xl font-bold text-white tracking-tight font-['Space_Grotesk']">{modelo.name}</h3>
        <p className="mt-2 text-xs text-neutral-400 leading-relaxed">{modelo.resumo || modelo.description}</p>

        {modelo.inclui && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {modelo.inclui.map((item) => (
              <li key={item} className="text-[11px] text-neutral-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md">
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <label className="block text-[11px] font-mono text-neutral-500 uppercase tracking-wide mb-1.5">{modelo.inputLabel}</label>
          <input
            type="text"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            placeholder={modelo.inputPlaceholder}
            className="w-full px-3 py-2 bg-neutral-950 border border-white/15 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white/60 transition-colors"
          />
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              onClick={copiar}
              className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white text-black text-xs font-bold rounded-xl hover:bg-neutral-200 active:scale-[0.98] transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-950">Prompt Copiado!</span>
                </>
              ) : (
                <>
                  <Bot className="w-4 h-4" />
                  <span>Copiar Prompt para IA</span>
                </>
              )}
            </button>
            <button
              onClick={() => onOpenDetail(modelo)}
              className="flex items-center justify-center gap-1.5 py-2.5 px-4 border border-white/15 hover:border-white/35 rounded-xl text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <span>Ver Detalhes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
