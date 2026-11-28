import React from 'react';

// Prévias leves (CSS/SVG) dos modelos de página (links, obrigado, depoimentos), nas cores de referência
// do projeto de origem (verde #01332f, menta #3bb677, laranja #ff810a). No projeto real, as cores vêm do cliente.
const BR = '#01332f', BR2 = '#0b4740', DEEP = '#00241f', MINT = '#3bb677', MLINE = '#c8ddd9', MSOFT = '#f0f7f6', AC = '#ff810a', CREAM = '#faf9f6';
const FONT = "'Inter',system-ui,sans-serif";
const PALAVRAS = ['Resultados', 'Método', 'Confiança', 'Estratégia', 'Foco', 'Evolução', 'Clareza'];

const CSS = `
@keyframes pgSlide{to{transform:translateX(-50%)}}
@keyframes pgSpin{to{transform:rotate(360deg)}}
@keyframes pgBlob{0%,100%{border-radius:42% 58% 63% 37%/45% 40% 60% 55%}33%{border-radius:62% 38% 34% 66%/55% 62% 38% 45%}66%{border-radius:36% 64% 57% 43%/63% 37% 63% 37%}}
@keyframes pgWave{to{transform:translateX(-50%)}}
@keyframes pgStack1{0%,18%{transform:translateY(0) scale(1);filter:none}38%,100%{transform:translateY(-4px) scale(.94);filter:brightness(.82)}}
@keyframes pgStack2{0%,18%{transform:translateY(110%)}38%,58%{transform:translateY(8px) scale(1)}78%,100%{transform:translateY(4px) scale(.94);filter:brightness(.82)}}
@keyframes pgStack3{0%,58%{transform:translateY(110%)}78%,100%{transform:translateY(16px)}}
@keyframes pgRing{0%{stroke-dashoffset:264}50%,85%{stroke-dashoffset:58}100%{stroke-dashoffset:264}}
@keyframes pgBar{0%,10%{transform:scaleY(0)}40%,90%{transform:scaleY(1)}100%{transform:scaleY(0)}}
@keyframes pgFly{0%{offset-distance:0%;opacity:0;scale:.7}10%{opacity:1;scale:1}78%{offset-distance:100%;opacity:1;scale:.9}88%,100%{offset-distance:100%;opacity:0;scale:.5}}
@keyframes pgDash{to{stroke-dashoffset:-14}}
@keyframes pgBadge{0%,78%{transform:scale(0)}86%{transform:scale(1.25)}92%,100%{transform:scale(1)}}
@keyframes pgCell{0%,10%{background:#efece5}30%,90%{background:var(--c)}100%{background:#efece5}}
@keyframes pgWait{50%{border-color:transparent}}
@keyframes pgOk{0%,14%{stroke-dashoffset:1}34%,84%{stroke-dashoffset:0}100%{stroke-dashoffset:1}}
@keyframes pgStamp{0%,8%{opacity:0;transform:rotate(8deg) scale(2.2)}16%,100%{opacity:1;transform:rotate(8deg) scale(1)}}
@keyframes pgIn{0%,6%{opacity:0;transform:translateY(16px)}18%,88%{opacity:1;transform:none}100%{opacity:0;transform:none}}
@media (prefers-reduced-motion:reduce){.pg-pv *{animation:none!important}}
`;

const Box = ({ children, style }) => (
  <div className="pg-pv relative w-full h-44 overflow-hidden rounded-xl border border-black/5" style={{ fontFamily: FONT, ...style }}>
    <style>{CSS}</style>
    {children}
  </div>
);

