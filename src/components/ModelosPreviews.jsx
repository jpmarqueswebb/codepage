import React from 'react';

// Prévia leve (CSS) do modelo "Painel do blog + login": miniatura do painel com as cores de referência
// (vermelho #b01e2d / tinta #0f0e0e / branco). No projeto real, as cores vêm do cliente.
const R = '#b01e2d', RD = '#8e1723', RS = '#f0555a', INK = '#0f0e0e', LN = '#e5e5e5', P2 = '#f5f5f5', MU = '#6b6b6b';
const FONT = "'Urbanist',system-ui,sans-serif";

const CSS = `
@keyframes mdpPill{0%,22%{transform:translateY(0)}30%,52%{transform:translateY(22px)}60%,82%{transform:translateY(44px)}90%,100%{transform:translateY(0)}}
@keyframes mdpPillIn{0%,22%{transform:translateY(0)}30%,52%{transform:translateY(-22px)}60%,82%{transform:translateY(-44px)}90%,100%{transform:translateY(0)}}
@keyframes mdpTilt{0%,100%{transform:perspective(300px) rotateX(0) rotateY(0)}25%{transform:perspective(300px) rotateX(6deg) rotateY(-8deg)}50%{transform:perspective(300px) rotateX(-4deg) rotateY(7deg)}75%{transform:perspective(300px) rotateX(0) rotateY(0)}}
@keyframes mdpFloat{50%{transform:translateY(-3px)}}
@keyframes mdpBar{0%,8%{transform:scaleX(0)}40%,88%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@keyframes mdpFlip{0%{transform:rotateX(0);opacity:0}8%,38%{transform:rotateX(0);opacity:1}66%{transform:rotateX(-180deg);opacity:1}74%,100%{transform:rotateX(-180deg);opacity:0}}
@keyframes mdpHand{to{transform:rotate(360deg)}}
@keyframes mdpRing{0%,100%{transform:translate(-50%,-50%) scale(1);opacity:1}50%{transform:translate(-50%,-50%) scale(1.06);opacity:.4}}
@keyframes mdpShine{0%,60%{left:-40%;opacity:0}70%{opacity:1}100%{left:130%;opacity:0}}
@keyframes mdpFlow{0%,100%{transform:rotate(-35deg)}50%{transform:rotate(25deg)}}
@keyframes mdpUp{0%{opacity:0;transform:translateY(8px)}10%,90%{opacity:1;transform:none}100%{opacity:0;transform:none}}
@keyframes mdpType{0%,12%{transform:scaleX(0)}45%,100%{transform:scaleX(1)}}
@keyframes mdpPress{0%,62%,72%,100%{transform:none;filter:none}66%{transform:translateY(-1px);filter:brightness(.85)}}
@media (prefers-reduced-motion:reduce){.mdp-pv *{animation:none!important}}
`;

const Card = ({ label, value, delay, children }) => (
  <div
    className="relative rounded-[9px] border bg-white px-2 py-1.5 overflow-hidden"
    style={{ borderColor: LN, animation: `mdpTilt 6s ease-in-out ${delay}s infinite`, transformStyle: 'preserve-3d' }}
  >
    <span className="block text-[6px]" style={{ color: MU }}>{label}</span>
    <span className="block text-[15px] font-semibold leading-none mt-2.5" style={{ letterSpacing: '-.02em' }}>{value}</span>
    <span className="absolute right-1.5 top-1.5">{children}</span>
  </div>
);

