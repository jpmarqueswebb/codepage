// Modelos completos (páginas e painéis inteiros), prontos para replicar em outros clientes.
// Diferente dos efeitos: o código completo vai num .zip em public/modelos/ e o prompt explica
// o que trocar (cores, fontes, logo, nome do cliente e autor) e o que não pode mudar.

const MARCA_TS = `/*
  TUDO QUE MUDA DE UM CLIENTE PARA OUTRO fica aqui, mais:
    - cores: bloco @theme de src/app/globals.css (e as 2 cores escritas no SVG do cursor, logo abaixo dele)
    - fonte: src/app/layout.tsx (next/font/google) e --font-sans / --font-serif no globals.css
    - logo: arquivo em public/ (caminho e tamanho em "logo", abaixo)
  O resto do painel (estrutura, animações, efeitos e funcionalidades) não muda.
*/

export const marca = {
  /** Nome completo do cliente (aparece no login, no menu e nos textos de acessibilidade). */
  nome: "Nome do Cliente",
  /** Nome curto, usado em "Painel X" e "o blog da X". */
  nomeCurto: "Cliente",
  /** Artigo antes do nome curto: "da" (a Clínica), "do" (o Instituto), "de" (sem artigo). */
  artigo: "da",
  /** Domínio do site, sem https (prévia do Google no editor e checagem de link interno da nota de SEO). */
  dominio: "seudominio.com.br",
  url: "https://seudominio.com.br",
  tagline: "Frase curta da marca",
  descricao: "Descrição do site para o Google e para as redes sociais.",

  /** Logo escuro (para fundo claro). Troque o arquivo em public/ e ajuste o tamanho original em pixels. */
  logo: { src: "/logo.png", largura: 440, altura: 227 },

  /** Autor que assina os posts (por padrão, o próprio cliente). */
  autor: {
    nome: "Equipe Nome do Cliente",
    cargo: "Time editorial",
    sobre: "Conteúdo produzido pela equipe do cliente.",
    /** Foto opcional, ex.: "/autor.webp". Sem foto, aparece o monograma com as iniciais. */
    foto: undefined as string | undefined,
  },

  /** Textos padrão do blog (o cliente pode trocar depois em Painel > Configurações). */
  blog: {
    titulo: "Novidades e conteúdos para você.",
    subtitulo: "Dicas, guias e notícias escritos pela nossa equipe.",
    ctaTitulo: "Gostou do conteúdo?",
    ctaTexto: "Fale com a nossa equipe e descubra como podemos ajudar você.",
    /** Botões do bloco "Próximo passo" no fim de cada post (o 1º é cheio, o 2º é contorno). */
    botoes: [
      { label: "Fale com a gente", href: "/contato" },
      { label: "Conheça os serviços", href: "/servicos" },
    ],
    /** Link abaixo do autor do post. Deixe href vazio ("") para esconder. */
    linkAutor: { label: "Conheça a equipe", href: "/sobre" },
    /** Exemplos que aparecem apagados nos campos do editor. */
    exemploPalavraChave: "Ex.: como escolher um serviço",
    exemploTags: "Ex.: dicas, guia",
  },

  /** Identificadores técnicos: só letras minúsculas, números e "_" / "-". */
  cookie: "painel_admin",
  chave: "painel",
};`;

const TEMA_CSS = `/* src/app/globals.css: tokens que o painel inteiro lê (troque pelas cores e fonte do cliente) */
@theme {
  --color-ink: #0f0e0e;      /* texto e escuros */
  --color-ink-2: #1a1817;
  --color-paper: #ffffff;    /* fundo */
  --color-paper-2: #f5f5f5;  /* fundo secundário */
  --color-line: #e5e5e5;     /* bordas */
  --color-muted: #6b6b6b;    /* texto apagado */
  --color-muted-dark: #a8a8a8;

  --color-red: #b01e2d;      /* cor PRINCIPAL da marca (o nome "red" é só herança do modelo) */
  --color-red-deep: #8e1723; /* versão escura da principal */
  --color-red-soft: #f0555a; /* versão clara da principal */

  --font-sans: var(--font-urbanist), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-urbanist), ui-sans-serif, system-ui, sans-serif;

  --radius-ui: 6px;
  --radius-card: 10px;
}

/* No mesmo arquivo: o cursor tem a cor escrita dentro do SVG. Troque %23b01e2d (principal) e %230f0e0e (escuro). */

/* src/app/layout.tsx: fonte da marca (Google Fonts via next/font) */
import { Urbanist } from "next/font/google";
const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"], display: "swap" });
// <html className={urbanist.variable}> ... themeColor: "#0f0e0e" (cor da barra do navegador no celular)`;

export const modelosEffects = [
  {
    client: 'Foco Procuradorias',
    badge: 'Foco Procuradorias',
    kind: 'modelo',
    id: 'modelo-painel-blog',
    name: 'Painel do Blog + Login',
    category: 'modelos',
    categoryLabel: 'Modelos Prontos',
    description:
      'Painel administrativo de blog completo, pronto para replicar: login com fundo de tracinhos que fogem do mouse, menu lateral com pílula que desliza, visão geral com cartões 3D (pilha de posts, relógio, calendário que vira a folha), lista com filtros, editor Tiptap com imagem e vídeo redimensionáveis, nota de SEO, prévia do Google, configurações e troca de senha. Para outro cliente, mudam só cores, fontes, logo, nome e autor dos posts.',
    tags: ['painel', 'blog', 'login', 'admin', 'nextjs', 'tiptap', 'cms', 'seo', 'modelo'],
    resumo:
      'Painel administrativo de blog com página de login, pronto para replicar em outro cliente. Mantém 100% da estrutura, das animações e das funcionalidades: mudam só cores, fontes, logo, nome do cliente e autor dos posts.',
    telas: [
      { nome: 'Painel do blog', preview: 'modelo-painel-blog' },
      { nome: 'Página de login', preview: 'modelo-painel-blog-login' },
    ],
    inclui: ['Login', 'Visão geral 3D', 'Lista de posts', 'Editor de texto', 'Imagem e vídeo', 'Nota de SEO', 'Prévia do Google', 'Configurações'],
    defaultSection: '',
    inputLabel: 'Cliente / autor dos posts',
    inputPlaceholder: 'Ex: Equipe Clínica Sorriso',
    download: '/modelos/painel-blog.zip',
    tabLabels: { react: 'src/marca.ts', tailwind: 'Cores e fonte' },
    previewType: 'modelo-painel-blog',
    tech: ['Next.js 16', 'React 19', 'Tailwind v4', 'Tiptap 3', 'Server Actions', 'JSON (sem banco)'],
    frameworks: { react: MARCA_TS, tailwind: TEMA_CSS },
  },
];
