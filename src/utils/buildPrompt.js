// Monta a mensagem que vai para a IA. Não impõe cor nenhuma: o efeito sempre
// assume a paleta, as fontes e o estilo do projeto onde for aplicado.
export function buildPrompt({ effect, section, code, format = 'React', extra = '' }) {
  if (effect.checklist) return buildChecklistPrompt({ effect, site: section, extra });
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

// Modelo completo (painel, página de links, obrigado...): replica 100% e troca só o que é do cliente.
// Cada modelo traz no próprio dado o que muda, o que não pode mudar, como integrar e o que conferir.
function buildModeloPrompt({ effect, autor, code, extra = '' }) {
  const p = effect.prompt || {};
  const valor = autor.trim();
  const valorTexto = valor ? `"${valor}"` : p.campoVazio || 'o do cliente deste projeto (pergunte se não souber)';
  const fill = (s) => s.replace(/\{valor\}/g, valorTexto);
  const lista = (itens) => itens.map((s, i) => `${i + 1}. ${fill(s)}`);
  const lines = [
    `Chat, monte neste projeto o modelo "${effect.name}", replicando 100% da estrutura, das animações, dos efeitos e das funcionalidades. ${p.resumoTroca || 'Só muda o que é do cliente.'}`,
    '',
    `MODELO: ${effect.name}`,
    `TECNOLOGIAS: ${(effect.tech || []).join(', ')}`,
    `CÓDIGO COMPLETO (baixe e descompacte): ${modeloUrl(effect)}`,
    `${p.campo || effect.inputLabel.toUpperCase()}: ${valorTexto}`,
    `O QUE É: ${effect.description}`,
    '',
    'O QUE MUDA (só isto, nada além):',
    ...lista(p.muda || []),
    '',
    'O QUE NÃO PODE MUDAR:',
    ...(p.naoMuda || []).map((s) => `- ${fill(s)}`),
    '',
    'COMO INTEGRAR:',
    ...lista(p.integrar || []),
  ];
  if (p.procurar?.length) lines.push(`${(p.integrar || []).length + 1}. No fim, procure por ${p.procurar.map((s) => `"${s}"`).join(', ')}: não pode sobrar nenhum.${p.conferirExtra ? ` ${p.conferirExtra}` : ''}`);
  if (extra.trim()) lines.push(`INSTRUÇÃO EXTRA: ${extra.trim()}`);
  lines.push('', `--- ${p.codigoTitulo || 'CONFIGURAÇÃO DO MODELO'} ---`, code, '');
  return lines.join('\n');
}

// Checklist de entrega: não tem arquivo, o prompt leva a lista inteira e o formato do relatório.
function buildChecklistPrompt({ effect, site = '', extra = '' }) {
  const p = effect.prompt || {};
  const alvo = site.trim() ? `do site "${site.trim()}"` : p.campoVazio || 'deste projeto';
  const lines = [
    `Chat, faça a checagem de entrega ${alvo} antes de publicar. Confira item por item da lista abaixo, no código e no navegador.`,
    '',
    'COMO FAZER:',
    '1. Para cada item: confira. Se der para corrigir com segurança no código, corrija. Se depender do cliente ou de um acesso que você não tem (IDs, textos para aprovar, domínio), não invente: anote em "Precisa de você".',
    '2. Não mude layout, cores, fontes, textos aprovados nem efeitos. Se um item pedir mudança visual (ex.: contraste baixo), me mostre a opção e pergunte antes.',
    '3. Faça uma correção de cada vez e confira que nada quebrou (build sem erros, sem erro no console).',
    '4. No fim, me entregue o relatório no formato do final desta mensagem.',
  ];
  if (extra.trim()) lines.push(`INSTRUÇÃO EXTRA: ${extra.trim()}`);
  lines.push('', '--- CHECKLIST ---');
  effect.checklist.forEach((g, i) => {
    lines.push('', `${i + 1}. ${g.grupo.toUpperCase()}`);
    g.itens.forEach((t, j) => lines.push(`   ${i + 1}.${j + 1} ${t}`));
  });
  lines.push('', '--- FORMATO DO RELATÓRIO ---', p.relatorio || '', '');
  return lines.join('\n');
}

// Pacote: vários efeitos e modelos num prompt só, na ordem escolhida.
// itens = [{ effect, section }]
export function buildPacotePrompt(itens) {
  const total = itens.length;
  const lista = itens.map(({ effect, section }, i) => {
    const onde = effect.kind === 'modelo' ? '' : ` (seção "${section || effect.defaultSection || 'Hero Principal'}")`;
    return `${i + 1}. ${effect.name}${onde}`;
  });
  const lines = [
    `Chat, aplique neste projeto os ${total} itens abaixo, um de cada vez e nesta ordem. Termine e confira cada item antes de passar para o próximo, sem desfazer o que já foi feito.`,
    '',
    'ITENS DO PACOTE:',
    ...lista,
    '',
    'REGRA GERAL: todos os itens usam a paleta de cores, as fontes e o estilo do projeto. As cores dos códigos abaixo são só referência da página de origem.',
  ];
  itens.forEach(({ effect, section }, i) => {
    const code = effect.frameworks?.react || effect.code || '';
    const sec = section || effect.defaultSection || (effect.kind === 'modelo' ? '' : 'Hero Principal');
    lines.push('', '', `==================== ITEM ${i + 1} DE ${total}: ${effect.name} ====================`, '');
    lines.push(buildPrompt({ effect, section: sec, code }).trimEnd());
  });
  lines.push('', '', `No fim, me diga em uma lista curta o que foi feito em cada um dos ${total} itens.`, '');
  return lines.join('\n');
}
