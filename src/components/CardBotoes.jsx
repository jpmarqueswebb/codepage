import React from 'react';
import { Star, Package, Check } from 'lucide-react';

// Estrela de favorito (fica no canto da prévia do card).
export function BotaoFavorito({ ativo, onClick }) {
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      aria-pressed={ativo}
      aria-label={ativo ? 'Tirar dos favoritos' : 'Adicionar aos favoritos'}
      title={ativo ? 'Tirar dos favoritos' : 'Adicionar aos favoritos'}
      className={`absolute top-2 right-2 z-20 grid place-items-center w-8 h-8 rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
        ativo ? 'bg-white border-white text-black' : 'bg-black/70 border-white/15 text-neutral-300 hover:text-white hover:border-white/40'
      }`}
    >
      <Star className="w-3.5 h-3.5" fill={ativo ? 'currentColor' : 'none'} />
    </button>
  );
}

export function BotaoPacote({ noPacote, onPacote }) {
  return (
    <button
      type="button"
      onClick={onPacote}
      aria-pressed={noPacote}
      title={noPacote ? 'Tirar do pacote' : 'Juntar com outros num prompt só'}
      className="catalog-package-button"
    >
      {noPacote ? <Check aria-hidden="true" size={15} /> : <Package aria-hidden="true" size={15} />}
      <span>{noPacote ? 'No pacote' : 'Pacote'}</span>
    </button>
  );
}