// Palavras do nicho correndo em diagonal no fundo do topo.
const Palavras = ({ size = 22 }) => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
    <div className="absolute flex flex-col justify-around" style={{ left: '-30%', right: '-30%', top: '-40%', bottom: '-40%', transform: 'rotate(-12deg)' }}>
      {[0, 1, 2, 3].map((r) => (
        <div key={r} className="flex whitespace-nowrap" style={{ width: 'max-content', animation: `pgSlide ${30 + r * 6}s linear infinite ${r % 2 ? 'reverse' : ''}` }}>
          {[...PALAVRAS, ...PALAVRAS].map((p, k) => (
            <span key={k} className="font-black uppercase pr-3" style={{ fontSize: size, letterSpacing: '-.04em', color: k % 3 === 1 ? 'rgba(59,182,119,.12)' : 'transparent', WebkitTextStroke: k % 3 === 1 ? 0 : '1px rgba(200,221,217,.12)' }}>{p}</span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

// Foto com mancha líquida e selo de texto girando.
const Halo = ({ size = 92, id }) => (
  <div className="relative mx-auto" style={{ width: size, height: size }}>
    <span className="absolute" style={{ inset: '8.5%', background: `linear-gradient(135deg,${MINT},#0f5d53 48%,${AC})`, animation: 'pgBlob 8s ease-in-out infinite, pgSpin 20s linear infinite', boxShadow: '0 0 24px rgba(59,182,119,.35)' }} />
    <span className="absolute rounded-full overflow-hidden grid place-items-end" style={{ inset: '14.5%', background: 'linear-gradient(160deg,#d9d6cf,#a9a59c)', border: `2px solid ${CREAM}` }}>
      <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="40" r="18" fill="#f4f2ee" /><path d="M16 104c3-26 17-40 34-40s31 14 34 40z" fill="#f4f2ee" /></svg>
    </span>
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full overflow-visible" style={{ animation: 'pgSpin 14s linear infinite' }}>
      <defs><path id={id} d="M50,50 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
      <text style={{ fill: 'rgba(255,255,255,.88)', fontSize: 7.4, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase' }}>
        <textPath href={`#${id}`} textLength="281" lengthAdjust="spacing">Sua profissão <tspan style={{ fill: AC }}>✦</tspan> Especialidade <tspan style={{ fill: AC }}>✦</tspan> Título <tspan style={{ fill: AC }}>✦</tspan></textPath>
      </text>
    </svg>
  </div>
);

const Nome = ({ size = 15 }) => (
  <p className="font-black text-white leading-none" style={{ fontSize: size, letterSpacing: '-.045em' }}>Nome <span style={{ color: AC }}>Sobrenome</span></p>
);

// ---------------- Página de links ----------------
function MiniCard({ anim, children, titulo, destaque }) {
  return (
    <div className="absolute inset-x-0 top-0 rounded-[14px] p-1.5 grid grid-cols-[1.05fr_1fr] gap-1.5"
      style={{ background: `linear-gradient(${CREAM},${CREAM}) padding-box, linear-gradient(135deg,${AC},${MLINE} 35%,${MLINE} 65%,${BR}) border-box`, border: '1.5px solid transparent', boxShadow: '0 14px 26px -16px rgba(1,51,47,.6), 0 0 0 3px rgba(240,247,246,.9)', animation: anim, transformOrigin: '50% 0' }}>
      <div className="flex flex-col justify-center px-1.5">
        <p className="font-black leading-none" style={{ fontSize: 12.5, letterSpacing: '-.04em', color: BR }}>{titulo} <span style={{ color: AC }}>{destaque}</span></p>
        <span className="mt-1 h-1 w-4/5 rounded-full" style={{ background: '#e3dfd6' }} />
        <span className="mt-2 relative h-[18px] rounded-full grid place-items-center text-[6.5px] font-extrabold text-white" style={{ background: BR }}>
          Quero conhecer <span className="absolute right-[3px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full" style={{ background: AC }} />
        </span>
      </div>
      <div className="relative rounded-[11px] overflow-hidden grid place-items-center h-[96px]" style={{ background: `radial-gradient(120% 90% at 80% 10%,${BR2},${BR} 60%,${DEEP})` }}>{children}</div>
    </div>
  );
}

function PaginaLinks() {
  return (
    <Box style={{ background: '#fff' }}>
      <div className="h-full grid grid-cols-[42%_1fr]">
        <div className="relative overflow-hidden flex flex-col items-center justify-center text-center" style={{ background: BR }}>
          <Palavras />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 55% 65% at 50% 45%, rgba(1,51,47,.85), transparent 75%)' }} />
          <div className="relative">
            <Halo id="pgHaloLinks" />
            <div className="mt-1"><Nome /></div>
            <p className="mt-1 text-[6px] font-bold uppercase tracking-[.18em]" style={{ color: MINT }}>Sua profissão</p>
          </div>
        </div>
        <div className="relative px-4 pt-3" style={{ backgroundImage: 'radial-gradient(rgba(1,51,47,.18) 1px, transparent 1.3px)', backgroundSize: '11px 11px' }}>
          <div className="relative h-full">
            <MiniCard anim="pgStack1 9s cubic-bezier(.22,1,.36,1) infinite" titulo="Conheça o" destaque="programa">
              <div className="w-[78%] rounded-[8px] p-1.5" style={{ background: CREAM }}>
                <div className="flex items-center gap-1.5">
                  <svg viewBox="0 0 100 100" className="w-8 h-8 -rotate-90"><circle cx="50" cy="50" r="42" fill="none" stroke="#efece5" strokeWidth="11" /><circle cx="50" cy="50" r="42" fill="none" stroke={AC} strokeWidth="11" strokeLinecap="round" strokeDasharray="264" style={{ animation: 'pgRing 4.5s cubic-bezier(.22,1,.36,1) infinite' }} /></svg>
                  <div className="flex-1 flex items-end gap-[2px] h-7">
                    {[42, 68, 55, 84, 100, 36, 22].map((h, k) => (
                      <i key={k} className="flex-1 rounded-t-[2px] origin-bottom" style={{ height: `${h}%`, background: k === 4 ? AC : MLINE, animation: `pgBar 4.5s cubic-bezier(.22,1,.36,1) ${k * 0.08}s infinite` }} />
                    ))}
                  </div>
                </div>
              </div>
            </MiniCard>
            <MiniCard anim="pgStack2 9s cubic-bezier(.22,1,.36,1) infinite" titulo="Faça sua" destaque="aplicação">
              <div className="w-[78%] rounded-[8px] p-1.5 space-y-1" style={{ background: CREAM }}>
                <span className="block h-1 rounded-full" style={{ background: `linear-gradient(90deg,${MINT},${AC})`, width: '55%' }} />
                <span className="block h-3 rounded-[3px] bg-white border" style={{ borderColor: MINT }} />
                <span className="block h-3 rounded-[3px] bg-white border border-[#e6e4de]" />
                <span className="block h-3 rounded-[3px]" style={{ background: BR }} />
              </div>
            </MiniCard>
            <MiniCard anim="pgStack3 9s cubic-bezier(.22,1,.36,1) infinite" titulo="Fale" destaque="comigo">
              <div className="w-[62%] h-[84px] rounded-[12px] p-[3px]" style={{ background: 'linear-gradient(150deg,#4a5d59,#0b1916 30%,#1d2e2a 70%,#55695f)' }}>
                <div className="h-full rounded-[10px] flex flex-col justify-end gap-1 p-1" style={{ background: '#efe9df' }}>
                  <span className="self-end h-2.5 w-3/4 rounded-[4px]" style={{ background: '#d9fdd3' }} />
                  <span className="self-start h-2.5 w-2/3 rounded-[4px] bg-white" />
                  <span className="self-start h-2.5 w-1/2 rounded-[4px] bg-white" />
                </div>
              </div>
            </MiniCard>
          </div>
        </div>
      </div>
    </Box>
  );
}

// ---------------- Página de obrigado ----------------
function PaginaObrigado() {
  const cores = [BR, BR, BR, BR, BR, BR, BR, BR, MINT];
  return (
    <Box style={{ background: CREAM }}>
      <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(1,51,47,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(1,51,47,.07) 1px, transparent 1px)', backgroundSize: '16px 16px', WebkitMask: 'radial-gradient(ellipse 70% 70% at 50% 40%, #000 30%, transparent 85%)', mask: 'radial-gradient(ellipse 70% 70% at 50% 40%, #000 30%, transparent 85%)' }} />
      <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `linear-gradient(90deg,${BR} 0 55%,${AC} 55% 75%,${MINT} 75%)` }} />
      <div className="relative h-full flex flex-col items-center justify-center">
        <div className="relative w-[230px] h-[42px]">
          <svg viewBox="0 0 230 42" className="absolute inset-0 w-full h-full overflow-visible"><path d="M14 34 C 60 -4, 150 -8, 196 26" fill="none" stroke={BR} strokeOpacity=".3" strokeWidth="1.5" strokeDasharray="4 6" style={{ animation: 'pgDash 1.2s linear infinite' }} /></svg>
          <span className="absolute left-0 top-0 w-6 h-[17px]" style={{ offsetPath: 'path("M14 34 C 60 -4, 150 -8, 196 26")', offsetRotate: 'auto', animation: 'pgFly 3.4s cubic-bezier(.22,1,.36,1) infinite', marginLeft: -12, marginTop: -8 }}>
            <svg viewBox="0 0 58 42" className="w-full h-full"><rect x="1.5" y="1.5" width="55" height="39" rx="6" fill="#fff" stroke={BR} strokeWidth="3" /><path d="M3 5l26 19L55 5" fill="none" stroke={AC} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <span className="absolute right-0 bottom-0 w-9 h-[26px]">
            <svg viewBox="0 0 86 62" className="w-full h-full"><path d="M4 22L16 4h54l12 18v32a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#fff" stroke={BR} strokeWidth="4" strokeLinejoin="round" /><path d="M4 22h22l5 10h24l5-10h22" fill={MSOFT} stroke={BR} strokeWidth="4" strokeLinejoin="round" /></svg>
            <span className="absolute -right-1.5 -top-2 w-3.5 h-3.5 rounded-full grid place-items-center text-[7px] font-black" style={{ background: AC, color: BR, border: `1.5px solid ${CREAM}`, animation: 'pgBadge 3.4s cubic-bezier(.22,1,.36,1) infinite' }}>1</span>
          </span>
        </div>
        <div className="relative mt-1 w-[250px] bg-white px-4 pt-4 pb-3" style={{ border: `1.2px solid ${BR}`, borderRadius: '4px 4px 14px 14px' }}>
          <span className="absolute right-3 top-3 px-1.5 py-[2px] rounded-[4px] text-[5.5px] font-black uppercase tracking-[.14em]" style={{ border: `1.5px solid ${MINT}`, color: '#24895a', animation: 'pgStamp 6s cubic-bezier(.3,1.6,.5,1) infinite' }}>Recebido</span>
          <p className="font-black leading-[1.08]" style={{ fontSize: 13, letterSpacing: '-.045em', color: BR, maxWidth: '15ch' }}>
            Pronto, seu cadastro foi <span style={{ color: AC, whiteSpace: 'nowrap' }}>feito.
              <svg viewBox="0 0 24 24" className="inline-block w-[.9em] h-[.9em] ml-[2px] align-[-.08em]"><circle cx="12" cy="12" r="12" fill={AC} /><path pathLength="1" d="M6.5 12.5l3.8 3.8 7.2-8" fill="none" stroke={BR} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" style={{ animation: 'pgOk 3.6s cubic-bezier(.22,1,.36,1) infinite' }} /></svg>
            </span>
          </p>
          <div className="mt-2 flex justify-between items-baseline text-[6px] font-extrabold" style={{ color: BR }}><span>Cadastro 90% concluído</span><b style={{ color: AC, fontSize: 9 }}>90%</b></div>
          <div className="mt-1 grid grid-cols-10 gap-[2px]">
            {cores.map((c, k) => <i key={k} className="h-2 rounded-[2px]" style={{ '--c': c, animation: `pgCell 6s steps(1) ${k * 0.11}s infinite` }} />)}
            <i className="h-2 rounded-[2px]" style={{ border: `1.2px dashed ${AC}`, animation: 'pgWait 1.4s steps(2) infinite' }} />
          </div>
          <span className="mt-2 relative h-[18px] rounded-[7px] grid place-items-center text-[6.5px] font-extrabold text-white" style={{ background: BR }}>
            Entrar no grupo do WhatsApp <span className="absolute right-[3px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-[3px]" style={{ background: '#25d366' }} />
          </span>
        </div>
      </div>
    </Box>
  );
}

// ---------------- Página de depoimentos ----------------
function PaginaDepoimentos() {
  const cols = [[1.7, 1.2], [1.3, 1.9], [2, 1.4], [1.5, 1.6]];
  return (
    <Box style={{ background: '#fff' }}>
      <div className="relative h-[58%] overflow-hidden flex items-center justify-center gap-3" style={{ background: BR }}>
        <Palavras size={18} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 55% 65% at 50% 45%, rgba(1,51,47,.85), transparent 75%)' }} />
        <div className="relative -mt-3"><Halo size={72} id="pgHaloDepo" /></div>
        <div className="relative -mt-3 text-left">
          <Nome size={14} />
          <p className="mt-1 text-[5.5px] font-bold uppercase tracking-[.18em]" style={{ color: MINT }}>Sua profissão</p>
        </div>
        <div className="absolute left-0 right-0 -bottom-px h-4 overflow-hidden">
          <svg viewBox="0 0 2880 90" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-full" style={{ width: '200%', animation: 'pgWave 12s linear infinite' }}><path fill="#fff" d="M0 45 Q180 8 360 45 T720 45 T1080 45 T1440 45 T1800 45 T2160 45 T2520 45 T2880 45 V90 H0z" /></svg>
        </div>
      </div>
      <p className="text-center font-black -mt-0.5" style={{ fontSize: 10, letterSpacing: '-.04em', color: BR }}>Depoimentos</p>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[300px] h-[58px] overflow-hidden flex gap-1.5">
        {cols.map((col, c) => (
          <div key={c} className="flex-1 flex flex-col gap-1.5">
            {col.map((ar, k) => (
              <span key={k} className="block rounded-[6px] p-1 flex flex-col gap-[3px]" style={{ height: ar * 30, background: MSOFT, border: `1px solid ${MLINE}`, animation: `pgIn 7s cubic-bezier(.22,1,.36,1) ${(c + k * 4) * 0.12}s infinite` }}>
                <i className="h-1 w-3/4 rounded-full bg-white" /><i className="h-1 w-1/2 rounded-full self-end" style={{ background: '#d9fdd3' }} /><i className="h-1 w-2/3 rounded-full bg-white" />
              </span>
            ))}
          </div>
        ))}
        <span className="absolute inset-x-0 bottom-0 h-6" style={{ background: 'linear-gradient(rgba(255,255,255,0),#fff 85%)' }} />
      </div>
    </Box>
  );
}

export const paginasPreviews = {
  'modelo-pagina-links': PaginaLinks,
  'modelo-pagina-obrigado': PaginaObrigado,
  'modelo-pagina-depoimentos': PaginaDepoimentos,
};
