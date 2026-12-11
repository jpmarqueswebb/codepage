// Efeitos extraídos da página de boas-vindas da mentoria da Viviane Rocha (pasta "viviane-rocha-lp/pagina-boas-vindas")
// Paleta original: verde #01332f (escuro #00241f), menta #3bb677 / #f0f7f6 / #c8ddd9, laranja #ff810a / #ffe2c4, creme #faf9f6, fonte Inter.
const B = { badge: "Vivi", client: "Viviane Rocha" };


export const vivianeBoasVindasEffects = [
  {
    ...B,
    id: "vivi-bv-buffer-play-button",
    name: "Botão de Vídeo Carregando com Seta que Vira Play",
    category: "botoes",
    categoryLabel: "Botões & CTAs",
    description: "No hover o botão age como a barra de um vídeo: um 'buffer' claro corre na frente, a cor cheia vem logo atrás e a seta da bolinha sai pela direita enquanto um ícone de play entra no lugar. Ótimo para CTAs que levam a vídeos ou aulas.",
    tags: ["Hover", "Buffer Fill", "Icon Swap", "Play", "Pill"],
    defaultSection: "Hero / CTA de Vídeo",
    previewType: "vbv-buffer-button",
    tech: ["Tailwind CSS", "React", "CSS Transitions"],
    frameworks: {
      react: `export function BufferPlayButton({ children = 'Começar pelo passo 1', href = '#' }) {
  const ico = 'absolute left-1/2 top-1/2 -ml-[9.5px] -mt-[9.5px] h-[19px] w-[19px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none';
  return (
    <a href={href} className="group relative isolate inline-flex min-h-[62px] max-w-full items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-[#ff810a] py-2.5 pl-8 pr-[74px] text-[1.05rem] font-extrabold text-[#01332f] no-underline transition-colors delay-150 duration-300 hover:text-white focus-visible:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white sm:min-w-[340px]">
      {/* buffer claro na frente */}
      <span aria-hidden className="absolute inset-0 -z-20 origin-left scale-x-0 bg-white/45 transition-transform duration-[450ms] ease-[cubic-bezier(.4,0,.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
      {/* cor cheia atrás */}
      <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[#01332f] transition-transform delay-[120ms] duration-[750ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
      {children}
      <i aria-hidden className="absolute right-2.5 top-1/2 -mt-[22px] h-11 w-11 overflow-hidden rounded-full bg-[#01332f] text-white transition-colors delay-150 duration-300 group-hover:bg-[#ff810a] group-hover:text-[#01332f] group-focus-visible:bg-[#ff810a] group-focus-visible:text-[#01332f]">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={ico + ' group-hover:translate-x-[30px] group-hover:opacity-0 group-focus-visible:translate-x-[30px] group-focus-visible:opacity-0'}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        <svg viewBox="0 0 24 24" fill="currentColor" className={ico + ' -translate-x-[30px] opacity-0 group-hover:translate-x-px group-hover:opacity-100 group-focus-visible:translate-x-px group-focus-visible:opacity-100'}><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
      </i>
    </a>
  );
}`,
      tailwind: `<a href="#" class="group relative isolate inline-flex min-h-[62px] max-w-full items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-[#ff810a] py-2.5 pl-8 pr-[74px] text-[1.05rem] font-extrabold text-[#01332f] transition-colors delay-150 duration-300 hover:text-white focus-visible:text-white sm:min-w-[340px]">
  <span aria-hidden="true" class="absolute inset-0 -z-20 origin-left scale-x-0 bg-white/45 transition-transform duration-[450ms] ease-[cubic-bezier(.4,0,.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"></span>
  <span aria-hidden="true" class="absolute inset-0 -z-10 origin-left scale-x-0 bg-[#01332f] transition-transform delay-[120ms] duration-[750ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"></span>
  Começar pelo passo 1
  <i aria-hidden="true" class="absolute right-2.5 top-1/2 -mt-[22px] h-11 w-11 overflow-hidden rounded-full bg-[#01332f] text-white transition-colors delay-150 duration-300 group-hover:bg-[#ff810a] group-hover:text-[#01332f]">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="absolute left-1/2 top-1/2 -ml-[9.5px] -mt-[9.5px] h-[19px] w-[19px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-[30px] group-hover:opacity-0"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
    <svg viewBox="0 0 24 24" fill="currentColor" class="absolute left-1/2 top-1/2 -ml-[9.5px] -mt-[9.5px] h-[19px] w-[19px] -translate-x-[30px] opacity-0 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-px group-hover:opacity-100"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg>
  </i>
</a>`
    }
  },
  {
    ...B,
    id: "vivi-bv-walking-path",
    name: "Trilha Tracejada Andando no Fundo",
    category: "fundos",
    categoryLabel: "Fundos & Texturas",
    description: "Uma curva longa e sinuosa atravessa o fundo da seção, feita de pontinhos quase transparentes que caminham devagar sem parar. Passa a ideia de jornada ou percurso sem competir com o texto.",
    tags: ["SVG", "Stroke Dasharray", "Loop", "Background", "Journey"],
    defaultSection: "Hero / Fundo de Seção Escura",
    previewType: "vbv-walking-path",
    tech: ["Tailwind CSS", "React", "SVG", "CSS Keyframes"],
    frameworks: {
      react: `export function WalkingPathBackground({ children }) {
  return (
    <section className="relative overflow-hidden bg-[#01332f] px-6 py-24 text-center text-white">
      <style>{'@keyframes bvWalk{to{stroke-dashoffset:-32}}'}</style>
      <svg aria-hidden viewBox="0 0 1440 800" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <path d="M-40 640 C 260 520, 380 760, 640 600 S 1020 260, 1180 360 S 1400 240, 1500 120"
          className="fill-none stroke-white/[.08] motion-reduce:[animation:none]" strokeWidth="2" strokeDasharray="2 14" strokeLinecap="round"
          style={{ animation: 'bvWalk 2.4s linear infinite' }} />
      </svg>
      <div className="relative z-10 mx-auto max-w-3xl">{children || <h1 className="text-4xl font-black tracking-[-.04em]">Agora é só seguir o roteiro.</h1>}</div>
    </section>
  );
}`,
      tailwind: `<style>@keyframes bvWalk{to{stroke-dashoffset:-32}} @media (prefers-reduced-motion:reduce){.bv-walk{animation:none!important}}</style>
<section class="relative overflow-hidden bg-[#01332f] px-6 py-24 text-center text-white">
  <svg aria-hidden="true" viewBox="0 0 1440 800" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 h-full w-full">
    <path class="bv-walk fill-none stroke-white/[.08]" d="M-40 640 C 260 520, 380 760, 640 600 S 1020 260, 1180 360 S 1400 240, 1500 120" stroke-width="2" stroke-dasharray="2 14" stroke-linecap="round" style="animation:bvWalk 2.4s linear infinite"/>
  </svg>
  <div class="relative z-10 mx-auto max-w-3xl">
    <h1 class="text-4xl font-black tracking-[-.04em]">Agora é só seguir o roteiro.</h1>
  </div>
</section>`
    }
  },
  {
    ...B,
    id: "vivi-bv-trail-underline",
    name: "Palavra com Trilha Desenhada e Ponto Viajante",
    category: "textos",
    categoryLabel: "Títulos & Textos",
    description: "Embaixo da palavra-chave do título uma linha ondulada se desenha da esquerda para a direita, com um pontinho branco correndo na ponta da linha. A trilha fica um tempo, se apaga pela frente e recomeça, em loop.",
    tags: ["SVG", "Offset Path", "Stroke Draw", "Loop", "Highlight"],
    defaultSection: "H1 do Hero",
    previewType: "vbv-trail-underline",
    tech: ["Tailwind CSS", "React", "SVG", "CSS offset-path"],
    frameworks: {
      react: `const KF = '@keyframes bvTrail{0%{stroke-dashoffset:1}40%,78%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}' +
  '@keyframes bvTrailDot{0%{offset-distance:0%;opacity:0}6%{opacity:1}40%,78%{offset-distance:100%;opacity:1}100%{offset-distance:100%;opacity:0}}';

export function TrailWord({ children = 'roteiro' }) {
  return (
    <span className="relative whitespace-nowrap text-[#ff810a]">
      <style>{KF}</style>
      {children}
      <svg aria-hidden viewBox="0 0 100 14" preserveAspectRatio="none" className="absolute -bottom-[.32em] -left-[2%] h-[.5em] w-[104%] overflow-visible">
        <path pathLength="1" d="M2 10 C 30 2, 60 16, 98 6" className="fill-none stroke-[#ff810a] motion-reduce:![animation:none] motion-reduce:[stroke-dashoffset:0]" strokeWidth="3" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1"
          style={{ animation: 'bvTrail 3.8s cubic-bezier(.22,1,.36,1) infinite' }} />
        <circle r="3" className="fill-white motion-reduce:hidden" style={{ offsetPath: 'path("M2 10 C 30 2, 60 16, 98 6")', animation: 'bvTrailDot 3.8s cubic-bezier(.22,1,.36,1) infinite' }} />
      </svg>
    </span>
  );
}

// Uso: <h1>Agora é só seguir o <TrailWord>roteiro</TrailWord>.</h1>`,
      tailwind: `<style>
  @keyframes bvTrail{0%{stroke-dashoffset:1}40%,78%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
  @keyframes bvTrailDot{0%{offset-distance:0%;opacity:0}6%{opacity:1}40%,78%{offset-distance:100%;opacity:1}100%{offset-distance:100%;opacity:0}}
  .bv-trail path{animation:bvTrail 3.8s cubic-bezier(.22,1,.36,1) infinite}
  .bv-trail circle{offset-path:path("M2 10 C 30 2, 60 16, 98 6");animation:bvTrailDot 3.8s cubic-bezier(.22,1,.36,1) infinite}
  @media (prefers-reduced-motion:reduce){.bv-trail path{animation:none;stroke-dashoffset:0}.bv-trail circle{display:none}}
</style>
<h1 class="text-4xl font-black tracking-[-.04em] text-white">Agora é só seguir o
  <span class="bv-trail relative whitespace-nowrap text-[#ff810a]">roteiro<svg aria-hidden="true" viewBox="0 0 100 14" preserveAspectRatio="none" class="absolute -bottom-[.32em] -left-[2%] h-[.5em] w-[104%] overflow-visible"><path pathLength="1" d="M2 10 C 30 2, 60 16, 98 6" fill="none" stroke="#ff810a" stroke-width="3" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/><circle r="3" fill="#fff"/></svg></span>.
</h1>`
    }
  },
  {
    ...B,
    id: "vivi-bv-player-scrub-word",
    name: "Palavra com Barra de Progresso de Player",
    category: "textos",
    categoryLabel: "Títulos & Textos",
    description: "Embaixo de uma palavra do título aparece a barra de progresso de um player de vídeo: a parte laranja vai enchendo e a bolinha (o 'knob') corre junto até o fim, e então recomeça. Combina com seções de aulas e vídeos.",
    tags: ["Loop", "Progress Bar", "Video", "Underline", "CSS Keyframes"],
    defaultSection: "H2 da Seção de Vídeos",
    previewType: "vbv-player-scrub",
    tech: ["Tailwind CSS", "React", "CSS Keyframes"],
    frameworks: {
      react: `const KF = '@keyframes bvScrub{0%{transform:scaleX(0)}88%,100%{transform:scaleX(1)}}@keyframes bvKnob{0%{left:0}88%,100%{left:100%}}';

export function ScrubWord({ children = '7 vídeos' }) {
  return (
    <span className="relative whitespace-nowrap">
      <style>{KF}</style>
      {children}
      <span aria-hidden className="absolute inset-x-0 -bottom-[.12em] h-[.12em] rounded-full bg-[#c8ddd9]" />
      <span aria-hidden className="absolute inset-x-0 -bottom-[.12em] h-[.12em] origin-left rounded-full bg-[#ff810a] motion-reduce:![animation:none]" style={{ animation: 'bvScrub 4.2s linear infinite' }} />
      <i aria-hidden className="absolute -bottom-[.2em] -ml-[.14em] h-[.28em] w-[.28em] rounded-full bg-[#01332f] motion-reduce:hidden" style={{ animation: 'bvKnob 4.2s linear infinite' }} />
    </span>
  );
}

// Uso: <h2>Passo 1: conheça o método em <ScrubWord>7 vídeos</ScrubWord></h2>`,
      tailwind: `<style>
  @keyframes bvScrub{0%{transform:scaleX(0)}88%,100%{transform:scaleX(1)}}
  @keyframes bvKnob{0%{left:0}88%,100%{left:100%}}
  @media (prefers-reduced-motion:reduce){.bv-scrub *{animation:none!important}.bv-scrub i{display:none}}
</style>
<h2 class="text-3xl font-black tracking-[-.035em] text-[#01332f]">Passo 1: conheça o método em
  <span class="bv-scrub relative whitespace-nowrap">7 vídeos<span aria-hidden="true" class="absolute inset-x-0 -bottom-[.12em] h-[.12em] rounded-full bg-[#c8ddd9]"></span><span aria-hidden="true" class="absolute inset-x-0 -bottom-[.12em] h-[.12em] origin-left rounded-full bg-[#ff810a]" style="animation:bvScrub 4.2s linear infinite"></span><i aria-hidden="true" class="absolute -bottom-[.2em] -ml-[.14em] h-[.28em] w-[.28em] rounded-full bg-[#01332f]" style="animation:bvKnob 4.2s linear infinite"></i></span>
</h2>`
    }
  },
  {
    ...B,
    id: "vivi-bv-pinned-video-rail",
    name: "Trilho de Vídeos Travado com Número Gigante",
    category: "midia",
    categoryLabel: "Fotos, Vídeos & Mockups",
    description: "No computador a seção trava na tela e a rolagem da página passa os cards de lado. O card do centro fica maior e opaco, os vizinhos encolhem e esmaecem, um número gigante vazado ao fundo troca para o card da vez e uma barra embaixo mostra o progresso. No celular vira carrossel de arrastar com snap.",
    tags: ["Sticky", "Scroll Linked", "Horizontal Scroll", "Scale by Distance", "Carousel"],
    defaultSection: "Vídeos / Aulas / Módulos",
    previewType: "vbv-pinned-rail",
    tech: ["Tailwind CSS", "React", "Scroll Events", "position: sticky"],
    frameworks: {
      react: `import { useEffect, useRef, useState } from 'react';

const ITEMS = [
  { title: 'Seja bem-vindo ao método', thumb: '/imagens/video-1.jpg' },
  { title: 'Faça seu cadastro e comece', thumb: '/imagens/video-2.jpg' },
  { title: 'Rotina diária de estudos', thumb: '/imagens/video-3.jpg' },
  { title: 'Planejamento semanal', thumb: '/imagens/video-4.jpg' },
  { title: 'Estude por questões', thumb: '/imagens/video-5.jpg' },
];
const pad = (n) => (n < 10 ? '0' : '') + n;

export function PinnedVideoRail({ items = ITEMS }) {
  const stage = useRef(null), track = useRef(null), cards = useRef([]);
  const [pinned, setPinned] = useState(false), [cur, setCur] = useState(0), [p, setP] = useState(0);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isPin = false, dist = 0, centers = [], raf = 0;
    const tr = track.current, st = stage.current;
    function update() {
      raf = 0;
      let shift, prog;
      if (isPin) {
        prog = dist ? Math.min(1, Math.max(0, -st.getBoundingClientRect().top / dist)) : 0;
        shift = prog * dist; tr.style.transform = 'translate3d(' + (-shift).toFixed(1) + 'px,0,0)';
      } else { shift = tr.scrollLeft; prog = dist ? Math.min(1, shift / dist) : 0; }
      const mid = tr.clientWidth / 2; let best = 0, bestK = -1;
      cards.current.forEach((el, i) => {
        const k = Math.round(Math.max(0, 1 - Math.abs(centers[i] - shift - mid) / (tr.clientWidth * .55)) * 100) / 100;
        el.style.setProperty('--k', k); if (k > bestK) { bestK = k; best = i; }
      });
      setP(prog); setCur(best);
    }
    function setup() {
      isPin = innerWidth > 1000 && innerHeight >= 620 && !reduce; setPinned(isPin);
      tr.style.transform = '';
      const side = Math.max(16, Math.round((tr.clientWidth - cards.current[0].offsetWidth) / 2));
      tr.style.paddingLeft = tr.style.paddingRight = side + 'px';
      centers = cards.current.map((el) => el.offsetLeft + el.offsetWidth / 2);
      dist = Math.max(0, centers[centers.length - 1] - centers[0]);
      st.style.height = isPin ? innerHeight + dist + 'px' : '';
      update();
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onWin = () => { if (isPin) onScroll(); }, onTrack = () => { if (!isPin) onScroll(); };
    let rt; const onResize = () => { clearTimeout(rt); rt = setTimeout(setup, 150); };
    setup();
    addEventListener('scroll', onWin, { passive: true }); tr.addEventListener('scroll', onTrack, { passive: true }); addEventListener('resize', onResize);
    return () => { removeEventListener('scroll', onWin); tr.removeEventListener('scroll', onTrack); removeEventListener('resize', onResize); cancelAnimationFrame(raf); };
  }, [items.length]);

  return (
    <section className="relative bg-[#faf9f6]">
      <style>{'@keyframes bvBigIn{from{opacity:0;transform:translateY(18%)}}'}</style>
      <div ref={stage}>
        <div className={'relative overflow-hidden ' + (pinned ? 'sticky top-0 flex h-[100svh] flex-col justify-center' : 'py-24')}>
          <span key={cur} aria-hidden className="pointer-events-none absolute bottom-[4%] right-[3vw] z-0 text-[clamp(11rem,24vw,22rem)] font-black leading-[.78] tracking-[-.07em] text-transparent [-webkit-text-stroke:2px_rgba(1,51,47,.1)] tabular-nums motion-safe:animate-[bvBigIn_.6s_cubic-bezier(.22,1,.36,1)]">{pad(cur + 1)}</span>
          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-3xl font-black tracking-[-.035em] text-[#01332f]">Conheça o método em {items.length} vídeos</h2>
          </div>
          <div ref={track} className={'relative z-10 mt-9 flex gap-6 py-2.5 will-change-transform ' + (pinned ? '' : 'snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]')}>
            {items.map((it, i) => (
              <article key={i} ref={(el) => (cards.current[i] = el)}
                className="flex w-[min(620px,46vw,calc((100svh-410px)*1.62))] flex-none snap-center flex-col rounded-[22px] border-[1.5px] border-[#e6e2da] bg-white p-2.5 pb-4 transition-colors hover:border-[#01332f] max-lg:w-[min(540px,72vw)] max-sm:w-[calc(100vw-52px)]"
                style={{ transform: 'scale(calc(.88 + var(--k, 1) * .12))', opacity: 'calc(.5 + var(--k, 1) * .5)' }}>
                <div className="relative aspect-video overflow-hidden rounded-[14px] bg-[#00241f]">
                  <img src={it.thumb} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute left-2.5 top-2.5 rounded-lg bg-[#01332f]/90 px-2 py-1 text-xs font-black tracking-wider text-white">{pad(i + 1)}</span>
                </div>
                <h3 className="px-1.5 pt-3.5 text-[1.05rem] font-extrabold leading-snug text-[#01332f]">{it.title}</h3>
              </article>
            ))}
          </div>
          <div className="relative z-10 mx-auto mt-5 flex w-full max-w-[1112px] items-center gap-5 px-6">
            <span className="flex-none text-sm font-extrabold text-[#5e5e5e]">{pinned ? 'Role para passar os vídeos' : 'Arraste para o lado'}</span>
            <span className="h-1 flex-1 overflow-hidden rounded bg-[#e6e2da]"><i className="block h-full origin-left rounded bg-[#ff810a]" style={{ transform: 'scaleX(' + p.toFixed(3) + ')' }} /></span>
          </div>
        </div>
      </div>
    </section>
  );
}`,
      tailwind: `<section class="relative bg-[#faf9f6]" id="bvRail">
  <style>@keyframes bvBigIn{from{opacity:0;transform:translateY(18%)}} .bv-big.is-swap{animation:bvBigIn .6s cubic-bezier(.22,1,.36,1)} .bv-pin .bv-pinbox{position:sticky;top:0;height:100vh;height:100svh;display:flex;flex-direction:column;justify-content:center;padding:0} .bv-rail:not(.bv-pin) .bv-track{overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none} .bv-card{transform:scale(calc(.88 + var(--k,1) * .12));opacity:calc(.5 + var(--k,1) * .5)}</style>
  <div class="bv-stage">
    <div class="bv-pinbox relative overflow-hidden py-24">
      <span class="bv-big pointer-events-none absolute bottom-[4%] right-[3vw] z-0 text-[clamp(11rem,24vw,22rem)] font-black leading-[.78] tracking-[-.07em] text-transparent [-webkit-text-stroke:2px_rgba(1,51,47,.1)] tabular-nums" aria-hidden="true">01</span>
      <div class="relative z-10 mx-auto max-w-3xl px-6 text-center"><h2 class="text-3xl font-black tracking-[-.035em] text-[#01332f]">Conheça o método em 5 vídeos</h2></div>
      <div class="bv-track relative z-10 mt-9 flex gap-6 py-2.5 will-change-transform">
        <!-- repita o card para cada vídeo -->
        <article class="bv-card flex w-[min(620px,46vw,calc((100svh-410px)*1.62))] flex-none snap-center flex-col rounded-[22px] border-[1.5px] border-[#e6e2da] bg-white p-2.5 pb-4 max-lg:w-[min(540px,72vw)] max-sm:w-[calc(100vw-52px)]">
          <div class="relative aspect-video overflow-hidden rounded-[14px] bg-[#00241f]"><img src="/imagens/video-1.jpg" alt="" class="absolute inset-0 h-full w-full object-cover"><span class="absolute left-2.5 top-2.5 rounded-lg bg-[#01332f]/90 px-2 py-1 text-xs font-black text-white">01</span></div>
          <h3 class="px-1.5 pt-3.5 text-[1.05rem] font-extrabold text-[#01332f]">Seja bem-vindo ao método</h3>
        </article>
        <article class="bv-card flex w-[min(620px,46vw,calc((100svh-410px)*1.62))] flex-none snap-center flex-col rounded-[22px] border-[1.5px] border-[#e6e2da] bg-white p-2.5 pb-4 max-lg:w-[min(540px,72vw)] max-sm:w-[calc(100vw-52px)]">
          <div class="relative aspect-video overflow-hidden rounded-[14px] bg-[#00241f]"><img src="/imagens/video-2.jpg" alt="" class="absolute inset-0 h-full w-full object-cover"><span class="absolute left-2.5 top-2.5 rounded-lg bg-[#01332f]/90 px-2 py-1 text-xs font-black text-white">02</span></div>
          <h3 class="px-1.5 pt-3.5 text-[1.05rem] font-extrabold text-[#01332f]">Faça seu cadastro e comece</h3>
        </article>
        <article class="bv-card flex w-[min(620px,46vw,calc((100svh-410px)*1.62))] flex-none snap-center flex-col rounded-[22px] border-[1.5px] border-[#e6e2da] bg-white p-2.5 pb-4 max-lg:w-[min(540px,72vw)] max-sm:w-[calc(100vw-52px)]">
          <div class="relative aspect-video overflow-hidden rounded-[14px] bg-[#00241f]"><img src="/imagens/video-3.jpg" alt="" class="absolute inset-0 h-full w-full object-cover"><span class="absolute left-2.5 top-2.5 rounded-lg bg-[#01332f]/90 px-2 py-1 text-xs font-black text-white">03</span></div>
          <h3 class="px-1.5 pt-3.5 text-[1.05rem] font-extrabold text-[#01332f]">Rotina diária de estudos</h3>
        </article>
      </div>
      <div class="relative z-10 mx-auto mt-5 flex w-full max-w-[1112px] items-center gap-5 px-6">
        <span class="flex-none text-sm font-extrabold text-[#5e5e5e]">Role para passar os vídeos</span>
        <span class="h-1 flex-1 overflow-hidden rounded bg-[#e6e2da]"><i class="bv-fill block h-full origin-left rounded bg-[#ff810a]" style="transform:scaleX(0)"></i></span>
      </div>
    </div>
  </div>
</section>
<script>
(function () {
  var sec = document.getElementById('bvRail'), stage = sec.querySelector('.bv-stage'), track = sec.querySelector('.bv-track'),
      cards = [].slice.call(sec.querySelectorAll('.bv-card')), big = sec.querySelector('.bv-big'), fill = sec.querySelector('.bv-fill');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, pinned = false, dist = 0, centers = [], cur = -1, ticking = false;
  sec.classList.add('bv-rail');
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function setup() {
    pinned = innerWidth > 1000 && innerHeight >= 620 && !reduce;
    sec.classList.toggle('bv-pin', pinned); track.style.transform = '';
    var side = Math.max(16, Math.round((track.clientWidth - cards[0].offsetWidth) / 2));
    track.style.paddingLeft = track.style.paddingRight = side + 'px';
    centers = cards.map(function (el) { return el.offsetLeft + el.offsetWidth / 2; });
    dist = Math.max(0, centers[centers.length - 1] - centers[0]);
    stage.style.height = pinned ? (innerHeight + dist) + 'px' : '';
    update();
  }
  function update() {
    ticking = false;
    var p, shift;
    if (pinned) { p = dist ? Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / dist)) : 0; shift = p * dist; track.style.transform = 'translate3d(' + (-shift).toFixed(1) + 'px,0,0)'; }
    else { shift = track.scrollLeft; p = dist ? Math.min(1, shift / dist) : 0; }
    var mid = track.clientWidth / 2, best = 0, bestK = -1;
    cards.forEach(function (el, i) {
      var k = Math.round(Math.max(0, 1 - Math.abs(centers[i] - shift - mid) / (track.clientWidth * .55)) * 100) / 100;
      el.style.setProperty('--k', k); if (k > bestK) { bestK = k; best = i; }
    });
    fill.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    if (best !== cur) { cur = best; big.textContent = pad(cur + 1); if (!reduce) { big.classList.remove('is-swap'); void big.offsetWidth; big.classList.add('is-swap'); } }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  addEventListener('scroll', function () { if (pinned) onScroll(); }, { passive: true });
  track.addEventListener('scroll', function () { if (!pinned) onScroll(); }, { passive: true });
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(setup, 150); });
  setup(); addEventListener('load', setup);
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-bv-lazy-video-seen",
    name: "Cards de Vídeo com Capa Leve e Contador de Vistos",
    category: "midia",
    categoryLabel: "Fotos, Vídeos & Mockups",
    description: "Cada card mostra só a capa do YouTube com um botão de play que solta uma onda em loop; o player só carrega no clique (página leve) e apenas um vídeo toca por vez. Ao assistir, o card ganha o selo verde 'Visto' e uma fileira de quadradinhos marca quantos já foram vistos, salvo no navegador da pessoa.",
    tags: ["YouTube Lazy", "localStorage", "Progress", "Pulse Ring", "Checklist"],
    defaultSection: "Aulas / Vídeos de Boas-vindas",
    previewType: "vbv-lazy-video",
    tech: ["Tailwind CSS", "React", "YouTube Embed", "localStorage"],
    frameworks: {
      react: `import { useEffect, useState } from 'react';

const VIDEOS = [
  { id: '0Ys4UE0C53A', title: 'Seja bem-vindo ao método' },
  { id: 'j6AEhURrqyg', title: 'Faça seu cadastro e comece' },
  { id: 'vnDHZp12_Dw', title: 'Rotina diária de estudos' },
];
const KEY = 'videos-vistos';
const pad = (n) => (n < 10 ? '0' : '') + n;

export function LazyVideoCards({ videos = VIDEOS }) {
  const [seen, setSeen] = useState([]), [playing, setPlaying] = useState(null);
  useEffect(() => { try { setSeen(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) {} }, []);
  function play(id) {
    setPlaying(id);
    setSeen((s) => { if (s.includes(id)) return s; const n = [...s, id]; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch (e) {} return n; });
  }
  const n = videos.filter((v) => seen.includes(v.id)).length;
  return (
    <div className="mx-auto max-w-5xl px-6">
      <style>{'@keyframes bvRing{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.35);opacity:0}}'}</style>
      <div className="grid gap-6 md:grid-cols-3">
        {videos.map((v, i) => {
          const isOn = playing === v.id, isSeen = seen.includes(v.id);
          return (
            <article key={v.id} className="rounded-[22px] border-[1.5px] border-[#e6e2da] bg-white p-2.5 pb-4 transition-colors hover:border-[#01332f]">
              <div className="relative aspect-video overflow-hidden rounded-[14px] bg-[#00241f]">
                {isOn ? (
                  <iframe className="absolute inset-0 h-full w-full border-0" src={'https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0&playsinline=1'} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                ) : (
                  <button type="button" onClick={() => play(v.id)} aria-label={'Assistir: ' + v.title} className="group absolute inset-0 h-full w-full cursor-pointer">
                    <img src={'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-1/2 top-1/2 -ml-[35px] -mt-[35px] grid h-[70px] w-[70px] place-items-center rounded-full bg-[#ff810a] text-[#01332f] transition-transform duration-300 group-hover:scale-110">
                      {i === n && <span aria-hidden className="absolute -inset-2.5 rounded-full border-2 border-[#ff810a] motion-safe:animate-[bvRing_2.4s_cubic-bezier(.22,1,.36,1)_infinite]" />}
                      <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-6 w-6"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
                    </span>
                  </button>
                )}
                {!isOn && <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-lg bg-[#01332f]/90 px-2 py-1 text-xs font-black text-white">{pad(i + 1)}</span>}
                {!isOn && isSeen && <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-lg bg-[#3bb677] px-2 py-1 text-xs font-black text-white">✓ Visto</span>}
              </div>
              <h3 className="px-1.5 pt-3.5 font-extrabold text-[#01332f]">{v.title}</h3>
            </article>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-end gap-2.5 text-sm font-extrabold text-[#01332f] tabular-nums">
        <span className="flex gap-1">{videos.map((v, i) => <i key={v.id} className={'h-2 w-3.5 rounded-[3px] transition-colors duration-500 ' + (i < n ? 'bg-[#3bb677]' : 'bg-[#e6e2da]')} />)}</span>
        {n} de {videos.length} vistos
      </div>
    </div>
  );
}`,
      tailwind: `<style>@keyframes bvRing{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.35);opacity:0}} .bv-v.is-next .bv-ring{display:block} @media (prefers-reduced-motion:reduce){.bv-ring{animation:none!important}}</style>
<div class="mx-auto max-w-5xl px-6" id="bvVideos">
  <div class="bv-grid grid gap-6 md:grid-cols-3"></div>
  <div class="mt-6 flex items-center justify-end gap-2.5 text-sm font-extrabold text-[#01332f] tabular-nums"><span class="bv-cells flex gap-1"></span><span class="bv-count">0 de 3 vistos</span></div>
</div>
<script>
(function () {
  var VIDEOS = [['0Ys4UE0C53A', 'Seja bem-vindo ao método'], ['j6AEhURrqyg', 'Faça seu cadastro e comece'], ['vnDHZp12_Dw', 'Rotina diária de estudos']];
  var KEY = 'videos-vistos', seen = [], root = document.getElementById('bvVideos'), grid = root.querySelector('.bv-grid'), cells = root.querySelector('.bv-cells'), playing = -1, cards = [];
  try { seen = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function poster(i) {
    return '<button type="button" class="bv-play group absolute inset-0 h-full w-full cursor-pointer" aria-label="Assistir: ' + VIDEOS[i][1] + '">' +
      '<img src="https://i.ytimg.com/vi/' + VIDEOS[i][0] + '/hqdefault.jpg" alt="" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105">' +
      '<span class="absolute left-1/2 top-1/2 -ml-[35px] -mt-[35px] grid h-[70px] w-[70px] place-items-center rounded-full bg-[#ff810a] text-[#01332f] transition-transform duration-300 group-hover:scale-110">' +
      '<span class="bv-ring absolute -inset-2.5 hidden rounded-full border-2 border-[#ff810a]" style="animation:bvRing 2.4s cubic-bezier(.22,1,.36,1) infinite"></span>' +
      '<svg viewBox="0 0 24 24" fill="currentColor" class="ml-1 h-6 w-6"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg></span></button>';
  }
  VIDEOS.forEach(function (v, i) {
    var el = document.createElement('article');
    el.className = 'bv-v rounded-[22px] border-[1.5px] border-[#e6e2da] bg-white p-2.5 pb-4 transition-colors hover:border-[#01332f]';
    el.innerHTML = '<div class="relative aspect-video overflow-hidden rounded-[14px] bg-[#00241f]"><div class="bv-slot absolute inset-0">' + poster(i) + '</div>' +
      '<span class="bv-num pointer-events-none absolute left-2.5 top-2.5 rounded-lg bg-[#01332f]/90 px-2 py-1 text-xs font-black text-white">' + pad(i + 1) + '</span>' +
      '<span class="bv-seen pointer-events-none absolute right-2.5 top-2.5 hidden rounded-lg bg-[#3bb677] px-2 py-1 text-xs font-black text-white">✓ Visto</span></div>' +
      '<h3 class="px-1.5 pt-3.5 font-extrabold text-[#01332f]">' + v[1] + '</h3>';
    grid.appendChild(el); cards.push(el);
    cells.appendChild(document.createElement('i'));
  });
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.bv-play'); if (!b) return;
    var i = cards.indexOf(b.closest('.bv-v'));
    if (playing > -1 && playing !== i) cards[playing].querySelector('.bv-slot').innerHTML = poster(playing);
    playing = i;
    cards[i].querySelector('.bv-slot').innerHTML = '<iframe class="absolute inset-0 h-full w-full border-0" src="https://www.youtube-nocookie.com/embed/' + VIDEOS[i][0] + '?autoplay=1&rel=0&playsinline=1" title="' + VIDEOS[i][1] + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    if (seen.indexOf(VIDEOS[i][0]) < 0) { seen.push(VIDEOS[i][0]); try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (er) {} }
    render();
  });
  function render() {
    var n = 0;
    cards.forEach(function (el, i) {
      var s = seen.indexOf(VIDEOS[i][0]) > -1, on = i === playing; if (s) n++;
      el.querySelector('.bv-seen').classList.toggle('hidden', !s || on);
      el.querySelector('.bv-num').classList.toggle('hidden', on);
    });
    cards.forEach(function (el, i) { el.classList.toggle('is-next', i === n); });
    [].forEach.call(cells.children, function (c, i) { c.className = 'h-2 w-3.5 rounded-[3px] transition-colors duration-500 ' + (i < n ? 'bg-[#3bb677]' : 'bg-[#e6e2da]'); });
    root.querySelector('.bv-count').textContent = n + ' de ' + VIDEOS.length + ' vistos';
  }
  render();
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-bv-typing-loop",
    name: "Trecho do Título Sendo Digitado em Loop",
    category: "textos",
    categoryLabel: "Títulos & Textos",
    description: "Um trecho do título aparece letra por letra como se estivesse sendo digitado, com um cursor piscando que acompanha a ponta do texto. Fica um tempo completo, apaga de volta e digita de novo. Feito só com CSS (clip-path em passos).",
    tags: ["Typewriter", "Clip Path", "Caret", "Loop", "CSS Only"],
    defaultSection: "H2 de Seção",
    previewType: "vbv-typing-loop",
    tech: ["Tailwind CSS", "React", "CSS Keyframes"],
    frameworks: {
      react: `export function TypingWord({ children = 'começa a estudar' }) {
  const steps = String(children).length;
  const kf = '@keyframes bvType{0%{clip-path:inset(0 100% 0 0)}45%,85%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 100% 0 0)}}' +
    '@keyframes bvCaret{0%{left:0}45%,85%{left:100%}100%{left:0}}@keyframes bvBlink{50%{opacity:0}}';
  return (
    <span className="relative inline-block whitespace-nowrap text-[#ff810a]">
      <style>{kf}</style>
      <span className="inline-block motion-reduce:![animation:none]" style={{ animation: 'bvType 4.6s steps(' + steps + ', end) infinite' }}>{children}</span>
      <span aria-hidden className="absolute bottom-[.06em] top-[.1em] w-[.08em] bg-[#ff810a] motion-reduce:hidden" style={{ animation: 'bvCaret 4.6s steps(' + steps + ', end) infinite, bvBlink .5s steps(2) infinite' }} />
    </span>
  );
}

// Uso: <h2>Faltam dois passos e você <TypingWord>começa a estudar</TypingWord></h2>`,
      tailwind: `<style>
  @keyframes bvType{0%{clip-path:inset(0 100% 0 0)}45%,85%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 100% 0 0)}}
  @keyframes bvCaret{0%{left:0}45%,85%{left:100%}100%{left:0}}
  @keyframes bvBlink{50%{opacity:0}}
  /* steps(16) = número de letras do trecho */
  .bv-type span{display:inline-block;animation:bvType 4.6s steps(16,end) infinite}
  .bv-type::after{content:"";position:absolute;top:.1em;bottom:.06em;width:.08em;background:#ff810a;animation:bvCaret 4.6s steps(16,end) infinite,bvBlink .5s steps(2) infinite}
  @media (prefers-reduced-motion:reduce){.bv-type span{animation:none}.bv-type::after{display:none}}
</style>
<h2 class="text-3xl font-black tracking-[-.035em] text-white">Faltam dois passos e você <span class="bv-type relative inline-block whitespace-nowrap text-[#ff810a]"><span>começa a estudar</span></span></h2>`
    }
  },
  {
    ...B,
    id: "vivi-bv-clipboard-fill",
    name: "Ilustração de Prancheta Sendo Preenchida",
    category: "cards",
    categoryLabel: "Cards & Benefícios",
    description: "Ilustração feita em código para cards: uma prancheta com 5 linhas que vão sendo preenchidas uma a uma enquanto as caixinhas ao lado são marcadas em laranja. Depois tudo se apaga e recomeça. Ideal para 'preencha o formulário / ficha de diagnóstico'.",
    tags: ["Illustration", "Stagger", "Loop", "Checklist", "CSS Only"],
    defaultSection: "Cards de Próximos Passos",
    previewType: "vbv-clipboard",
    tech: ["Tailwind CSS", "React", "CSS Keyframes"],
    frameworks: {
      react: `const KF = '@keyframes bvFill{0%{transform:scaleX(0)}14%,80%{transform:scaleX(var(--w,.8))}92%,100%{transform:scaleX(0)}}' +
  '@keyframes bvTick{0%,12%{transform:scale(0)}18%,80%{transform:scale(1)}92%,100%{transform:scale(0)}}';

export function ClipboardIllustration({ widths = [.9, .65, .8, .55, .75] }) {
  return (
    <div aria-hidden className="relative h-[190px] overflow-hidden rounded-[18px] border-[1.5px] border-[#c8ddd9] bg-[#f0f7f6]">
      <style>{KF}</style>
      <ol className="absolute -bottom-5 left-1/2 top-[26px] -ml-[105px] w-[210px] rounded-[14px] border-2 border-[#01332f] bg-white px-[18px] pt-[30px]">
        <span className="absolute -top-3 left-1/2 -ml-9 h-[22px] w-[72px] rounded-[7px] bg-[#01332f]" />
        {widths.map((w, i) => (
          <li key={i} className="flex h-[26px] list-none items-center gap-2.5">
            <i className="relative h-4 w-4 flex-none rounded-[5px] border-2 border-[#01332f]">
              <b className="absolute inset-0.5 scale-0 rounded-[2px] bg-[#ff810a] motion-reduce:![animation:none] motion-reduce:scale-100" style={{ animation: 'bvTick 5s cubic-bezier(.22,1,.36,1) infinite', animationDelay: i * .5 + 's' }} />
            </i>
            <span className="relative h-[7px] flex-1 overflow-hidden rounded bg-[#ece9e2]">
              <b className="absolute inset-0 origin-left scale-x-0 rounded bg-[#01332f] motion-reduce:![animation:none]" style={{ '--w': w, animation: 'bvFill 5s cubic-bezier(.22,1,.36,1) infinite', animationDelay: i * .5 + 's' }} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}`,
      tailwind: `<style>
  @keyframes bvFill{0%{transform:scaleX(0)}14%,80%{transform:scaleX(var(--w,.8))}92%,100%{transform:scaleX(0)}}
  @keyframes bvTick{0%,12%{transform:scale(0)}18%,80%{transform:scale(1)}92%,100%{transform:scale(0)}}
  .bv-clip li i b{position:absolute;inset:2px;border-radius:2px;background:#ff810a;transform:scale(0);animation:bvTick 5s cubic-bezier(.22,1,.36,1) infinite;animation-delay:calc(var(--i) * .5s)}
  .bv-clip li span b{position:absolute;inset:0;border-radius:4px;background:#01332f;transform:scaleX(0);transform-origin:0 50%;animation:bvFill 5s cubic-bezier(.22,1,.36,1) infinite;animation-delay:calc(var(--i) * .5s)}
  @media (prefers-reduced-motion:reduce){.bv-clip b{animation:none!important}.bv-clip li i b{transform:none}.bv-clip li span b{transform:scaleX(var(--w,.8))}}
</style>
<div aria-hidden="true" class="relative h-[190px] overflow-hidden rounded-[18px] border-[1.5px] border-[#c8ddd9] bg-[#f0f7f6]">
  <ol class="bv-clip absolute -bottom-5 left-1/2 top-[26px] -ml-[105px] w-[210px] rounded-[14px] border-2 border-[#01332f] bg-white px-[18px] pt-[30px]">
    <span class="absolute -top-3 left-1/2 -ml-9 h-[22px] w-[72px] rounded-[7px] bg-[#01332f]"></span>
    <li class="flex h-[26px] list-none items-center gap-2.5" style="--i:0"><i class="relative h-4 w-4 flex-none rounded-[5px] border-2 border-[#01332f]"><b></b></i><span class="relative h-[7px] flex-1 overflow-hidden rounded bg-[#ece9e2]"><b style="--w:.9"></b></span></li>
    <li class="flex h-[26px] list-none items-center gap-2.5" style="--i:1"><i class="relative h-4 w-4 flex-none rounded-[5px] border-2 border-[#01332f]"><b></b></i><span class="relative h-[7px] flex-1 overflow-hidden rounded bg-[#ece9e2]"><b style="--w:.65"></b></span></li>
    <li class="flex h-[26px] list-none items-center gap-2.5" style="--i:2"><i class="relative h-4 w-4 flex-none rounded-[5px] border-2 border-[#01332f]"><b></b></i><span class="relative h-[7px] flex-1 overflow-hidden rounded bg-[#ece9e2]"><b style="--w:.8"></b></span></li>
    <li class="flex h-[26px] list-none items-center gap-2.5" style="--i:3"><i class="relative h-4 w-4 flex-none rounded-[5px] border-2 border-[#01332f]"><b></b></i><span class="relative h-[7px] flex-1 overflow-hidden rounded bg-[#ece9e2]"><b style="--w:.55"></b></span></li>
    <li class="flex h-[26px] list-none items-center gap-2.5" style="--i:4"><i class="relative h-4 w-4 flex-none rounded-[5px] border-2 border-[#01332f]"><b></b></i><span class="relative h-[7px] flex-1 overflow-hidden rounded bg-[#ece9e2]"><b style="--w:.75"></b></span></li>
  </ol>
</div>`
    }
  },
  {
    ...B,
    id: "vivi-bv-study-week",
    name: "Ilustração de Semana de Estudos Enchendo",
    category: "cards",
    categoryLabel: "Cards & Benefícios",
    description: "Uma telinha de app (com os três pontinhos da janela) mostra a semana de segunda a domingo; os blocos de estudo de cada dia sobem de baixo para cima em cascata, em três cores, ficam um tempo e esvaziam. Ilustra plataforma, rotina ou cronograma sem precisar de print.",
    tags: ["Illustration", "Stagger", "Loop", "Calendar", "CSS Only"],
    defaultSection: "Cards de Próximos Passos / Plataforma",
    previewType: "vbv-study-week",
    tech: ["Tailwind CSS", "React", "CSS Keyframes"],
    frameworks: {
      react: `const KF = '@keyframes bvBlock{0%{transform:scaleY(0)}10%,80%{transform:scaleY(1)}92%,100%{transform:scaleY(0)}}';
const C = { m: '#3bb677', a: '#ff810a', b: '#01332f' };
// cada dia: letra + blocos [atraso, cor]
const WEEK = [
  ['S', [[0, 'm'], [1, 'a'], [2, 'm']]], ['T', [[1, 'm'], [2, 'm'], [3, 'b']]], ['Q', [[2, 'a'], [3, 'm'], [4, 'm']]],
  ['Q', [[3, 'm'], [4, 'b'], [5, 'm']]], ['S', [[4, 'm'], [5, 'm'], [6, 'a']]], ['S', [[5, 'b'], [6, 'm']]], ['D', [[6, 'm']]],
];

export function StudyWeekIllustration() {
  return (
    <div aria-hidden className="relative h-[190px] overflow-hidden rounded-[18px] border-[1.5px] border-[#c8ddd9] bg-[#f0f7f6]">
      <style>{KF}</style>
      <div className="absolute -bottom-3.5 left-1/2 top-6 -ml-[125px] w-[250px] overflow-hidden rounded-t-[14px] border-2 border-[#01332f] bg-[#01332f]">
        <div className="flex gap-[5px] px-2.5 py-[9px]"><i className="h-[7px] w-[7px] rounded-full bg-[#ff810a]" /><i className="h-[7px] w-[7px] rounded-full bg-white/30" /><i className="h-[7px] w-[7px] rounded-full bg-white/30" /></div>
        <div className="grid h-[calc(100%-25px)] grid-cols-7 gap-1.5 rounded-t-[10px] bg-white px-2.5 pt-2">
          {WEEK.map(([d, blocks], i) => (
            <div key={i} className="flex flex-col gap-1">
              <b className="text-center text-[.58rem] font-black text-[#5e5e5e]">{d}</b>
              {blocks.map(([delay, c], j) => (
                <i key={j} className="relative h-[18px] overflow-hidden rounded bg-[#ece9e2]">
                  <span className="absolute inset-0 origin-bottom scale-y-0 motion-reduce:![animation:none] motion-reduce:scale-y-100" style={{ background: C[c], animation: 'bvBlock 5.6s cubic-bezier(.22,1,.36,1) infinite', animationDelay: delay * .28 + 's' }} />
                </i>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`,
      tailwind: `<style>
  @keyframes bvBlock{0%{transform:scaleY(0)}10%,80%{transform:scaleY(1)}92%,100%{transform:scaleY(0)}}
  .bv-week i{position:relative;height:18px;border-radius:4px;background:#ece9e2;overflow:hidden}
  .bv-week i::after{content:"";position:absolute;inset:0;background:var(--c,#3bb677);transform:scaleY(0);transform-origin:50% 100%;animation:bvBlock 5.6s cubic-bezier(.22,1,.36,1) infinite;animation-delay:calc(var(--d) * .28s)}
  .bv-week b{font-size:.58rem;font-weight:900;color:#5e5e5e;text-align:center}
  @media (prefers-reduced-motion:reduce){.bv-week i::after{animation:none;transform:none}}
</style>
<div aria-hidden="true" class="relative h-[190px] overflow-hidden rounded-[18px] border-[1.5px] border-[#c8ddd9] bg-[#f0f7f6]">
  <div class="absolute -bottom-3.5 left-1/2 top-6 -ml-[125px] w-[250px] overflow-hidden rounded-t-[14px] border-2 border-[#01332f] bg-[#01332f]">
    <div class="flex gap-[5px] px-2.5 py-[9px]"><span class="h-[7px] w-[7px] rounded-full bg-[#ff810a]"></span><span class="h-[7px] w-[7px] rounded-full bg-white/30"></span><span class="h-[7px] w-[7px] rounded-full bg-white/30"></span></div>
    <div class="bv-week grid h-[calc(100%-25px)] grid-cols-7 gap-1.5 rounded-t-[10px] bg-white px-2.5 pt-2">
      <div class="flex flex-col gap-1"><b>S</b><i style="--d:0"></i><i style="--d:1;--c:#ff810a"></i><i style="--d:2"></i></div>
      <div class="flex flex-col gap-1"><b>T</b><i style="--d:1"></i><i style="--d:2"></i><i style="--d:3;--c:#01332f"></i></div>
      <div class="flex flex-col gap-1"><b>Q</b><i style="--d:2;--c:#ff810a"></i><i style="--d:3"></i><i style="--d:4"></i></div>
      <div class="flex flex-col gap-1"><b>Q</b><i style="--d:3"></i><i style="--d:4;--c:#01332f"></i><i style="--d:5"></i></div>
      <div class="flex flex-col gap-1"><b>S</b><i style="--d:4"></i><i style="--d:5"></i><i style="--d:6;--c:#ff810a"></i></div>
      <div class="flex flex-col gap-1"><b>S</b><i style="--d:5;--c:#01332f"></i><i style="--d:6"></i></div>
      <div class="flex flex-col gap-1"><b>D</b><i style="--d:6"></i></div>
    </div>
  </div>
</div>`
    }
  },
  {
    ...B,
    id: "vivi-bv-highlighter-loop",
    name: "Marca-texto Passando na Palavra em Loop",
    category: "textos",
    categoryLabel: "Títulos & Textos",
    description: "Uma faixa de marca-texto clarinha passa por trás da palavra da esquerda para a direita, fica um tempo, e sai pela direita (o fundo recolhe para o lado oposto). Recomeça em loop. Leve e só com CSS de background.",
    tags: ["Highlighter", "Background Size", "Loop", "CSS Only"],
    defaultSection: "H2 de Fechamento",
    previewType: "vbv-highlighter",
    tech: ["Tailwind CSS", "React", "CSS Keyframes"],
    frameworks: {
      react: `const KF = '@keyframes bvHl{0%{background-size:0% 100%;background-position:0 0}40%,75%{background-size:100% 100%;background-position:0 0}76%{background-position:100% 0}100%{background-size:0% 100%;background-position:100% 0}}';

export function HighlightLoop({ children = 'bons estudos', color = '#ffe2c4' }) {
  return (
    <span className="whitespace-nowrap bg-no-repeat motion-reduce:![animation:none] motion-reduce:![background-size:100%_100%]"
      style={{ backgroundImage: 'linear-gradient(transparent 58%, ' + color + ' 58%, ' + color + ' 92%, transparent 92%)', backgroundSize: '0% 100%', animation: 'bvHl 4s cubic-bezier(.22,1,.36,1) infinite' }}>
      <style>{KF}</style>
      {children}
    </span>
  );
}

// Uso: <h2>Agora é com você... <HighlightLoop>bons estudos</HighlightLoop>!</h2>`,
      tailwind: `<style>
  @keyframes bvHl{0%{background-size:0% 100%;background-position:0 0}40%,75%{background-size:100% 100%;background-position:0 0}76%{background-position:100% 0}100%{background-size:0% 100%;background-position:100% 0}}
  .bv-hl{white-space:nowrap;background:linear-gradient(transparent 58%,#ffe2c4 58%,#ffe2c4 92%,transparent 92%) no-repeat 0 0/0% 100%;animation:bvHl 4s cubic-bezier(.22,1,.36,1) infinite}
  @media (prefers-reduced-motion:reduce){.bv-hl{animation:none;background-size:100% 100%}}
</style>
<h2 class="text-4xl font-black tracking-[-.035em] text-[#01332f]">Agora é com você... <span class="bv-hl">bons estudos</span>!</h2>`
    }
  },
];

