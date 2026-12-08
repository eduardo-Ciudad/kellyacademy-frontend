import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { JuliaAvatar } from '@/components/landing/JuliaAvatar';
import { useRovingTabs } from '@/components/landing/useRovingTabs';
import {
  RECURSOS_DESKTOP,
  type RecursoDesktop,
} from '@/components/landing/data/recursosDesktop';
import { TEMAS_POSSIVEIS_PREVIEW } from '@/components/landing/data/temasEnem';
import { LandingCtaLink } from '@/components/landing/shared/LandingCtaLink';
import { scrollToLandingAnchor } from '@/components/landing/scrollToLandingAnchor';

const PAPER_LINE_WIDTHS = ['88%', '94%', '76%', '90%', '64%', '84%', '70%'];
const STAGE_ID = 'recursos-panel';
const COMPLEMENTARY_RESOURCES = RECURSOS_DESKTOP.filter(
  (resource) => resource.id !== 'foto',
);

export function Recursos() {
  return <RecursosDesktop />;
}

function RecursosDesktop() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion() === true;
  const { tabRefs, onKeyDown } = useRovingTabs({
    count: COMPLEMENTARY_RESOURCES.length,
    onSelect: (index) =>
      selectResource(RECURSOS_DESKTOP.indexOf(COMPLEMENTARY_RESOURCES[index])),
  });

  function selectResource(index: number) {
    setActiveIndex(index);
  }

  if (reducedMotion) {
    return (
      <section
        id="recursos"
        ref={sectionRef}
        className="v5-resources bg-bg scroll-mt-20 px-6 py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <ResourceHeader />
          <div className="mt-16 flex flex-col gap-12">
            {RECURSOS_DESKTOP.map((resource) => (
              <article
                key={resource.id}
                className="desk:grid-cols-[460px_1fr] desk:items-center grid gap-8"
              >
                <ResourceCopy resource={resource} />
                <div className="h-[360px] overflow-hidden rounded-[28px] bg-[#12131b]">
                  <ResourceScene resource={resource} animate={false} />
                </div>
              </article>
            ))}
          </div>
          <ResourceCta />
        </div>
      </section>
    );
  }

  return (
    <section
      id="recursos"
      ref={sectionRef}
      className="v5-resources landing-section bg-bg desk:py-0 scroll-mt-20 px-6"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="sectionhead mb-7">
          <ResourceHeader />
        </div>
        <article className="feature main-feature grid grid-cols-2 items-center gap-20">
          <div>
            <span className="text-text-3 mb-4 block font-mono text-xs tracking-[0.14em]">
              {RECURSOS_DESKTOP[activeIndex].number} / {RECURSOS_DESKTOP[activeIndex].title}
            </span>
            <h3 className="font-display text-text font-light tracking-[-0.045em]">
              {activeIndex === 0 ? <>Escreveu à mão?<br />Não precisa digitar.</> : RECURSOS_DESKTOP[activeIndex].title}
            </h3>
            <ResourceCopy resource={RECURSOS_DESKTOP[activeIndex]} />
            {activeIndex !== 0 && (
              <button
                type="button"
                className="focus-ring text-text-3 hover:text-text mt-2 inline-flex min-h-10 items-center text-sm underline-offset-4 hover:underline"
                onClick={() => selectResource(0)}
              >
                Voltar para a foto da redação
              </button>
            )}
          </div>
          <div
            id={STAGE_ID}
            role="tabpanel"
            aria-label={`Demonstração: ${RECURSOS_DESKTOP[activeIndex].title}`}
            {...(activeIndex !== 0
              ? { 'aria-labelledby': `recurso-tab-${RECURSOS_DESKTOP[activeIndex].id}` }
              : {})}
            className="feature-visual relative h-[460px] min-w-0 overflow-hidden rounded-[22px] bg-[#12131b]"
          >
            <div data-resource-scene data-testid="resource-scene" className="size-full">
              <ResourceScene key={RECURSOS_DESKTOP[activeIndex].id} resource={RECURSOS_DESKTOP[activeIndex]} animate />
            </div>
          </div>
        </article>
        <div role="tablist" aria-label="Recursos" className="resource-index">
          {COMPLEMENTARY_RESOURCES.map((resource) => {
            const index = RECURSOS_DESKTOP.indexOf(resource);
            const active = activeIndex === index;
            return (
              <article key={resource.id} className="resource-row">
                <span aria-hidden="true" className="mb-3 block h-px bg-[#7f9bff] opacity-40" />
                <button
                  ref={(element) => {
                    tabRefs.current[COMPLEMENTARY_RESOURCES.indexOf(resource)] = element;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={STAGE_ID}
                  id={`recurso-tab-${resource.id}`}
                  onClick={() => selectResource(index)}
                  onKeyDown={(event) =>
                    onKeyDown(event, COMPLEMENTARY_RESOURCES.indexOf(resource))
                  }
                  className={`focus-ring flex min-h-12 w-full items-center gap-3 text-left ${active ? 'text-text' : 'text-text-3'}`}
                >
                  <span className="font-mono text-xs">{resource.number}</span>
                  <span className="font-display text-xl font-normal tracking-[-0.02em]">{resource.title}</span>
                  {resource.pro && <span className="ml-auto font-mono text-[10px] tracking-[0.12em] text-[#a9b8ff]">PRO</span>}
                </button>
                {active ? null : <ResourceCopy resource={resource} />}
              </article>
            );
          })}
        </div>
        <ResourceCta />
      </div>
    </section>
  );
}

function ResourceHeader() {
  return (
    <header>
      <p className="text-text-3 font-mono text-xs tracking-[0.14em]">
        RECURSOS
      </p>
      <h2 className="font-display text-text mt-4 text-[40px] leading-[1.06] font-light tracking-[-0.035em]">
        Tudo o que a redação pede.{' '}
        <span className="text-text-3">Sem trocar de aplicativo.</span>
      </h2>
      <p className="text-text-3 mt-4 max-w-[400px] text-[17px] leading-[1.6]">
        Da folha escrita à mão até os temas que podem cair no próximo ENEM.
      </p>
    </header>
  );
}

function ResourceCopy({ resource }: { resource: RecursoDesktop }) {
  return (
    <div className="pb-7 pl-10">
      <p className="text-text-3 max-w-[380px] text-base leading-[1.6]">
        {resource.description}
      </p>
      {resource.href === '/criar-conta' ? (
        <Link
          to={resource.href}
          className="text-accent-text mt-4 inline-flex min-h-11 items-center text-[15px] font-semibold"
        >
          {resource.linkLabel}
        </Link>
      ) : (
        <a
          href={resource.href}
          onClick={(event) =>
            scrollToLandingAnchor(event, resource.href as `#${string}`)
          }
          className="text-accent-text mt-4 inline-flex min-h-11 items-center text-[15px] font-semibold"
        >
          {resource.linkLabel}
        </a>
      )}
    </div>
  );
}

function ResourceCta() {
  return (
    <div className="mt-7 flex items-center gap-6 border-t border-[#1f2130] pt-6">
      <LandingCtaLink
        posicao="recursos"
        layout="desktop"
        className="bg-accent hover:bg-accent-hover rounded-pill inline-flex min-h-[52px] items-center px-6 text-[15px] font-semibold text-white transition-colors motion-reduce:transition-none"
      >
        Corrigir minha redação grátis →
      </LandingCtaLink>
      <a
        href="#planos"
        onClick={(event) => scrollToLandingAnchor(event, '#planos')}
        className="text-text-3 text-sm underline-offset-4 hover:underline"
      >
        Comparar planos
      </a>
    </div>
  );
}

function ResourceScene({
  resource,
  animate,
}: {
  resource: RecursoDesktop;
  animate: boolean;
}) {
  if (resource.id === 'foto') return <ScannerScene animate={animate} />;
  if (resource.id === 'temas') return <ThemesScene animate={animate} />;
  if (resource.id === 'julia') return <JuliaScene animate={animate} />;
  return <EvolutionScene animate={animate} />;
}

function ScannerScene({ animate }: { animate: boolean }) {
  return (
    <div className="bg-photo-view relative flex h-full w-full items-center justify-center">
      <div className="relative flex h-[400px] w-[320px] -rotate-4 flex-col gap-[13px] bg-[#f3f1ea] px-7 py-8">
        {PAPER_LINE_WIDTHS.concat(['82%', '68%']).map((width, index) => (
          <span
            key={`${width}-${index}`}
            className="h-0.5 bg-[#9aa0aa]"
            style={{ width }}
          />
        ))}
        <span className="mt-auto font-mono text-[11px] text-[#555b69]">
          Texto pronto para revisar ✓
        </span>
      </div>
      {animate && (
        <span className="bg-accent absolute right-[12%] left-[12%] h-0.5 motion-safe:animate-[scan-line_3.6s_ease-in-out_infinite]" />
      )}
      <span className="border-accent-text absolute top-16 left-16 size-10 border-t-2 border-l-2" />
      <span className="border-accent-text absolute right-16 bottom-16 size-10 border-r-2 border-b-2" />
    </div>
  );
}

function ThemesScene({ animate }: { animate: boolean }) {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-5 px-16">
      <p className="text-possivel font-mono text-xs tracking-[0.14em]">
        POSSÍVEIS TEMAS · PRÓXIMO ENEM
      </p>
      {TEMAS_POSSIVEIS_PREVIEW.map((tema, index) => (
        <div
          key={tema.nome}
          style={{ animationDelay: `${index * 120}ms` }}
          className={`${animate ? 'motion-safe:animate-[mobile-section-fade_600ms_ease-out_both]' : ''} ${index === 0 ? 'text-text bg-[#1a1f3d]' : 'text-text-2 border border-[#2a2b3a]'} flex min-h-16 items-center justify-between gap-4 rounded-xl px-5 py-4`}
        >
          <span className="text-base">{tema.nome}</span>
          {tema.eixo !== '+ Adicionar' && (
            <span className="text-text-3 shrink-0 font-mono text-xs">
              {tema.eixo}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function JuliaScene({ animate }: { animate: boolean }) {
  const [responseVisible, setResponseVisible] = useState(!animate);

  useEffect(() => {
    if (!animate) {
      setResponseVisible(true);
      return;
    }
    setResponseVisible(false);
    const timeout = window.setTimeout(() => setResponseVisible(true), 1200);
    return () => window.clearTimeout(timeout);
  }, [animate]);

  return (
    <div className="flex h-full w-full flex-col justify-center gap-5 px-16">
      <div className="bg-accent max-w-[55%] self-end rounded-[18px_18px_5px_18px] px-5 py-4 text-base text-white">
        Por que minha C3 caiu?
      </div>
      {animate && !responseVisible && (
        <div
          data-testid="julia-typing"
          className="text-text-3 ml-12 animate-pulse text-xl tracking-[0.25em]"
        >
          •••
        </div>
      )}
      {responseVisible && (
        <div
          data-testid="julia-response"
          className="flex max-w-[85%] items-start gap-4"
        >
          <JuliaAvatar size={42} />
          <div className="text-text-body rounded-[18px_18px_18px_5px] bg-[#2a2b3d] px-5 py-4 text-base leading-[1.5]">
            Seu 2º argumento foi anunciado, mas não explicado: faltou causa,
            exemplo ou dado.
          </div>
        </div>
      )}
    </div>
  );
}

function EvolutionScene({ animate }: { animate: boolean }) {
  const [drawn, setDrawn] = useState(!animate);
  useEffect(() => {
    if (!animate) return;
    const frame = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(frame);
  }, [animate]);
  const competencies = [
    { label: 'C1', value: 84, color: '#7db8ff' },
    { label: 'C2', value: 76, color: '#b9a2fb' },
    { label: 'C3', value: 58, color: '#4fd1b5' },
    { label: 'C4', value: 70, color: '#f5b94a' },
    { label: 'C5', value: 52, color: '#f58db0' },
  ];
  return (
    <div className="flex h-full w-full flex-col justify-center gap-8 px-16">
      <div className="flex items-baseline gap-5">
        <span className="font-display text-text text-[72px] leading-none font-light">
          880
        </span>
        <span className="text-success text-sm">+320 desde a 1ª redação</span>
      </div>
      <svg
        viewBox="0 0 500 150"
        className="h-36 w-full"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="125"
          x2="500"
          y2="125"
          stroke="var(--color-surface-2)"
        />
        <polyline
          points="8,122 100,100 190,108 280,70 380,45 492,12"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="620"
          strokeDashoffset={drawn ? 0 : 620}
          style={{ transition: 'stroke-dashoffset 1.1s ease-out' }}
        />
      </svg>
      <div className="grid grid-cols-5 gap-4">
        {competencies.map((competency, index) => (
          <div key={competency.label} className="flex flex-col gap-2">
            <span className="text-text-3 font-mono text-xs">
              {competency.label}
            </span>
            <div className="h-1.5 overflow-hidden rounded-full bg-[#1f2130]">
              <span
                className="block h-full origin-left rounded-full"
                style={{
                  backgroundColor: competency.color,
                  transform: `scaleX(${animate ? competency.value / 100 : 0})`,
                  transition: `transform 700ms ease ${index * 120}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
