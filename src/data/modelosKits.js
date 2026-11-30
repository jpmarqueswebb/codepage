// Kits gerais (servem para qualquer cliente): blocos úteis do dia a dia e checklist de entrega.
// O kit de blocos tem o código completo em public/modelos/kit-blocos-uteis.zip.
// O checklist não tem arquivo: o próprio prompt leva a lista inteira para a IA conferir o site.

const BLOCOS_CONFIG = `// whatsapp-flutuante.html (antes do </body>)
var WPP = {
  numero: "5500000000000",                     // DDI + DDD + número, só dígitos
  mensagem: "Olá! Vim pelo site e gostaria de mais informações.",
  titulo: "Ficou com alguma dúvida?",
  frase: "Fale com a gente no WhatsApp, respondemos rapidinho.",
  primeiraVez: 6000,                           // ms até o 1º balão
  intervalo: [20000, 30000],                   // ms entre um balão e outro
  duracao: 8000                                // ms que o balão fica aberto
};

// aviso-cookies.html (antes do </body>)
var COOKIES = {
  texto: "<strong>Usamos cookies</strong> para melhorar sua experiência e entender como o site é usado. Veja a nossa <a href=\\"/politica-de-privacidade\\">Política de Privacidade</a>.",
  aceitar: "Aceitar",
  recusar: "Só os necessários",
  atraso: 900
};
// Link para reabrir no rodapé: <a href="#" onclick="abrirCookies();return false">Preferências de cookies</a>

// rastreamento.html (no <head>): só carrega depois de "Aceitar" nos cookies
var RASTREIO = {
  metaPixel: "",            // ex.: "123456789012345"
  ga4: "",                  // ex.: "G-ABC123XYZ9"
  formulariosComoLead: true,
  whatsappComoContato: true
};
// Outros eventos: rastrear("Purchase", { value: 97, currency: "BRL" })

// 404.html (página própria)
var PAGINA = {
  marca: "Nome da Marca",
  logo: "",                 // ex.: "/logo.png" (vazio = nome em texto)
  titulo: "Essa página saiu para passear",
  texto: "O endereço pode ter mudado ou não existe mais. Volte para o início ou fale com a gente.",
  botaoInicio: "Voltar para o início",
  botaoWhats: "Falar no WhatsApp",
  whatsapp: "5500000000000",
  mensagem: "Olá! Cheguei numa página que não existe no site.",
  linksTitulo: "Talvez você esteja procurando:",
  links: [["Início", "/"], ["Sobre", "/sobre"], ["Serviços", "/servicos"], ["Contato", "/contato"]]
};

// manutencao.html (página própria, responde com código 503)
var MANUTENCAO = {
  marca: "Nome da Marca",
  logo: "",
  titulo: "Estamos deixando tudo ainda melhor",
  texto: "O site está passando por uma atualização rápida. Logo voltamos ao ar. Enquanto isso, fale com a gente pelos canais abaixo.",
  volta: "",                // ex.: "2026-12-05T09:00:00-03:00" (vazio = sem contagem)
  whatsapp: "5500000000000",
  mensagem: "Olá! Vi que o site está em manutenção.",
  email: "contato@seudominio.com.br",
  instagram: ""
};`;

const BLOCOS_TOKENS = `/* Cada bloco tem os seus tokens no topo do <style>. Troque pelos da paleta e da fonte do projeto. */

/* whatsapp-flutuante.html */
:root {
  --wpp-cor: #1f2937;        /* fundo do botão (cor principal da marca) */
  --wpp-icone: #ffffff;      /* ícone */
  --wpp-balao: #ffffff;      /* fundo do balão */
  --wpp-texto: #111827;      /* texto do balão */
  --wpp-borda: rgba(17, 24, 39, 0.1);
  --wpp-fonte: inherit;      /* herda a fonte do site */
  --wpp-distancia: 20px;
}

/* aviso-cookies.html */
:root {
  --ck-fundo: #ffffff;
  --ck-texto: #111827;
  --ck-suave: #4b5563;
  --ck-borda: rgba(17, 24, 39, 0.12);
  --ck-botao: #1f2937;       /* botão "Aceitar" (cor principal da marca) */
  --ck-botao-texto: #ffffff;
  --ck-fonte: inherit;
}

/* 404.html (claro) e manutencao.html (escuro): mesmos nomes de token */
:root {
  --fundo: #f7f7f5;
  --texto: #111827;
  --suave: #6b7280;
  --linha: rgba(17, 24, 39, 0.1);
  --marca: #1f2937;          /* cor principal */
  --marca-texto: #ffffff;    /* texto sobre a cor principal */
  --destaque: #9ca3af;       /* cor de apoio */
  --fonte: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --fonte-titulo: var(--fonte);
}
/* manutencao.html tem também --cartao (fundo dos quadradinhos da contagem). */`;

