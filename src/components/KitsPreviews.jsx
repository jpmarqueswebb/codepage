import React from 'react';

// Prévias leves (CSS/SVG) dos kits gerais. As cores são as neutras de exemplo do próprio kit:
// no projeto real, cada bloco usa a paleta do cliente pelos tokens.
const INK = '#1f2937', PAPER = '#f7f7f5', MUTED = '#9ca3af', LINE = 'rgba(17,24,39,.1)';
const FONT = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";

const CSS = `
@keyframes kPulse{0%{transform:scale(1);opacity:.45}70%,100%{transform:scale(1.6);opacity:0}}
@keyframes kBalao{0%,12%{opacity:0;transform:translateY(6px) scale(.94)}20%,72%{opacity:1;transform:none}80%,100%{opacity:0;transform:translateY(6px) scale(.94)}}
@keyframes kDot{0%,14%{transform:scale(0)}22%,100%{transform:scale(1)}}
@keyframes kCk{0%,8%{transform:translateY(130%)}20%,64%{transform:none}74%,100%{transform:translateY(130%)}}
@keyframes kWppSobe{0%,8%{transform:none}20%,64%{transform:translateY(-58px)}74%,100%{transform:none}}
@keyframes kPress{0%,52%{transform:none;filter:none}56%{transform:scale(.92);filter:brightness(1.3)}60%,100%{transform:none;filter:none}}
@keyframes kDraw{0%{stroke-dashoffset:1}35%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
@keyframes kGira{to{transform:rotate(360deg)}}
@keyframes kProcura{0%,100%{transform:translate(-7%,6%) rotate(-8deg)}25%{transform:translate(9%,-6%) rotate(6deg)}50%{transform:translate(4%,9%) rotate(-4deg)}75%{transform:translate(-9%,-4%) rotate(8deg)}}
@keyframes kCorre{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
@keyframes kRespira{0%,100%{opacity:.5;transform:translate(-50%,-50%) scale(1)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.1)}}
${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = 6 + i * 10; return `@keyframes kT${i}{0%,${a}%{background:transparent;border-color:${MUTED}}${a + 2}%,92%{background:${INK};border-color:${INK}}96%,100%{background:transparent;border-color:${MUTED}}}`; }).join('')}
@keyframes kBar{0%,6%{transform:scaleX(0)}78%,92%{transform:scaleX(1)}96%,100%{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.k-pv *{animation:none!important}}
`;

const Box = ({ children, dark }) => (
  <div className="k-pv relative w-full h-44 overflow-hidden rounded-xl" style={{ fontFamily: FONT, background: dark ? '#0f1115' : PAPER }}>
    <style>{CSS}</style>
    {children}
  </div>
);

// Esqueleto de uma página qualquer por trás dos blocos flutuantes.
const Pagina = () => (
  <div className="absolute inset-0 p-4" aria-hidden>
    <div className="flex items-center justify-between">
      <div className="h-2.5 w-16 rounded" style={{ background: INK }} />
      <div className="flex gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-1.5 w-7 rounded" style={{ background: LINE }} />)}</div>
    </div>
    <div className="mt-5 h-3.5 w-2/3 rounded" style={{ background: 'rgba(17,24,39,.75)' }} />
    <div className="mt-2 h-3.5 w-1/2 rounded" style={{ background: 'rgba(17,24,39,.75)' }} />
    <div className="mt-3 h-1.5 w-3/4 rounded" style={{ background: LINE }} />
    <div className="mt-1.5 h-1.5 w-2/3 rounded" style={{ background: LINE }} />
    <div className="mt-4 h-6 w-24 rounded-md" style={{ background: INK }} />
  </div>
);

const IconeWhats = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="#fff" aria-hidden>
    <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.38a9.96 9.96 0 0 0 4.79 1.22h.01c5.52 0 10-4.48 10-10s-4.48-10-10-10zm5.87 14.24c-.25.7-1.45 1.33-2 1.42-.51.08-1.15.11-1.86-.12-.43-.13-.98-.32-1.69-.62-2.97-1.28-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.17 1.04-2.47.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.68.52.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.31.4-.44.53-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.66-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.34.08.13.08.72-.17 1.42z" />
  </svg>
);

const BotaoWhats = ({ style }) => (
  <div className="absolute right-3 bottom-11 w-10 h-10" style={style}>
    <span className="absolute inset-0 rounded-full" style={{ background: INK, animation: 'kPulse 2.6s ease-out infinite' }} />
    <span className="relative grid place-items-center w-10 h-10 rounded-full shadow-lg" style={{ background: INK }}>
      <IconeWhats />
    </span>
  </div>
);

