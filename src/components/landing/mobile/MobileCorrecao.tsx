import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { LandingCtaLink } from '@/components/landing/shared/LandingCtaLink';
import {
  competenciaNomes,
  competenciaStyles,
  notaEstimada,
  partes,
  perdasPorCompetencia,
  type Competencia,
  type Parte,
} from '@/components/landing/data/demoCorrecao';

const initialPart = 2;

function topLosses(): [Competencia, Competencia] {
  const perdas = perdasPorCompetencia(partes);
  return (Object.keys(perdas) as Competencia[]).sort((a, b) => perdas[b] - perdas[a]).slice(0, 2) as [Competencia, Competencia];
}

function Segmentos({ parte, active }: { parte: Parte; active: Competencia }) {
  return (
    <p className="font-sans text-[15px] leading-[27px] text-[#3a3d42]">
      {parte.segmentos.map((segmento, index) => {
        const isActive = segmento.competencia === active;
        const style = segmento.competencia ? competenciaStyles[segmento.competencia] : undefined;
        return (
          <span
            key={`${parte.id}-${index}`}
            className="transition-colors duration-300 motion-reduce:transition-none"
            style={style && {
              backgroundColor: isActive ? style.highlight : 'rgb(0 0 0 / 0.04)',
              textDecoration: 'underline',
              textDecorationColor: isActive ? style.underline : '#c9ccd2',
              textUnderlineOffset: '3px',
            }}
          >
            {segmento.texto}
            {segmento.marca && (
              <sup className="ml-1 inline-flex h-4 w-4 translate-y-[-0.15em] items-center justify-center rounded-full border font-mono text-[11px] leading-none" style={{ borderColor: isActive && style ? style.underline : '#9a9ea6', color: isActive && style ? style.underline : '#9a9ea6' }}>
                {segmento.marca}
              </sup>
            )}
          </span>
        );
      })}
    </p>
  );
}

function ApontamentoCard({ apontamento }: { apontamento: Parte['apontamentos'][number] }) {
  const style = competenciaStyles[apontamento.competencia];
  return (
    <article key={`${apontamento.marca}-${apontamento.trecho}`} className="animate-[correction-note-in_350ms_ease-out] rounded-[18px] border border-[#e1e3e7] bg-white p-4 motion-reduce:animate-none">
      <p className="text-[14px] leading-5 text-[#5b5f66]">
        <span className="mr-2 inline-flex h-4 w-4 items-center justify-center rounded-full border font-mono text-[11px] leading-none" style={{ borderColor: style.underline, color: style.underline }}>{apontamento.marca}</span>
        <q className="italic">{apontamento.trecho}</q>
      </p>
      <dl className="mt-4 grid grid-cols-[96px_1fr] gap-x-3 gap-y-2 text-[14px] leading-5 text-[#3a3d42]">
        <dt className="font-semibold">Erro</dt><dd>{apontamento.erro}</dd>
        <dt className="font-semibold">Competência</dt><dd><span className="mr-1 rounded-full px-1.5 py-0.5 font-mono text-[11px]" style={{ backgroundColor: style.badgeBg, color: style.badgeText }}>{apontamento.competencia}</span>{competenciaNomes[apontamento.competencia]}</dd>
        <dt className="font-semibold">Pontos</dt><dd className={apontamento.pontosPerdidos ? 'text-[#b8436b]' : 'text-[#1d8a72]'}>{apontamento.pontosPerdidos ? `−${apontamento.pontosPerdidos} em ${apontamento.competencia}` : 'Sem perda'}</dd>
        <dt className="font-semibold">Como melhorar</dt><dd>{apontamento.comoMelhorar}</dd>
      </dl>
    </article>
  );
}