// Lista do checklist de entrega: vira o texto do prompt e a aba "Checklist".
export const CHECKLIST = [
  {
    grupo: 'Celular e telas',
    itens: [
      'Abra nas larguras 360, 390, 768, 1024 e 1440 px: nada corta, nada sobrepõe e não existe rolagem para o lado.',
      'Botões e links com área de toque de pelo menos 44 x 44 px e textos de corpo com pelo menos 16 px no celular.',
      'Menu do celular abre, fecha e leva para a seção certa; fotos não cortam rostos nem produtos.',
      'Teste no Safari do iPhone e no Chrome do Android (altura da tela, vídeos e campos de formulário).',
    ],
  },
  {
    grupo: 'Textos e links',
    itens: [
      'Nenhum texto de exemplo sobrando: lorem ipsum, "Nome da Marca", "seudominio", 5500000000000, "SUA FOTO AQUI".',
      'Ortografia e acentos revisados; nomes, preços, datas, endereço e CNPJ conferidos com o que o cliente aprovou.',
      'Todo botão e link leva ao lugar certo; links externos abrem em nova aba; nenhum link quebrado (404).',
      'WhatsApp com o número certo (55 + DDD) e mensagem pronta; telefone e e-mail clicáveis; ano certo no rodapé.',
    ],
  },
  {
    grupo: 'Formulários',
    itens: [
      'Envie um teste de verdade em cada formulário e confirme que chegou no destino (e-mail, planilha ou CRM).',
      'Campos com o tipo certo (tel, email), mensagens de erro claras, botão travado durante o envio e aviso de sucesso.',
      'Depois de enviar, vai para a página de obrigado (ou mostra a confirmação) e a página de obrigado tem noindex.',
      'Caixa de aceite da LGPD onde houver coleta de dados, com link para a política de privacidade.',
    ],
  },
  {
    grupo: 'SEO e compartilhamento',
    itens: [
      'Title (até 60 caracteres) e meta description (até 155) únicos em cada página; um único H1 por página.',
      'Imagem de compartilhamento (og:image 1200 x 630) e og:title/og:description: teste colando o link no WhatsApp.',
      'Favicon e apple-touch-icon; <html lang="pt-BR">; link canonical; sitemap.xml e robots.txt no ar.',
      'Todas as imagens com alt descritivo; nenhum noindex esquecido nas páginas que devem aparecer no Google.',
    ],
  },
  {
    grupo: 'Velocidade',
    itens: [
      'Imagens em WebP ou AVIF, no tamanho em que aparecem, com width/height definidos e lazy-loading abaixo da dobra.',
      'Imagem principal do topo com prioridade (fetchpriority="high" ou priority) e sem lazy-loading.',
      'Fontes com font-display: swap e só os pesos usados; nenhum script ou biblioteca sobrando.',
      'Lighthouse no celular: Performance 90 ou mais, LCP abaixo de 2,5 s e CLS abaixo de 0,1.',
    ],
  },
  {
    grupo: 'Acessibilidade',
    itens: [
      'Contraste de texto suficiente (4,5:1 no corpo) com as cores do cliente, inclusive texto sobre foto.',
      'Dá para navegar só com o teclado (Tab) e o foco aparece; botões só com ícone têm aria-label.',
      'Animações respeitam prefers-reduced-motion; nada pisca mais de 3 vezes por segundo.',
    ],
  },
  {
    grupo: 'Rastreamento',
    itens: [
      'Pixel da Meta e Google Analytics 4 disparando (Meta Pixel Helper e DebugView do GA4).',
      'Evento de conversão no envio do formulário e no clique do WhatsApp; parâmetros UTM preservados até o formulário.',
      'Aviso de cookies funcionando: com "recusar", nenhum rastreamento carrega.',
    ],
  },
  {
    grupo: 'Publicação',
    itens: [
      'Domínio certo com HTTPS; o endereço com e sem www leva para o mesmo lugar.',
      'Página 404 do site funcionando; nenhum erro no console do navegador em nenhuma página.',
      'Backup do site anterior (se havia) e acesso ao painel/hospedagem anotado para o cliente.',
    ],
  },
];