function KitWhatsapp() {
  return (
    <Box>
      <Pagina />
      <div
        className="absolute right-3 bottom-[96px] w-40 rounded-xl px-3 py-2 text-[10px] leading-snug shadow-xl"
        style={{ background: '#fff', color: INK, border: `1px solid ${LINE}`, borderBottomRightRadius: 3, transformOrigin: 'bottom right', animation: 'kBalao 6s ease-in-out infinite' }}
      >
        <b className="block text-[10.5px]">Ficou com alguma dúvida?</b>
        Fale com a gente no WhatsApp, respondemos rapidinho.
      </div>
      <BotaoWhats />
      <span className="absolute right-3 bottom-[76px] w-2.5 h-2.5 rounded-full" style={{ background: '#fff', border: `2px solid ${INK}`, animation: 'kDot 6s ease infinite' }} />
    </Box>
  );
}

function KitCookies() {
  return (
    <Box>
      <Pagina />
      <BotaoWhats style={{ animation: 'kWppSobe 7s cubic-bezier(.2,.9,.25,1) infinite' }} />
      <div
        className="absolute left-3 right-16 bottom-11 flex items-center gap-2 rounded-xl px-2.5 py-2 shadow-xl"
        style={{ background: '#fff', border: `1px solid ${LINE}`, animation: 'kCk 7s cubic-bezier(.2,.9,.25,1) infinite' }}
      >
        <svg viewBox="0 0 40 40" width="22" height="22" aria-hidden className="shrink-0"><circle cx="20" cy="20" r="20" fill={INK} /><circle cx="14" cy="15" r="2.6" fill="#fff" /><circle cx="24" cy="13" r="1.8" fill="#fff" /><circle cx="26" cy="23" r="2.8" fill="#fff" /><circle cx="15" cy="26" r="2" fill="#fff" /></svg>
        <p className="flex-1 text-[9px] leading-snug" style={{ color: '#4b5563' }}>
          <b style={{ color: INK }}>Usamos cookies</b> para melhorar sua experiência.
        </p>
        <span className="text-[8.5px] font-semibold px-2 py-1 rounded-md whitespace-nowrap" style={{ border: `1px solid ${LINE}`, color: INK }}>Só necessários</span>
        <span className="text-[8.5px] font-semibold px-2 py-1 rounded-md text-white" style={{ background: INK, animation: 'kPress 7s ease infinite' }}>Aceitar</span>
      </div>
    </Box>
  );
}

