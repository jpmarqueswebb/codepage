import React, { useState, useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import { initialEffects } from './data/initialEffects';
import { categories as sectionCategories } from './data/categories';
import { buildPrompt } from './utils/buildPrompt';
import { EffectCard } from './components/EffectCard';
import { ModeloCard } from './components/ModeloCard';
import { NicheDropdown } from './components/NicheDropdown';
import { PromptModal } from './components/PromptModal';
import { Toast } from './components/Toast';
import { PacoteBar, PacoteModal } from './components/Pacote';
import { Code2, Layers, Menu, Search, Star, X, Zap } from 'lucide-react';
import { catalogThemes, getCatalogMetadata } from './data/catalogMetadata';
import './catalog.css';

const STORAGE_KEY = 'codepage_effects_v2';
const FAVORITOS_KEY = 'codepage_favoritos';
const PACOTE_KEY = 'codepage_pacote';

const categoryGroups = [
  { id: 'estrutura', label: 'Estrutura e navegação', categories: ['hero', 'navegacao', 'fundos', 'divisas', 'entradas'] },
  { id: 'conteudo', label: 'Conteúdo e prova social', categories: ['textos', 'midia', 'cards', 'numeros', 'etapas', 'depoimentos'] },
  { id: 'conversao', label: 'Conversão', categories: ['botoes', 'oferta', 'formularios', 'faq'] },
];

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
  const [effects] = useState(() => {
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
  const [view, setView] = useState('efeitos');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [theme, setTheme] = useState('all');
  const [niche, setNiche] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);

  // Modals state
  const [activePromptModal, setActivePromptModal] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (title, message = '') => {
    setToast({ title, message });
    setTimeout(() => setToast(null), 3000);
  };

  const termos = useMemo(() => normalizar(search).split(/\s+/).filter(Boolean), [search]);
  const catalog = useMemo(() => effects.map((item) => ({ item, ...getCatalogMetadata(item) })), [effects]);
  const modelos = catalog.filter(({ item }) => item.kind === 'modelo');
  const efeitos = catalog.filter(({ item }) => item.kind !== 'modelo');
  const salvos = catalog.filter(({ item }) => favoritos.includes(item.id));
  const sections = [
    { id: 'efeitos', label: 'Todos os efeitos', title: 'Biblioteca de efeitos', Icon: Zap, items: efeitos },
    { id: 'modelos', label: 'Modelos prontos', title: 'Modelos prontos', Icon: Layers, items: modelos },
    { id: 'favoritos', label: 'Meus favoritos', title: 'Meus favoritos', Icon: Star, items: salvos },
  ];
  const currentSection = sections.find(({ id }) => id === view);
  const categoryCounts = new Map();
  for (const { item } of efeitos) {
    categoryCounts.set(item.category, (categoryCounts.get(item.category) || 0) + 1);
  }
  const selectedSection = sectionCategories.find(({ id }) => id === selectedCategory);
  const title = selectedSection ? selectedSection.label : currentSection.title;
  const scopedItems = currentSection.items.filter(({ item }) => !selectedSection || item.category === selectedCategory);
  const niches = new Set(scopedItems.map((entry) => entry.niche));
  if (niche !== 'all') niches.add(niche);
  const nicheOptions = [...niches].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const results = scopedItems.filter((entry) =>
    (theme === 'all' || entry.theme === theme) &&
    (niche === 'all' || entry.niche === niche) &&
    combina(entry.item, termos),
  );
  if (view === 'modelos') {
    results.sort((a, b) => Number(favoritos.includes(b.item.id)) - Number(favoritos.includes(a.item.id)));
  }

  const navigate = (nextView, category = 'all') => {
    setView(nextView);
    setSelectedCategory(category);
    setTheme('all');
    setNiche('all');
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const clearFilters = () => {
    setSearch('');
    setTheme('all');
    setNiche('all');
  };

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

  return (
    <div className="catalog">
      <a className="catalog-skip" href="#galeria">Pular para a galeria</a>
      <header className="catalog-mobile-header">
        <span className="catalog-brand"><span className="catalog-brand-icon"><Code2 size={20} aria-hidden="true" /></span> Codepage</span>
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="catalog-sidebar"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />} <span>Menu</span>
        </button>
      </header>

      <aside id="catalog-sidebar" className={'catalog-sidebar' + (menuOpen ? ' is-open' : '')}>
        <div className="catalog-sidebar-brand">
          <span className="catalog-brand"><span className="catalog-brand-icon"><Code2 size={22} aria-hidden="true" /></span> Codepage</span>
        </div>

        <nav aria-label="Navegação do acervo">
          <div className="catalog-nav-group catalog-nav-library" role="group" aria-label="Biblioteca">
            {sections.map(({ id, label, Icon, items }) => (
              <button
                key={id}
                type="button"
                aria-current={view === id && selectedCategory === 'all' ? 'page' : undefined}
                onClick={() => navigate(id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
                <small>{items.length}</small>
              </button>
            ))}
          </div>
          {categoryGroups.map((group) => (
            <div key={group.id} className="catalog-nav-group" role="group" aria-labelledby={'nav-' + group.id}>
              <h2 id={'nav-' + group.id}>{group.label}</h2>
              {sectionCategories.filter(({ id }) => group.categories.includes(id)).map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-current={view === 'efeitos' && selectedCategory === id ? 'page' : undefined}
                  onClick={() => navigate('efeitos', id)}
                >
                  <span>{label}</span>
                  <small>{categoryCounts.get(id) || 0}</small>
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <main id="galeria" tabIndex={-1} className={'catalog-main' + (itensPacote.length ? ' catalog-main-with-package' : '')}>
        <header className="catalog-heading">
          <div>
            <h1>{title}</h1>
            {view === 'modelos' && <p>Páginas, painéis e kits completos. Copie o prompt e cole na sua IA.</p>}
            {view === 'efeitos' && !selectedSection && <p>Escolha um efeito, veja a prévia e copie o prompt para o seu projeto.</p>}
          </div>
          <span className="catalog-result-count" aria-live="polite">
            {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
          </span>
        </header>

        <div className="catalog-filters" role="search" aria-label="Filtrar acervo">
          <div className="catalog-search">
            <Search size={18} aria-hidden="true" />
            <input
              ref={buscaRef}
              type="search"
              aria-label="Buscar no acervo"
              placeholder="Buscar por nome ou cliente"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => event.key === 'Escape' && setSearch('')}
            />
            {search ? (
              <button type="button" aria-label="Limpar busca" onClick={() => { setSearch(''); buscaRef.current?.focus(); }}>
                <X size={16} />
              </button>
            ) : <kbd aria-hidden="true">/</kbd>}
          </div>
          <div className="catalog-themes" role="group" aria-label="Tema da prévia">
            {catalogThemes.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={theme === id} onClick={() => setTheme(id)}>
                {label}
              </button>
            ))}
          </div>
          <NicheDropdown options={nicheOptions} value={niche} onChange={setNiche} />
        </div>

        {results.length ? (
          <div className={'catalog-grid' + (view === 'modelos' ? ' catalog-grid-models' : '')}>
            {results.map(({ item }) => {
              const isModel = item.kind === 'modelo';
              const Card = isModel ? ModeloCard : EffectCard;
              const resource = isModel ? { modelo: item } : { effect: item };
              return (
                <Card
                  key={item.id}
                  {...resource}
                  onCopyPrompt={handleCopyPrompt}
                  favorito={favoritos.includes(item.id)}
                  onToggleFavorito={toggleFavorito}
                  noPacote={pacote.some((p) => p.id === item.id)}
                  onTogglePacote={togglePacote}
                />
              );
            })}
          </div>
        ) : (
          <div className="catalog-empty">
            <h2>{view === 'favoritos' && !salvos.length ? 'Nenhum favorito ainda' : 'Nenhum resultado com esses filtros'}</h2>
            {view === 'favoritos' && !salvos.length ? (
              <p>Clique na estrela de um card para guardar o item aqui.</p>
            ) : (
              <button type="button" onClick={clearFilters}>Limpar filtros</button>
            )}
          </div>
        )}
      </main>

      {/* Modals */}
      {activePromptModal && (
        <PromptModal
          effect={activePromptModal.effect}
          targetSection={activePromptModal.section}
          onClose={() => setActivePromptModal(null)}
          onCopyPrompt={handleCopyPrompt}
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