const checklistTexto = () =>
  CHECKLIST.map((g, i) => `${i + 1}. ${g.grupo.toUpperCase()}\n${g.itens.map((t) => `   [ ] ${t}`).join('\n')}`).join('\n\n');

const RELATORIO = `RELATÓRIO DE ENTREGA: [nome do site] ([endereço])
Data: [dd/mm/aaaa]

RESUMO
- Itens conferidos: [N]  |  OK: [N]  |  Corrigidos: [N]  |  Precisam do cliente/equipe: [N]

TABELA
| # | Item | Situação (OK / Corrigido / Precisa de você) | O que foi feito ou o que falta |
|---|------|---------------------------------------------|--------------------------------|
| 1.1 | ... | ... | ... |

PRECISA DE VOCÊ (não dá para resolver no código)
- [ex.: ID do Pixel da Meta do cliente]
- [ex.: aprovar texto da política de privacidade]

NOTAS DO LIGHTHOUSE (celular)
- Performance [ ] | Acessibilidade [ ] | Boas práticas [ ] | SEO [ ]`;

export const modelosKits = [
  {
    client: 'Kit geral',
    badge: 'Kit geral',
    kind: 'modelo',
    id: 'modelo-kit-blocos',
    name: 'Kit de Blocos Úteis',
    category: 'modelos',
    categoryLabel: 'Modelos Prontos',
    description:
      'Cinco peças que se repetem em quase todo site, prontas e independentes: botão flutuante de WhatsApp com pulso e balão que aparece de tempos em tempos, aviso de cookies (LGPD) que sobe do rodapé, Pixel da Meta + Google Analytics 4 carregados só depois do aceite (com eventos de Lead e Contato automáticos), página 404 com o zero desenhado e uma lupa procurando, e página de manutenção com engrenagens, barra e contagem regressiva opcional. HTML, CSS e JS puro: funciona em site estático, WordPress, React e Next.js.',
    tags: ['whatsapp', 'cookies', 'lgpd', 'pixel', 'meta', 'facebook', 'google analytics', 'ga4', 'rastreamento', '404', 'manutenção', 'kit', 'modelo'],
    resumo:
      'Botão de WhatsApp, aviso de cookies, Pixel + GA4 com consentimento, página 404 e página de manutenção. Você escolhe quais blocos quer; cores e fonte vêm do cliente.',
    telas: [
      { nome: 'Botão de WhatsApp', aba: 'WhatsApp', preview: 'kit-whatsapp' },
      { nome: 'Aviso de cookies', aba: 'Cookies', preview: 'kit-cookies' },
      { nome: 'Página 404', aba: '404', preview: 'kit-404' },
      { nome: 'Página de manutenção', aba: 'Manutenção', preview: 'kit-manutencao' },
    ],
    inclui: ['WhatsApp flutuante', 'Aviso de cookies', 'Pixel da Meta', 'Google Analytics 4', 'Página 404', 'Manutenção'],
    defaultSection: '',
    inputLabel: 'Quais blocos? (vazio = todos)',
    inputPlaceholder: 'Ex: WhatsApp, cookies e pixel',
    inputHint: 'Escreva só os blocos que o projeto precisa. Vazio = instala os cinco.',
    download: '/modelos/kit-blocos-uteis.zip',
    tabLabels: { react: 'Configurações', tailwind: 'Cores (tokens)' },
    previewType: 'kit-whatsapp',
    tech: ['HTML', 'CSS', 'JavaScript puro', 'LGPD', 'Meta Pixel', 'GA4'],
    prompt: {
      campo: 'BLOCOS PEDIDOS',
      campoVazio: 'todos os cinco blocos do kit',
      resumoTroca: 'Só mudam cores, fontes, textos e os dados do cliente (número, IDs, links e logo).',
      muda: [
        'QUAIS BLOCOS: instale {valor}. O kit tem whatsapp-flutuante.html, aviso-cookies.html, rastreamento.html, 404.html e manutencao.html. Se o projeto já tiver algum deles, me pergunte antes de substituir.',
        'CORES: use a paleta do projeto nos tokens do topo de cada <style> (--wpp-*, --ck-* e --fundo, --texto, --suave, --linha, --marca, --marca-texto, --destaque, --cartao nas páginas). Não escreva cor fixa fora desses tokens. A 404 é clara e a manutenção é escura: adapte as duas à identidade do cliente.',
        'FONTES: --wpp-fonte e --ck-fonte ficam "inherit" (herdam a fonte do site); nas páginas 404 e manutenção, aponte --fonte e --fonte-titulo para as fontes do projeto e carregue-as como o resto do site carrega.',
        'DADOS DO CLIENTE: número do WhatsApp (55 + DDD + número), mensagem pronta, link da política de privacidade, ID do Pixel da Meta, ID do GA4, links da 404, e-mail e Instagram da manutenção, nome e logo. Procure no projeto; o que não encontrar, pergunte. Nunca invente número nem ID (deixe vazio, que o bloco se esconde ou não carrega).',
        'TEXTOS: adapte as frases do balão, do aviso e das páginas ao tom do cliente, mantendo o tamanho aproximado.',
      ],
      naoMuda: [
        'O comportamento: balão do WhatsApp nos mesmos tempos e dispensado pelo resto da visita depois de clicar ou fechar; aviso de cookies que guarda a escolha e empurra o botão do WhatsApp para cima (--cookies-altura); rastreamento que só carrega com "aceito" e guarda os eventos chamados antes; eventos Lead (formulário) e Contact (WhatsApp).',
        'A estrutura e as animações das páginas 404 (zero que se desenha, ponto em órbita, lupa procurando, entrada em sequência) e de manutenção (engrenagens, barra correndo, brilho que respira, contagem que recarrega a página no fim).',
        'A acessibilidade: aria-labels, foco visível, role/aria-live, prefers-reduced-motion e noindex nas duas páginas.',
      ],
      integrar: [
        'Baixe o .zip e leia o LEIA-ME.md: ele diz onde vai cada arquivo. O exemplo.html mostra os três primeiros blocos funcionando juntos.',
        'Site estático ou WordPress/Elementor: cole cada bloco onde o LEIA-ME indica (rastreamento no <head>; WhatsApp e cookies antes do </body>). React ou Next.js: transforme cada bloco num componente que aparece no site inteiro, com o mesmo CSS e a mesma lógica (o script vira um useEffect); carregue o Pixel e o GA4 só depois do consentimento, como no original.',
        'Ligue a 404 e a manutenção no servidor como está no LEIA-ME (a 404 deve responder 404 de verdade; a manutenção responde 503 e fica desligada até alguém ligar).',
        'Teste numa aba anônima: recuse os cookies e confirme que nada de rastreamento carrega; depois aceite e confira no Meta Pixel Helper e no DebugView do GA4; clique no WhatsApp e envie um formulário.',
      ],
      procurar: ['5500000000000', 'Nome da Marca', 'seudominio'],
      conferirExtra: 'Abra o site e confira que não há erro no console.',
      codigoTitulo: 'CONFIGURAÇÃO DE CADA BLOCO (objetos no começo de cada <script>)',
    },
    frameworks: { react: BLOCOS_CONFIG, tailwind: BLOCOS_TOKENS },
  },
  {
    client: 'Kit geral',
    badge: 'Kit geral',
    kind: 'modelo',
    id: 'modelo-checklist-entrega',
    name: 'Checklist de Entrega',
    category: 'modelos',
    categoryLabel: 'Modelos Prontos',
    description:
      'Prompt que faz a IA conferir o site inteiro antes de publicar: celular e telas, textos e links, formulários, SEO e compartilhamento, velocidade, acessibilidade, rastreamento e publicação. Ela corrige o que dá para corrigir sem mexer no visual aprovado e entrega um relatório com o que está OK, o que foi corrigido e o que depende de você.',
    tags: ['checklist', 'entrega', 'publicar', 'revisão', 'seo', 'lighthouse', 'velocidade', 'acessibilidade', 'qualidade', 'modelo'],
    resumo:
      'A IA confere o site antes de ir para o ar, corrige o que for seguro e devolve um relatório do que está OK, do que corrigiu e do que precisa de você.',
    telas: [{ nome: 'Checklist', preview: 'kit-checklist' }],
    inclui: CHECKLIST.map((g) => g.grupo),
    defaultSection: '',
    inputLabel: 'Site para conferir',
    inputPlaceholder: 'Ex: clinicasorriso.com.br',
    inputHint: 'Endereço do site ou nome do projeto. Vazio = a IA confere o projeto que está aberto.',
    tabLabels: { react: 'Checklist', tailwind: 'Modelo do relatório' },
    previewType: 'kit-checklist',
    tech: ['Lighthouse', 'Meta Pixel Helper', 'GA4 DebugView', 'Qualquer stack'],
    checklist: CHECKLIST,
    prompt: {
      campo: 'SITE',
      campoVazio: 'deste projeto (o que está aberto agora)',
      relatorio: RELATORIO,
    },
    frameworks: { react: checklistTexto(), tailwind: RELATORIO },
  },
];