function Kit404() {
  return (
    <Box>
      <div
        className="absolute inset-0 opacity-70"
        style={{ backgroundImage: `radial-gradient(${MUTED} 1px, transparent 1.4px)`, backgroundSize: '14px 14px', WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 42%,#000 20%,transparent 75%)', maskImage: 'radial-gradient(ellipse 60% 60% at 50% 42%,#000 20%,transparent 75%)' }}
      />
      <div className="relative h-full flex flex-col items-center justify-center pb-9 pt-5">
        <div className="flex items-center gap-1 font-extrabold leading-none" style={{ color: INK, fontSize: 48, letterSpacing: '-.04em' }}>
          <span>4</span>
          <span className="relative" style={{ width: 35, height: 43 }}>
            <svg viewBox="0 0 100 120" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden>
              <ellipse pathLength="1" cx="50" cy="60" rx="42" ry="52" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" strokeDasharray="1" style={{ animation: 'kDraw 4s cubic-bezier(.6,0,.2,1) infinite' }} />
              <g style={{ transformOrigin: '50% 50%', animation: 'kGira 5s linear infinite' }}><circle cx="50" cy="2" r="6" fill={MUTED} /></g>
              <g style={{ transformOrigin: '50% 50%', animation: 'kProcura 4.5s ease-in-out infinite' }}>
                <circle cx="46" cy="56" r="17" fill="rgba(31,41,55,.1)" stroke={INK} strokeWidth="5" />
                <line x1="58" y1="68" x2="70" y2="80" stroke={INK} strokeWidth="7" strokeLinecap="round" />
              </g>
            </svg>
          </span>
          <span>4</span>
        </div>
        <p className="mt-2 text-[12px] font-bold" style={{ color: INK }}>Essa página saiu para passear</p>
        <div className="mt-2 flex gap-1.5">
          <span className="text-[9px] font-semibold text-white px-2.5 py-1.5 rounded-md" style={{ background: INK }}>Voltar para o início</span>
          <span className="text-[9px] font-semibold px-2.5 py-1.5 rounded-md bg-white" style={{ color: INK, border: `1px solid ${LINE}` }}>Falar no WhatsApp</span>
        </div>
      </div>
    </Box>
  );
}

const GEAR = 'M43 2h14l2 12a37 37 0 0 1 9 4l10-7 10 10-7 10a37 37 0 0 1 4 9l12 2v14l-12 2a37 37 0 0 1-4 9l7 10-10 10-10-7a37 37 0 0 1-9 4l-2 12H43l-2-12a37 37 0 0 1-9-4l-10 7-10-10 7-10a37 37 0 0 1-4-9L3 57V43l12-2a37 37 0 0 1 4-9l-7-10 10-10 10 7a37 37 0 0 1 9-4zm7 30a18 18 0 1 0 0 36 18 18 0 0 0 0-36z';

function KitManutencao() {
  return (
    <Box dark>
      <div className="absolute left-1/2 top-[45%] w-56 h-56 rounded-full" style={{ background: 'radial-gradient(circle, rgba(107,114,128,.35), transparent 65%)', animation: 'kRespira 6s ease-in-out infinite' }} />
      <div className="relative h-full flex flex-col items-center justify-center text-center pb-9 pt-6">
        <div className="relative" style={{ width: 62, height: 46 }} aria-hidden>
          <svg viewBox="0 0 100 100" className="absolute" style={{ width: 38, height: 38, left: 2, top: 6, color: '#e5e7eb', animation: 'kGira 7s linear infinite' }}><path fill="currentColor" fillRule="evenodd" d={GEAR} /></svg>
          <svg viewBox="0 0 100 100" className="absolute" style={{ width: 24, height: 24, left: 36, top: 0, color: '#6b7280', animation: 'kGira 4.55s linear infinite reverse' }}><path fill="currentColor" fillRule="evenodd" d={GEAR} /></svg>
        </div>
        <p className="mt-1 text-[13px] font-bold text-white tracking-tight">Estamos deixando tudo ainda melhor</p>
        <div className="relative mt-2.5 h-1 w-32 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,.1)' }}>
          <span className="absolute inset-y-0 left-0 w-2/5 rounded-full" style={{ background: 'linear-gradient(90deg,transparent,#e5e7eb,transparent)', animation: 'kCorre 1.8s ease-in-out infinite' }} />
        </div>
        <div className="mt-2 flex gap-1.5">
          {[['02', 'dias'], ['14', 'horas'], ['37', 'min'], ['09', 'seg']].map(([n, l]) => (
            <div key={l} className="w-10 py-1 rounded-md" style={{ background: '#171a21', border: '1px solid rgba(255,255,255,.1)' }}>
              <b className="block text-[13px] text-white tabular-nums leading-none">{n}</b>
              <small className="block mt-0.5 text-[6.5px] uppercase tracking-wider" style={{ color: '#a1a1aa' }}>{l}</small>
            </div>
          ))}
        </div>
      </div>
    </Box>
  );
}

const ITENS = ['Celular e telas', 'Textos e links', 'Formulários', 'SEO e compartilhamento', 'Velocidade', 'Acessibilidade', 'Rastreamento', 'Publicação'];

function KitChecklist() {
  const dur = 8;
  return (
    <Box>
      <div className="absolute inset-0 px-3.5 pt-10 pb-3 flex flex-col">
        <div className="flex items-center justify-between">
          <span className="text-[10.5px] font-bold" style={{ color: INK }}>Checklist de entrega</span>
          <span className="text-[9px] font-mono" style={{ color: '#6b7280' }}>8 grupos · 29 itens</span>
        </div>
        <div className="mt-1.5 h-1 rounded-full overflow-hidden" style={{ background: LINE }}>
          <span className="block h-full origin-left" style={{ background: INK, animation: `kBar ${dur}s linear infinite` }} />
        </div>
        <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
          {ITENS.map((t, i) => {
                        return (
              <li key={t} className="flex items-center gap-1.5 text-[10px]" style={{ color: INK }}>
                <span className="relative grid place-items-center w-3.5 h-3.5 rounded shrink-0" style={{ border: `1.5px solid ${MUTED}`, animation: `kT${i} ${dur}s linear infinite` }}>
                  <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" aria-hidden><path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span className="truncate">{t}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto flex items-center gap-2 rounded-lg px-2.5 py-1.5" style={{ background: '#fff', border: `1px solid ${LINE}` }}>
          <span className="text-[9px] font-mono" style={{ color: '#6b7280' }}>Relatório:</span>
          <span className="text-[9px] font-semibold" style={{ color: '#15803d' }}>OK 22</span>
          <span className="text-[9px] font-semibold" style={{ color: INK }}>Corrigidos 6</span>
          <span className="text-[9px] font-semibold" style={{ color: '#b45309' }}>Precisa de você 2</span>
        </div>
      </div>
    </Box>
  );
}

export const kitsPreviews = {
  'kit-whatsapp': KitWhatsapp,
  'kit-cookies': KitCookies,
  'kit-404': Kit404,
  'kit-manutencao': KitManutencao,
  'kit-checklist': KitChecklist,
};