function PainelBlog() {
  const itens = ['Visão geral', 'Posts', 'Configurações'];
  const cats = [[1, 0], [0.7, 0.15], [0.45, 0.3]];
  return (
    <div className="mdp-pv relative w-full h-44 overflow-hidden rounded-xl border border-black/5 text-[#0f0e0e]" style={{ background: '#fafafa', fontFamily: FONT }}>
      <style>{CSS}</style>
      {/* fundo de tracinhos do login/painel */}
      <div className="absolute inset-0 opacity-[0.5]" style={{ backgroundImage: `repeating-linear-gradient(35deg, transparent 0 9px, rgba(15,14,14,.05) 9px 10px)` }} />

      <div className="relative h-full flex gap-2 p-2">
        {/* menu lateral */}
        <div className="relative w-[88px] shrink-0 rounded-[16px] border bg-white px-1.5 py-2 overflow-hidden" style={{ borderColor: LN }}>
          <span className="absolute -left-10 -bottom-10 w-24 h-24" aria-hidden>
            {[1, 0.7, 0.4].map((t, k) => (
              <span key={t} className="absolute left-1/2 top-1/2 rounded-full border" style={{ width: `${t * 100}%`, height: `${t * 100}%`, borderColor: 'rgba(176,30,45,.12)', animation: `mdpRing 6s ease-in-out ${k * 0.6}s infinite` }} />
            ))}
          </span>
          <div className="text-[9px] font-bold px-1" style={{ letterSpacing: '-.03em' }}>SUA<span style={{ color: R }}>LOGO</span></div>
          <div className="relative mt-2 h-[18px] rounded-full flex items-center gap-1 pl-[3px] text-white text-[6.5px] font-medium overflow-hidden" style={{ background: `linear-gradient(135deg,${RS},${R},${RD})`, boxShadow: '0 6px 12px -8px rgba(176,30,45,.9)' }}>
            <span className="absolute inset-y-0 w-1/3 -skew-x-12 bg-white/30" style={{ animation: 'mdpShine 3.5s ease-in-out infinite' }} />
            <span className="relative grid place-items-center w-3 h-3 rounded-full bg-white text-[8px] leading-none" style={{ color: R }}>+</span>
            <span className="relative">Novo post</span>
          </div>
          <div className="relative mt-2.5">
            {itens.map((t) => (
              <div key={t} className="relative h-[18px] mb-1 flex items-center gap-1 pl-1 text-[6.5px]" style={{ color: 'rgba(15,14,14,.65)' }}>
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: P2 }} />
                {t}
              </div>
            ))}
            {/* pílula que desliza; dentro dela, os mesmos itens em branco andando ao contrário */}
            <span className="absolute inset-x-0 top-0 h-[18px] rounded-full overflow-hidden" style={{ background: `linear-gradient(90deg,${R},${RD})`, boxShadow: '0 6px 12px -8px rgba(176,30,45,.8)', animation: 'mdpPill 7s cubic-bezier(.34,1.4,.64,1) infinite' }}>
              <span className="absolute inset-x-0 top-0" style={{ animation: 'mdpPillIn 7s cubic-bezier(.34,1.4,.64,1) infinite' }}>
                {itens.map((t) => (
                  <span key={t} className="h-[18px] mb-1 flex items-center gap-1 pl-1 text-[6.5px] font-medium text-white">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    {t}
                  </span>
                ))}
              </span>
            </span>
          </div>
          <div className="absolute left-1.5 right-1.5 bottom-2 rounded-[10px] border p-1 flex items-center gap-1" style={{ borderColor: LN, background: P2 }}>
            <span className="grid place-items-center w-4 h-4 rounded-full text-[5.5px] font-semibold text-white" style={{ background: INK, boxShadow: `0 0 0 1px #fff, 0 0 0 2px ${R}` }}>AT</span>
            <span className="text-[5.5px] leading-tight">Ana<br /><span style={{ color: MU }}>Autor</span></span>
          </div>
        </div>

        {/* conteúdo */}
        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[12px] font-semibold leading-none" style={{ letterSpacing: '-.02em' }}>Boa tarde, Ana</div>
              <div className="text-[6px] mt-1" style={{ color: MU }}>Aqui está o resumo do blog.</div>
            </div>
            <span className="text-[6px] text-white font-medium px-1.5 py-1 rounded-[5px]" style={{ background: R }}>+ Escrever um post</span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            <Card label="No ar" value="12" delay={0}>
              <span className="block relative w-6 h-5" style={{ animation: 'mdpFloat 4.5s ease-in-out infinite' }}>
                {[0, 1, 2].map((k) => (
                  <span key={k} className="absolute left-0 w-6 h-2 rounded-[2px]" style={{ bottom: k * 3, transform: 'skewX(-30deg) scaleY(.8)', background: k === 2 ? R : '#e6e6e6' }} />
                ))}
              </span>
            </Card>
            <Card label="Rascunhos" value="3" delay={0.4}>
              <span className="block w-6 h-4 rounded-[2px] border border-dashed" style={{ borderColor: 'rgba(15,14,14,.3)', transform: 'skewX(-30deg)' }} />
            </Card>
            <Card label="Último post" value="ontem" delay={0.8}>
              <span className="relative block w-5 h-5 rounded-full bg-white" style={{ boxShadow: `1.5px 1.5px 0 ${R}`, border: `1px solid ${LN}` }}>
                <span className="absolute left-1/2 top-1/2 w-px h-2 -ml-px origin-bottom" style={{ background: INK, marginTop: -8, animation: 'mdpHand 6s linear infinite' }} />
              </span>
            </Card>
            <Card label="No mês" value="4" delay={1.2}>
              <span className="relative block w-5 h-[22px]" style={{ perspective: 120 }}>
                <span className="absolute inset-0 rounded-[3px] bg-white flex flex-col overflow-hidden" style={{ border: `1px solid ${LN}` }}>
                  <span className="h-1.5" style={{ background: R }} />
                  <span className="flex-1 grid place-items-center text-[7px] font-semibold">28</span>
                </span>
                <span className="absolute inset-0 rounded-[3px] bg-white flex flex-col overflow-hidden origin-top" style={{ border: `1px solid ${LN}`, animation: 'mdpFlip 6s cubic-bezier(.65,0,.35,1) infinite', backfaceVisibility: 'hidden' }}>
                  <span className="h-1.5" style={{ background: R }} />
                  <span className="flex-1 grid place-items-center text-[7px] font-semibold">27</span>
                </span>
              </span>
            </Card>
          </div>

          <div className="flex-1 grid grid-cols-[1fr_76px] gap-1.5 min-h-0">
            <div className="rounded-[8px] border bg-white p-1.5 overflow-hidden" style={{ borderColor: LN }}>
              <div className="text-[7px] font-semibold mb-1">Mexidos por último</div>
              {[['No ar', '#dcfce7', '#166534'], ['Rascunho', '#fef3c7', '#78350f'], ['No ar', '#dcfce7', '#166534']].map(([s, bg, c], i) => (
                <div key={i} className="flex items-center gap-1.5 py-[3px] border-t" style={{ borderColor: LN }}>
                  <span className="w-5 h-3 rounded-[2px]" style={{ background: P2, border: `1px solid ${LN}` }} />
                  <span className="flex-1 h-1 rounded-full" style={{ background: '#d4d4d4', maxWidth: `${70 - i * 12}%` }} />
                  <span className="text-[5px] font-semibold uppercase px-1 rounded-full" style={{ background: bg, color: c }}>{s}</span>
                </div>
              ))}
            </div>
            <div className="rounded-[8px] border bg-white p-1.5" style={{ borderColor: LN }}>
              <div className="text-[6.5px] font-semibold mb-1.5">Por categoria</div>
              {cats.map(([w, d], i) => (
                <span key={i} className="block h-1 mb-1.5 rounded-full overflow-hidden" style={{ background: P2 }}>
                  <span className="block h-full rounded-full origin-left" style={{ width: `${w * 100}%`, background: `linear-gradient(90deg,${R},${RS})`, animation: `mdpBar 5s cubic-bezier(.22,1,.36,1) ${d}s infinite` }} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Tela de login: tracinhos que fluem ao fundo, centro clareado e cartão de vidro subindo.
function LoginBlog() {
  const tracos = [];
  for (let i = 0; i < 15; i++) for (let j = 0; j < 8; j++) tracos.push([i, j]);
  return (
    <div className="mdp-pv relative w-full h-44 overflow-hidden rounded-xl border border-black/5 bg-white text-[#0f0e0e]" style={{ fontFamily: FONT }}>
      <style>{CSS}</style>
      <div className="absolute inset-0">
        {tracos.map(([i, j]) => {
          const perto = Math.hypot(i - 11, j - 5.5) < 2.6;
          return (
            <span
              key={`${i}-${j}`}
              className="absolute h-px w-[9px] rounded-full origin-left"
              style={{
                left: `${i * 7 + 1}%`,
                top: `${j * 13 + 4}%`,
                background: perto ? 'rgba(176,30,45,.45)' : 'rgba(15,14,14,.13)',
                animation: `mdpFlow ${4 + ((i + j) % 3)}s ease-in-out ${-((i * 0.37 + j * 0.23) % 4)}s infinite`,
              }}
            />
          );
        })}
      </div>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(255,255,255,.95) 0%, rgba(255,255,255,.6) 30%, transparent 64%)' }} />
      <div className="relative h-full flex flex-col items-center justify-center" style={{ animation: 'mdpUp 6s cubic-bezier(.22,1,.36,1) infinite' }}>
        <div className="text-[10px] font-extrabold mb-1.5" style={{ letterSpacing: '-.03em' }}>SUA<span style={{ color: R }}>LOGO</span></div>
        <div className="w-[150px] rounded-[7px] border bg-white/85 p-2.5" style={{ borderColor: LN, boxShadow: '0 16px 30px -18px rgba(15,14,14,.45)', backdropFilter: 'blur(6px)' }}>
          <div className="text-[11px] font-semibold leading-none">Painel</div>
          <div className="text-[5.5px] mt-1 mb-2" style={{ color: MU }}>Entre para publicar e editar o conteúdo do blog.</div>
          {['E-mail', 'Senha'].map((l) => (
            <div key={l} className="mb-1.5">
              <div className="text-[5.5px] font-medium mb-0.5">{l}</div>
              <div className="h-3.5 rounded-[3px] border relative overflow-hidden" style={{ borderColor: LN }}>
                {l === 'E-mail' && <span className="absolute left-1 top-1/2 -translate-y-1/2 h-1 rounded-full origin-left" style={{ width: 52, background: '#d4d4d4', animation: 'mdpType 6s steps(12) infinite' }} />}
                {l === 'Senha' && <span className="absolute left-1 top-1/2 -translate-y-1/2 text-[6px] tracking-[1px] leading-none origin-left overflow-hidden whitespace-nowrap" style={{ width: 30, animation: 'mdpType 6s steps(6) .9s infinite' }}>••••••••</span>}
              </div>
            </div>
          ))}
          <div className="mt-2 h-4 rounded-[3px] grid place-items-center text-white text-[6.5px] font-medium" style={{ background: R, boxShadow: '0 6px 12px -8px rgba(176,30,45,.9)', animation: 'mdpPress 6s ease-in-out infinite' }}>
            Entrar →
          </div>
        </div>
      </div>
    </div>
  );
}

export const modelosPreviews = {
  'modelo-painel-blog': PainelBlog,
  'modelo-painel-blog-login': LoginBlog,
};
