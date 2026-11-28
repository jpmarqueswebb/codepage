// GERADO a partir dos index.html dos modelos (public/modelos/pagina-de-*.zip). Não editar à mão:
// o código mostrado aqui é o mesmo que vai no .zip.
export const modelosPaginas = [
  {
    "client": "Viviane Rocha",
    "badge": "Vivi",
    "kind": "modelo",
    "category": "modelos",
    "categoryLabel": "Modelos Prontos",
    "defaultSection": "",
    "id": "modelo-pagina-links",
    "name": "Página de Links",
    "description": "Página de links para a bio do Instagram: foto com mancha líquida e selo de texto girando (acelera perto do mouse), palavras do nicho correndo no fundo, onda animada e 5 cards que empilham na rolagem e inclinam em 3D. Cada card tem uma telinha animada em loop: painel do programa, formulário de aplicação preenchido por um cursor, teste/quiz com cartão de respostas, prints de depoimento e conversa de WhatsApp com áudio. Fundo de pontos que fogem do mouse.",
    "resumo": "Página de links para a bio do Instagram, pronta para replicar. Mantém 100% da estrutura e das animações: mudam cores, fonte, foto, nome, textos e links do cliente.",
    "tags": [
      "links",
      "bio",
      "instagram",
      "linktree",
      "whatsapp",
      "cards",
      "html",
      "modelo"
    ],
    "telas": [
      {
        "nome": "Página de links",
        "preview": "modelo-pagina-links"
      }
    ],
    "inclui": [
      "Foto com selo girando",
      "Palavras no fundo",
      "Cards empilhados",
      "Tilt 3D",
      "5 telinhas animadas",
      "Conversa de WhatsApp",
      "Fundo de pontos"
    ],
    "inputLabel": "Nome do cliente",
    "inputPlaceholder": "Ex: Dra. Ana Souza",
    "download": "/modelos/pagina-de-links.zip",
    "tabLabels": {
      "react": "Cores e fonte (:root)",
      "tailwind": "Textos das animações (CONFIG)"
    },
    "previewType": "modelo-pagina-links",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript puro",
      "Arquivo único",
      "Sem dependências"
    ],
    "prompt": {
      "campo": "NOME DO CLIENTE",
      "campoVazio": "o nome do cliente deste projeto (pergunte se não souber)",
      "resumoTroca": "Só mudam cores, fonte, foto, nome, textos e links do cliente.",
      "muda": [
        "CORES: use a paleta do projeto. Troque só os tokens do bloco :root no começo do <style> do index.html: --brand, --brand-2 e --deep = cor principal, um tom acima e um tom bem escuro; --mint, --mint-soft e --mint-line = cor secundária, versão clarinha e borda; --accent e --accent-soft = cor de destaque e versão clara; --cream, --ink e --muted = fundo dos cards, texto e texto apagado. Os nomes \"mint\" e \"accent\" são só herança do modelo. Nada mais tem cor da marca escrita fixa (os SVGs, o canvas de pontos e os confetes leem esses tokens): não escreva cor nova em nenhum outro lugar.",
        "FONTE: use a fonte do projeto. Troque o @font-face (e o arquivo em fonts/) ou carregue do Google Fonts, e ajuste o font-family do body.",
        "NOME E TOPO: {valor} vai no <title>, nas metas og:, no h1 .name (primeiro nome no 1º <span>, sobrenome no <em>), no alt da foto e no data-nome-whats. Troque também .role (profissão), .bio (2 frases) e o texto que gira em volta da foto (textPath, 3 partes separadas por ✦).",
        "FOTO: troque imagens/foto.jpg pela foto do cliente (quadrada, 800 × 800) e imagens/icone.png pelo ícone da marca.",
        "CARDS: os 5 blocos <a class=\"card\"> (comentários CARD 1 a 5) = oferta principal, formulário de aplicação, teste/material gratuito, depoimentos e WhatsApp. Troque título (a palavra em destaque fica no <em>), texto, botão e link de cada um. Pergunte quais links o cliente tem: card sem link pode ser apagado inteiro.",
        "TELINHAS: troque os textos fixos dentro de cada .card__media (nome do programa, etapas, opções do formulário) para o assunto do cliente.",
        "TEXTOS DAS ANIMAÇÕES: no objeto CONFIG do começo do <script>, troque apelido, nomeWhats, palavrasFundo (palavras do nicho do cliente), a conversa do WhatsApp e as respostas digitadas.",
        "WHATSAPP, DOMÍNIO E RODAPÉ: número em https://wa.me/55DDDNUMERO, seudominio.com.br nas metas og: e © Nome da Marca no rodapé."
      ],
      "naoMuda": [
        "O layout, os espaçamentos, os raios, as sombras, as animações, os tempos e as interações. Não melhore, não simplifique e não reorganize nada.",
        "Os efeitos: selo girando e mancha que segue o mouse, palavras correndo, onda, cards empilhando e escurecendo na rolagem, tilt 3D com profundidade, reflexo de vidro, cada telinha com o seu roteiro (painel enchendo e batendo a meta, cursor preenchendo as 3 etapas e confete, teste respondido, prints trocando, conversa com digitando/áudio/notificação), fundo de pontos e brilho que seguem o mouse.",
        "As telinhas só rodam quando estão na tela e param quando saem."
      ],
      "integrar": [
        "Mantenha como página independente: um index.html com as pastas fonts/ e imagens/, publicada em /links/ (cPanel, Vercel, Netlify ou subpasta do WordPress, fora do Elementor).",
        "Confira no celular (nada pode rolar para o lado) e com prefers-reduced-motion ligado (a página fica parada e legível)."
      ],
      "procurar": [
        "Nome Sobrenome",
        "Nome da Marca",
        "seudominio",
        "Apelido",
        "5500000000000",
        "Nome do programa"
      ],
      "conferirExtra": "Procure no index.html.",
      "codigoTitulo": "CORES E FONTE (:root do index.html do modelo)"
    },
    "frameworks": {
      "react": "@font-face {\n  font-family: \"Inter\";\n  src: url(\"fonts/InterVariable.woff2\") format(\"woff2-variations\"), url(\"fonts/InterVariable.woff2\") format(\"woff2\");\n  font-weight: 100 900; font-display: swap;\n}\n/* =====================================================================\n   CORES E FONTE DO CLIENTE: troque só aqui (a página inteira lê estes tokens).\n   --brand / --brand-2 / --deep  cor principal, um tom acima e um tom bem escuro (fundo do topo e dos cards)\n   --mint / --mint-soft / --mint-line  cor secundária, versão clarinha e cor de borda\n   --accent / --accent-soft  cor de destaque (palavras em destaque, botão no hover) e versão clara\n   --cream  fundo creme dos cards | --ink  texto | --muted  texto apagado\n   (os nomes \"mint\" e \"accent\" vêm do modelo original; valem para qualquer cor)\n   FONTE: troque o arquivo em fonts/ e o @font-face acima (ou use Google Fonts) e o font-family do body.\n   ===================================================================== */\n:root {\n  --brand: #01332f; --brand-2: #0b4740; --deep: #00241f; --mint: #3bb677; --mint-soft: #f0f7f6; --mint-line: #c8ddd9;\n  --accent: #ff810a; --accent-soft: #ffe2c4; --cream: #faf9f6; --ink: #111; --muted: #5e5e5e;\n  --ease: cubic-bezier(.22, 1, .36, 1);\n}",
      "tailwind": "// =====================================================================\n// TEXTOS DAS ANIMAÇÕES: troque aqui pelos do cliente.\n// =====================================================================\nvar CONFIG = {\n  apelido: 'Apelido',                 // como o cliente assina as mensagens (\"Ana\", \"Dra. Ana\"...)\n  nomeWhats: 'Nome Sobrenome',        // nome que aparece no WhatsApp e na notificação\n  // palavras que correm no fundo do topo (nicho, resultados, lugares, marcas atendidas...)\n  palavrasFundo: ['Resultados', 'Método', 'Confiança', 'Estratégia', 'Acompanhamento', 'Clareza', 'Foco', 'Evolução', 'Disciplina', 'Propósito', 'Constância', 'Conquista', 'Excelência'],\n  // pessoas fictícias que \"usam\" os mockups (primeiro nome, nome completo)\n  clientes: [['Ana', 'Ana Paula'], ['Juliana', 'Juliana Lima'], ['Camila', 'Camila Souza'], ['Beatriz', 'Beatriz Alves']],\n  whatsPrimeira: 'Oi, {apelido}! Aqui é a {nome}. Quero saber mais sobre o programa 👋',\n  whatsBoasVindas: 'Oi, {nome}! Que bom te ver por aqui 💚',\n  whatsPergunta: 'Me conta: qual é o seu objetivo hoje?',\n  whatsResposta: 'Quero começar ainda este mês! 🙏',\n  aplicacaoTelefone: '(11) 98765-4321',\n  aplicacaoMotivo: 'Quero ver resultado de verdade este ano! 🎯',\n  painelMensagem: 'Semana incrível, {nome}! Segue firme.',\n};"
    }
  },
  {
    "client": "Viviane Rocha",
    "badge": "Vivi",
    "kind": "modelo",
    "category": "modelos",
    "categoryLabel": "Modelos Prontos",
    "defaultSection": "",
    "id": "modelo-pagina-obrigado",
    "name": "Página de Obrigado",
    "description": "Página de obrigado depois do cadastro: envelope voando por uma linha tracejada até a caixa de entrada (que ganha um contador), comprovante destacável com picote e carimbo \"Recebido\", título com visto que se desenha em loop, barra de progresso em 10 casas que para em 90% (a última pisca: é o próximo passo) e botão para o grupo do WhatsApp que se enche em casinhas no hover.",
    "resumo": "Página de obrigado pós-cadastro, pronta para replicar. Mantém 100% da estrutura e das animações: mudam cores, fonte, textos e o link do próximo passo.",
    "tags": [
      "obrigado",
      "thank you",
      "cadastro",
      "funil",
      "whatsapp",
      "html",
      "modelo"
    ],
    "telas": [
      {
        "nome": "Página de obrigado",
        "preview": "modelo-pagina-obrigado"
      }
    ],
    "inclui": [
      "Envelope voando",
      "Caixa de entrada com contador",
      "Comprovante com carimbo",
      "Visto em loop",
      "Barra de 90%",
      "Botão para o WhatsApp"
    ],
    "inputLabel": "Nome da marca do cliente",
    "inputPlaceholder": "Ex: Clínica Sorriso",
    "download": "/modelos/pagina-de-obrigado.zip",
    "tabLabels": {
      "react": "Cores e fonte (:root)",
      "tailwind": "Conteúdo (comprovante)"
    },
    "previewType": "modelo-pagina-obrigado",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript puro",
      "Arquivo único",
      "Sem dependências"
    ],
    "prompt": {
      "campo": "MARCA DO CLIENTE",
      "campoVazio": "o nome da marca deste projeto (pergunte se não souber)",
      "resumoTroca": "Só mudam cores, fonte, textos e o link do próximo passo.",
      "muda": [
        "CORES: use a paleta do projeto. Troque só os tokens do bloco :root no começo do <style> do index.html: --brand, --brand-2 e --deep = cor principal, um tom acima e um tom bem escuro; --mint, --mint-soft e --mint-line = cor secundária, versão clarinha e borda; --accent e --accent-soft = cor de destaque e versão clara; --cream, --ink e --muted = fundo dos cards, texto e texto apagado. Os nomes \"mint\" e \"accent\" são só herança do modelo. Nada mais tem cor da marca escrita fixa (o envelope, a caixa de entrada, o visto e o botão leem esses tokens): não escreva cor nova em nenhum outro lugar.",
        "FONTE: use a fonte do projeto. Troque o @font-face (e o arquivo em fonts/) ou carregue do Google Fonts, e ajuste o font-family do body.",
        "MARCA: {valor} vai no <title> e no rodapé (© Nome da Marca). Troque imagens/icone.png pelo ícone da marca.",
        "TEXTOS: dentro de <main class=\"ticket\">, ajuste o texto do que está a caminho (material, aula, e-book, consulta) e a frase do próximo passo. Mantenha o título \"Pronto, seu cadastro foi feito.\" se fizer sentido para o funil.",
        "BOTÃO: link do grupo do WhatsApp (ou do próximo passo do funil) em href=\"https://chat.whatsapp.com/SEU-GRUPO\", e o texto do botão.",
        "CONVERSÃO: se o cliente tiver pixel do Meta, GTM ou Google Ads, coloque o evento no lugar marcado no <head>."
      ],
      "naoMuda": [
        "O layout, os espaçamentos, os raios, as sombras, as animações, os tempos e as interações. Não melhore, não simplifique e não reorganize nada.",
        "Os efeitos: envelope seguindo a curva tracejada (que se adapta à largura da tela), contador que pula na caixa, comprovante entrando com picote, carimbo batendo, visto se desenhando em loop, casas enchendo com o número subindo até 90%, última casa piscando, botão enchendo em casinhas no hover."
      ],
      "integrar": [
        "Mantenha como página independente: um index.html com as pastas fonts/ e imagens/, publicada em /obrigado/ (cPanel, Vercel, Netlify ou subpasta do WordPress, fora do Elementor).",
        "Confira no celular (nada pode rolar para o lado) e com prefers-reduced-motion ligado (a página fica parada e legível)."
      ],
      "procurar": [
        "Nome da Marca",
        "SEU-GRUPO"
      ],
      "conferirExtra": "Procure no index.html.",
      "codigoTitulo": "CORES E FONTE (:root do index.html do modelo)"
    },
    "frameworks": {
      "react": "@font-face {\n  font-family: \"Inter\";\n  src: url(\"fonts/InterVariable.woff2\") format(\"woff2-variations\"), url(\"fonts/InterVariable.woff2\") format(\"woff2\");\n  font-weight: 100 900; font-display: swap;\n}\n/* =====================================================================\n   CORES E FONTE DO CLIENTE: troque só aqui (a página inteira lê estes tokens).\n   --brand / --brand-2 / --deep  cor principal, um tom acima e um tom bem escuro (fundo do topo e dos cards)\n   --mint / --mint-soft / --mint-line  cor secundária, versão clarinha e cor de borda\n   --accent / --accent-soft  cor de destaque (palavras em destaque, botão no hover) e versão clara\n   --cream  fundo creme dos cards | --ink  texto | --muted  texto apagado\n   (os nomes \"mint\" e \"accent\" vêm do modelo original; valem para qualquer cor)\n   FONTE: troque o arquivo em fonts/ e o @font-face acima (ou use Google Fonts) e o font-family do body.\n   ===================================================================== */\n:root {\n  --brand: #01332f; --brand-2: #0b4740; --deep: #00241f; --mint: #3bb677; --mint-soft: #f0f7f6; --mint-line: #c8ddd9;\n  --accent: #ff810a; --accent-soft: #ffe2c4; --cream: #faf9f6; --ink: #111; --muted: #5e5e5e;\n  --ease: cubic-bezier(.22, 1, .36, 1);\n}",
      "tailwind": "<main class=\"ticket\">\n  <span class=\"stamp\" aria-hidden=\"true\">Recebido</span>\n  <h1 style=\"--k:1\">Pronto, seu cadastro foi <span class=\"ok\">feito.<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"12\" /><path pathLength=\"1\" d=\"M6.5 12.5l3.8 3.8 7.2-8\" /></svg></span></h1>\n  <p class=\"txt\" style=\"--k:2\">O material gratuito está a caminho do e-mail que você cadastrou. Confira a caixa de entrada e, se não encontrar, olhe também o spam e a aba Promoções.</p>\n\n  <div class=\"prog\" style=\"--k:3\">\n    <p class=\"prog__lbl\"><span>Cadastro 90% concluído</span><b aria-hidden=\"true\"><span id=\"pct\">90</span>%</b></p>\n    <div class=\"cells\" id=\"cells\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"90\" aria-label=\"Cadastro 90% concluído\">\n      <i style=\"--c:0\"></i><i style=\"--c:1\"></i><i style=\"--c:2\"></i><i style=\"--c:3\"></i><i style=\"--c:4\"></i><i style=\"--c:5\"></i><i style=\"--c:6\"></i><i style=\"--c:7\"></i><i style=\"--c:8\"></i><i style=\"--c:9\"></i>\n    </div>\n  </div>\n\n  <p class=\"next\" style=\"--k:4\">Falta um passo: entre no grupo do WhatsApp para não perder os próximos avisos.</p>\n  <!-- Link do grupo do WhatsApp (ou do próximo passo do funil) -->\n  <a class=\"btn\" style=\"--k:5\" href=\"https://chat.whatsapp.com/SEU-GRUPO\" target=\"_blank\" rel=\"noopener\">Entrar no grupo do WhatsApp <i><svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z\"/></svg></i></a>\n</main>"
    }
  },
  {
    "client": "Viviane Rocha",
    "badge": "Vivi",
    "kind": "modelo",
    "category": "modelos",
    "categoryLabel": "Modelos Prontos",
    "defaultSection": "",
    "id": "modelo-pagina-depoimentos",
    "name": "Página de Depoimentos",
    "description": "Página de depoimentos com o mesmo topo da página de links (foto com mancha líquida e selo girando, palavras do nicho correndo, onda) e um mural de prints em colunas (3 no computador, 2 no tablet, 1 no celular) que encaixa cada print na coluna mais curta, mostra 6 e abre mais de 6 em 6 com degradê e botão \"Ver mais depoimentos\".",
    "resumo": "Mural de prints de depoimento, pronto para replicar. Mantém 100% da estrutura e das animações: mudam cores, fonte, foto, nome, textos e os prints reais do cliente.",
    "tags": [
      "depoimentos",
      "prova social",
      "prints",
      "mural",
      "masonry",
      "html",
      "modelo"
    ],
    "telas": [
      {
        "nome": "Página de depoimentos",
        "preview": "modelo-pagina-depoimentos"
      }
    ],
    "inclui": [
      "Foto com selo girando",
      "Palavras no fundo",
      "Onda animada",
      "Mural em colunas",
      "Ver mais de 6 em 6"
    ],
    "inputLabel": "Nome do cliente",
    "inputPlaceholder": "Ex: Dra. Ana Souza",
    "download": "/modelos/pagina-de-depoimentos.zip",
    "tabLabels": {
      "react": "Cores e fonte (:root)",
      "tailwind": "Topo e mural de prints"
    },
    "previewType": "modelo-pagina-depoimentos",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript puro",
      "Arquivo único",
      "Sem dependências"
    ],
    "prompt": {
      "campo": "NOME DO CLIENTE",
      "campoVazio": "o nome do cliente deste projeto (pergunte se não souber)",
      "resumoTroca": "Só mudam cores, fonte, foto, nome, textos e os prints do cliente.",
      "muda": [
        "CORES: use a paleta do projeto. Troque só os tokens do bloco :root no começo do <style> do index.html: --brand, --brand-2 e --deep = cor principal, um tom acima e um tom bem escuro; --mint, --mint-soft e --mint-line = cor secundária, versão clarinha e borda; --accent e --accent-soft = cor de destaque e versão clara; --cream, --ink e --muted = fundo dos cards, texto e texto apagado. Os nomes \"mint\" e \"accent\" são só herança do modelo. Nada mais tem cor da marca escrita fixa (a mancha da foto, o selo e o botão leem esses tokens): não escreva cor nova em nenhum outro lugar.",
        "FONTE: use a fonte do projeto. Troque o @font-face (e o arquivo em fonts/) ou carregue do Google Fonts, e ajuste o font-family do body.",
        "NOME E TOPO: {valor} vai no <title>, nas metas og:, no h1 .name (primeiro nome no 1º <span>, sobrenome no <em>) e no alt da foto. Troque também .role, .bio e o texto que gira em volta da foto (textPath).",
        "FOTO: troque imagens/foto.jpg pela foto do cliente (quadrada, 800 × 800) e imagens/icone.png pelo ícone da marca.",
        "PRINTS: troque os espaços reservados <figure class=\"depo__item depo__item--vazio\"> pelos prints reais enviados pelo cliente, no formato do comentário acima deles (com width e height reais). Nunca invente depoimento: se não houver prints, peça antes.",
        "PALAVRAS DO FUNDO: PALAVRAS_FUNDO no começo do <script>, com palavras do nicho do cliente.",
        "LINKS E RODAPÉ: link \"Voltar para os links\" (ou apague), seudominio.com.br nas metas og: e © Nome da Marca no rodapé."
      ],
      "naoMuda": [
        "O layout, os espaçamentos, os raios, as sombras, as animações, os tempos e as interações. Não melhore, não simplifique e não reorganize nada.",
        "Os efeitos: selo girando e mancha que segue o mouse, palavras correndo, onda, prints entrando em cascata, mural que reorganiza as colunas ao mudar a largura da tela, degradê e botão \"Ver mais depoimentos\" abrindo de 6 em 6."
      ],
      "integrar": [
        "Mantenha como página independente: um index.html com as pastas fonts/ e imagens/, publicada em /depoimentos/ (cPanel, Vercel, Netlify ou subpasta do WordPress, fora do Elementor).",
        "Confira no celular (nada pode rolar para o lado) e com prefers-reduced-motion ligado (a página fica parada e legível)."
      ],
      "procurar": [
        "Nome Sobrenome",
        "Nome da Marca",
        "seudominio",
        "depo__item--vazio"
      ],
      "conferirExtra": "Procure no index.html (depo__item--vazio só pode sobrar se o cliente ainda não mandou os prints).",
      "codigoTitulo": "CORES E FONTE (:root do index.html do modelo)"
    },
    "frameworks": {
      "react": "@font-face {\n  font-family: \"Inter\";\n  src: url(\"fonts/InterVariable.woff2\") format(\"woff2-variations\"), url(\"fonts/InterVariable.woff2\") format(\"woff2\");\n  font-weight: 100 900; font-display: swap;\n}\n/* =====================================================================\n   CORES E FONTE DO CLIENTE: troque só aqui (a página inteira lê estes tokens).\n   --brand / --brand-2 / --deep  cor principal, um tom acima e um tom bem escuro (fundo do topo e dos cards)\n   --mint / --mint-soft / --mint-line  cor secundária, versão clarinha e cor de borda\n   --accent / --accent-soft  cor de destaque (palavras em destaque, botão no hover) e versão clara\n   --cream  fundo creme dos cards | --ink  texto | --muted  texto apagado\n   (os nomes \"mint\" e \"accent\" vêm do modelo original; valem para qualquer cor)\n   FONTE: troque o arquivo em fonts/ e o @font-face acima (ou use Google Fonts) e o font-family do body.\n   ===================================================================== */\n:root {\n  --brand: #01332f; --brand-2: #0b4740; --deep: #00241f; --mint: #3bb677; --mint-soft: #f0f7f6; --mint-line: #c8ddd9;\n  --accent: #ff810a; --accent-soft: #ffe2c4; --cream: #faf9f6; --ink: #111; --muted: #5e5e5e;\n  --ease: cubic-bezier(.22, 1, .36, 1);\n}",
      "tailwind": "<header class=\"head\">\n  <div class=\"halo\" id=\"halo\">\n    <span class=\"halo__blob\" aria-hidden=\"true\"></span>\n    <div class=\"halo__pic\"><img src=\"imagens/foto.jpg\" width=\"800\" height=\"800\" alt=\"Nome Sobrenome\" /></div>\n    <svg class=\"halo__ring\" viewBox=\"0 0 100 100\" aria-hidden=\"true\">\n      <defs><path id=\"haloPath\" d=\"M50,50 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0\" /></defs>\n      <circle cx=\"50\" cy=\"50\" r=\"40.8\" /><circle cx=\"50\" cy=\"50\" r=\"49.5\" />\n      <g id=\"haloRot\" style=\"transform-origin: 50px 50px\"><text><textPath href=\"#haloPath\" textLength=\"281\" lengthAdjust=\"spacing\">Sua profissão <tspan>✦</tspan> Especialidade <tspan>✦</tspan> Credencial ou título <tspan>✦</tspan></textPath></text></g>\n    </svg>\n  </div>\n  <h1 class=\"name\" aria-label=\"Nome Sobrenome\"><span style=\"animation-delay:.1s\">Nome</span> <span style=\"animation-delay:.22s\"><em>Sobrenome</em></span></h1>\n  <p class=\"role\">Sua profissão</p>\n  <p class=\"bio\">Uma frase curta sobre quem você é e o que você faz. Uma segunda frase com o resultado que você entrega para quem trabalha com você.</p>\n</header>\n\n<!-- PRINTS DE DEPOIMENTO enviados pelo cliente (não inventar nenhum).\n     1. Salve cada print na pasta imagens/ (ex.: imagens/depoimento-01.webp).\n     2. Troque os espaços reservados (<figure class=\"depo__item depo__item--vazio\" ...>) abaixo por um bloco assim, um por print:\n        <figure class=\"depo__item\"><img src=\"imagens/depoimento-01.webp\" width=\"LARGURA\" height=\"ALTURA\" loading=\"lazy\" decoding=\"async\" alt=\"Print de conversa com depoimento de cliente\" /></figure>\n        (LARGURA e ALTURA = tamanho real do arquivo em pixels; ajuste o alt para descrever o print)\n     3. Pode pôr quantos quiser: a página mostra 6 e o botão \"Ver mais depoimentos\" abre de 6 em 6.\n        Os prints se encaixam sozinhos em colunas (3 no computador, 2 no tablet, 1 no celular). -->\n<div class=\"depo__list\" id=\"depoList\">\n  <div class=\"depo__grid\" id=\"depoGrid\">\n    <figure class=\"depo__item depo__item--vazio\" style=\"--ar:1.8\" aria-hidden=\"true\"></figure>\n    <figure class=\"depo__item depo__item--vazio\" style=\"--ar:1.3\" aria-hidden=\"true\"></figure>\n    <figure class=\"depo__item depo__item--vazio\" style=\"--ar:2\" aria-hidden=\"true\"></figure>\n    <figure class=\"depo__item depo__item--vazio\" style=\"--ar:1.5\" aria-hidden=\"true\"></figure>\n    <figure class=\"depo__item depo__item--vazio\" style=\"--ar:1.75\" aria-hidden=\"true\"></figure>\n    <figure class=\"depo__item depo__item--vazio\" style=\"--ar:1.2\" aria-hidden=\"true\"></figure>\n    <figure class=\"depo__item depo__item--vazio\" style=\"--ar:1.9\" aria-hidden=\"true\"></figure>\n    <figure class=\"depo__item depo__item--vazio\" style=\"--ar:1.4\" aria-hidden=\"true\"></figure>\n    <figure class=\"depo__item depo__item--vazio\" style=\"--ar:1.65\" aria-hidden=\"true\"></figure>\n  </div>\n</div>\n\n\n// no <script>:\n// PALAVRAS QUE CORREM NO FUNDO DO TOPO: troque pelas do nicho do cliente (resultados, lugares, marcas atendidas...)\nvar PALAVRAS_FUNDO = ['Resultados', 'Método', 'Confiança', 'Estratégia', 'Acompanhamento', 'Clareza', 'Foco', 'Evolução', 'Disciplina', 'Propósito', 'Constância', 'Conquista', 'Excelência'];"
    }
  }
];
