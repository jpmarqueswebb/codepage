import React from 'react';

// Prévias leves (CSS/SVG puro) dos efeitos da página de boas-vindas da Viviane Rocha
const G = '#01332f', O = '#ff810a', CR = '#faf9f6';
const CSS = `
@keyframes bvpBuf{0%,15%{transform:scaleX(0)}35%,75%{transform:scaleX(1)}90%,100%{transform:scaleX(0)}}
@keyframes bvpFull{0%,20%{transform:scaleX(0)}45%,75%{transform:scaleX(1)}90%,100%{transform:scaleX(0)}}
@keyframes bvpTxt{0%,25%{color:${G}}40%,75%{color:#fff}88%,100%{color:${G}}}
@keyframes bvpDot{0%,25%{background:${G};color:#fff}40%,75%{background:${O};color:${G}}88%,100%{background:${G};color:#fff}}
@keyframes bvpArw{0%,25%{transform:none;opacity:1}40%,75%{transform:translateX(26px);opacity:0}88%,100%{transform:none;opacity:1}}
@keyframes bvpPly{0%,25%{transform:translateX(-26px);opacity:0}40%,75%{transform:translateX(1px);opacity:1}88%,100%{transform:translateX(-26px);opacity:0}}
@keyframes bvpWalk{to{stroke-dashoffset:-32}}
@keyframes bvpTrail{0%{stroke-dashoffset:1}40%,78%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
@keyframes bvpTrailDot{0%{offset-distance:0%;opacity:0}6%{opacity:1}40%,78%{offset-distance:100%;opacity:1}100%{offset-distance:100%;opacity:0}}
@keyframes bvpScrub{0%{transform:scaleX(0)}88%,100%{transform:scaleX(1)}}
@keyframes bvpKnob{0%{left:0}88%,100%{left:100%}}
@keyframes bvpRail{0%,18%{transform:translateX(0)}30%,48%{transform:translateX(-118px)}60%,78%{transform:translateX(-236px)}90%,100%{transform:translateX(0)}}
@keyframes bvpProg{0%,18%{transform:scaleX(0)}30%,48%{transform:scaleX(.5)}60%,78%{transform:scaleX(1)}90%,100%{transform:scaleX(0)}}
@keyframes bvpN1{0%,24%,90%,100%{opacity:1}25%,89%{opacity:0}}
@keyframes bvpN2{0%,24%,55%,100%{opacity:0}25%,54%{opacity:1}}
@keyframes bvpN3{0%,54%,90%,100%{opacity:0}55%,89%{opacity:1}}
@keyframes bvpRing{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.4);opacity:0}}
${[12,40,68].map((a,i)=>`@keyframes bvpC${i}{0%,${a}%{background:#e6e2da}${a+4}%,92%{background:#3bb677}100%{background:#e6e2da}}@keyframes bvpS${i}{0%,${a}%{opacity:0}${a+4}%,92%{opacity:1}100%{opacity:0}}`).join('')}
@keyframes bvpType{0%{clip-path:inset(0 100% 0 0)}45%,85%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 100% 0 0)}}
@keyframes bvpCaret{0%{left:0}45%,85%{left:100%}100%{left:0}}
@keyframes bvpBlink{50%{opacity:0}}
@keyframes bvpFill{0%{transform:scaleX(0)}14%,80%{transform:scaleX(var(--w,.8))}92%,100%{transform:scaleX(0)}}
@keyframes bvpTick{0%,12%{transform:scale(0)}18%,80%{transform:scale(1)}92%,100%{transform:scale(0)}}
@keyframes bvpBlock{0%{transform:scaleY(0)}10%,80%{transform:scaleY(1)}92%,100%{transform:scaleY(0)}}
@keyframes bvpHl{0%{background-size:0% 100%;background-position:0 0}40%,75%{background-size:100% 100%;background-position:0 0}76%{background-position:100% 0}100%{background-size:0% 100%;background-position:100% 0}}
@media (prefers-reduced-motion:reduce){.bvp *{animation:none!important}}
`;

const Box = ({ children, className = '', style }) => (
  <div className={'bvp relative h-44 w-full overflow-hidden rounded-xl border border-white/10 ' + className} style={style}>
    <style>{CSS}</style>
    {children}
  </div>
);

function BufferButton() {
  return (
    <Box className="grid place-items-center" style={{ background: CR }}>
      <div className="relative isolate inline-flex h-12 items-center overflow-hidden rounded-full pl-6 pr-14 text-sm font-extrabold" style={{ background: O, animation: 'bvpTxt 3.6s infinite' }}>
        <span className="absolute inset-0 -z-20 origin-left bg-white/45" style={{ animation: 'bvpBuf 3.6s cubic-bezier(.4,0,.2,1) infinite' }} />
        <span className="absolute inset-0 -z-10 origin-left" style={{ background: G, animation: 'bvpFull 3.6s cubic-bezier(.22,1,.36,1) infinite' }} />
        Começar pelo passo 1
        <i className="absolute right-1.5 top-1/2 -mt-[18px] h-9 w-9 overflow-hidden rounded-full" style={{ animation: 'bvpDot 3.6s infinite' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="absolute left-1/2 top-1/2 -ml-2 -mt-2 h-4 w-4" style={{ animation: 'bvpArw 3.6s cubic-bezier(.22,1,.36,1) infinite' }}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          <svg viewBox="0 0 24 24" fill="currentColor" className="absolute left-1/2 top-1/2 -ml-2 -mt-2 h-4 w-4" style={{ animation: 'bvpPly 3.6s cubic-bezier(.22,1,.36,1) infinite' }}><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
        </i>
      </div>
    </Box>
  );
}

function WalkingPath() {
  return (
    <Box className="grid place-items-center text-white" style={{ background: G }}>
      <svg viewBox="0 0 1440 800" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M-40 640 C 260 520, 380 760, 640 600 S 1020 260, 1180 360 S 1400 240, 1500 120" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="5" strokeDasharray="5 30" strokeLinecap="round" style={{ animation: 'bvpWalk 1.2s linear infinite' }} />
        <path d="M-40 260 C 300 120, 520 380, 820 240 S 1220 60, 1500 200" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="5" strokeDasharray="5 30" strokeLinecap="round" style={{ animation: 'bvpWalk 1.6s linear infinite' }} />
      </svg>
      <p className="relative text-lg font-black tracking-tight">Siga o roteiro</p>
    </Box>
  );
}

const TrailWordP = ({ children }) => (
  <span className="relative whitespace-nowrap" style={{ color: O }}>
    {children}
    <svg viewBox="0 0 100 14" preserveAspectRatio="none" className="absolute -bottom-[.32em] -left-[2%] h-[.5em] w-[104%] overflow-visible">
      <path pathLength="1" d="M2 10 C 30 2, 60 16, 98 6" fill="none" stroke={O} strokeWidth="3" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" style={{ animation: 'bvpTrail 3.8s cubic-bezier(.22,1,.36,1) infinite' }} />
      <circle r="3" fill="#fff" style={{ offsetPath: 'path("M2 10 C 30 2, 60 16, 98 6")', animation: 'bvpTrailDot 3.8s cubic-bezier(.22,1,.36,1) infinite' }} />
    </svg>
  </span>
);

function TrailUnderline() {
  return (
    <Box className="grid place-items-center px-6 text-center text-white" style={{ background: G }}>
      <p className="text-xl font-black leading-snug tracking-tight">Agora é só seguir o <TrailWordP>roteiro</TrailWordP>.</p>
    </Box>
  );
}

function PlayerScrub() {
  return (
    <Box className="grid place-items-center px-6 text-center" style={{ background: CR }}>
      <p className="text-xl font-black tracking-tight" style={{ color: G }}>Conheça o método em{' '}
        <span className="relative whitespace-nowrap">7 vídeos
          <span className="absolute inset-x-0 -bottom-[.12em] h-[.12em] rounded-full bg-[#c8ddd9]" />
          <span className="absolute inset-x-0 -bottom-[.12em] h-[.12em] origin-left rounded-full" style={{ background: O, animation: 'bvpScrub 4.2s linear infinite' }} />
          <i className="absolute -bottom-[.2em] -ml-[.14em] h-[.28em] w-[.28em] rounded-full" style={{ background: G, animation: 'bvpKnob 4.2s linear infinite' }} />
        </span>
      </p>
    </Box>
  );
}

function PinnedRail() {
  const card = (i) => (
    <div key={i} className="h-[74px] w-[106px] flex-none rounded-lg border border-[#e6e2da] bg-white p-1">
      <div className="relative h-[46px] rounded-md" style={{ background: i % 2 ? '#0b4740' : '#00241f' }}>
        <span className="absolute left-1 top-1 rounded bg-white/90 px-1 text-[8px] font-black" style={{ color: G }}>0{i + 1}</span>
      </div>
      <i className="mt-1.5 block h-1.5 w-3/4 rounded" style={{ background: '#d5d0c6' }} />
    </div>
  );
  return (
    <Box style={{ background: CR }}>
      <div className="absolute bottom-3 right-3 text-[78px] font-black leading-none tracking-[-.07em] text-transparent [-webkit-text-stroke:1.5px_rgba(1,51,47,.14)]">
        <span className="absolute right-0 bottom-0" style={{ animation: 'bvpN1 6s infinite' }}>01</span>
        <span className="absolute right-0 bottom-0" style={{ animation: 'bvpN2 6s infinite' }}>02</span>
        <span className="absolute right-0 bottom-0" style={{ animation: 'bvpN3 6s infinite' }}>03</span>
        <span className="invisible">00</span>
      </div>
      <div className="absolute left-[calc(50%-53px)] top-8 flex gap-3" style={{ animation: 'bvpRail 6s cubic-bezier(.22,1,.36,1) infinite' }}>
        {[0, 1, 2, 3].map(card)}
      </div>
      <div className="absolute inset-x-6 bottom-6 h-1 overflow-hidden rounded bg-[#e6e2da]"><i className="block h-full origin-left rounded" style={{ background: O, animation: 'bvpProg 6s cubic-bezier(.22,1,.36,1) infinite' }} /></div>
    </Box>
  );
}

function LazyVideo() {
  const A = [0, 1, 2];
  return (
    <Box className="flex flex-col items-center justify-center gap-3" style={{ background: CR }}>
      <div className="flex gap-2.5">
        {A.map((a, i) => (
          <div key={i} className="w-[86px] rounded-lg border border-[#e6e2da] bg-white p-1">
            <div className="relative grid h-12 place-items-center rounded-md" style={{ background: '#00241f' }}>
              <span className="relative grid h-6 w-6 place-items-center rounded-full" style={{ background: O }}>
                <span className="absolute -inset-1.5 rounded-full border-2" style={{ borderColor: O, animation: 'bvpRing 2s cubic-bezier(.22,1,.36,1) infinite', animationDelay: i * .3 + 's' }} />
                <svg viewBox="0 0 24 24" fill={G} className="ml-0.5 h-3 w-3"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
              </span>
              <span className="absolute right-1 top-1 rounded bg-[#3bb677] px-1 text-[7px] font-black text-white" style={{ animation: 'bvpS' + a + ' 6s infinite' }}>✓ Visto</span>
            </div>
            <i className="mt-1.5 block h-1.5 w-3/4 rounded bg-[#d5d0c6]" />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1">
        {A.map((a, i) => <i key={i} className="h-2 w-3.5 rounded-[3px]" style={{ animation: 'bvpC' + a + ' 6s infinite' }} />)}
        <span className="ml-1.5 text-[10px] font-extrabold" style={{ color: G }}>vídeos vistos</span>
      </div>
    </Box>
  );
}

function TypingLoop() {
  return (
    <Box className="grid place-items-center px-6 text-center text-white" style={{ background: G }}>
      <p className="text-lg font-black leading-snug tracking-tight">Faltam dois passos e você<br />
        <span className="relative inline-block whitespace-nowrap" style={{ color: O }}>
          <span className="inline-block" style={{ animation: 'bvpType 4.6s steps(16,end) infinite' }}>começa a estudar</span>
          <span className="absolute bottom-[.06em] top-[.1em] w-[.08em]" style={{ background: O, animation: 'bvpCaret 4.6s steps(16,end) infinite, bvpBlink .5s steps(2) infinite' }} />
        </span>
      </p>
    </Box>
  );
}

function Clipboard() {
  return (
    <Box style={{ background: '#f0f7f6' }}>
      <ol className="absolute -bottom-5 left-1/2 top-5 m-0 -ml-[95px] w-[190px] rounded-[14px] border-2 bg-white px-4 pt-7" style={{ borderColor: G }}>
        <span className="absolute -top-3 left-1/2 -ml-8 h-5 w-16 rounded-md" style={{ background: G }} />
        {[.9, .65, .8, .55, .75].map((w, i) => (
          <li key={i} className="flex h-6 list-none items-center gap-2.5">
            <i className="relative h-4 w-4 flex-none rounded-[5px] border-2" style={{ borderColor: G }}>
              <b className="absolute inset-0.5 rounded-[2px]" style={{ background: O, transform: 'scale(0)', animation: 'bvpTick 5s cubic-bezier(.22,1,.36,1) infinite', animationDelay: i * .5 + 's' }} />
            </i>
            <span className="relative h-[7px] flex-1 overflow-hidden rounded bg-[#ece9e2]">
              <b className="absolute inset-0 origin-left rounded" style={{ '--w': w, background: G, transform: 'scaleX(0)', animation: 'bvpFill 5s cubic-bezier(.22,1,.36,1) infinite', animationDelay: i * .5 + 's' }} />
            </span>
          </li>
        ))}
      </ol>
    </Box>
  );
}

function StudyWeek() {
  const C = { m: '#3bb677', a: O, b: G };
  const W = [['S', [[0, 'm'], [1, 'a'], [2, 'm']]], ['T', [[1, 'm'], [2, 'm'], [3, 'b']]], ['Q', [[2, 'a'], [3, 'm'], [4, 'm']]], ['Q', [[3, 'm'], [4, 'b'], [5, 'm']]], ['S', [[4, 'm'], [5, 'm'], [6, 'a']]], ['S', [[5, 'b'], [6, 'm']]], ['D', [[6, 'm']]]];
  return (
    <Box style={{ background: '#f0f7f6' }}>
      <div className="absolute -bottom-3.5 left-1/2 top-5 -ml-[125px] w-[250px] overflow-hidden rounded-t-[14px] border-2" style={{ borderColor: G, background: G }}>
        <div className="flex gap-[5px] px-2.5 py-[9px]"><i className="h-[7px] w-[7px] rounded-full" style={{ background: O }} /><i className="h-[7px] w-[7px] rounded-full bg-white/30" /><i className="h-[7px] w-[7px] rounded-full bg-white/30" /></div>
        <div className="grid h-full grid-cols-7 gap-1.5 rounded-t-[10px] bg-white px-2.5 pt-2">
          {W.map(([d, bl], i) => (
            <div key={i} className="flex flex-col gap-1">
              <b className="text-center text-[.58rem] font-black text-[#5e5e5e]">{d}</b>
              {bl.map(([dl, c], j) => (
                <i key={j} className="relative h-[18px] overflow-hidden rounded bg-[#ece9e2]">
                  <span className="absolute inset-0 origin-bottom" style={{ background: C[c], transform: 'scaleY(0)', animation: 'bvpBlock 5.6s cubic-bezier(.22,1,.36,1) infinite', animationDelay: dl * .28 + 's' }} />
                </i>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Box>
  );
}

function Highlighter() {
  return (
    <Box className="grid place-items-center px-6 text-center" style={{ background: CR }}>
      <p className="text-xl font-black tracking-tight" style={{ color: G }}>Agora é com você...{' '}
        <span className="whitespace-nowrap bg-no-repeat" style={{ backgroundImage: 'linear-gradient(transparent 58%, #ffe2c4 58%, #ffe2c4 92%, transparent 92%)', backgroundSize: '0% 100%', animation: 'bvpHl 4s cubic-bezier(.22,1,.36,1) infinite' }}>bons estudos</span>!
      </p>
    </Box>
  );
}

export const vivianeBoasVindasPreviews = {
  'vbv-buffer-button': BufferButton,
  'vbv-walking-path': WalkingPath,
  'vbv-trail-underline': TrailUnderline,
  'vbv-player-scrub': PlayerScrub,
  'vbv-pinned-rail': PinnedRail,
  'vbv-lazy-video': LazyVideo,
  'vbv-typing-loop': TypingLoop,
  'vbv-clipboard': Clipboard,
  'vbv-study-week': StudyWeek,
  'vbv-highlighter': Highlighter,
};
