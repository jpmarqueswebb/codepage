// Efeitos extraídos da página do Simulado gratuito + Mapa de Calor VUNESP da Viviane Rocha (pasta "viviane-rocha-lp/pagina-simulado")
// Paleta original: verde #01332f (escuro #00241f), menta #3bb677 / #c8ddd9, laranja #ff810a / #ffe2c4, escala de calor #f8ab6a > #ff810a > #d9650a > #ad4c07, creme #faf9f6, fonte Inter.
const B = { badge: "Vivi", client: "Viviane Rocha" };

export const vivianeSimuladoEffects = [
  {
    ...B,
    id: "vivi-sim-pencil-hatch-button",
    name: "Botão com Hachura de Lápis Preenchendo",
    category: "botoes",
    categoryLabel: "Botões & CTAs",
    description: "No hover o fundo do botão é pintado com listras diagonais em degraus (como marcar a alternativa no cartão-resposta a lápis) e a bolinha da seta passa de contorno para cheia, com a seta dando um passinho à frente. Tem versão escura e clara.",
    tags: ["Hover", "Stepped Fill", "Clip Path", "Stripes", "Pill"],
    defaultSection: "CTA Principal / Formulário",
    previewType: "vsm-pencil-button",
    tech: ["Tailwind CSS", "React", "CSS Transitions"],
    frameworks: {
      react: `export function PencilHatchButton({ children = 'Quero os dois materiais', href = '#', light = false }) {
  const hatch = light
    ? 'repeating-linear-gradient(-58deg, #fff 0 7px, #ffe2c4 7px 10px)'
    : 'repeating-linear-gradient(-58deg, #ff810a 0 7px, #ff9a3c 7px 10px)';
  return (
    <a href={href} className={'group relative isolate inline-flex min-h-[58px] items-center justify-center overflow-hidden whitespace-nowrap rounded-full py-2.5 pl-[30px] pr-16 text-[1.02rem] font-extrabold no-underline transition-colors duration-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#ff810a] ' +
      (light ? 'bg-[#ff810a] text-[#01332f]' : 'bg-[#01332f] text-white hover:text-[#01332f] focus-visible:text-[#01332f]')}>
      <span aria-hidden className="absolute inset-0 -z-10 [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-[550ms] ease-[steps(7,end)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)] motion-reduce:transition-none" style={{ background: hatch }} />
      {children}
      <i aria-hidden className={'absolute right-[9px] top-1/2 -mt-5 grid h-10 w-10 place-items-center rounded-full border-2 transition-colors delay-[250ms] duration-300 group-hover:border-[#01332f] group-hover:bg-[#01332f] group-hover:text-white ' + (light ? 'border-[#01332f] text-[#01332f]' : 'border-[#ff810a] text-[#ff810a]')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px] transition-transform duration-400 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-[3px]"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </i>
    </a>
  );
}`,
      tailwind: `<a href="#" class="group relative isolate inline-flex min-h-[58px] items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-[#01332f] py-2.5 pl-[30px] pr-16 text-[1.02rem] font-extrabold text-white transition-colors duration-300 hover:text-[#01332f]">
  <span aria-hidden="true" class="absolute inset-0 -z-10 bg-[repeating-linear-gradient(-58deg,#ff810a_0_7px,#ff9a3c_7px_10px)] [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-[550ms] ease-[steps(7,end)] group-hover:[clip-path:inset(0)] motion-reduce:transition-none"></span>
  Quero os dois materiais
  <i aria-hidden="true" class="absolute right-[9px] top-1/2 -mt-5 grid h-10 w-10 place-items-center rounded-full border-2 border-[#ff810a] text-[#ff810a] transition-colors delay-[250ms] duration-300 group-hover:border-[#01332f] group-hover:bg-[#01332f] group-hover:text-white">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="h-[18px] w-[18px] transition-transform duration-[400ms] group-hover:translate-x-[3px]"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
  </i>
</a>`
    }
  },
  {
    ...B,
    id: "vivi-sim-lap-sections-recede",
    name: "Seções que Sobem por Cima e a Anterior Recua",
    category: "divisas",
    categoryLabel: "Divisas & Faixas",
    description: "Cada seção tem cantos arredondados em cima e sobe um pouco por cima da anterior, como cartas empilhadas. Enquanto a próxima seção chega, o conteúdo da seção de cima encolhe 5% e esmaece, dando sensação de profundidade na troca.",
    tags: ["Scroll Linked", "Overlap", "Rounded Sections", "Depth", "Transition"],
    defaultSection: "Transição entre Seções",
    previewType: "vsm-lap-sections",
    tech: ["Tailwind CSS", "React", "Scroll Events"],
    frameworks: {
      react: `import { useEffect, useRef } from 'react';

// Envolva as seções da página: <LapSections><section>...</section><section>...</section></LapSections>
// Cada filho direto vira uma "carta" que sobe 44px por cima da anterior.
export function LapSections({ children, lap = 44 }) {
  const root = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const secs = [...root.current.children];
    let raf = 0;
    function update() {
      raf = 0; const h = innerHeight;
      secs.forEach((s, i) => {
        const nx = secs[i + 1], inner = s.firstElementChild; if (!nx || !inner) return;
        const c = Math.max(0, Math.min(1, (h * .6 - nx.getBoundingClientRect().top) / (h * .6)));
        inner.style.transform = c ? 'scale(' + (1 - c * .05).toFixed(4) + ')' : '';
        inner.style.opacity = c ? (1 - c * .55).toFixed(3) : '';
      });
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={root} style={{ '--lap': lap + 'px' }}
      className="[&>*]:relative [&>*:not(:first-child)]:-mt-[var(--lap)] [&>*:not(:first-child)]:rounded-t-[var(--lap)] [&>*>*:first-child]:origin-bottom">
      {children}
    </div>
  );
}

// Exemplo:
// <LapSections>
//   <section className="z-[1] bg-[#01332f] pb-[164px] pt-24 text-white"><div>...</div></section>
//   <section className="z-[2] bg-[#faf9f6] pb-[164px] pt-28"><div>...</div></section>
//   <section className="z-[3] bg-[#01332f] pb-32 pt-28 text-white"><div>...</div></section>
// </LapSections>`,
      tailwind: `<!-- cada seção: z-index crescente, padding-bottom extra de 44px (o quanto a próxima sobe) e um único filho de conteúdo -->
<div class="bv-laps">
  <section class="relative z-[1] bg-[#01332f] pb-[164px] pt-24 text-white"><div class="origin-bottom mx-auto max-w-5xl px-6">Seção 1</div></section>
  <section class="relative z-[2] -mt-11 rounded-t-[44px] bg-[#faf9f6] pb-[164px] pt-28"><div class="origin-bottom mx-auto max-w-5xl px-6">Seção 2</div></section>
  <section class="relative z-[3] -mt-11 rounded-t-[44px] bg-[#01332f] pb-32 pt-28 text-white"><div class="origin-bottom mx-auto max-w-5xl px-6">Seção 3</div></section>
</div>
<script>
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var secs = [].slice.call(document.querySelectorAll('.bv-laps > section')), ticking = false;
  function update() {
    ticking = false; var h = innerHeight;
    secs.forEach(function (s, i) {
      var nx = secs[i + 1], w = s.firstElementChild; if (!nx || !w) return;
      var c = Math.max(0, Math.min(1, (h * .6 - nx.getBoundingClientRect().top) / (h * .6)));
      w.style.transform = c ? 'scale(' + (1 - c * .05).toFixed(4) + ')' : '';
      w.style.opacity = c ? (1 - c * .55).toFixed(3) : '';
    });
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); update();
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-heatmap-canvas",
    name: "Fundo de Mapa de Calor Vivo (Canvas)",
    category: "hero",
    categoryLabel: "Hero (Primeira Seção)",
    description: "O fundo do hero é uma grade de quadradinhos que 'esquentam' sozinhos em focos aleatórios (menta > laranja claro > laranja > laranja escuro) e esfriam devagar. Perto do mockup a grade é mais forte, e o mouse esquenta as células em volta por onde passa. Pausa fora da tela.",
    tags: ["Canvas", "Heatmap", "Mouse Interaction", "Generative", "Background"],
    defaultSection: "Hero",
    previewType: "vsm-heatmap",
    tech: ["Tailwind CSS", "React", "Canvas 2D", "IntersectionObserver"],
    frameworks: {
      react: `import { useEffect, useRef } from 'react';

const PAL = [[59, 182, 119], [248, 171, 106], [255, 129, 10], [217, 101, 10]]; // menta > laranja claro > laranja > laranja escuro
function heat(h) {
  const x = Math.min(h, .999) * 3, i = Math.floor(x), f = x - i, a = PAL[i], b = PAL[i + 1];
  return [a[0] + (b[0] - a[0]) * f | 0, a[1] + (b[1] - a[1]) * f | 0, a[2] + (b[2] - a[2]) * f | 0];
}

// focusX/focusY: onde a grade fica mais forte (fração da largura/altura). Coloque sobre o mockup do hero.
export function HeatmapHero({ children, focusX = .72, focusY = .5, cell = 34, gap = 4 }) {
  const sec = useRef(null), cv = useRef(null);
  useEffect(() => {
    const canvas = cv.current, ctx = canvas.getContext('2d'), hero = sec.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W, H, cols, rows, cells, cx, cy, R, mx = -9999, my = -9999, on = false, raf = 0, last = 0;
    function size() {
      W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W; canvas.height = H;
      cols = Math.ceil(W / cell) + 1; rows = Math.ceil(H / cell) + 1; cells = new Float32Array(cols * rows);
      cx = W * focusX; cy = H * focusY; R = Math.max(Math.min(W, H) * .55, 300);
      for (let i = 0; i < cells.length; i++) if (Math.random() < .12) cells[i] = Math.random() * .7;
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = y * cols + x, px = x * cell, py = y * cell, dx = px - cx, dy = py - cy;
        const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / R), fade = .22 + .78 * near;
        ctx.fillStyle = 'rgba(255,255,255,' + (.035 * (.4 + near)).toFixed(3) + ')';
        ctx.fillRect(px, py, cell - gap, cell - gap);
        const h = cells[i];
        if (h > .03) { const c = heat(h); ctx.fillStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (h * .62 * fade).toFixed(3) + ')'; ctx.fillRect(px, py, cell - gap, cell - gap); }
      }
    }
    function step(now) {
      raf = 0; if (!on) return;
      if (now - last < 32) { raf = requestAnimationFrame(step); return; } last = now;
      for (let i = 0; i < cells.length; i++) cells[i] *= .982;
      for (let n = 0; n < 3; n++) if (Math.random() < .5) {
        let gx = Math.round((cx + (Math.random() - .5) * R * 1.6) / cell), gy = Math.round((cy + (Math.random() - .5) * R * 1.3) / cell);
        if (Math.random() < .35) { gx = Math.random() * cols | 0; gy = Math.random() * rows | 0; }
        if (gx >= 0 && gy >= 0 && gx < cols && gy < rows) { const j = gy * cols + gx; cells[j] = Math.max(cells[j], .55 + Math.random() * .45); }
      }
      if (mx > -999) {
        const ox = mx / cell | 0, oy = my / cell | 0;
        for (let yy = -2; yy <= 2; yy++) for (let xx = -2; xx <= 2; xx++) {
          const X = ox + xx, Y = oy + yy; if (X < 0 || Y < 0 || X >= cols || Y >= rows) continue;
          const k = Y * cols + X; cells[k] = Math.min(1, cells[k] + .09 / (1 + xx * xx + yy * yy));
        }
      }
      draw(); raf = requestAnimationFrame(step);
    }
    size(); draw();
    const onResize = () => { size(); draw(); };
    const onMove = (e) => { const b = hero.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; };
    const onLeave = () => { mx = my = -9999; };
    addEventListener('resize', onResize);
    let io;
    if (!reduce) {
      hero.addEventListener('pointermove', onMove); hero.addEventListener('pointerleave', onLeave);
      io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(step); });
      io.observe(hero);
    }
    return () => { removeEventListener('resize', onResize); hero.removeEventListener('pointermove', onMove); hero.removeEventListener('pointerleave', onLeave); io && io.disconnect(); cancelAnimationFrame(raf); };
  }, [focusX, focusY, cell, gap]);

  return (
    <section ref={sec} className="relative overflow-hidden bg-[#01332f] py-24 text-white">
      <canvas ref={cv} aria-hidden className="absolute inset-0 block h-full w-full" />
      {/* véu escuro atrás do texto, para leitura */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_25%_45%,rgba(1,51,47,.92),rgba(1,51,47,.55)_60%,transparent_85%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">{children || <h1 className="max-w-xl text-4xl font-black tracking-[-.04em]">Descubra o que a banca mais cobra.</h1>}</div>
    </section>
  );
}`,
      tailwind: `<section class="relative overflow-hidden bg-[#01332f] py-24 text-white" id="heatHero">
  <canvas aria-hidden="true" class="absolute inset-0 block h-full w-full"></canvas>
  <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_25%_45%,rgba(1,51,47,.92),rgba(1,51,47,.55)_60%,transparent_85%)]"></div>
  <div class="relative z-10 mx-auto max-w-6xl px-6"><h1 class="max-w-xl text-4xl font-black tracking-[-.04em]">Descubra o que a banca mais cobra.</h1></div>
