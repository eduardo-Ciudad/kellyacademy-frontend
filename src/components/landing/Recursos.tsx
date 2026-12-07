import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { JuliaAvatar } from '@/components/landing/JuliaAvatar';
import { useRovingTabs } from '@/components/landing/useRovingTabs';
import {
  RECURSOS_DESKTOP,
  type RecursoDesktop,
} from '@/components/landing/data/recursosDesktop';
import { TEMAS_POSSIVEIS_PREVIEW } from '@/components/landing/data/temasEnem';
import { LandingCtaLink } from '@/components/landing/shared/LandingCtaLink';
import { getLenis } from '@/hooks/lenisInstance';
import {
  stepFromProgress,
  stepScrollTarget,
} from '@/components/landing/fx/redacaoMotion';
import { scrollToLandingAnchor } from '@/components/landing/scrollToLandingAnchor';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PAPER_LINE_WIDTHS = ['88%', '94%', '76%', '90%', '64%', '84%', '70%'];
const STAGE_ID = 'recursos-panel';

export function Recursos() {
  return <RecursosDesktop />;
}

function RecursosDesktop() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion() === true;
  const { tabRefs, onKeyDown } = useRovingTabs({
    count: RECURSOS_DESKTOP.length,
    onSelect: selectResource,
  });

  function selectResource(index: number) {
    activeRef.current = index;
    setActiveIndex(index);
    const trigger = ScrollTrigger.getById('recursos-desktop');
    if (!trigger) return;
    const target = stepScrollTarget(
      trigger.start,
      trigger.end,
      index,
      RECURSOS_DESKTOP.length,
    );
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { duration: 0.8 });
    else window.scrollTo({ top: target, behavior: 'smooth' });
  }

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const media = gsap.matchMedia();
      media.add(
        '(min-width: 960px) and (prefers-reduced-motion: no-preference)',
        () => {
          const fills = gsap.utils.toArray<HTMLElement>(
            '[data-resource-progress]',
          );
          gsap.set(fills, { scaleX: 0, transformOrigin: 'left center' });
          ScrollTrigger.create({
            id: 'recursos-desktop',
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=300%',
            pin: true,
            scrub: true,
            onUpdate: (self) => {
              const index = stepFromProgress(
                self.progress,
                RECURSOS_DESKTOP.length,
              );
              const local = Math.min(
                1,
                Math.max(0, self.progress * RECURSOS_DESKTOP.length - index),
              );
              gsap.set(fills, { scaleX: 0 });
              gsap.set(fills[index], { scaleX: local });
              if (index !== activeRef.current) {
                activeRef.current = index;
                setActiveIndex(index);
              }
            },
          });
        },
      );
      return () => media.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  if (reducedMotion) {
    return (
      <section
        id="recursos"
        ref={sectionRef}
        className="bg-bg scroll-mt-20 px-6 py-24"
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
      className="landing-section bg-bg desk:h-screen desk:py-0 scroll-mt-20 px-6"
    >
      <div className="desk:pt-[72px] mx-auto flex h-screen max-w-[1200px] items-start gap-20">
        <div className="w-[460px] shrink-0">
          <ResourceHeader />
          <div role="tablist" aria-label="Recursos" className="mt-9">
            {RECURSOS_DESKTOP.map((resource, index) => {
              const active = activeIndex === index;
              return (
                <div
                  key={resource.id}
                  className="relative border-t border-[#1f2130]"
                >
                  <span
                    aria-hidden="true"
                    data-resource-progress
                    className="absolute top-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-[#7f9bff]"
                  />
                  <button
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={STAGE_ID}
                    id={`recurso-tab-${resource.id}`}
                    onClick={() => selectResource(index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className={`flex min-h-16 w-full items-center gap-4 text-left ${active ? 'text-text' : 'text-text-3'}`}
                  >
                    <span className="text-text-3 w-8 font-mono text-xs">
                      {resource.number}
                    </span>
                    <span className="font-display text-2xl font-normal tracking-[-0.02em]">
                      {resource.title}
                    </span>
                    {resource.pro && (
                      <span className="ml-auto font-mono text-[11px] tracking-[0.12em] text-[#a9b8ff]">
                        PRO
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="min-h-[155px]">
            <ResourceCopy resource={RECURSOS_DESKTOP[activeIndex]} />
          </div>
          <ResourceCta />
        </div>
        <div
          id={STAGE_ID}
          role="tabpanel"
          aria-labelledby={`recurso-tab-${RECURSOS_DESKTOP[activeIndex].id}`}
          className="relative h-[620px] min-w-0 flex-1 overflow-hidden rounded-[28px] bg-[#12131b]"
        >
          {RECURSOS_DESKTOP.map((resource, index) => {
            const active = index === activeIndex;
            return (
              <div
                key={`${resource.id}-${active ? activeIndex : 'idle'}`}
                data-resource-scene
                data-testid="resource-scene"
                aria-hidden={!active}
                className={`absolute inset-0 transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(.22,1,.36,1)] ${active ? 'pointer-events-auto translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-10 scale-[.97] opacity-0'}`}
              >
                <ResourceScene resource={resource} animate={active} />
              </div>
            );
          })}
        </div>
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
