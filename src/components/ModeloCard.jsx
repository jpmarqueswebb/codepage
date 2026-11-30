import React, { useState } from 'react';
import { Bot, Check, Sparkles } from 'lucide-react';
import { BotaoFavorito, BotoesSecundarios } from './CardBotoes';
import { modelosPreviews } from './ModelosPreviews';
import { paginasPreviews } from './PaginasPreviews';
import { kitsPreviews } from './KitsPreviews';

const previews = { ...modelosPreviews, ...paginasPreviews, ...kitsPreviews };

// Card da seção "Modelos prontos": no mesmo formato dos cards de efeito (tela em cima, texto embaixo),
// com borda em degradê e brilho para se destacar. Modelo com mais de uma tela ganha abas sobre a prévia.
export function ModeloCard({ modelo, onOpenDetail, onCopyPrompt, favorito, onToggleFavorito, noPacote, onTogglePacote }) {
  const [autor, setAutor] = useState('');
  const [copied, setCopied] = useState(false);
  const telas = modelo.telas || [];
  const [ativa, setAtiva] = useState(0);
  const Preview = previews[telas[ativa]?.preview];

  const copiar = () => {
    onCopyPrompt(modelo, autor);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article id={`card-${modelo.id}`} className="scroll-mt-6 group relative flex flex-col rounded-2xl p-px bg-gradient-to-b from-white/45 via-white/10 to-white/20 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_24px_60px_-28px_rgba(255,255,255,0.25)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_28px_70px_-26px_rgba(255,255,255,0.4)] hover:-translate-y-1 transition-all duration-300">
      <div className="relative flex-1 flex flex-col rounded-[15px] bg-[#0a0a0d] overflow-hidden">
        {/* brilho suave no topo */}
        <span aria-hidden className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-40 rounded-full bg-white/10 blur-3xl" />

        {/* Tela do modelo */}
        <div className="relative p-3.5 pb-0">
          <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black">
            {Preview && <Preview key={telas[ativa].preview} />}

            <span className="absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-black bg-white px-2 py-0.5 rounded-md shadow">
              <Sparkles className="w-3 h-3" />
              Modelo pronto
            </span>
            <BotaoFavorito ativo={favorito} onClick={() => onToggleFavorito(modelo.id)} />

            {telas.length > 1 && (
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex gap-1 p-1 rounded-lg bg-black/75 border border-white/15 backdrop-blur-md">
                {telas.map((t, i) => (
                  <button
                    key={t.preview}
                    type="button"
                    onClick={() => setAtiva(i)}
                    aria-pressed={i === ativa}
                    className={`whitespace-nowrap px-2.5 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wide transition-colors cursor-pointer ${
                      i === ativa ? 'bg-white text-black font-semibold' : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {t.aba || t.nome}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Texto */}
        <div className="relative p-4 flex-1 flex flex-col">
          <span className="self-start text-[10px] font-mono uppercase tracking-wider text-neutral-400">{modelo.badge}</span>
          <h3 className="mt-1 text-lg font-bold text-white tracking-tight font-['Space_Grotesk']">{modelo.name}</h3>
          <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed line-clamp-3">{modelo.resumo || modelo.description}</p>

          {modelo.inclui && (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {modelo.inclui.slice(0, 5).map((item) => (
                <li key={item} className="text-[10.5px] text-neutral-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md">
                  {item}
                </li>
              ))}
              {modelo.inclui.length > 5 && (
                <li className="text-[10.5px] text-neutral-500 px-1 py-0.5">+{modelo.inclui.length - 5}</li>
              )}
            </ul>
          )}

          <div className="mt-auto pt-4">
            <label className="block text-[11px] font-mono text-neutral-500 uppercase tracking-wide mb-1.5">{modelo.inputLabel}</label>
            <input
              type="text"
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              placeholder={modelo.inputPlaceholder}
              className="w-full px-3 py-2 bg-neutral-950 border border-white/15 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white/60 transition-colors"
            />
            <div className="mt-3 space-y-2">
              <button
                onClick={copiar}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white text-black text-xs font-bold rounded-xl hover:bg-neutral-200 active:scale-[0.98] transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-950">Prompt Copiado para IA!</span>
                  </>
                ) : (
                  <>
                    <Bot className="w-4 h-4" />
                    <span>Copiar Prompt para IA</span>
                  </>
                )}
              </button>
              <BotoesSecundarios onDetalhes={() => onOpenDetail(modelo)} noPacote={noPacote} onPacote={() => onTogglePacote(modelo, autor)} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