</section>
<script>
(function () {
  var hero = document.getElementById('heatHero'), cv = hero.querySelector('canvas'), ctx = cv.getContext('2d');
  var S = 34, G = 4, FX = .72, FY = .5, W, H, cols, rows, cells, cx, cy, R, mx = -9999, my = -9999, on = false, raf = 0, last = 0;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pal = [[59, 182, 119], [248, 171, 106], [255, 129, 10], [217, 101, 10]];
  function col(h) { var x = Math.min(h, .999) * 3, i = Math.floor(x), f = x - i, a = pal[i], b = pal[i + 1]; return [a[0] + (b[0] - a[0]) * f | 0, a[1] + (b[1] - a[1]) * f | 0, a[2] + (b[2] - a[2]) * f | 0]; }
  function size() {
    W = cv.clientWidth; H = cv.clientHeight; cv.width = W; cv.height = H;
    cols = Math.ceil(W / S) + 1; rows = Math.ceil(H / S) + 1; cells = new Float32Array(cols * rows);
    cx = W * FX; cy = H * FY; R = Math.max(Math.min(W, H) * .55, 300);
    for (var i = 0; i < cells.length; i++) if (Math.random() < .12) cells[i] = Math.random() * .7;
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var i = y * cols + x, px = x * S, py = y * S, dx = px - cx, dy = py - cy;
      var near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / R), fade = .22 + .78 * near;
      ctx.fillStyle = 'rgba(255,255,255,' + (.035 * (.4 + near)).toFixed(3) + ')'; ctx.fillRect(px, py, S - G, S - G);
      var h = cells[i];
      if (h > .03) { var c = col(h); ctx.fillStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (h * .62 * fade).toFixed(3) + ')'; ctx.fillRect(px, py, S - G, S - G); }
    }
  }
  function step(now) {
    raf = 0; if (!on) return;
    if (now - last < 32) { raf = requestAnimationFrame(step); return; } last = now;
    for (var i = 0; i < cells.length; i++) cells[i] *= .982;
    for (var n = 0; n < 3; n++) if (Math.random() < .5) {
      var gx = Math.round((cx + (Math.random() - .5) * R * 1.6) / S), gy = Math.round((cy + (Math.random() - .5) * R * 1.3) / S);
      if (Math.random() < .35) { gx = Math.random() * cols | 0; gy = Math.random() * rows | 0; }
      if (gx >= 0 && gy >= 0 && gx < cols && gy < rows) { var j = gy * cols + gx; cells[j] = Math.max(cells[j], .55 + Math.random() * .45); }
    }
    if (mx > -999) {
      var ox = mx / S | 0, oy = my / S | 0;
      for (var yy = -2; yy <= 2; yy++) for (var xx = -2; xx <= 2; xx++) {
        var X = ox + xx, Y = oy + yy; if (X < 0 || Y < 0 || X >= cols || Y >= rows) continue;
        var k = Y * cols + X; cells[k] = Math.min(1, cells[k] + .09 / (1 + xx * xx + yy * yy));
      }
    }
    draw(); raf = requestAnimationFrame(step);
  }
  size(); draw(); addEventListener('resize', function () { size(); draw(); });
  if (reduce) return;
  hero.addEventListener('pointermove', function (e) { var b = hero.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; });
  hero.addEventListener('pointerleave', function () { mx = my = -9999; });
  new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(step); }).observe(hero);
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-heat-text",
    name: "Palavra Esquentando e Esfriando (Degradê de Calor)",
    category: "textos",
    categoryLabel: "Títulos & Textos",
    description: "A palavra-chave do título é pintada com um degradê de tons de laranja (do claro ao forte) que corre por dentro das letras sem parar, como se a palavra esquentasse e esfriasse. Funciona muito bem em fundo escuro.",
    tags: ["Gradient Text", "Background Clip", "Loop", "CSS Only"],
    defaultSection: "H1 do Hero",
    previewType: "vsm-heat-text",
    tech: ["Tailwind CSS", "React", "CSS Keyframes"],
    frameworks: {
      react: `export function HeatText({ children = 'mais cobra' }) {
  return (
    <span className="bg-[linear-gradient(90deg,#ff810a,#ffc58f,#f8ab6a,#ff810a,#ffb061,#ff810a)] bg-[length:300%_100%] bg-clip-text text-transparent motion-reduce:![animation:none] motion-reduce:bg-none motion-reduce:text-[#ff810a]"
      style={{ animation: 'vsmHeat 5s linear infinite' }}>
      <style>{'@keyframes vsmHeat{to{background-position:300% 0}}'}</style>
      {children}
    </span>
  );
}

// Uso: <h1>Descubra o que a banca <HeatText>mais cobra</HeatText>.</h1>`,
      tailwind: `<style>@keyframes vsmHeat{to{background-position:300% 0}} @media (prefers-reduced-motion:reduce){.vsm-heat{animation:none!important;background:none!important;color:#ff810a!important}}</style>
<h1 class="text-4xl font-black tracking-[-.04em] text-white">Descubra o que a banca <span class="vsm-heat bg-[linear-gradient(90deg,#ff810a,#ffc58f,#f8ab6a,#ff810a,#ffb061,#ff810a)] bg-[length:300%_100%] bg-clip-text text-transparent" style="animation:vsmHeat 5s linear infinite">mais cobra</span>.</h1>`
    }
  },
  {
    ...B,
    id: "vivi-sim-3d-devices",
    name: "Tablet e Celular 3D com Páginas Rolando",
    category: "midia",
    categoryLabel: "Fotos, Vídeos & Mockups",
    description: "Mockup montado em código (sem imagem de aparelho): um tablet atrás e um celular na frente, com espessura de verdade feita de camadas empilhadas em profundidade e borda metálica. Nas telas as páginas do material rolam sozinhas (no tablet em pausas, no celular contínuo), a cena balança devagar, inclina para o lado do mouse e um reflexo de vidro anda junto.",
    tags: ["CSS 3D", "Mockup", "Preserve 3D", "Mouse Tilt", "Container Units"],
    defaultSection: "Hero / Material Gratuito",
    previewType: "vsm-3d-devices",
    tech: ["Tailwind CSS", "React", "CSS 3D Transforms", "Container Queries"],
    frameworks: {
      react: `import { useEffect, useRef } from 'react';

const KF = '@keyframes vsmSway{0%,100%{transform:rotateY(-9deg) rotateX(2deg) translateY(0)}50%{transform:rotateY(9deg) rotateX(-3deg) translateY(-3cqw)}}' +
  '@keyframes vsmPages{0%,16%{transform:translateY(0)}22%,38%{transform:translateY(-20%)}44%,60%{transform:translateY(-40%)}66%,82%{transform:translateY(-60%)}88%,100%{transform:translateY(-80%)}}' +
  '@keyframes vsmFeed{to{transform:translateY(-80%)}}';

// Espessura: N camadas empilhadas para trás, a última mais escura
function Device({ className, rad, bz, layers, pages, anim, notch }) {
  return (
    <div className={'absolute [transform-style:preserve-3d] ' + className} style={{ '--rad': rad, '--bz': bz }}>
      {Array.from({ length: layers }, (_, i) => (
        <i key={i} className="absolute inset-0 rounded-[var(--rad)]" style={{ transform: 'translateZ(' + -(layers - i) * .36 + 'cqw)', background: i === 0 ? '#0f211e' : 'linear-gradient(100deg,#46675f,#1b322d 35%,#2b4842 70%,#557a71)' }} />
      ))}
      <div className="absolute inset-0 rounded-[var(--rad)] border-[.25cqw] border-[#3a5a53] bg-[#0b1917]">
        <div className="absolute inset-[var(--bz)] overflow-hidden rounded-[calc(var(--rad)-var(--bz)*.6)] bg-white">
          {notch && <span className="absolute left-1/2 top-[1.3cqw] z-[2] -ml-[4cqw] h-[2.1cqw] w-[8cqw] rounded-full bg-[#0b1917]" />}
          {/* repete a 1ª página no fim para o loop não pular */}
          <div className="motion-reduce:![animation:none]" style={{ animation: anim }}>
            {[...pages, pages[0]].map((src, i) => <img key={i} src={src} alt="" className="block h-auto w-full border-b-[.5cqw] border-[#e6e2d9]" />)}
          </div>
          {/* reflexo do vidro, anda com o mouse */}
          <span className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(115deg,rgba(255,255,255,0)_30%,rgba(255,255,255,.28)_42%,rgba(255,255,255,0)_56%)] bg-[length:260%_100%] bg-no-repeat transition-[background-position] duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)]" style={{ backgroundPosition: 'calc(50% + var(--mx) * 120%) 0' }} />
        </div>
      </div>
    </div>
  );
}

export function Devices3D({ tabletPages = ['/imagens/mapa-1.webp', '/imagens/mapa-2.webp', '/imagens/mapa-3.webp', '/imagens/mapa-4.webp'], phonePages = ['/imagens/sim-1.webp', '/imagens/sim-2.webp', '/imagens/sim-3.webp', '/imagens/sim-4.webp'] }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current, area = el.parentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover)').matches) return;
    let pe = null;
    const move = (e) => {
      if (!pe) requestAnimationFrame(() => { const b = area.getBoundingClientRect(); el.style.setProperty('--mx', ((pe.clientX - b.left) / b.width - .5).toFixed(2)); el.style.setProperty('--my', ((pe.clientY - b.top) / b.height - .5).toFixed(2)); pe = null; });
      pe = e;
    };
    const leave = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); };
    area.addEventListener('pointermove', move); area.addEventListener('pointerleave', leave);
    return () => { area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave); };
  }, []);
  return (
    <div ref={box} aria-hidden className="relative aspect-[1/1.02] w-full [container-type:inline-size] [perspective:1300px]" style={{ '--mx': 0, '--my': 0 }}>
      <style>{KF}</style>
      <span className="pointer-events-none absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,rgba(59,182,119,.34),rgba(59,182,119,0))]" />
      <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] [transform-style:preserve-3d]"
        style={{ transform: 'rotateX(calc(16deg + var(--my) * -16deg)) rotateY(calc(-22deg + var(--mx) * 34deg)) rotateZ(3deg)' }}>
        <div className="absolute inset-0 [transform-style:preserve-3d] motion-reduce:![animation:none]" style={{ animation: 'vsmSway 9s ease-in-out infinite' }}>
          <Device className="left-[2cqw] top-[3cqw] h-[calc(62cqw*1.37)] w-[62cqw] [transform:translateZ(-12cqw)_rotateZ(-5deg)]" rad="3.4cqw" bz="2.2cqw" layers={12} pages={tabletPages} anim="vsmPages 16s cubic-bezier(.22,1,.36,1) infinite" />
          <Device className="left-[58cqw] top-[33cqw] h-[63cqw] w-[31cqw] [transform:translateZ(20cqw)_rotateZ(6deg)]" rad="4.4cqw" bz="1.3cqw" layers={10} pages={phonePages} anim="vsmFeed 22s linear infinite" notch />
        </div>
      </div>
    </div>
  );
}

// Uso: coloque dentro de uma coluna do hero (o mouse em qualquer ponto do pai inclina a cena).
// Use 4 páginas em cada lista (o loop anda 20% por página: 4 + a repetição).`,
      tailwind: `<style>
  @keyframes vsmSway{0%,100%{transform:rotateY(-9deg) rotateX(2deg) translateY(0)}50%{transform:rotateY(9deg) rotateX(-3deg) translateY(-3cqw)}}
  @keyframes vsmPages{0%,16%{transform:translateY(0)}22%,38%{transform:translateY(-20%)}44%,60%{transform:translateY(-40%)}66%,82%{transform:translateY(-60%)}88%,100%{transform:translateY(-80%)}}
  @keyframes vsmFeed{to{transform:translateY(-80%)}}
  .vsm-mk{--mx:0;--my:0;position:relative;width:100%;aspect-ratio:1/1.02;container-type:inline-size;perspective:1300px}
  .vsm-stage{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(calc(16deg + var(--my) * -16deg)) rotateY(calc(-22deg + var(--mx) * 34deg)) rotateZ(3deg);transition:transform .9s cubic-bezier(.22,1,.36,1)}
  .vsm-sway{position:absolute;inset:0;transform-style:preserve-3d;animation:vsmSway 9s ease-in-out infinite}
  .vsm-dv{--rad:3.4cqw;--bz:2.2cqw;position:absolute;transform-style:preserve-3d}
  .vsm-tb{left:2cqw;top:3cqw;width:62cqw;height:calc(62cqw * 1.37);transform:translateZ(-12cqw) rotateZ(-5deg)}
  .vsm-ph{--rad:4.4cqw;--bz:1.3cqw;left:58cqw;top:33cqw;width:31cqw;height:63cqw;transform:translateZ(20cqw) rotateZ(6deg)}
  .vsm-l{position:absolute;inset:0;border-radius:var(--rad);background:linear-gradient(100deg,#46675f,#1b322d 35%,#2b4842 70%,#557a71);transform:translateZ(calc(var(--i) * -.36cqw))}
  .vsm-l:first-child{background:#0f211e}
  .vsm-f{position:absolute;inset:0;border-radius:var(--rad);background:#0b1917;border:.25cqw solid #3a5a53}
  .vsm-s{position:absolute;inset:var(--bz);border-radius:calc(var(--rad) - var(--bz) * .6);overflow:hidden;background:#fff}
  .vsm-s img{display:block;width:100%;height:auto;border-bottom:.5cqw solid #e6e2d9}
  .vsm-tb .vsm-pg{animation:vsmPages 16s cubic-bezier(.22,1,.36,1) infinite}
  .vsm-ph .vsm-pg{animation:vsmFeed 22s linear infinite}
  .vsm-ph .vsm-s::before{content:"";position:absolute;z-index:2;left:50%;top:1.3cqw;width:8cqw;height:2.1cqw;margin-left:-4cqw;border-radius:9cqw;background:#0b1917}
  .vsm-s::after{content:"";position:absolute;z-index:3;inset:0;pointer-events:none;background:linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.28) 42%,rgba(255,255,255,0) 56%) calc(50% + var(--mx) * 120%) 0/260% 100% no-repeat;transition:background-position .9s cubic-bezier(.22,1,.36,1)}
  @media (prefers-reduced-motion:reduce){.vsm-mk *{animation:none!important}}
</style>
<div class="vsm-mk" id="vsmDevices" aria-hidden="true">
  <div class="vsm-stage"><div class="vsm-sway">
    <div class="vsm-dv vsm-tb">
      <i class="vsm-l" style="--i:12"></i><i class="vsm-l" style="--i:11"></i><i class="vsm-l" style="--i:10"></i><i class="vsm-l" style="--i:9"></i><i class="vsm-l" style="--i:8"></i><i class="vsm-l" style="--i:7"></i><i class="vsm-l" style="--i:6"></i><i class="vsm-l" style="--i:5"></i><i class="vsm-l" style="--i:4"></i><i class="vsm-l" style="--i:3"></i><i class="vsm-l" style="--i:2"></i><i class="vsm-l" style="--i:1"></i>
      <div class="vsm-f"><div class="vsm-s"><div class="vsm-pg"><img src="/imagens/mapa-1.webp" alt=""><img src="/imagens/mapa-2.webp" alt=""><img src="/imagens/mapa-3.webp" alt=""><img src="/imagens/mapa-4.webp" alt=""><img src="/imagens/mapa-1.webp" alt=""></div></div></div>
    </div>
    <div class="vsm-dv vsm-ph">
      <i class="vsm-l" style="--i:10"></i><i class="vsm-l" style="--i:9"></i><i class="vsm-l" style="--i:8"></i><i class="vsm-l" style="--i:7"></i><i class="vsm-l" style="--i:6"></i><i class="vsm-l" style="--i:5"></i><i class="vsm-l" style="--i:4"></i><i class="vsm-l" style="--i:3"></i><i class="vsm-l" style="--i:2"></i><i class="vsm-l" style="--i:1"></i>
      <div class="vsm-f"><div class="vsm-s"><div class="vsm-pg"><img src="/imagens/sim-1.webp" alt=""><img src="/imagens/sim-2.webp" alt=""><img src="/imagens/sim-3.webp" alt=""><img src="/imagens/sim-4.webp" alt=""><img src="/imagens/sim-1.webp" alt=""></div></div></div>
    </div>
  </div></div>
</div>
<script>
(function () {
  var s = document.getElementById('vsmDevices'), area = s.closest('section') || s.parentElement, pe = null;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover)').matches) return;
  area.addEventListener('pointermove', function (e) {
    if (!pe) requestAnimationFrame(function () { var b = area.getBoundingClientRect(); s.style.setProperty('--mx', ((pe.clientX - b.left) / b.width - .5).toFixed(2)); s.style.setProperty('--my', ((pe.clientY - b.top) / b.height - .5).toFixed(2)); pe = null; });
    pe = e;
  });
  area.addEventListener('pointerleave', function () { s.style.setProperty('--mx', 0); s.style.setProperty('--my', 0); });
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-outline-marquee-scroll",
    name: "Faixas de Texto Vazado Correndo em Sentidos Opostos",
    category: "fundos",
    categoryLabel: "Fundos & Texturas",
    description: "Atrás do conteúdo da seção, duas linhas de texto gigante só com contorno (uma verde, outra laranja, bem transparentes) deslizam em sentidos opostos conforme a página rola. Dá movimento ao fundo sem distrair.",
    tags: ["Scroll Linked", "Outline Text", "Parallax", "Background", "Marquee"],
    defaultSection: "Fundo de Seção Clara",
    previewType: "vsm-outline-marquee",
    tech: ["Tailwind CSS", "React", "Scroll Events"],
    frameworks: {
      react: `import { useEffect, useRef } from 'react';

export function OutlineMarqueeSection({ lines = ['Simulado #01 · Escrevente TJ/SP · Simulado #01 · Escrevente TJ/SP ·', '70 questões · Redação · Gabarito · 70 questões · Redação · Gabarito ·'], children }) {
  const sec = useRef(null), marq = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0; const r = sec.current.getBoundingClientRect(), h = innerHeight;
      const m = Math.max(0, Math.min(1, (h - r.top) / (h * 1.6))); // 0 quando a seção entra, 1 quando já subiu bastante
      marq.current.style.setProperty('--m', m.toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update(); addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  const base = 'whitespace-nowrap text-[clamp(4.5rem,11vw,10rem)] font-black leading-none tracking-[-.04em] text-transparent will-change-transform';
  return (
    <section ref={sec} className="relative overflow-hidden bg-[#faf9f6] py-32">
      <div ref={marq} aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 grid -translate-y-1/2 gap-[1vw]">
        <div className={base + ' [-webkit-text-stroke:1.5px_rgba(1,51,47,.1)]'} style={{ transform: 'translateX(calc(-10% - var(--m, 0) * 22%))' }}>{lines[0]}</div>
        <div className={base + ' [-webkit-text-stroke:1.5px_rgba(255,129,10,.2)]'} style={{ transform: 'translateX(calc(-40% + var(--m, 0) * 22%))' }}>{lines[1]}</div>
      </div>
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">{children || <h2 className="text-4xl font-black tracking-[-.035em] text-[#01332f]">Resolva em condições de prova</h2>}</div>
    </section>
  );
}`,
      tailwind: `<section class="relative overflow-hidden bg-[#faf9f6] py-32" id="vsmMarqSec">
  <div aria-hidden="true" class="vsm-marq pointer-events-none absolute inset-x-0 top-1/2 grid -translate-y-1/2 gap-[1vw]">
    <div class="whitespace-nowrap text-[clamp(4.5rem,11vw,10rem)] font-black leading-none tracking-[-.04em] text-transparent will-change-transform [-webkit-text-stroke:1.5px_rgba(1,51,47,.1)]" style="transform:translateX(calc(-10% - var(--m,0) * 22%))">Simulado #01 · Escrevente TJ/SP · Simulado #01 · Escrevente TJ/SP ·</div>
    <div class="whitespace-nowrap text-[clamp(4.5rem,11vw,10rem)] font-black leading-none tracking-[-.04em] text-transparent will-change-transform [-webkit-text-stroke:1.5px_rgba(255,129,10,.2)]" style="transform:translateX(calc(-40% + var(--m,0) * 22%))">70 questões · Redação · Gabarito · 70 questões · Redação · Gabarito ·</div>
  </div>
  <div class="relative z-10 mx-auto max-w-3xl px-6 text-center"><h2 class="text-4xl font-black tracking-[-.035em] text-[#01332f]">Resolva em condições de prova</h2></div>
</section>
<script>
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var sec = document.getElementById('vsmMarqSec'), m = sec.querySelector('.vsm-marq'), ticking = false;
  function update() { ticking = false; var r = sec.getBoundingClientRect(), h = innerHeight; m.style.setProperty('--m', Math.max(0, Math.min(1, (h - r.top) / (h * 1.6))).toFixed(3)); }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true }); update();
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-mockup-rise",
    name: "Mockup que Levanta de Deitado com a Rolagem",
    category: "midia",
    categoryLabel: "Fotos, Vídeos & Mockups",
    description: "A imagem do produto chega deitada para trás (40° em perspectiva), menor e transparente, e vai levantando até ficar de frente e no tamanho cheio conforme a pessoa rola. Já de frente, ainda inclina de leve para o lado do mouse.",
    tags: ["Scroll Linked", "Perspective", "RotateX", "Mouse Tilt", "Product Shot"],
    defaultSection: "Apresentação do Produto / Material",
    previewType: "vsm-mockup-rise",
    tech: ["Tailwind CSS", "React", "Scroll Events", "CSS 3D Transforms"],
    frameworks: {
      react: `import { useEffect, useRef } from 'react';

const ease = (t) => 1 - Math.pow(1 - t, 3);

export function RisingMockup({ src = '/imagens/mockup.webp', alt = '' }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current, area = el.closest('section') || el.parentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.style.setProperty('--f', 1); return; }
    let raf = 0;
    const update = () => {
      raf = 0; const r = el.getBoundingClientRect(), h = innerHeight;
      const p = Math.max(0, Math.min(1, (h - r.top) / (h * .5))); // começa quando o topo entra, termina na metade da tela
      el.style.setProperty('--f', ease(p).toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    const move = (e) => { const b = area.getBoundingClientRect(); el.style.setProperty('--mx', ((e.clientX - b.left) / b.width - .5).toFixed(2)); el.style.setProperty('--my', ((e.clientY - b.top) / b.height - .5).toFixed(2)); };
    const leave = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); };
    update(); addEventListener('scroll', on, { passive: true });
    if (matchMedia('(hover: hover)').matches) { area.addEventListener('pointermove', move); area.addEventListener('pointerleave', leave); }
    return () => { removeEventListener('scroll', on); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={box} className="mx-auto w-full max-w-[1100px] [perspective:1400px]" style={{ '--f': 0, '--mx': 0, '--my': 0 }}>
      <div className="origin-bottom [perspective:1400px]" style={{ transform: 'rotateX(calc((1 - var(--f)) * 40deg)) scale(calc(.82 + var(--f) * .18))', opacity: 'calc(.25 + var(--f) * .75)' }}>
        <img src={src} alt={alt} loading="lazy" className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: 'rotateX(calc(var(--my) * -8deg)) rotateY(calc(var(--mx) * 12deg))' }} />
      </div>
    </div>
  );
}`,
      tailwind: `<div class="vsm-rise mx-auto w-full max-w-[1100px] [perspective:1400px]" style="--f:0;--mx:0;--my:0">
  <div class="origin-bottom [perspective:1400px]" style="transform:rotateX(calc((1 - var(--f)) * 40deg)) scale(calc(.82 + var(--f) * .18));opacity:calc(.25 + var(--f) * .75)">
    <img src="/imagens/mockup.webp" alt="" loading="lazy" class="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style="transform:rotateX(calc(var(--my) * -8deg)) rotateY(calc(var(--mx) * 12deg))">
  </div>
</div>
<script>
(function () {
  var el = document.querySelector('.vsm-rise'), area = el.closest('section') || el.parentElement, ticking = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--f', 1); return; }
  function update() { ticking = false; var r = el.getBoundingClientRect(), h = innerHeight, p = Math.max(0, Math.min(1, (h - r.top) / (h * .5))); el.style.setProperty('--f', (1 - Math.pow(1 - p, 3)).toFixed(3)); }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true }); update();
  if (matchMedia('(hover: hover)').matches) {
    area.addEventListener('pointermove', function (e) { var b = area.getBoundingClientRect(); el.style.setProperty('--mx', ((e.clientX - b.left) / b.width - .5).toFixed(2)); el.style.setProperty('--my', ((e.clientY - b.top) / b.height - .5).toFixed(2)); });
    area.addEventListener('pointerleave', function () { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); });
  }
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-contour-drift",
    name: "Curvas de Nível Girando no Fundo",
    category: "fundos",
    categoryLabel: "Fundos & Texturas",
    description: "Anéis irregulares concêntricos, como as curvas de nível de um mapa topográfico, gerados em SVG e girando bem devagar atrás do conteúdo. Alterna linhas laranja e verdes quase transparentes. Ótimo para seções sobre mapas, dados ou análise.",
    tags: ["SVG", "Generative", "Rotate", "Topographic", "Background"],
    defaultSection: "Fundo de Seção Escura",
    previewType: "vsm-contour",
    tech: ["Tailwind CSS", "React", "SVG", "CSS Keyframes"],
    frameworks: {
      react: `import { useMemo } from 'react';

function contourPaths(rings = 14) {
  const out = [];
  for (let k = 1; k <= rings; k++) {
    const r0 = k * 36, pts = [];
    for (let a = 0; a <= 64; a++) {
      const t = a / 64 * Math.PI * 2, r = r0 + Math.sin(t * 3 + k * .7) * (10 + k * 2) + Math.cos(t * 5 - k) * (6 + k);
      pts.push((a ? 'L' : 'M') + (Math.cos(t) * r).toFixed(1) + ' ' + (Math.sin(t) * r).toFixed(1));
    }
    out.push(pts.join('') + 'Z');
  }
  return out;
}

export function ContourBackground({ children }) {
  const paths = useMemo(() => contourPaths(), []);
  return (
    <section className="relative overflow-hidden bg-[#01332f] py-28 text-white">
      <style>{'@keyframes vsmDrift{to{rotate:360deg}}'}</style>
      <svg aria-hidden viewBox="-550 -550 1100 1100" className="pointer-events-none absolute left-[30%] top-1/2 h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 motion-reduce:![animation:none] max-lg:left-1/2 max-lg:top-1/4"
        style={{ animation: 'vsmDrift 80s linear infinite' }}>
        {paths.map((d, i) => <path key={i} d={d} fill="none" strokeWidth="1.4" stroke={(i + 1) % 3 === 0 ? 'rgba(59,182,119,.16)' : 'rgba(255,129,10,.16)'} />)}
      </svg>
      <div className="relative z-10 mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}`,
      tailwind: `<style>@keyframes vsmDrift{to{rotate:360deg}} @media (prefers-reduced-motion:reduce){.vsm-contour{animation:none!important}}</style>
<section class="relative overflow-hidden bg-[#01332f] py-28 text-white">
  <svg class="vsm-contour pointer-events-none absolute left-[30%] top-1/2 h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 max-lg:left-1/2 max-lg:top-1/4" id="vsmContour" viewBox="-550 -550 1100 1100" aria-hidden="true" style="animation:vsmDrift 80s linear infinite"></svg>
  <div class="relative z-10 mx-auto max-w-6xl px-6"><h2 class="text-4xl font-black">Seu conteúdo</h2></div>
</section>
<script>
(function () {
  var d = '';
  for (var k = 1; k <= 14; k++) {
    var r0 = k * 36, pts = [];
    for (var a = 0; a <= 64; a++) {
      var t = a / 64 * Math.PI * 2, r = r0 + Math.sin(t * 3 + k * .7) * (10 + k * 2) + Math.cos(t * 5 - k) * (6 + k);
      pts.push((a ? 'L' : 'M') + (Math.cos(t) * r).toFixed(1) + ' ' + (Math.sin(t) * r).toFixed(1));
    }
    d += '<path d="' + pts.join('') + 'Z" fill="none" stroke-width="1.4" stroke="' + (k % 3 === 0 ? 'rgba(59,182,119,.16)' : 'rgba(255,129,10,.16)') + '"/>';
  }
  document.getElementById('vsmContour').innerHTML = d;
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-strike-loop",
    name: "Palavra Riscada que Some e Volta",
    category: "textos",
    categoryLabel: "Títulos & Textos",
    description: "Uma barra laranja arredondada risca a palavra da esquerda para a direita, fica um tempo, some esmaecendo e risca de novo. Ótimo para frases do tipo 'Pare de estudar tudo'.",
    tags: ["Strikethrough", "Loop", "Emphasis", "CSS Only"],
    defaultSection: "H2 de Seção",
    previewType: "vsm-strike",
    tech: ["Tailwind CSS", "React", "CSS Keyframes"],
    frameworks: {
      react: `export function StrikeWord({ children = 'tudo' }) {
  return (
    <span className="relative inline-block">
      <style>{'@keyframes vsmStrike{0%,12%{transform:scaleX(0)}38%,78%{transform:scaleX(1);opacity:1}92%,100%{transform:scaleX(1);opacity:0}}'}</style>
      {children}
      <span aria-hidden className="absolute -inset-x-[4%] top-[54%] h-[.12em] origin-left rounded-full bg-[#ff810a] motion-reduce:![animation:none]" style={{ animation: 'vsmStrike 3.6s cubic-bezier(.22,1,.36,1) infinite' }} />
    </span>
  );
}

// Uso: <h2>Pare de estudar <StrikeWord>tudo</StrikeWord>. Estude o que cai.</h2>`,
      tailwind: `<style>@keyframes vsmStrike{0%,12%{transform:scaleX(0)}38%,78%{transform:scaleX(1);opacity:1}92%,100%{transform:scaleX(1);opacity:0}} @media (prefers-reduced-motion:reduce){.vsm-strike{animation:none!important}}</style>
<h2 class="text-4xl font-black tracking-[-.035em] text-white">Pare de estudar <span class="relative inline-block">tudo<span aria-hidden="true" class="vsm-strike absolute -inset-x-[4%] top-[54%] h-[.12em] origin-left rounded-full bg-[#ff810a]" style="animation:vsmStrike 3.6s cubic-bezier(.22,1,.36,1) infinite"></span></span>. Estude o que <em class="not-italic text-[#ff810a]">cai</em>.</h2>`
    }
  },
  {
    ...B,
    id: "vivi-sim-fan-lens",
    name: "Páginas em Leque 3D com Lupa Passeando",
    category: "midia",
    categoryLabel: "Fotos, Vídeos & Mockups",
    description: "Três páginas reais do material abrem em leque 3D conforme a seção entra na tela. Uma lupa com cabo flutua acima da página do meio e passeia pelos pontos mais importantes (para, anda, para), mostrando o que está embaixo ampliado 2,4x. A cena inclina com o mouse.",
    tags: ["CSS 3D", "Magnifier", "Scroll Linked", "Mouse Tilt", "Product Shot"],
    defaultSection: "Apresentação do Material / Dados",
    previewType: "vsm-fan-lens",
    tech: ["Tailwind CSS", "React", "CSS 3D Transforms", "requestAnimationFrame"],
    frameworks: {
      react: `import { useEffect, useRef } from 'react';

// pts: pontos (fração da página) por onde a lupa passa; o último repete o primeiro para fechar o loop
const PTS = [[.22, .21], [.72, .21], [.91, .21], [.74, .24], [.66, .27], [.85, .33], [.73, .4], [.22, .21]];
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

export function FanPagesLens({ left = '/imagens/pagina-a.webp', right = '/imagens/pagina-b.webp', center = '/imagens/pagina-tabela.webp', pts = PTS, zoom = 2.4 }) {
  const box = useRef(null), page = useRef(null), lens = useRef(null), glass = useRef(null);
  useEffect(() => {
    const el = box.current, area = el.closest('section') || el.parentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W, H, b, x = pts[0][0], y = pts[0][1], i = 0, t0 = 0, on = false, raf = 0, sraf = 0;
    const measure = () => { W = page.current.offsetWidth; H = page.current.offsetHeight; b = glass.current.clientWidth / 2; };
    const place = (fx, fy) => {
      lens.current.style.setProperty('--lx', (fx * W).toFixed(1)); lens.current.style.setProperty('--ly', (fy * H).toFixed(1));
      glass.current.style.backgroundSize = (W * zoom).toFixed(1) + 'px auto';
      glass.current.style.backgroundPosition = (b - fx * W * zoom).toFixed(1) + 'px ' + (b - fy * H * zoom).toFixed(1) + 'px';
    };
    function step(now) {
      if (!on) { raf = 0; return; }
      if (!t0) t0 = now;
      let k = (now - t0) / 1000, a = pts[i], c = pts[i + 1];
      if (k > 2.2) { i = (i + 1) % (pts.length - 1); t0 = now; k = 0; a = pts[i]; c = pts[i + 1]; }
      const m = Math.max(0, Math.min(1, (k - 1.1) / 1.1)), e = m < .5 ? 4 * m * m * m : 1 - Math.pow(-2 * m + 2, 3) / 2; // para 1,1s, anda 1,1s
      x = a[0] + (c[0] - a[0]) * e; y = a[1] + (c[1] - a[1]) * e; place(x, y);
      raf = requestAnimationFrame(step);
    }
    // leque abre com a rolagem
    const scroll = () => { sraf = 0; const r = el.getBoundingClientRect(), h = innerHeight; el.style.setProperty('--f', easeOut(Math.max(0, Math.min(1, (h - r.top) / (h * .55)))).toFixed(3)); };
    const onScroll = () => { if (!sraf) sraf = requestAnimationFrame(scroll); };
    const move = (e) => { const r = area.getBoundingClientRect(); el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(2)); el.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(2)); };
    const leave = () => { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); };
    const onResize = () => { measure(); place(x, y); };
    measure(); place(x, y); addEventListener('resize', onResize);
    let io;
    if (reduce) el.style.setProperty('--f', 1);
    else {
      scroll(); addEventListener('scroll', onScroll, { passive: true });
      io = new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on && !raf) raf = requestAnimationFrame(step); }); io.observe(page.current);
      if (matchMedia('(hover: hover)').matches) { area.addEventListener('pointermove', move); area.addEventListener('pointerleave', leave); }
    }
    return () => { removeEventListener('resize', onResize); removeEventListener('scroll', onScroll); io && io.disconnect(); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); cancelAnimationFrame(sraf); };
  }, [pts, zoom]);

  const pg = 'absolute inset-0 overflow-hidden rounded-[.8cqw] bg-white';
  return (
    <div ref={box} aria-hidden className="relative aspect-[1/1.02] w-full [container-type:inline-size] [perspective:1500px]" style={{ '--f': 0, '--mx': 0, '--my': 0 }}>
      <span className="pointer-events-none absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,rgba(255,129,10,.24),rgba(255,129,10,0))]" />
      <div className="absolute left-[48%] top-1/2 aspect-[900/1274] w-[53cqw] transition-transform duration-[800ms] ease-[cubic-bezier(.22,1,.36,1)] [transform-style:preserve-3d]"
        style={{ transform: 'translate(-50%,-50%) rotateX(calc(10deg + var(--my) * -12deg)) rotateY(calc(-14deg + var(--mx) * 26deg))' }}>
        <div className={pg + " after:absolute after:inset-0 after:bg-[rgba(0,36,31,.28)] after:content-['']"} style={{ transform: 'translate3d(calc(var(--f) * -19cqw), calc(var(--f) * 3cqw), -9cqw) rotateZ(calc(var(--f) * -9deg))' }}><img src={left} alt="" className="block h-full w-full object-cover" /></div>
        <div className={pg + " after:absolute after:inset-0 after:bg-[rgba(0,36,31,.28)] after:content-['']"} style={{ transform: 'translate3d(calc(var(--f) * 19cqw), calc(var(--f) * 4cqw), -6cqw) rotateZ(calc(var(--f) * 8deg))' }}><img src={right} alt="" className="block h-full w-full object-cover" /></div>
        <div ref={page} className={pg} style={{ transform: 'translateZ(calc(var(--f) * 4cqw))' }}><img src={center} alt="" className="block h-full w-full object-cover" /></div>
        <div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]" style={{ transform: 'translateZ(calc(var(--f) * 4cqw))' }}>
          <div ref={lens} className="absolute left-0 top-0 h-[24cqw] w-[24cqw]" style={{ transform: 'translate3d(calc(var(--lx, 0) * 1px - 12cqw), calc(var(--ly, 0) * 1px - 12cqw), 9cqw)', opacity: 'var(--f)' }}>
            <div ref={glass} className="absolute inset-0 overflow-hidden rounded-full border-[1.1cqw] border-[#ff810a] bg-white bg-no-repeat after:absolute after:inset-0 after:rounded-full after:bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,.45),rgba(255,255,255,0)_38%)] after:content-['']" style={{ backgroundImage: 'url(' + center + ')' }} />
            <i className="absolute left-[82%] top-[82%] h-[14cqw] w-[4cqw] origin-top -rotate-45 rounded-[2cqw] bg-[linear-gradient(90deg,#0b4740,#01332f_60%,#00241f)] before:absolute before:-inset-x-[.6cqw] before:top-0 before:h-[3cqw] before:rounded-[1cqw] before:bg-[#ff810a] before:content-['']" />
          </div>
        </div>
      </div>
    </div>
  );
}`,
      tailwind: `<style>
  .vsm-fanbox{--f:0;--mx:0;--my:0;position:relative;width:100%;aspect-ratio:1/1.02;container-type:inline-size;perspective:1500px}
  .vsm-fan{position:absolute;left:48%;top:50%;width:53cqw;aspect-ratio:900/1274;margin:calc(53cqw * -1274 / 900 / 2) 0 0 -26.5cqw;transform-style:preserve-3d;transform:rotateX(calc(10deg + var(--my) * -12deg)) rotateY(calc(-14deg + var(--mx) * 26deg));transition:transform .8s cubic-bezier(.22,1,.36,1)}
  .vsm-p{position:absolute;inset:0;border-radius:.8cqw;overflow:hidden;background:#fff}
  .vsm-p img{display:block;width:100%;height:100%;object-fit:cover}
  .vsm-pa{transform:translate3d(calc(var(--f) * -19cqw),calc(var(--f) * 3cqw),-9cqw) rotateZ(calc(var(--f) * -9deg))}
  .vsm-pb{transform:translate3d(calc(var(--f) * 19cqw),calc(var(--f) * 4cqw),-6cqw) rotateZ(calc(var(--f) * 8deg))}
  .vsm-pa::after,.vsm-pb::after{content:"";position:absolute;inset:0;background:rgba(0,36,31,.28)}
  .vsm-pm,.vsm-ll{transform:translateZ(calc(var(--f) * 4cqw))}
  .vsm-ll{position:absolute;inset:0;transform-style:preserve-3d;pointer-events:none}
  .vsm-lens{--lx:0;--ly:0;position:absolute;left:0;top:0;width:24cqw;height:24cqw;transform:translate3d(calc(var(--lx) * 1px - 12cqw),calc(var(--ly) * 1px - 12cqw),9cqw);opacity:var(--f)}
  .vsm-glass{position:absolute;inset:0;border-radius:50%;overflow:hidden;border:1.1cqw solid #ff810a;background:#fff url("/imagens/pagina-tabela.webp") no-repeat}
  .vsm-glass::after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.45),rgba(255,255,255,0) 38%)}
  .vsm-handle{position:absolute;left:82%;top:82%;width:4cqw;height:14cqw;border-radius:2cqw;background:linear-gradient(90deg,#0b4740,#01332f 60%,#00241f);transform-origin:50% 0;transform:rotate(-45deg)}
  .vsm-handle::before{content:"";position:absolute;left:-.6cqw;right:-.6cqw;top:0;height:3cqw;border-radius:1cqw;background:#ff810a}
</style>
<div class="vsm-fanbox" id="vsmFan" aria-hidden="true">
  <div class="vsm-fan">
    <div class="vsm-p vsm-pa"><img src="/imagens/pagina-a.webp" alt=""></div>
    <div class="vsm-p vsm-pb"><img src="/imagens/pagina-b.webp" alt=""></div>
    <div class="vsm-p vsm-pm"><img src="/imagens/pagina-tabela.webp" alt=""></div>
    <div class="vsm-ll"><div class="vsm-lens"><div class="vsm-glass"></div><i class="vsm-handle"></i></div></div>
  </div>
</div>
<script>
(function () {
  var box = document.getElementById('vsmFan'), area = box.closest('section') || box.parentElement, page = box.querySelector('.vsm-pm'), lens = box.querySelector('.vsm-lens'), g = box.querySelector('.vsm-glass'), Z = 2.4;
  var pts = [[.22, .21], [.72, .21], [.91, .21], [.74, .24], [.66, .27], [.85, .33], [.73, .4], [.22, .21]], i = 0, t0 = 0, x = pts[0][0], y = pts[0][1], W, H, b, on = false, ticking = false;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function measure() { W = page.offsetWidth; H = page.offsetHeight; b = g.clientWidth / 2; }
  function place(fx, fy) {
    lens.style.setProperty('--lx', (fx * W).toFixed(1)); lens.style.setProperty('--ly', (fy * H).toFixed(1));
    g.style.backgroundSize = (W * Z).toFixed(1) + 'px auto';
    g.style.backgroundPosition = (b - fx * W * Z).toFixed(1) + 'px ' + (b - fy * H * Z).toFixed(1) + 'px';
  }
  measure(); place(x, y); addEventListener('resize', function () { measure(); place(x, y); });
  if (reduce) { box.style.setProperty('--f', 1); return; }
  function step(now) {
    if (!on) return;
    if (!t0) t0 = now;
    var k = (now - t0) / 1000, a = pts[i], c = pts[i + 1];
    if (k > 2.2) { i = (i + 1) % (pts.length - 1); t0 = now; k = 0; a = pts[i]; c = pts[i + 1]; }
    var m = Math.max(0, Math.min(1, (k - 1.1) / 1.1)), e = m < .5 ? 4 * m * m * m : 1 - Math.pow(-2 * m + 2, 3) / 2;
    x = a[0] + (c[0] - a[0]) * e; y = a[1] + (c[1] - a[1]) * e; place(x, y);
    requestAnimationFrame(step);
  }
  new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on) requestAnimationFrame(step); }).observe(page);
  function scroll() { ticking = false; var r = box.getBoundingClientRect(), h = innerHeight, p = Math.max(0, Math.min(1, (h - r.top) / (h * .55))); box.style.setProperty('--f', (1 - Math.pow(1 - p, 3)).toFixed(3)); }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(scroll); } }, { passive: true }); scroll();
  if (matchMedia('(hover: hover)').matches) {
    area.addEventListener('pointermove', function (e) { var r = area.getBoundingClientRect(); box.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(2)); box.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(2)); });
    area.addEventListener('pointerleave', function () { box.style.setProperty('--mx', 0); box.style.setProperty('--my', 0); });
  }
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-heat-bars-count",
    name: "Barras de Calor que Enchem com a Rolagem e Contam",
    category: "numeros",
    categoryLabel: "Números & Contadores",
    description: "Lista de disciplinas com barras grossas que enchem em cascata conforme a pessoa rola (cada uma no seu tamanho proporcional), num degradê do laranja claro até o tom mais 'quente'. Quando as barras começam a encher, os números de cada linha contam de 0 até o valor.",
    tags: ["Scroll Linked", "Bar Chart", "Count Up", "Stagger", "Data"],
    defaultSection: "Dados / Mapa de Calor",
    previewType: "vsm-heat-bars",
    tech: ["Tailwind CSS", "React", "Scroll Events"],
    frameworks: {
      react: `import { useEffect, useRef, useState } from 'react';

const DATA = [
  { label: 'Língua Portuguesa', n: 135, color: '#d9650a' },
  { label: 'Informática', n: 75, color: '#ff810a' },
  { label: 'Raciocínio Lógico', n: 51, color: '#ff810a' },
  { label: 'Direito Administrativo', n: 41, color: '#f8ab6a' },
];
const ease = (t) => 1 - Math.pow(1 - t, 3);

function Count({ to, go }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!go) return;
    let raf, t0 = performance.now();
    const tick = () => { const k = Math.min((performance.now() - t0) / 1100, 1); setV(Math.round(to * ease(k))); if (k < 1) raf = requestAnimationFrame(tick); };
    tick(); return () => cancelAnimationFrame(raf);
  }, [go, to]);
  return v;
}

export function HeatBars({ data = DATA, unit = 'questões' }) {
  const list = useRef(null), [p, setP] = useState(0), [go, setGo] = useState(false);
  const max = Math.max(...data.map((d) => d.n));
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); setGo(true); return; }
    let raf = 0;
    const update = () => {
      raf = 0; const r = list.current.getBoundingClientRect(), h = innerHeight;
      const v = Math.max(0, Math.min(1, (h * .95 - r.top) / (h * .4))); // de 95% a 55% da tela
      setP(v); if (v > 0) setGo(true);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update(); addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <ul ref={list} className="grid list-none gap-[18px] p-0">
      {data.map((d, i) => {
        const v = ease(Math.max(0, Math.min(1, p * 1.6 - i * .2)));
        return (
          <li key={d.label} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2">
            <span className="font-extrabold text-white">{d.label}</span>
            <b className="text-xl font-black tracking-[-.03em] text-white tabular-nums"><Count to={d.n} go={go} /> <small className="text-xs font-bold tracking-normal text-white/60">{unit}</small></b>
            <i className="col-span-full h-3 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full rounded-full" style={{ width: (d.n / max) * v * 100 + '%', background: 'linear-gradient(90deg,#f8ab6a,' + d.color + ')' }} />
            </i>
          </li>
        );
      })}
    </ul>
  );
}`,
      tailwind: `<ul class="vsm-bars grid list-none gap-[18px] p-0">
  <li class="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2" style="--w:1;--c:#d9650a"><span class="font-extrabold text-white">Língua Portuguesa</span><b class="text-xl font-black text-white tabular-nums" data-n="135">135</b><i class="col-span-full h-3 overflow-hidden rounded-full bg-white/10"><span class="block h-full rounded-full bg-[linear-gradient(90deg,#f8ab6a,var(--c))]" style="width:calc(var(--w) * var(--v,0) * 100%)"></span></i></li>
  <li class="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2" style="--w:.556;--c:#ff810a"><span class="font-extrabold text-white">Informática</span><b class="text-xl font-black text-white tabular-nums" data-n="75">75</b><i class="col-span-full h-3 overflow-hidden rounded-full bg-white/10"><span class="block h-full rounded-full bg-[linear-gradient(90deg,#f8ab6a,var(--c))]" style="width:calc(var(--w) * var(--v,0) * 100%)"></span></i></li>
  <li class="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2" style="--w:.378;--c:#ff810a"><span class="font-extrabold text-white">Raciocínio Lógico</span><b class="text-xl font-black text-white tabular-nums" data-n="51">51</b><i class="col-span-full h-3 overflow-hidden rounded-full bg-white/10"><span class="block h-full rounded-full bg-[linear-gradient(90deg,#f8ab6a,var(--c))]" style="width:calc(var(--w) * var(--v,0) * 100%)"></span></i></li>
  <li class="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2" style="--w:.304;--c:#f8ab6a"><span class="font-extrabold text-white">Direito Administrativo</span><b class="text-xl font-black text-white tabular-nums" data-n="41">41</b><i class="col-span-full h-3 overflow-hidden rounded-full bg-white/10"><span class="block h-full rounded-full bg-[linear-gradient(90deg,#f8ab6a,var(--c))]" style="width:calc(var(--w) * var(--v,0) * 100%)"></span></i></li>
