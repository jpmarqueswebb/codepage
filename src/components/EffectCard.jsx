import React, { useState } from 'react';
import { EffectPreview } from './EffectPreview';
import { Bot, Check } from 'lucide-react';
import { BotaoFavorito, BotaoPacote } from './CardBotoes';

export function EffectCard({ effect, onCopyPrompt, favorito, onToggleFavorito, noPacote, onTogglePacote }) {
  const [targetSection, setTargetSection] = useState(effect.defaultSection ?? 'Hero Principal');
  const [copied, setCopied] = useState(false);

  const handleCopyPromptClick = () => {
    onCopyPrompt(effect, targetSection);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="catalog-effect-card">
      <div className="catalog-effect-preview">
        <EffectPreview effect={effect} />
        <BotaoFavorito ativo={favorito} onClick={() => onToggleFavorito(effect.id)} />
      </div>

      <div className="catalog-effect-body">
        <h2>{effect.name}</h2>

        <div className="catalog-effect-actions">
          <label htmlFor={'section-' + effect.id}>
            {effect.inputLabel || 'Seção no seu site'}
          </label>
          <input
            id={'section-' + effect.id}
            type="text"
            value={targetSection}
            onChange={(e) => setTargetSection(e.target.value)}
            placeholder={effect.inputPlaceholder || 'Ex: Hero Principal, Seção de Preços...'}
          />

          <div className="catalog-effect-buttons">
            <button type="button" onClick={handleCopyPromptClick} className="catalog-copy-button">
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Prompt copiado!</span>
                </>
              ) : (
                <>
                  <Bot className="w-4 h-4" />
                  <span>Copiar prompt</span>
                </>
              )}
            </button>

            <BotaoPacote noPacote={noPacote} onPacote={() => onTogglePacote(effect, targetSection)} />
          </div>
        </div>
      </div>

    </article>
  );
}
