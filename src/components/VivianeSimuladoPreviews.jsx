import React from 'react';

// Prévias leves (CSS/SVG puro) dos efeitos da página do Simulado gratuito da Viviane Rocha
const G = '#01332f', O = '#ff810a', CR = '#faf9f6';

// curvas de nível (mesmo gerador do efeito), calculadas uma vez
const CONTOUR = Array.from({ length: 10 }, (_, j) => {
  const k = j + 1, r0 = k * 36, pts = [];
  for (let a = 0; a <= 48; a++) {
    const t = a / 48 * Math.PI * 2, r = r0 + Math.sin(t * 3 + k * .7) * (10 + k * 2) + Math.cos(t * 5 - k) * (6 + k);
    pts.push((a ? 'L' : 'M') + (Math.cos(t) * r).toFixed(1) + ' ' + (Math.sin(t) * r).toFixed(1));
  }
  return pts.join('') + 'Z';
});

// grade do "mapa de calor": cada célula com cor e atraso fixos (pseudo-aleatórios)
const HEAT = ['#3bb677', '#f8ab6a', '#ff810a', '#d9650a'];
const CELLS = Array.from({ length: 16 * 6 }, (_, i) => {
  const r = (Math.sin(i * 12.9898) * 43758.5453) % 1, v = Math.abs(r);
  return v > .62 ? { c: HEAT[Math.floor(v * 37) % 4], d: (v * 9).toFixed(2) } : null;
});

const CSS = `
@keyframes vspHatch{0%,15%{clip-path:inset(0 100% 0 0)}35%,75%{clip-path:inset(0 0 0 0)}90%,100%{clip-path:inset(0 100% 0 0)}}
@keyframes vspTxt{0%,22%{color:#fff}35%,75%{color:${G}}88%,100%{color:#fff}}
@keyframes vspDot{0%,30%{background:transparent;border-color:${O};color:${O}}42%,75%{background:${G};border-color:${G};color:#fff}88%,100%{background:transparent;border-color:${O};color:${O}}}
@keyframes vspLap2{0%,15%{transform:translateY(100%)}45%,100%{transform:translateY(38px)}}
@keyframes vspLap3{0%,50%{transform:translateY(100%)}80%,100%{transform:translateY(76px)}}
@keyframes vspRec1{0%,15%{transform:none;opacity:1}45%,100%{transform:scale(.95);opacity:.45}}
@keyframes vspRec2{0%,50%{transform:none;opacity:1}80%,100%{transform:scale(.95);opacity:.45}}
@keyframes vspHeat{0%,100%{opacity:0}12%{opacity:.85}60%{opacity:.15}}
@keyframes vspFlow{to{background-position:300% 0}}
@keyframes vspSway{0%,100%{transform:rotateX(14deg) rotateY(-26deg) rotateZ(3deg)}50%{transform:rotateX(10deg) rotateY(-8deg) rotateZ(3deg) translateY(-6px)}}
@keyframes vspPages{0%,16%{transform:translateY(0)}22%,38%{transform:translateY(-20%)}44%,60%{transform:translateY(-40%)}66%,82%{transform:translateY(-60%)}88%,100%{transform:translateY(-80%)}}
@keyframes vspFeed{to{transform:translateY(-80%)}}
@keyframes vspMqL{from{transform:translateX(-10%)}to{transform:translateX(-40%)}}
@keyframes vspMqR{from{transform:translateX(-45%)}to{transform:translateX(-15%)}}
@keyframes vspRise{0%,10%{transform:rotateX(40deg) scale(.82);opacity:.25}55%,85%{transform:none;opacity:1}100%{transform:rotateX(40deg) scale(.82);opacity:.25}}
@keyframes vspDrift{to{rotate:360deg}}
@keyframes vspStrike{0%,12%{transform:scaleX(0)}38%,78%{transform:scaleX(1);opacity:1}92%,100%{transform:scaleX(1);opacity:0}}
@keyframes vspFanA{0%,10%{transform:translateZ(-20px)}45%,85%{transform:translate(-46px,6px) rotate(-9deg)}100%{transform:translateZ(-20px)}}
@keyframes vspFanB{0%,10%{transform:translateZ(-20px)}45%,85%{transform:translate(46px,8px) rotate(8deg)}100%{transform:translateZ(-20px)}}
@keyframes vspLens{0%,12%{left:18%;top:16%}25%,37%{left:62%;top:16%}50%,62%{left:58%;top:34%}75%,87%{left:30%;top:46%}100%{left:18%;top:16%}}
@keyframes vspLensBg{0%,12%{background-position:10% 8%}25%,37%{background-position:80% 8%}50%,62%{background-position:75% 40%}75%,87%{background-position:30% 60%}100%{background-position:10% 8%}}
@keyframes vspBar{0%,10%{transform:scaleX(0)}50%,85%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@keyframes vspReveal{0%,8%{clip-path:inset(45% 0 0 0 round 16px)}50%,100%{clip-path:inset(0 0 0 0 round 16px)}}
@keyframes vspDraw{0%,8%{stroke-dashoffset:1}50%,100%{stroke-dashoffset:0}}
@keyframes vspRunIn{0%,50%{opacity:0}60%,100%{opacity:1}}
@keyframes vspRun{to{stroke-dashoffset:-1}}
@keyframes vspLine{0%,10%{transform:scaleX(0)}70%,90%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@keyframes vspStop1{0%,10%,95%,100%{background:${CR};border-color:#c8ddd9}12%,92%{background:${O};border-color:${O}}}
@keyframes vspStop2{0%,40%,95%,100%{background:${CR};border-color:#c8ddd9}42%,92%{background:${O};border-color:${O}}}
@keyframes vspStop3{0%,68%,95%,100%{background:${CR};border-color:#c8ddd9}70%,92%{background:${O};border-color:${O}}}
@keyframes vspStampIn{0%{opacity:0;transform:scale(1.8)}8%{opacity:1}14%,85%{opacity:1;transform:none}95%,100%{opacity:0;transform:none}}
@media (prefers-reduced-motion:reduce){.vsp *{animation:none!important}}
`;