export function MobileCorrecao() {
  const [partIndex, setPartIndex] = useState(initialPart);
  const [noteIndex, setNoteIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const parte = partes[partIndex];
  const apontamento = parte.apontamentos[noteIndex];
  const [firstLoss, secondLoss] = topLosses();

  useEffect(() => { setNoteIndex(0); }, [partIndex]);

  function moveTab(next: number) {
    const index = (next + partes.length) % partes.length;
    setPartIndex(index);
    tabRefs.current[index]?.focus();
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowRight') { event.preventDefault(); moveTab(partIndex + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); moveTab(partIndex - 1); }
    if (event.key === 'Home') { event.preventDefault(); moveTab(0); }
    if (event.key === 'End') { event.preventDefault(); moveTab(partes.length - 1); }
  }

  return (
    <section id="correcao" data-cta-zone="true" className="relative z-10 -mt-7 overflow-hidden rounded-t-[28px] bg-[#f3f4f6] px-6 pt-[88px] pb-[72px] text-[#3a3d42] min-[360px]:px-6 max-[359px]:px-5">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_at_50%_0%,rgb(47_91_255_/_0.16),transparent_68%)]" />
      <div className="relative mx-auto max-w-[620px]">
        <h2 className="font-display text-[32px] leading-[1.08] font-light tracking-[-0.035em]"><span className="text-[#1c1e21]">Veja onde a nota cai.</span><br /><span className="text-[#6b6f76]">Numa redação real.</span></h2>
        <div role="tablist" aria-label="Partes da redação" className="mt-7 grid grid-cols-4 gap-1 rounded-[14px] bg-[#e6e8ec] p-1">
          {partes.map((item, index) => (
            <button
              key={item.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              id={`tab-${item.id}`}
              role="tab"
              type="button"
              aria-selected={partIndex === index}
              aria-controls={`panel-${item.id}`}
              tabIndex={partIndex === index ? 0 : -1}
              onKeyDown={handleTabKey}
              onClick={() => setPartIndex(index)}
              aria-label={item.rotulo}
              className={`min-h-11 whitespace-nowrap rounded-[10px] px-1 text-[13px] font-semibold transition-shadow duration-300 motion-reduce:transition-none ${partIndex === index ? 'bg-white text-[#3a3d42] shadow-[0_1px_3px_rgb(0_0_0_/_0.08)]' : 'text-[#6b6f76]'}`}
            ><span className="max-[359px]:hidden">{item.rotulo}</span><span className="hidden max-[359px]:inline">{['Intro', 'Desenv. 1', 'Desenv. 2', 'Concl.'][index]}</span></button>
          ))}
        </div>
        <div id={`panel-${parte.id}`} role="tabpanel" aria-labelledby={`tab-${parte.id}`} className="relative mt-4 overflow-hidden rounded-[8px] bg-white p-4 pl-10 transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `rotate(${parte.inclinacao}deg)` }}>
          <div className="absolute top-0 bottom-0 left-7 w-px bg-[#f2c4ca]" />
          <Segmentos parte={parte} active={apontamento.competencia} />
        </div>
        <div className="mt-4">
          <ApontamentoCard apontamento={apontamento} />
          <button type="button" className="mt-3 min-h-11 text-left text-[14px] font-semibold text-[#1f5fbf]" onClick={() => setNoteIndex(noteIndex === 0 ? 1 : 0)}>
            Ver o apontamento {parte.apontamentos[noteIndex === 0 ? 1 : 0].marca} ({parte.apontamentos[noteIndex === 0 ? 1 : 0].competencia}) →
          </button>
        </div>
        <div className="mt-7 flex flex-col items-start gap-1 rounded-[16px] bg-[#0b0c12] px-[18px] py-4 text-white">
          <span className="text-[14px] text-white/75">Nota estimada da redação</span>
          <span className="flex max-w-full flex-wrap items-baseline gap-x-2 gap-y-1"><strong className="font-display text-[30px] leading-none font-light">{notaEstimada(partes)}</strong><span className="text-[13px] text-white/60">− perde mais em {firstLoss} e {secondLoss}</span></span>
        </div>
        <LandingCtaLink posicao="secao_correcao" layout="mobile" equivalent className="focus-ring mt-7 flex h-[52px] w-full items-center justify-center rounded-full bg-[#2f5bff] px-5 text-[15px] font-semibold text-white">Ver onde a minha perde pontos →</LandingCtaLink>
        <p className="mt-3 text-center text-[13px] leading-5 text-[#5b5f66]">4 correções grátis por mês · sem cartão · <span className="block"><a href="/criar-conta" className="inline-flex min-h-11 items-center underline underline-offset-2">temas reais do ENEM</a></span></p>
      </div>
    </section>
  );
}