</ul>
<script>
(function () {
  var list = document.querySelector('.vsm-bars'), lis = [].slice.call(list.children), done = false, ticking = false;
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { lis.forEach(function (li) { li.style.setProperty('--v', 1); }); return; }
  lis.forEach(function (li) { li.querySelector('b').textContent = '0'; });
  function count(b) { var to = +b.dataset.n, t0 = performance.now(); (function tick() { var k = Math.min((performance.now() - t0) / 1100, 1); b.textContent = Math.round(to * ease(k)); if (k < 1) requestAnimationFrame(tick); })(); }
  function update() {
    ticking = false; var r = list.getBoundingClientRect(), h = innerHeight, p = Math.max(0, Math.min(1, (h * .95 - r.top) / (h * .4)));
    lis.forEach(function (li, i) { li.style.setProperty('--v', ease(Math.max(0, Math.min(1, p * 1.6 - i * .2))).toFixed(3)); });
    if (!done && p > 0) { done = true; lis.forEach(function (li) { count(li.querySelector('b')); }); }
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true }); update();
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-photo-outline-reveal",
    name: "Foto que se Revela com Contorno Desenhado e Traços Correndo",
    category: "midia",
    categoryLabel: "Fotos, Vídeos & Mockups",
    description: "Conforme a pessoa rola, a foto se revela de baixo para cima (clip-path arredondado) enquanto um contorno laranja vai se desenhando em volta dela. Quando o contorno fecha, dois traços curtos (verde e menta) passam a correr pela borda sem parar.",
    tags: ["Scroll Linked", "Clip Path", "SVG Stroke", "Photo Reveal", "Loop"],
    defaultSection: "Sobre / Quem é o Especialista",
    previewType: "vsm-photo-outline",
    tech: ["Tailwind CSS", "React", "SVG", "Scroll Events"],
    frameworks: {
      react: `import { useEffect, useRef } from 'react';

export function OutlinedPhotoReveal({ src = '/imagens/foto.webp', alt = '' }) {
  const fig = useRef(null);
  useEffect(() => {
    const el = fig.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--r', 1); return; }
    let raf = 0;
    const update = () => { raf = 0; const r = el.getBoundingClientRect(), h = innerHeight; el.style.setProperty('--r', Math.max(0, Math.min(1, (h - r.top) / (h * .6))).toFixed(3)); };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  const rect = { x: 2.5, y: 2.5, rx: 38, ry: 38, pathLength: 1, style: { width: 'calc(100% - 5px)', height: 'calc(100% - 5px)' } };
  return (
    <figure ref={fig} className="relative m-0" style={{ '--r': 0 }}>
      <style>{'@keyframes vsmRun{to{stroke-dashoffset:-1}}'}</style>
      <svg aria-hidden className="pointer-events-none absolute -left-3.5 -top-3.5 h-[calc(100%+28px)] w-[calc(100%+28px)] overflow-visible">
        <rect {...rect} fill="none" stroke="#ff810a" strokeWidth="2.5" strokeDasharray="1" style={{ ...rect.style, strokeDashoffset: 'calc(1 - var(--r))' }} />
        {['#01332f', '#3bb677'].map((c, i) => (
          <rect key={c} {...rect} fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" strokeDasharray=".1 .9" className="motion-reduce:![animation:none]"
            style={{ ...rect.style, opacity: 'calc(var(--r) * 4 - 3)', animation: 'vsmRun 7s linear infinite', animationDelay: i * -3.5 + 's' }} />
        ))}
      </svg>
      <div className="relative overflow-hidden rounded-[28px]" style={{ clipPath: 'inset(calc((1 - var(--r)) * 45%) 0 0 0 round 28px)' }}>
        <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      </div>
    </figure>
  );
}`,
      tailwind: `<style>
  @keyframes vsmRun{to{stroke-dashoffset:-1}}
  .vsm-photo rect{fill:none;width:calc(100% - 5px);height:calc(100% - 5px)}
  .vsm-photo .ln{stroke:#ff810a;stroke-width:2.5;stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--r))}
  .vsm-photo .run{stroke:#01332f;stroke-width:5;stroke-linecap:round;stroke-dasharray:.1 .9;opacity:calc(var(--r) * 4 - 3);animation:vsmRun 7s linear infinite}
  .vsm-photo .run-b{stroke:#3bb677;animation-delay:-3.5s}
  @media (prefers-reduced-motion:reduce){.vsm-photo .run{animation:none}}
</style>
<figure class="vsm-photo relative m-0" style="--r:0">
  <svg aria-hidden="true" class="pointer-events-none absolute -left-3.5 -top-3.5 h-[calc(100%+28px)] w-[calc(100%+28px)] overflow-visible">
    <rect class="ln" x="2.5" y="2.5" rx="38" ry="38" pathLength="1"/><rect class="run" x="2.5" y="2.5" rx="38" ry="38" pathLength="1"/><rect class="run run-b" x="2.5" y="2.5" rx="38" ry="38" pathLength="1"/>
  </svg>
  <div class="relative overflow-hidden rounded-[28px]" style="clip-path:inset(calc((1 - var(--r)) * 45%) 0 0 0 round 28px)"><img src="/imagens/foto.webp" alt="" class="block h-auto w-full"></div>
</figure>
<script>
(function () {
  var el = document.querySelector('.vsm-photo'), ticking = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--r', 1); return; }
  function update() { ticking = false; var r = el.getBoundingClientRect(), h = innerHeight; el.style.setProperty('--r', Math.max(0, Math.min(1, (h - r.top) / (h * .6))).toFixed(3)); }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true }); update();
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-year-timeline",
    name: "Linha do Tempo que Enche e Conta os Anos",
    category: "etapas",
    categoryLabel: "Etapas & Linha do Tempo",
    description: "Uma linha horizontal com três paradas enche num degradê menta > laranja conforme a rolagem. Cada bolinha acende ao ser alcançada e o número dela conta a partir de um valor inicial (1960 > 1994, 1994 > 2015, 0 > +20). No celular a linha fica vertical. No fim da página ela sempre fecha completa.",
    tags: ["Scroll Linked", "Timeline", "Count Up", "Milestones", "Responsive"],
    defaultSection: "Sobre / Trajetória",
    previewType: "vsm-year-timeline",
    tech: ["Tailwind CSS", "React", "Scroll Events"],
    frameworks: {
      react: `import { useEffect, useRef, useState } from 'react';

const STOPS = [
  { from: 1960, to: 1994, label: 'no mercado de concursos' },
  { from: 1994, to: 2015, label: 'planejamento estratégico de estudos' },
  { from: 0, to: 20, pre: '+', label: 'órgãos com alunos aprovados' },
];
const ease = (t) => 1 - Math.pow(1 - t, 3);

function Year({ s, on }) {
  const [v, setV] = useState(s.from);
  useEffect(() => {
    if (!on) return;
    let raf, t0 = performance.now();
    const tick = () => { const k = Math.min((performance.now() - t0) / 1100, 1); setV(Math.round(s.from + (s.to - s.from) * ease(k))); if (k < 1) raf = requestAnimationFrame(tick); };
    tick(); return () => cancelAnimationFrame(raf);
  }, [on]);
  return (s.pre || '') + v;
}

export function YearTimeline({ stops = STOPS }) {
  const line = useRef(null), [l, setL] = useState(0), [lit, setLit] = useState([]);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setL(1); setLit(stops.map(() => true)); return; }
    let raf = 0;
    const update = () => {
      raf = 0; const r = line.current.getBoundingClientRect(), h = innerHeight;
      let v = Math.max(0, Math.min(1, (h * .95 - r.top) / (h * .27)));
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) v = 1; // fim da página: completa
      setL(v); setLit((old) => stops.map((_, i) => old[i] || (v > 0 && v >= i / (stops.length - 1) - .001)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [stops.length]);
  return (
    <div ref={line} className="relative grid gap-0 sm:grid-cols-3 sm:gap-[18px]">
      {/* trilho e preenchimento: horizontal no PC, vertical no celular */}
      <span className="absolute bottom-0 left-[9px] top-0 w-[3px] rounded bg-[#c8ddd9] sm:bottom-auto sm:left-0 sm:right-0 sm:top-[13px] sm:h-[3px] sm:w-auto" />
      <span className="absolute left-[9px] top-0 w-[3px] rounded bg-[linear-gradient(180deg,#3bb677,#ff810a)] sm:top-[13px] sm:h-[3px] sm:bg-[linear-gradient(90deg,#3bb677,#ff810a)] max-sm:!h-[var(--fill)] sm:!w-[var(--fill)]"
        style={{ '--fill': l * 100 + '%' }} />
      {stops.map((s, i) => (
        <div key={i} className="relative z-10 pb-[26px] pl-10 sm:pb-0 sm:pl-0 sm:pt-[42px]">
          <span className={'absolute left-0 top-1 h-[21px] w-[21px] rounded-full border-[3px] transition-colors duration-[400ms] ' + (lit[i] ? 'border-[#ff810a] bg-[#ff810a]' : 'border-[#c8ddd9] bg-[#faf9f6]')} />
          <b className="block text-[clamp(1.9rem,3.6vw,2.4rem)] font-black leading-none tracking-[-.05em] text-[#01332f] tabular-nums"><Year s={s} on={!!lit[i]} /></b>
          <span className="mt-2 block text-sm leading-snug text-[#5e5e5e]">{s.label}</span>
        </div>
      ))}
    </div>
  );
}`,
      tailwind: `<style>
  .vsm-line{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
  .vsm-line::before{content:"";position:absolute;left:0;right:0;top:13px;height:3px;border-radius:3px;background:#c8ddd9}
  .vsm-line::after{content:"";position:absolute;left:0;top:13px;height:3px;border-radius:3px;width:calc(var(--l,0) * 100%);background:linear-gradient(90deg,#3bb677,#ff810a)}
  .vsm-stop{position:relative;z-index:1;padding-top:42px}
  .vsm-stop::before{content:"";position:absolute;left:0;top:4px;width:21px;height:21px;border-radius:50%;background:#faf9f6;border:3px solid #c8ddd9;transition:background .4s,border-color .4s}
  .vsm-stop.is-on::before{background:#ff810a;border-color:#ff810a}
  @media (max-width:640px){
    .vsm-line{grid-template-columns:1fr;gap:0}
    .vsm-line::before,.vsm-line::after{left:9px;right:auto;top:0;bottom:0;width:3px;height:auto}
    .vsm-line::after{height:calc(var(--l,0) * 100%);bottom:auto;background:linear-gradient(180deg,#3bb677,#ff810a)}
    .vsm-stop{padding:0 0 26px 40px}
  }
</style>
<div class="vsm-line" aria-hidden="true">
  <div class="vsm-stop"><b class="block text-[clamp(1.9rem,3.6vw,2.4rem)] font-black leading-none tracking-[-.05em] text-[#01332f] tabular-nums" data-n="1994" data-from="1960">1994</b><span class="mt-2 block text-sm text-[#5e5e5e]">no mercado de concursos</span></div>
  <div class="vsm-stop"><b class="block text-[clamp(1.9rem,3.6vw,2.4rem)] font-black leading-none tracking-[-.05em] text-[#01332f] tabular-nums" data-n="2015" data-from="1994">2015</b><span class="mt-2 block text-sm text-[#5e5e5e]">planejamento estratégico de estudos</span></div>
  <div class="vsm-stop"><b class="block text-[clamp(1.9rem,3.6vw,2.4rem)] font-black leading-none tracking-[-.05em] text-[#01332f] tabular-nums" data-n="20" data-from="0" data-pre="+">+20</b><span class="mt-2 block text-sm text-[#5e5e5e]">órgãos com alunos aprovados</span></div>
</div>
<script>
(function () {
  var line = document.querySelector('.vsm-line'), stops = line.querySelectorAll('.vsm-stop'), counted = [], ticking = false;
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { line.style.setProperty('--l', 1); stops.forEach(function (s) { s.classList.add('is-on'); }); return; }
  stops.forEach(function (s) { var b = s.querySelector('b'); b.textContent = (b.dataset.pre || '') + b.dataset.from; });
  function count(b) { var to = +b.dataset.n, from = +(b.dataset.from || 0), pre = b.dataset.pre || '', t0 = performance.now(); (function tick() { var k = Math.min((performance.now() - t0) / 1100, 1); b.textContent = pre + Math.round(from + (to - from) * ease(k)); if (k < 1) requestAnimationFrame(tick); })(); }
  function update() {
    ticking = false; var r = line.getBoundingClientRect(), h = innerHeight, l = Math.max(0, Math.min(1, (h * .95 - r.top) / (h * .27)));
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) l = 1;
    line.style.setProperty('--l', l.toFixed(3));
    stops.forEach(function (s, i) { var on = l >= i / (stops.length - 1) - .001 && l > 0; s.classList.toggle('is-on', on); if (on && !counted[i]) { counted[i] = true; count(s.querySelector('b')); } });
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true }); addEventListener('resize', update); update();
})();
</script>`
    }
  },
  {
    ...B,
    id: "vivi-sim-stamps-drop",
    name: "Carimbos Tracejados que Batem na Tela",
    category: "depoimentos",
    categoryLabel: "Depoimentos & Prova Social",
    description: "Nomes de órgãos, clientes ou conquistas viram carimbos com borda tracejada, cada um levemente torto. Quando entram na tela eles 'batem' um a um: chegam grandes e transparentes e encaixam no tamanho com um quiquezinho. As cores alternam entre laranja, verde e menta.",
    tags: ["Stagger", "Stamp", "Overshoot", "IntersectionObserver", "Social Proof"],
    defaultSection: "Prova Social / Sobre",
    previewType: "vsm-stamps",
    tech: ["Tailwind CSS", "React", "IntersectionObserver"],
    frameworks: {
      react: `import { useEffect, useRef, useState } from 'react';

const ITEMS = ['TJ/SP', 'Receita Federal', 'INSS', 'Banco do Brasil', 'BNDES', 'Polícia Civil/SP'];
const ROTS = [-4, 3, -2, 5, -5, 2];
const TONES = ['border-[#ff810a] text-[#d96a00]', 'border-[#3bb677] text-[#24895a]', 'border-[#01332f] text-[#01332f]'];

export function StampsDrop({ items = ITEMS }) {
  const ref = useRef(null), [inView, setIn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIn(true); io.disconnect(); } }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    io.observe(ref.current); return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="flex flex-wrap gap-x-3.5 gap-y-3">
      {items.map((t, i) => (
        <span key={t}
          className={'rounded-lg border-2 border-dashed px-3.5 py-2 text-sm font-black uppercase tracking-[.06em] transition-[opacity,transform] duration-[250ms,450ms] ease-[ease,cubic-bezier(.3,1.6,.5,1)] motion-reduce:!scale-100 motion-reduce:!opacity-100 motion-reduce:transition-none ' + TONES[i % 3] + (inView ? ' scale-100 opacity-100' : ' scale-[1.8] opacity-0')}
          style={{ rotate: ROTS[i % ROTS.length] + 'deg', transitionDelay: i * 120 + 'ms' }}>
          {t}
        </span>
      ))}
    </div>
  );
}`,
      tailwind: `<style>
  .vsm-stamps span{padding:9px 14px;border-radius:8px;border:2px dashed #ff810a;color:#d96a00;font-size:.86rem;font-weight:900;letter-spacing:.06em;text-transform:uppercase;rotate:var(--rt);opacity:0;transform:scale(1.8);transition:opacity .25s,transform .45s cubic-bezier(.3,1.6,.5,1);transition-delay:calc(var(--k) * 120ms)}
  .vsm-stamps span:nth-child(3n){border-color:#01332f;color:#01332f}
  .vsm-stamps span:nth-child(3n+2){border-color:#3bb677;color:#24895a}
  .vsm-stamps.is-in span{opacity:1;transform:none}
  @media (prefers-reduced-motion:reduce){.vsm-stamps span{opacity:1;transform:none;transition:none}}
</style>
<div class="vsm-stamps flex flex-wrap gap-x-3.5 gap-y-3">
  <span style="--k:0;--rt:-4deg">TJ/SP</span><span style="--k:1;--rt:3deg">Receita Federal</span><span style="--k:2;--rt:-2deg">INSS</span>
  <span style="--k:3;--rt:5deg">Banco do Brasil</span><span style="--k:4;--rt:-5deg">BNDES</span><span style="--k:5;--rt:2deg">Polícia Civil/SP</span>
</div>
<script>
(function () {
  var el = document.querySelector('.vsm-stamps');
  if (!('IntersectionObserver' in window)) { el.classList.add('is-in'); return; }
  var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add('is-in'); io.disconnect(); } }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  io.observe(el);
})();
</script>`
    }
  },
];
