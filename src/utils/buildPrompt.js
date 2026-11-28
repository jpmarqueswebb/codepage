// Monta a mensagem que vai para a IA. Não impõe cor nenhuma: o efeito sempre
// assume a paleta, as fontes e o estilo do projeto onde for aplicado.
export function buildPrompt({ effect, section, code, format = 'React', extra = '' }) {
  if (effect.kind === 'modelo') return buildModeloPrompt({ effect, autor: section, code, extra });
  const lines = [
    `Chat, adicione este efeito no nosso site, exatamente na seção "${section}":`,
    '',
    `EFEITO: ${effect.name}`,
    `CATEGORIA: ${effect.categoryLabel}`,
    `DESCRIÇÃO VISUAL: ${effect.description}`,
    '',
    'CORES E ESTILO: use a paleta de cores, as fontes e o estilo visual do projeto onde o efeito vai entrar. As cores, fontes e textos do código abaixo são só a referência da página de onde ele saiu: troque todos pelos do projeto, sem exceção. Nenhuma cor do código original deve ficar se não fizer parte da paleta do projeto.',
    '',
    'COMO IMPLEMENTAR:',
    `1. Integre o código na seção "${section}" sem alterar os dados reais que já existem nela.`,
    '2. Mantenha o comportamento do efeito (animação, tempos e interação) igual ao código.',
    '3. Deixe 100% responsivo para mobile e desktop.',
    '4. Respeite prefers-reduced-motion e mantenha o texto legível com as cores do projeto.',
  ];
  if (extra.trim()) lines.push(`5. INSTRUÇÃO EXTRA: ${extra.trim()}`);
  lines.push('', `--- CÓDIGO DO EFEITO (${format}) ---`, code, '');
  return lines.join('\n');
}

// Endereço completo do .zip do modelo (o CodePage serve os arquivos de public/).
export function modeloUrl(effect) {
  const origem = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origem}${effect.download}`;
}

// Modelo completo (ex.: painel do blog): replica 100% e troca só cores, fontes, logo, nome e autor.
function buildModeloPrompt({ effect, autor, code, extra = '' }) {
  const quem = autor.trim();
  const autorTexto = quem ? `"${quem}"` : 'o nome do cliente deste projeto (pergunte se não souber)';
  const lines = [
    `Chat, monte neste projeto o modelo "${effect.name}", replicando 100% da estrutura, das animações, dos efeitos e das funcionalidades. Só mudam cores, fontes, logo, nome do cliente e autor dos posts.`,
    '',
    `MODELO: ${effect.name}`,
    `TECNOLOGIAS: ${(effect.tech || []).join(', ')}`,
    `CÓDIGO COMPLETO (baixe e descompacte): ${modeloUrl(effect)}`,
    `AUTOR DOS POSTS: ${autorTexto}`,
    `O QUE É: ${effect.description}`,
    '',
    'O QUE MUDA (só isto, nada além):',
    '1. CORES: use a paleta do projeto. Em src/app/globals.css, no bloco @theme: --color-red = cor principal da marca (o nome "red" é só herança do modelo), --color-red-deep = versão escura, --color-red-soft = versão clara, --color-ink = texto/escuro, --color-paper, --color-paper-2 e --color-line = fundos e bordas. No mesmo arquivo, troque as 2 cores escritas dentro do SVG do cursor (%23b01e2d e %230f0e0e, com %23 no lugar de #). Não escreva cor fixa em nenhum outro arquivo: o painel inteiro (botões, pílula do menu, cartões 3D, relógio, calendário, fundo animado, nota de SEO, barras) já lê esses tokens.',
    '2. FONTES: use as fontes do projeto. Em src/app/layout.tsx, troque Urbanist (next/font/google) pela fonte do projeto e aponte --font-sans e --font-serif (títulos) no globals.css para ela. Ajuste também o themeColor.',
    `3. NOME E AUTOR: em src/marca.ts, preencha nome, nomeCurto, artigo ("da", "do" ou "de"), dominio, url, tagline e descricao com os dados do cliente, e autor.nome = ${autorTexto} (é quem assina os posts), além de autor.cargo e autor.sobre.`,
    '4. LOGO: troque public/logo.png pelo logo do cliente (versão para fundo claro) e ajuste logo.largura e logo.altura em src/marca.ts.',
    '5. CATEGORIAS DO BLOG: em src/data/blog.ts, troque as categorias de exemplo pelas do cliente. Se não souber quais são, pergunte antes.',
    '6. TEXTOS DO BLOG: em src/marca.ts > blog, troque título, subtítulo, chamada do fim do post, botões e exemplos dos campos para o assunto do cliente.',
    '',
    'O QUE NÃO PODE MUDAR:',
    '- O layout, os espaçamentos, os raios, as sombras, as animações e os tempos: entrada dos blocos, pílula que desliza no menu, botão "Novo post" com brilho, cartões 3D que inclinam com o mouse, relógio, calendário que vira a folha, fundo de tracinhos do login e do painel, gaveta no celular.',
    '- As funcionalidades:',
    '  - login com limite de tentativas e sessão assinada;',
    '  - filtros e busca de posts;',
    '  - editor Tiptap com imagem e vídeo redimensionáveis e alinháveis;',
    '  - redução da imagem antes do envio;',
    '  - checklist "Pronto para publicar?", nota de SEO e prévia do Google;',
    '  - rascunho guardado no navegador;',
    '  - pré-visualização do post, configurações e troca de senha.',
    '- Os textos de interface do painel. Não melhore, não simplifique e não reorganize nada.',
    '',
    'COMO INTEGRAR:',
    '1. Se o projeto já é Next.js, siga a seção "Para colocar dentro do site do cliente" do LEIA-ME.md do modelo (rotas /admin, /admin/login e /media). Se não for Next.js, crie o painel como um app Next.js separado a partir do modelo.',
    '2. Instale as dependências do package.json do modelo (next 16.4.6, @tiptap/*, sanitize-html, sharp, tailwindcss v4).',
    '3. Produção: defina SESSION_SECRET (32 caracteres ou mais) e DATA_DIR (pasta fora do deploy). Crie o primeiro usuário com npm run admin -- add email@cliente.com "Nome".',
    '4. No fim, procure em src/ por "b01e2d", "8e1723", "f0555a", "Nome do Cliente" e "seudominio": não pode sobrar nenhum. Rode npm run build sem erros.',
  ];
  if (extra.trim()) lines.push(`5. INSTRUÇÃO EXTRA: ${extra.trim()}`);
  lines.push('', '--- ARQUIVO DE CONFIGURAÇÃO DA MARCA (src/marca.ts do modelo) ---', code, '');
  return lines.join('\n');
}
