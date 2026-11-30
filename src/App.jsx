import React, { useState, useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import { initialEffects } from './data/initialEffects';
import { categories as sectionCategories } from './data/categories';
import { buildPrompt } from './utils/buildPrompt';
import { EffectCard } from './components/EffectCard';
import { ModeloCard } from './components/ModeloCard';
import { PromptModal } from './components/PromptModal';
import { DetailModal } from './components/DetailModal';
import { Toast } from './components/Toast';
import { PacoteBar, PacoteModal } from './components/Pacote';
import { Search, RefreshCw, X } from 'lucide-react';

const STORAGE_KEY = 'codepage_effects_v2';
const FAVORITOS_KEY = 'codepage_favoritos';
const PACOTE_KEY = 'codepage_pacote';

// Lê/grava listas pequenas do navegador sem quebrar se o armazenamento estiver bloqueado.
const lerLista = (chave) => {
  try {
    const v = JSON.parse(localStorage.getItem(chave) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};
const gravar = (chave, valor) => {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    /* navegador sem armazenamento: segue só na memória */
  }
};

// Busca sem acento e sem maiúscula ("manutencao" acha "Manutenção"); várias palavras = todas precisam aparecer.
const normalizar = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const textoDeBusca = (e) =>
  normalizar([e.name, e.description, e.resumo, e.badge, e.client, e.categoryLabel, ...(e.tags || []), ...(e.tech || []), ...(e.inclui || [])].join(' '));
const combina = (e, termos) => {
  if (!termos.length) return true;
  const alvo = textoDeBusca(e);
  return termos.every((t) => alvo.includes(t));
};

export default function App() {
  const [effects, setEffects] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const byId = Object.fromEntries(initialEffects.map((e) => [e.id, e]));
          const known = new Set(parsed.map((e) => e.id));
          const merged = parsed.map((e) => byId[e.id] || e);
          return merged.concat(initialEffects.filter((e) => !known.has(e.id)));
        }
      }
    } catch (e) {
      console.error('Error loading effects from localStorage:', e);
    }
    return initialEffects;
  });

  const [search, setSearch] = useState('');
  const buscaRef = useRef(null);
  const [favoritos, setFavoritos] = useState(() => lerLista(FAVORITOS_KEY));
  const [pacote, setPacote] = useState(() => lerLista(PACOTE_KEY)); // [{ id, section }]
  const [pacoteAberto, setPacoteAberto] = useState(false);

  useEffect(() => gravar(FAVORITOS_KEY, favoritos), [favoritos]);
  useEffect(() => gravar(PACOTE_KEY, pacote), [pacote]);

  // Atalho "/" leva o cursor para a busca.
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && !e.target.isContentEditable) {
        e.preventDefault();
        buscaRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Modals state
  const [activePromptModal, setActivePromptModal] = useState(null);
  const [activeDetailModal, setActiveDetailModal] = useState(null);
  const [toast, setToast] = useState(null);

  // Save to localStorage whenever effects change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(effects));
    } catch (e) {
      console.error('Error saving effects to localStorage:', e);
    }
  }, [effects]);

  const showToast = (title, message = '') => {
    setToast({ title, message });
    setTimeout(() => setToast(null), 3000);
  };

  // Modelos prontos (painéis e páginas inteiras) ficam no destaque do topo; o filtro e a grade são só dos efeitos.
  // Favoritos aparecem primeiro entre os modelos.
  const modelos = useMemo(() => {
    const lista = effects.filter((e) => e.kind === 'modelo');
    return [...lista.filter((m) => favoritos.includes(m.id)), ...lista.filter((m) => !favoritos.includes(m.id))];
  }, [effects, favoritos]);
  const efeitos = useMemo(() => effects.filter((e) => e.kind !== 'modelo'), [effects]);
  const termos = useMemo(() => normalizar(search).split(/\s+/).filter(Boolean), [search]);
  const modelosAchados = useMemo(() => (termos.length ? modelos.filter((m) => combina(m, termos)) : []), [modelos, termos]);

  const toggleFavorito = (id) => setFavoritos((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const togglePacote = (effect, section) => {
    const tinha = pacote.some((p) => p.id === effect.id);
    setPacote((p) => (tinha ? p.filter((x) => x.id !== effect.id) : [...p, { id: effect.id, section: section || '' }]));
    if (!tinha) showToast('Adicionado ao pacote', `${effect.name} entrou no pacote. Copie tudo junto pela barra de baixo.`);
  };
  const itensPacote = useMemo(() => {
    const byId = Object.fromEntries(effects.map((e) => [e.id, e]));
    return pacote.filter((p) => byId[p.id]).map((p) => ({ effect: byId[p.id], section: p.section }));
  }, [pacote, effects]);
  const moverNoPacote = (i, dir) =>
    setPacote((p) => {
      const n = [...p];
      [n[i], n[i + dir]] = [n[i + dir], n[i]];
      return n;
    });
  const copiarPacote = (texto) => {
    navigator.clipboard.writeText(texto);
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.8 }, colors: ['#ffffff', '#aaaaaa', '#ffffff'] });
    showToast('Prompt do pacote copiado!', `${itensPacote.length} itens num prompt só, prontos para a IA.`);
  };
  const irParaModelo = (id) => document.getElementById(`card-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Categories definition
  const categories = useMemo(() => {
    return [
      { id: 'all', label: 'Todos os Efeitos', count: efeitos.length },
      { id: 'favoritos', label: '★ Meus favoritos', count: efeitos.filter((e) => favoritos.includes(e.id)).length },
      ...sectionCategories.map((c) => ({ ...c, count: efeitos.filter((e) => e.category === c.id).length })),
    ];
  }, [efeitos, favoritos]);

  // Filtered effects list
  const filteredEffects = useMemo(() => {
    return efeitos.filter((eff) => {
      const matchCategory =
        selectedCategory === 'all' ||
        (selectedCategory === 'favoritos' ? favoritos.includes(eff.id) : eff.category === selectedCategory);
      return matchCategory && combina(eff, termos);
    });
  }, [efeitos, selectedCategory, termos, favoritos]);

  // Handle direct prompt copy
  const handleCopyPrompt = (effect, section) => {
    const modelo = effect.kind === 'modelo';
    const finalSection = section || effect.defaultSection || (modelo ? '' : 'Hero Principal');
    const code = effect.frameworks?.react || effect.code || '';

    const promptText = buildPrompt({ effect, section: finalSection, code });

    navigator.clipboard.writeText(promptText);

    // Particle burst
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#ffffff', '#aaaaaa', '#ffffff'],
    });

    showToast(
      'Prompt Copiado com Sucesso!',
      modelo ? 'Pronto para enviar à IA com o link do modelo completo.' : `Pronto para enviar à IA na seção "${finalSection}".`,
    );
  };

  // Handle direct code copy
  const handleCopyCode = (effect) => {
    const code = effect.frameworks?.react || effect.code || '';
    navigator.clipboard.writeText(code);
    showToast('Código Copiado!', `${effect.name} copiado para a área de transferência.`);
  };

  // Reset to default
  const handleResetToDefault = () => {
    if (window.confirm('Deseja restaurar os códigos e efeitos padrão?')) {
      setEffects(initialEffects);
      showToast('Biblioteca Restaurada', 'Efeitos padrão restabelecidos.');
    }
  };

  return (
    <div className="min-h-screen bg-black text-neutral-100 flex flex-col font-sans selection:bg-white selection:text-black">
      
      {/* Hero Banner Showcase (Sem Header acima) */}
      <section className="relative border-b border-white/10 bg-gradient-to-b from-neutral-950/80 via-black to-black overflow-hidden pt-16 pb-14 px-4 sm:px-6 lg:px-8">
        {/* Grade sutil de fundo */}
        <div className="absolute inset-0 noir-grid opacity-30 pointer-events-none" />
        
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-36 bg-white/5 blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-4">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white font-['Space_Grotesk'] leading-[1.08]">
            O Acervo de Códigos e Efeitos das suas Páginas
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-400 leading-relaxed">
            Selecione qualquer código de efeito, defina a seção do site no card e clique em 
            <strong className="text-white font-semibold"> "Copiar Prompt para IA"</strong>. 
            O prompt já sai formatado para a IA aplicar o efeito com as cores do seu projeto.
          </p>
        </div>
      </section>

      {/* Main Content: Controls + Effects Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

        {/* Destaque: modelos prontos, antes do filtro dos efeitos */}
        {modelos.length > 0 && (
          <section aria-labelledby="modelos-prontos" className="space-y-4 pb-4">
            <div>
              <h2 id="modelos-prontos" className="text-2xl sm:text-3xl font-black tracking-tight text-white font-['Space_Grotesk']">
                Modelos prontos
              </h2>
              <p className="mt-1.5 text-sm text-neutral-400">
                Páginas e painéis completos para replicar em outro cliente, trocando só cores, fontes, logo e nome.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modelos.map((modelo) => (
                <ModeloCard
                  key={modelo.id}
                  modelo={modelo}
                  onOpenDetail={(m) => setActiveDetailModal(m)}
                  onCopyPrompt={(m, autor) => handleCopyPrompt(m, autor)}
                  favorito={favoritos.includes(modelo.id)}
                  onToggleFavorito={toggleFavorito}
                  noPacote={pacote.some((p) => p.id === modelo.id)}
                  onTogglePacote={togglePacote}
                />
              ))}
            </div>
          </section>
        )}

        {modelos.length > 0 && (
          <div className="flex items-end justify-between gap-4 pt-6 border-t border-white/10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-['Space_Grotesk']">Efeitos</h2>
              <p className="mt-1.5 text-sm text-neutral-400">Efeitos soltos para aplicar numa seção do site.</p>
            </div>
          </div>
        )}
        
        {/* Controls Bar: Busca + Filtros por Categoria logo acima dos códigos */}
        <div className="space-y-4 rounded-2xl bg-[#070709] border border-white/10 p-5 shadow-xl">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={buscaRef}
                type="text"
                placeholder="Buscar por palavra: contador, carrossel, whatsapp, cliente..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && setSearch('')}
                aria-label="Buscar efeitos e modelos"
                className="w-full pl-10 pr-10 py-2.5 bg-neutral-950 border border-white/15 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all font-sans"
              />
              {search ? (
                <button
                  onClick={() => { setSearch(''); buscaRef.current?.focus(); }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
                  aria-label="Limpar busca"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd className="hidden md:block absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-neutral-500 border border-white/15 rounded px-1.5 py-0.5 pointer-events-none">/</kbd>
              )}
            </div>

            {/* Quick Status / Reset */}
            <div className="flex items-center justify-between md:justify-end gap-3 text-xs">
              <span className="text-xs font-bold text-white bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 font-mono">
                {filteredEffects.length} {filteredEffects.length === 1 ? 'efeito' : 'efeitos'}
              </span>

              <button
                onClick={handleResetToDefault}
                className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors py-1.5 px-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10"
                title="Restaurar efeitos padrão"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Restaurar</span>
              </button>
            </div>
          </div>

          {/* Filtro por seção da página */}
          <div className="pt-4 border-t border-white/5">
            <p className="text-[11px] font-mono uppercase tracking-wide text-neutral-500 mb-3">
              Filtrar por seção da página
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center justify-between gap-2 min-w-0 px-3 py-2 rounded-lg text-xs text-left transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-white text-black font-semibold border-white'
                        : 'text-neutral-400 border-transparent hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="truncate">{cat.label}</span>
                    {cat.count !== undefined && (
                      <span className={`shrink-0 text-[10px] font-mono tabular-nums ${
                        isActive ? 'text-black/60' : 'text-neutral-600'
                      }`}>
                        {cat.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Busca também encontra modelos prontos (que ficam no destaque lá em cima) */}
        {modelosAchados.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 -mt-2 text-xs">
            <span className="text-neutral-400">Também nos modelos prontos:</span>
            {modelosAchados.map((m) => (
              <button
                key={m.id}
                onClick={() => irParaModelo(m.id)}
                className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                {m.name} ↑
              </button>
            ))}
          </div>
        )}

        {/* Cards Grid */}
        {filteredEffects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEffects.map((effect) => (
              <EffectCard
                key={effect.id}
                effect={effect}
                onOpenDetail={(eff) => setActiveDetailModal(eff)}
                onCopyPrompt={(eff, sec) => handleCopyPrompt(eff, sec)}
                favorito={favoritos.includes(effect.id)}
                onToggleFavorito={toggleFavorito}
                noPacote={pacote.some((p) => p.id === effect.id)}
                onTogglePacote={togglePacote}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-white/15 rounded-2xl bg-neutral-950/40 p-8">
            <p className="text-base font-semibold text-white">
              {selectedCategory === 'favoritos' && !search ? 'Nenhum favorito ainda' : 'Nenhum código encontrado'}
            </p>
            <p className="text-xs text-neutral-400 mt-1">
              {selectedCategory === 'favoritos' && !search
                ? 'Clique na estrela no canto de qualquer card para guardar aqui os efeitos que você mais usa.'
                : 'Tente buscar por outro termo ou limpe os filtros de categoria.'}
            </p>
            <button
              onClick={() => { setSearch(''); setSelectedCategory('all'); }}
              className="mt-4 px-4 py-2 bg-white text-black font-bold text-xs rounded-xl"
            >
              Limpar Filtros
            </button>
          </div>
        )}

      </main>

      {/* Footer Minimalista */}
      <footer className={`border-t border-white/10 bg-black pt-8 ${itensPacote.length ? 'pb-28' : 'pb-8'} px-4 sm:px-6 lg:px-8 text-xs text-neutral-500`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white font-['Space_Grotesk']">CODEPAGE</span>
            <span>•</span>
            <span>Códigos & Efeitos para Landing Pages</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {activePromptModal && (
        <PromptModal
          effect={activePromptModal.effect}
          targetSection={activePromptModal.section}
          onClose={() => setActivePromptModal(null)}
          onCopyPrompt={handleCopyPrompt}
        />
      )}

      {activeDetailModal && (
        <DetailModal
          effect={activeDetailModal}
          onClose={() => setActiveDetailModal(null)}
          onCopyPrompt={handleCopyPrompt}
          onCopyCode={handleCopyCode}
        />
      )}

      <PacoteBar itens={itensPacote} onAbrir={() => setPacoteAberto(true)} onLimpar={() => setPacote([])} />
      {pacoteAberto && (
        <PacoteModal
          itens={itensPacote}
          onClose={() => setPacoteAberto(false)}
          onMudarSecao={(id, section) => setPacote((p) => p.map((x) => (x.id === id ? { ...x, section } : x)))}
          onMover={moverNoPacote}
          onRemover={(id) => setPacote((p) => p.filter((x) => x.id !== id))}
          onLimpar={() => { setPacote([]); setPacoteAberto(false); }}
          onCopiar={copiarPacote}
        />
      )}

      {/* Toast Notification */}
      <Toast toast={toast} acima={itensPacote.length > 0} />

    </div>
  );
}
