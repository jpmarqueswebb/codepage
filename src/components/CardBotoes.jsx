import React from 'react';
import { Star, Package, Check, ArrowRight } from 'lucide-react';

// Estrela de favorito (fica no canto da prévia do card).
export function BotaoFavorito({ ativo, onClick }) {
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      aria-pressed={ativo}
      aria-label={ativo ? 'Tirar dos favoritos' : 'Adicionar aos favoritos'}
      title={ativo ? 'Tirar dos favoritos' : 'Adicionar aos favoritos'}
      className={`absolute top-2 right-2 z-20 grid place-items-center w-7 h-7 rounded-lg border backdrop-blur-md transition-all cursor-pointer ${
        ativo ? 'bg-amber-300 border-amber-200 text-black' : 'bg-black/70 border-white/15 text-neutral-300 hover:text-white hover:border-white/40'
      }`}
    >
      <Star className="w-3.5 h-3.5" fill={ativo ? 'currentColor' : 'none'} />
    </button>
  );
}

// "Ver Detalhes" e "Pacote" lado a lado, embaixo do botão principal.
export function BotoesSecundarios({ onDetalhes, noPacote, onPacote }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        onClick={onDetalhes}
        className="flex items-center justify-center gap-1.5 py-2 px-3 border border-white/10 hover:border-white/25 rounded-xl text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer"
      >
        <span>Ver Detalhes</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={onPacote}
        aria-pressed={noPacote}
        title={noPacote ? 'Tirar do pacote' : 'Juntar com outros num prompt só'}
        className={`flex items-center justify-center gap-1.5 py-2 px-3 border rounded-xl text-xs transition-colors cursor-pointer ${
          noPacote ? 'border-white/60 bg-white/10 text-white font-semibold' : 'border-white/10 hover:border-white/25 text-neutral-300 hover:text-white'
        }`}
      >
        {noPacote ? <Check className="w-3.5 h-3.5" /> : <Package className="w-3.5 h-3.5" />}
        <span>{noPacote ? 'No pacote' : 'Pacote'}</span>
      </button>
    </div>
  );
}