const Box = ({ children, className = '', style }) => (
  <div className={'vsp relative h-44 w-full overflow-hidden rounded-xl border border-white/10 ' + className} style={style}>
    <style>{CSS}</style>
    {children}
  </div>
);

function PencilButton() {
  return (
    <Box className="grid place-items-center" style={{ background: CR }}>
      <div className="relative isolate inline-flex h-12 items-center overflow-hidden rounded-full pl-6 pr-14 text-sm font-extrabold" style={{ background: G, animation: 'vspTxt 3.6s infinite' }}>
        <span className="absolute inset-0 -z-10" style={{ background: `repeating-linear-gradient(-58deg, ${O} 0 7px, #ff9a3c 7px 10px)`, animation: 'vspHatch 3.6s steps(7,end) infinite' }} />
        Quero os dois materiais
        <i className="absolute right-1.5 top-1/2 -mt-[18px] grid h-9 w-9 place-items-center rounded-full border-2" style={{ animation: 'vspDot 3.6s infinite' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </i>
      </div>
    </Box>
  );
}

function LapSections() {
  const lines = (c) => <div className="space-y-1.5 px-5 pt-4"><i className="block h-2 w-2/3 rounded" style={{ background: c }} /><i className="block h-2 w-1/2 rounded opacity-60" style={{ background: c }} /></div>;
  return (
    <Box style={{ background: G }}>
      <div className="absolute inset-0 origin-bottom" style={{ animation: 'vspRec1 5s cubic-bezier(.22,1,.36,1) infinite alternate' }}>{lines('rgba(255,255,255,.7)')}</div>
      <div className="absolute inset-0 rounded-t-[22px]" style={{ background: CR, animation: 'vspLap2 5s cubic-bezier(.22,1,.36,1) infinite alternate' }}>
        <div className="origin-bottom" style={{ animation: 'vspRec2 5s cubic-bezier(.22,1,.36,1) infinite alternate' }}>{lines(G)}</div>
      </div>
      <div className="absolute inset-0 rounded-t-[22px] bg-[#0b4740]" style={{ animation: 'vspLap3 5s cubic-bezier(.22,1,.36,1) infinite alternate' }}>{lines(O)}</div>
    </Box>
  );
}

function Heatmap() {
  return (
    <Box style={{ background: G }}>
      <div className="absolute inset-1.5 grid grid-cols-[repeat(16,1fr)] grid-rows-6 gap-[3px]">
        {CELLS.map((c, i) => (
          <i key={i} className="relative rounded-[2px] bg-white/[.05]">
            {c && <span className="absolute inset-0 rounded-[2px]" style={{ background: c.c, opacity: 0, animation: 'vspHeat 6s ease-out infinite', animationDelay: c.d + 's' }} />}
          </i>
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_28%_50%,rgba(1,51,47,.92),rgba(1,51,47,.4)_65%,transparent_90%)]" />
      <p className="absolute left-5 top-1/2 max-w-[55%] -translate-y-1/2 text-base font-black leading-tight text-white">Descubra o que a banca mais cobra.</p>
    </Box>
  );
}

function HeatText() {
  return (
    <Box className="grid place-items-center px-6 text-center text-white" style={{ background: G }}>
      <p className="text-xl font-black leading-snug tracking-tight">Descubra o que a VUNESP{' '}
        <span className="bg-[linear-gradient(90deg,#ff810a,#ffc58f,#f8ab6a,#ff810a,#ffb061,#ff810a)] bg-[length:300%_100%] bg-clip-text text-transparent" style={{ animation: 'vspFlow 5s linear infinite' }}>mais cobra</span>.
      </p>
    </Box>
  );
}

const Page = ({ tint }) => (
  <div className="h-[46px] border-b border-[#e6e2d9] bg-white p-1.5">
    <i className="block h-1.5 w-2/3 rounded" style={{ background: tint }} />
    <i className="mt-1 block h-1 w-full rounded bg-[#e6e2d9]" /><i className="mt-1 block h-1 w-4/5 rounded bg-[#e6e2d9]" /><i className="mt-1 block h-1 w-3/5 rounded bg-[#e6e2d9]" />
  </div>
);
const pages = [G, O, '#3bb677', '#d9650a', G];

function Devices3D() {
  const dev = (w, h, anim, z, extra) => (
    <div className="absolute rounded-[10px] border border-[#3a5a53] bg-[#0b1917] p-1" style={{ width: w, height: h, boxShadow: '4px 6px 0 #1b322d, 6px 9px 0 #0f211e', ...extra, transform: z }}>
      <div className="h-full overflow-hidden rounded-[6px] bg-white"><div style={{ animation: anim }}>{pages.map((t, i) => <Page key={i} tint={t} />)}</div></div>
    </div>
  );
  return (
    <Box className="[perspective:700px]" style={{ background: G }}>
      <span className="absolute inset-[10%] rounded-full bg-[radial-gradient(closest-side,rgba(59,182,119,.34),rgba(59,182,119,0))]" />
      <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ animation: 'vspSway 7s ease-in-out infinite' }}>
        {dev(104, 140, 'vspPages 10s cubic-bezier(.22,1,.36,1) infinite', 'translateZ(-30px) rotateZ(-5deg)', { left: 'calc(50% - 80px)', top: 14 })}
        {dev(54, 108, 'vspFeed 14s linear infinite', 'translateZ(40px) rotateZ(6deg)', { left: 'calc(50% + 14px)', top: 46 })}
      </div>
    </Box>
  );
}

function OutlineMarquee() {
  const base = 'whitespace-nowrap text-[56px] font-black leading-none tracking-[-.04em] text-transparent';
  return (
    <Box style={{ background: CR }}>
      <div className="absolute inset-x-0 top-1/2 grid -translate-y-1/2 gap-1">
        <div className={base + ' [-webkit-text-stroke:1.5px_rgba(1,51,47,.2)]'} style={{ animation: 'vspMqL 6s ease-in-out infinite alternate' }}>Simulado #01 · Escrevente TJ/SP · Simulado #01 ·</div>
        <div className={base + ' [-webkit-text-stroke:1.5px_rgba(255,129,10,.35)]'} style={{ animation: 'vspMqR 6s ease-in-out infinite alternate' }}>70 questões · Redação · Gabarito · 70 questões ·</div>
      </div>
      <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-lg font-black" style={{ color: G }}>Condições de prova</p>
    </Box>
  );
}

function MockupRise() {
  return (
    <Box className="grid place-items-center [perspective:600px]" style={{ background: CR }}>
      <div className="flex origin-bottom items-end gap-2" style={{ animation: 'vspRise 4.5s cubic-bezier(.22,1,.36,1) infinite' }}>
        <div className="h-[110px] w-[150px] rounded-md border border-[#e6e2d9] bg-white p-2 shadow-[0_14px_30px_rgba(1,51,47,.15)]">
          <i className="block h-3 w-1/2 rounded" style={{ background: G }} />
          {[1, 2, 3, 4, 5].map((i) => <i key={i} className="mt-1.5 block h-1.5 rounded bg-[#e6e2d9]" style={{ width: 100 - i * 9 + '%' }} />)}
        </div>
        <div className="grid h-[86px] w-[64px] grid-cols-4 gap-1 rounded-md border border-[#e6e2d9] bg-white p-1.5 shadow-[0_14px_30px_rgba(1,51,47,.15)]">
          {Array.from({ length: 20 }, (_, i) => <i key={i} className="h-1.5 w-1.5 rounded-full border" style={{ borderColor: G, background: i % 3 === 0 ? O : 'transparent' }} />)}
        </div>
      </div>
    </Box>
  );
}

function Contour() {
  return (
    <Box style={{ background: G }}>
      <svg viewBox="-400 -400 800 800" className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2" style={{ animation: 'vspDrift 30s linear infinite' }}>
        {CONTOUR.map((d, i) => <path key={i} d={d} fill="none" strokeWidth="2.4" stroke={(i + 1) % 3 === 0 ? 'rgba(59,182,119,.35)' : 'rgba(255,129,10,.35)'} />)}
      </svg>
    </Box>
  );
}

function Strike() {
  return (
    <Box className="grid place-items-center px-6 text-center text-white" style={{ background: G }}>
      <p className="text-xl font-black tracking-tight">Pare de estudar{' '}
        <span className="relative inline-block">tudo<span className="absolute -inset-x-[4%] top-[54%] h-[.12em] origin-left rounded-full" style={{ background: O, animation: 'vspStrike 3.6s cubic-bezier(.22,1,.36,1) infinite' }} /></span>.
        Estude o que <span style={{ color: O }}>cai</span>.
      </p>
    </Box>
  );
}

const Sheet = ({ dark }) => (
  <div className="absolute inset-0 overflow-hidden rounded bg-white p-1.5">
    <i className="block h-2 w-2/3 rounded" style={{ background: G }} />
    <div className="mt-1.5 grid grid-cols-4 gap-[3px]">{Array.from({ length: 24 }, (_, i) => <i key={i} className="h-2 rounded-[2px]" style={{ background: HEAT[(i * 7) % 4], opacity: .35 + ((i * 3) % 5) / 8 }} />)}</div>
    {dark && <span className="absolute inset-0 bg-[rgba(0,36,31,.3)]" />}
  </div>
);

function FanLens() {
  return (
    <Box style={{ background: G }}>
      <div className="absolute left-1/2 top-1/2 h-[136px] w-[96px] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0" style={{ animation: 'vspFanA 5s cubic-bezier(.22,1,.36,1) infinite' }}><Sheet dark /></div>
        <div className="absolute inset-0" style={{ animation: 'vspFanB 5s cubic-bezier(.22,1,.36,1) infinite' }}><Sheet dark /></div>
        <div className="absolute inset-0 shadow-[0_10px_24px_rgba(0,0,0,.3)]"><Sheet /></div>
        <div className="absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2" style={{ animation: 'vspLens 8s cubic-bezier(.65,0,.35,1) infinite' }}>
          <div className="absolute inset-0 overflow-hidden rounded-full border-[3px] bg-white" style={{ borderColor: O }}>
            <div className="absolute inset-0 grid grid-cols-3 gap-[3px] p-1" style={{ animation: 'vspLensBg 8s cubic-bezier(.65,0,.35,1) infinite' }}>
              {Array.from({ length: 9 }, (_, i) => <i key={i} className="rounded-[2px]" style={{ background: HEAT[(i * 5) % 4] }} />)}
            </div>
          </div>
          <i className="absolute left-[80%] top-[80%] h-5 w-1.5 origin-top -rotate-45 rounded" style={{ background: G, boxShadow: `inset 0 4px 0 ${O}` }} />
        </div>
      </div>
    </Box>
  );
}

function HeatBars() {
  const D = [['Português', 135, 1, '#d9650a'], ['Informática', 75, .556, O], ['Raciocínio', 51, .378, O], ['Dir. Adm.', 41, .304, '#f8ab6a']];
  return (
    <Box className="flex flex-col justify-center gap-2.5 px-6" style={{ background: G }}>
      {D.map(([l, n, w, c], i) => (
        <div key={l}>
          <div className="flex justify-between text-[11px] font-extrabold text-white"><span>{l}</span><b className="tabular-nums">{n}</b></div>
          <i className="mt-1 block h-2 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full origin-left rounded-full" style={{ width: w * 100 + '%', background: `linear-gradient(90deg,#f8ab6a,${c})`, animation: 'vspBar 4.5s cubic-bezier(.22,1,.36,1) infinite', animationDelay: i * .15 + 's' }} />
          </i>
        </div>
      ))}
    </Box>
  );
}

function PhotoOutline() {
  return (
    <Box className="grid place-items-center" style={{ background: CR }}>
      <div className="relative h-[120px] w-[100px]">
        <svg className="absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)] overflow-visible">
          <rect x="1.5" y="1.5" rx="20" pathLength="1" fill="none" stroke={O} strokeWidth="2" strokeDasharray="1" style={{ width: 'calc(100% - 3px)', height: 'calc(100% - 3px)', animation: 'vspDraw 5s cubic-bezier(.22,1,.36,1) infinite alternate' }} />
          {[G, '#3bb677'].map((c, i) => (
            <g key={c} style={{ animation: 'vspRunIn 5s infinite alternate' }}>
              <rect x="1.5" y="1.5" rx="20" pathLength="1" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" strokeDasharray=".1 .9" style={{ width: 'calc(100% - 3px)', height: 'calc(100% - 3px)', animation: 'vspRun 4s linear infinite', animationDelay: i * -2 + 's' }} />
            </g>
          ))}
        </svg>
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#0b4740,#01332f_55%,#3bb677)]" style={{ animation: 'vspReveal 5s cubic-bezier(.22,1,.36,1) infinite alternate' }}>
          <span className="absolute left-1/2 top-[22%] h-9 w-9 -translate-x-1/2 rounded-full bg-[#f3d9c2]" />
          <span className="absolute bottom-0 left-1/2 h-12 w-[70px] -translate-x-1/2 rounded-t-[30px] bg-[#f3d9c2]/80" />
        </div>
      </div>
    </Box>
  );
}

function YearTimeline() {
  const S = [['1994', 'vspStop1'], ['2015', 'vspStop2'], ['+20', 'vspStop3']];
  return (
    <Box className="px-6 pt-11" style={{ background: CR }}>
      <div className="relative grid grid-cols-3 gap-3">
        <span className="absolute inset-x-0 top-[9px] h-[3px] rounded bg-[#c8ddd9]" />
        <span className="absolute inset-x-0 top-[9px] h-[3px] origin-left rounded bg-[linear-gradient(90deg,#3bb677,#ff810a)]" style={{ animation: 'vspLine 5s cubic-bezier(.22,1,.36,1) infinite' }} />
        {S.map(([y, a]) => (
          <div key={y} className="relative pt-8">
            <span className="absolute left-0 top-0 h-[21px] w-[21px] rounded-full border-[3px]" style={{ animation: a + ' 5s infinite' }} />
            <b className="block text-2xl font-black tracking-[-.05em]" style={{ color: G }}>{y}</b>
            <i className="mt-1.5 block h-1.5 w-4/5 rounded bg-[#d5d0c6]" />
          </div>
        ))}
      </div>
    </Box>
  );
}

function Stamps() {
  const T = ['TJ/SP', 'Receita Federal', 'INSS', 'Banco do Brasil', 'BNDES', 'Polícia Civil'];
  const R = [-4, 3, -2, 5, -5, 2], C = [[O, '#d96a00'], ['#3bb677', '#24895a'], [G, G]];
  return (
    <Box className="flex flex-wrap content-center justify-center gap-2.5 px-5" style={{ background: CR }}>
      {T.map((t, i) => (
        <span key={t} className="rounded-md border-2 border-dashed px-2.5 py-1.5 text-[11px] font-black uppercase tracking-[.06em]"
          style={{ borderColor: C[i % 3][0], color: C[i % 3][1], rotate: R[i] + 'deg', opacity: 0, animation: 'vspStampIn 6s cubic-bezier(.3,1.6,.5,1) infinite', animationDelay: i * .12 + 's' }}>{t}</span>
      ))}
    </Box>
  );
}

export const vivianeSimuladoPreviews = {
  'vsm-pencil-button': PencilButton,
  'vsm-lap-sections': LapSections,
  'vsm-heatmap': Heatmap,
  'vsm-heat-text': HeatText,
  'vsm-3d-devices': Devices3D,
  'vsm-outline-marquee': OutlineMarquee,
  'vsm-mockup-rise': MockupRise,
  'vsm-contour': Contour,
  'vsm-strike': Strike,
  'vsm-fan-lens': FanLens,
  'vsm-heat-bars': HeatBars,
  'vsm-photo-outline': PhotoOutline,
  'vsm-year-timeline': YearTimeline,
  'vsm-stamps': Stamps,
};
