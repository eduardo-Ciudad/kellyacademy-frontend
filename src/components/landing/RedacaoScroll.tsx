import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JuliaAvatar } from './JuliaAvatar';
import {
  competenciaStyles,
  redacaoParagraphs,
  redacaoSteps,
  type Competencia,
  type RedacaoStep,
} from './data/redacaoScroll';
import {
  DESKTOP_PAPER_ENTRY,
  DESKTOP_PAPER_EXIT,
  DESKTOP_PARAGRAPH_DRIFT_X,
  DESKTOP_PARAGRAPH_DRIFT_Y,
  DESKTOP_PARAGRAPH_ROTATE_X,
  DESKTOP_PARAGRAPH_ROTATIONS,
  PANEL_EXIT_Y_PERCENT,
  PANEL_REVEAL_DURATION,
  PANEL_REVEAL_STAGGER,
  REDACAO_DESKTOP_PIN_END,
  REDACAO_CONTENT_SPAN,
  REDACAO_COVER_SPAN,
  REDACAO_LARGE_NUMBER_Y,
  REDACAO_OFF_FOCUS_OPACITY,
  conclusionPhase,
  contentProgress,
  scoreAtProgress,
  stepFromProgress,
  stepScrollTarget,
} from './fx/redacaoMotion';
import { getLenis } from '@/hooks/lenisInstance';
import { LANDING_CTA_PATH, trackLandingCtaClick } from '@/lib/landingCta';

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

function CompetenciaBadge({ competencia }: { competencia: Competencia }) {
  const style = competenciaStyles[competencia];
  return (
    <span
      className="flex h-6 shrink-0 items-center rounded-md px-2 text-xs font-bold"
      style={{ backgroundColor: style.badgeBg, color: style.badgeText }}
    >
      {competencia}
    </span>
  );
}

function Paragraph({
  index,
  active,
  animated = false,
}: {
  index: number;
  active: boolean;
  animated?: boolean;
}) {
  return (
    <div
      className={animated ? 'redacao-paragraph relative' : 'relative'}
      data-paragraph={animated ? index : undefined}
    >
      <span
        aria-hidden="true"
        className="absolute top-1 -left-[52px] font-mono text-[11px]"
      >
        <span className="text-paper-muted">§{index + 1}</span>
        <span
          className="redacao-section-mark-active text-paper-accent absolute inset-0"
          style={{ opacity: active ? 1 : 0 }}
        >
          §{index + 1}
        </span>
      </span>
      <p className="m-0">
        {redacaoParagraphs[index].segments.map((segment, segmentIndex) => {
          if (!segment.competencia) return segment.text;
          const style = competenciaStyles[segment.competencia];
          return (
            <span
              key={segmentIndex}
              className="redacao-highlight text-paper-ink relative z-0 px-0.5"
              data-competencia={segment.competencia}
              style={{
                backgroundImage: `linear-gradient(${style.highlight}, ${style.highlight}), linear-gradient(${style.underline}, ${style.underline})`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: '0 0, 0 100%',
                backgroundSize: active
                  ? '100% 100%, 100% 2px'
                  : '0% 100%, 0% 2px',
                boxDecorationBreak: 'clone',
                WebkitBoxDecorationBreak: 'clone',
              }}
            >
              {segment.text}
            </span>
          );
        })}
      </p>
    </div>
  );
}

function PanelTitle({ step }: { step: RedacaoStep }) {
  return (
    <h2 className="text-paper-ink m-0 text-[44px] leading-[1.08] font-light tracking-[-0.03em]">
      <span className="redacao-title-mask block overflow-hidden pb-1">
        <span className="redacao-title-line block">{step.title}</span>
      </span>
      <span className="redacao-title-mask block overflow-hidden pb-1">
        <span className="redacao-title-line text-paper-muted-strong block">
          {step.titleMuted}
        </span>
      </span>
    </h2>
  );
}

function PanelContent({
  step,
  index,
  animatedScore = false,
}: {
  step: RedacaoStep;
  index: number;
  animatedScore?: boolean;
}) {
  const isConclusion = index === redacaoSteps.length - 1;
  return (
    <>
      <span className="redacao-panel-reveal text-paper-soft font-mono text-[13px]">
        {String(index + 1).padStart(2, '0')} / 04 · {step.label}
      </span>
      <PanelTitle step={step} />
      {step.supportingText && (
        <p className="redacao-panel-reveal text-paper-soft m-0 text-[16px] leading-[1.55]">
          {step.supportingText}
        </p>
      )}
      {step.notes && (
        <ul className="redacao-panel-reveal m-0 flex list-none flex-col gap-3 p-0">
          {step.notes.map((note) => (
            <li
              key={`${note.competencia}-${note.lead}`}
              className="border-paper-line bg-paper flex gap-3.5 rounded-[14px] border p-[18px_20px]"
            >
              <CompetenciaBadge competencia={note.competencia} />
              <p className="text-paper-body m-0 text-[16px] leading-[1.55]">
                <strong className="text-paper-ink m-[2px_0] block">
                  {note.lead}
                </strong>
                {note.text}
              </p>
            </li>
          ))}
        </ul>
      )}
      {step.checklist && (
        <ul className="redacao-panel-reveal border-paper-line bg-paper m-0 list-none rounded-[14px] border px-5 py-1.5">
          <li className="flex items-center gap-3.5 border-b border-[#eef0f2] py-[9px]">
            <CompetenciaBadge competencia="C5" />
            <span className="text-paper-body text-[16px]">
              Os elementos da proposta de intervenção
            </span>
          </li>
          {step.checklist.map((item, itemIndex) => (
            <li
              key={item.label}
              className={`flex items-center gap-3.5 py-[9px] text-[15px] ${
                itemIndex < step.checklist!.length - 1
                  ? 'border-b border-[#eef0f2]'
                  : ''
              }`}
            >
              <span
                data-conclusion-icon={
                  animatedScore && isConclusion ? itemIndex : undefined
                }
                className={`redacao-check-icon w-5 shrink-0 text-center font-bold ${
                  item.status === 'complete'
                    ? 'text-[#1d8a72]'
                    : 'text-[#b8436b]'
                }`}
              >
                {item.status === 'complete'
                  ? '✓'
                  : item.status === 'warning'
                    ? '!'
                    : '×'}
              </span>
              <span className="text-paper-ink w-[110px] shrink-0 font-semibold">
                {item.label}
              </span>
              <span className="text-paper-soft">{item.text}</span>
            </li>
          ))}
        </ul>
      )}
      {isConclusion && (
        <div className="redacao-panel-reveal flex flex-col gap-4 pt-1">
          <div className="flex items-center gap-3.5">
            <JuliaAvatar size={40} />
            <p className="text-paper-body m-0 text-[15px] leading-normal">
              {animatedScore ? (
                <>
                  <strong className="text-paper-ink">
                    Nota estimada:{' '}
                    <span className="redacao-score" aria-hidden="true">
                      880
                    </span>
                    .
                  </strong>
                  <span className="sr-only">Nota estimada: 880.</span>{' '}
                </>
              ) : (
                <strong className="text-paper-ink">Nota estimada: 880.</strong>
              )}{' '}
              Treine C3 e C5 primeiro — é onde você mais perde.
            </p>
          </div>
          <div className="redacao-conclusion-cta" data-conclusion-cta="true">
            <Link
              to={LANDING_CTA_PATH}
              onClick={() =>
                trackLandingCtaClick('secao_correcao', { layout: 'desktop' })
              }
              className="bg-accent hover:bg-accent-hover rounded-pill inline-flex min-h-12 items-center justify-center px-5 text-[15px] font-semibold text-white transition-colors"
            >
              Ver onde a minha perde pontos →
            </Link>
            <p className="text-paper-soft m-0 mt-2 font-mono text-[11px]">
              4 correções grátis por mês · sem cartão
            </p>
          </div>
        </div>
      )}
    </>
  );
}

function DesktopPaper() {
  return (
    <div className="redacao-paper border-paper-line bg-paper absolute top-[110px] left-[200px] z-[2] h-[680px] w-[520px] overflow-hidden rounded-md border shadow-[0_1px_2px_rgba(16,24,40,0.05),0_6px_18px_rgba(16,24,40,0.05)]">
      <div
        aria-hidden="true"
        className="bg-paper-margin absolute top-0 bottom-0 left-14 w-px"
      />
      <div className="redacao-paper-content absolute inset-x-0 top-0 px-10 py-10 pl-[76px]">
        <div className="text-paper-muted flex justify-between border-b border-[#eef0f2] pb-3.5 font-mono text-[11px]">
          <span className="tracking-[0.14em]">TEMA · ENEM 2019</span>
          <span>Redação 4 de 6</span>
        </div>
        <p className="text-paper-ink mt-5 mb-[22px] text-lg leading-[1.3] font-semibold">
          Democratização do acesso ao cinema no Brasil
        </p>
        <div className="text-paper-body flex flex-col gap-5 text-base leading-7">
          {redacaoParagraphs.map((_, index) => (
            <Paragraph
              key={index}
              index={index}
              active={index === 0}
              animated
            />
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-b from-transparent to-white"
      />
    </div>
  );
}

function StaticVersion() {
  return (
    <div className="hidden px-4 py-16 motion-reduce:block">
      <div className="mx-auto flex max-w-2xl flex-col gap-16">
        {redacaoSteps.map((step, index) => (
          <article key={step.label} className="flex flex-col gap-7">
            <div className="flex flex-col gap-7">
              <PanelContent step={step} index={index} />
            </div>
            <div className="border-paper-line bg-paper relative overflow-hidden rounded-md border px-5 py-7 pl-[60px] shadow-[0_1px_2px_rgba(16,24,40,0.05)]">
              <div
                aria-hidden="true"
                className="bg-paper-margin absolute top-0 bottom-0 left-10 w-px"
              />
              <div className="text-paper-body text-base leading-7">
                <Paragraph index={index} active />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function handleStepClick(index: number) {
  const trigger = ScrollTrigger.getById('redacao-desktop');
  if (!trigger) return;
  const contentEnd =
    trigger.start +
    ((trigger.end - trigger.start) * REDACAO_CONTENT_SPAN) /
      (REDACAO_CONTENT_SPAN + REDACAO_COVER_SPAN);
  const target = stepScrollTarget(
    trigger.start,
    contentEnd,
    index,
    redacaoSteps.length,
  );
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { duration: 0.8 });
  } else {
    window.scrollTo({ top: target, behavior: 'smooth' });
  }
}

export function RedacaoScroll() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 960px) and (prefers-reduced-motion: no-preference)',
        () => {
          const stage = section.querySelector<HTMLElement>('.redacao-stage');
          const paper = section.querySelector<HTMLElement>('.redacao-paper');
          const content = section.querySelector<HTMLElement>(
            '.redacao-paper-content',
          );
          const panels = gsap.utils.toArray<HTMLElement>(
            '.redacao-panel',
            section,
          );
          const paragraphs = gsap.utils.toArray<HTMLElement>(
            '.redacao-paragraph',
            section,
          );
          const numberInner = section.querySelector<HTMLElement>(
            '.redacao-stage-number-inner',
          );
          const score = section.querySelector<HTMLElement>(
            '.redacao-desktop .redacao-score',
          );
          if (!stage || !paper || !content || !numberInner || !score) return;

          const setScale = () => {
            const heightScale = Math.max(0.75, window.innerHeight / 900);
            const widthScale = (window.innerWidth - 48) / 1320;
            gsap.set(stage, { scale: Math.min(1, heightScale, widthScale) });
          };
          let resizeRefreshTimer: number | undefined;
          const handleResize = () => {
            setScale();
            window.clearTimeout(resizeRefreshTimer);
            resizeRefreshTimer = window.setTimeout(
              () => ScrollTrigger.refresh(),
              150,
            );
          };
          setScale();
          window.addEventListener('resize', handleResize);
          gsap.set(stage, { transformOrigin: 'center center' });
          gsap.set([paper, content, ...panels], { force3D: true });

          const reveals = gsap.utils.toArray<HTMLElement>(
            '.redacao-panel-reveal',
            section,
          );
          const titleLines = gsap.utils.toArray<HTMLElement>(
            '.redacao-title-line',
            section,
          );
          const highlights = gsap.utils.toArray<HTMLElement>(
            '.redacao-highlight',
            section,
          );
          const conclusionIcons = gsap.utils.toArray<HTMLElement>(
            '[data-conclusion-icon]',
            section,
          );
          const conclusionCta = section.querySelector<HTMLElement>(
            '.redacao-desktop .redacao-conclusion-cta',
          );

          gsap.set(panels.slice(1), { autoAlpha: 0 });
          gsap.set(reveals, { yPercent: 100, force3D: true });
          gsap.set(titleLines, { yPercent: 100, force3D: true });
          gsap.set(highlights, { backgroundSize: '0% 100%, 0% 2px' });
          gsap.set(paragraphs.slice(1), { opacity: REDACAO_OFF_FOCUS_OPACITY });
          gsap.set(conclusionIcons, { scale: 0.6, autoAlpha: 0 });
          if (conclusionCta)
            gsap.set(conclusionCta, { yPercent: 100, autoAlpha: 0 });

          const setWillChange = (active: boolean) =>
            gsap.set([paper, content, ...panels], {
              willChange: active ? 'transform, opacity' : 'auto',
            });
          let activeStep = -1;
          const updateStep = (index: number) => {
            if (index === activeStep) return;
            activeStep = index;
            const buttons = section.querySelectorAll<HTMLButtonElement>(
              '.redacao-step-button',
            );
            buttons.forEach((button, buttonIndex) => {
              const active = buttonIndex === index;
              button.classList.toggle('text-paper-ink', active);
              button.classList.toggle('text-paper-soft', !active);
              button.setAttribute('aria-current', active ? 'step' : 'false');
            });
            gsap.to(numberInner, {
              autoAlpha: 0,
              duration: 0.06,
              overwrite: true,
              onComplete: () => {
                numberInner.textContent = String(index + 1).padStart(2, '0');
                gsap.to(numberInner, {
                  autoAlpha: 1,
                  duration: 0.1,
                  overwrite: true,
                });
              },
            });
          };

          const timeline = gsap.timeline({
            scrollTrigger: {
              id: 'redacao-desktop',
              trigger: section,
              pin: true,
              start: 'top top',
              end: REDACAO_DESKTOP_PIN_END,
              scrub: true,
              anticipatePin: 1,
              onToggle: ({ isActive }) => setWillChange(isActive),
              onUpdate: (self) => {
                const progress = contentProgress(self.progress);
                updateStep(stepFromProgress(progress, redacaoSteps.length));
                const finalProgress = Math.max(0, (progress - 0.75) / 0.25);
                const phase = conclusionPhase(finalProgress);
                score.textContent = String(
                  scoreAtProgress(phase.scoreProgress),
                );
              },
            },
          });

          timeline
            .fromTo(
              paper,
              {
                yPercent: DESKTOP_PAPER_ENTRY.fromYPercent,
                rotate: DESKTOP_PAPER_ENTRY.fromRotate,
                scale: DESKTOP_PAPER_ENTRY.fromScale,
                transformPerspective: 1600,
              },
              {
                yPercent: DESKTOP_PAPER_ENTRY.toYPercent,
                rotate: DESKTOP_PAPER_ENTRY.toRotate,
                scale: DESKTOP_PAPER_ENTRY.toScale,
                duration: 0.18,
                ease: 'power2.out',
                force3D: true,
              },
              0,
            )
            .to(
              content,
              { y: -420, duration: 1, ease: 'none', force3D: true },
              0,
            )
            .fromTo(
              numberInner,
              { y: REDACAO_LARGE_NUMBER_Y.from, autoAlpha: 1 },
              { y: REDACAO_LARGE_NUMBER_Y.to, duration: 1, ease: 'none' },
              0,
            )
            .to(
              paper,
              {
                y: DESKTOP_PAPER_EXIT.y,
                rotate: DESKTOP_PAPER_EXIT.rotate,
                duration: 0.12,
                ease: 'power1.in',
                force3D: true,
              },
              0.88,
            );

          redacaoSteps.forEach((_, index) => {
            const start = index / redacaoSteps.length;
            const end = start + 1 / redacaoSteps.length;
            const paragraph = paragraphs[index];
            const stepHighlights =
              paragraph.querySelectorAll<HTMLElement>('.redacao-highlight');
            const mark = paragraph.querySelector<HTMLElement>(
              '.redacao-section-mark-active',
            );
            timeline.to(
              paper,
              {
                rotate: DESKTOP_PARAGRAPH_ROTATIONS[index],
                rotateX: DESKTOP_PARAGRAPH_ROTATE_X[index],
                x: DESKTOP_PARAGRAPH_DRIFT_X[index],
                y: DESKTOP_PARAGRAPH_DRIFT_Y[index],
                transformPerspective: 1600,
                duration: 0.18,
                ease: 'sine.inOut',
              },
              start,
            );
            timeline.to(
              stepHighlights,
              {
                backgroundSize: '100% 100%, 100% 2px',
                duration: 0.03,
                stagger: 0.015,
                ease: 'none',
              },
              start,
            );
            if (index > 0) {
              timeline
                .to(paragraph, { opacity: 1, duration: 0.08 }, start - 0.08)
                .to(mark, { opacity: 1, duration: 0.08 }, start - 0.08);
            }
            if (index < redacaoSteps.length - 1) {
              timeline
                .to(
                  paragraph,
                  { opacity: REDACAO_OFF_FOCUS_OPACITY, duration: 0.08 },
                  end,
                )
                .to(
                  stepHighlights,
                  { backgroundSize: '0% 100%, 0% 2px', duration: 0.08 },
                  end,
                )
                .to(mark, { opacity: 0, duration: 0.08 }, end);
            }
          });

          panels.forEach((panel, index) => {
            const start = index / panels.length;
            const panelReveals = panel.querySelectorAll<HTMLElement>(
              '.redacao-panel-reveal',
            );
            const panelTitles = panel.querySelectorAll<HTMLElement>(
              '.redacao-title-line',
            );
            if (index > 0) {
              timeline
                .to(panel, { autoAlpha: 1, duration: 0.01 }, start)
                .to(
                  panelTitles,
                  {
                    yPercent: 0,
                    duration: PANEL_REVEAL_DURATION,
                    stagger: 0.04,
                    ease: 'power2.out',
                  },
                  start,
                )
                .to(
                  panelReveals,
                  {
                    yPercent: 0,
                    duration: PANEL_REVEAL_DURATION,
                    stagger: PANEL_REVEAL_STAGGER,
                    ease: 'power2.out',
                    force3D: true,
                  },
                  start,
                );
            } else {
              gsap.set(panelTitles, { yPercent: 0 });
              gsap.set(panelReveals, { yPercent: 0 });
            }
            if (index < panels.length - 1) {
              timeline.to(
                panel,
                {
                  yPercent: PANEL_EXIT_Y_PERCENT,
                  autoAlpha: 0,
                  duration: 0.12,
                  ease: 'power1.inOut',
                },
                start + 0.2,
              );
            }
          });

          const conclusionStart = 0.75;
          const conclusionScoreEnd = 0.95;
          timeline.to(
            conclusionIcons,
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.0875,
              stagger: 0.015,
              ease: 'power2.out',
            },
            conclusionStart,
          );
          if (conclusionCta) {
            timeline.to(
              conclusionCta,
              { yPercent: 0, autoAlpha: 1, duration: 0.05, ease: 'power2.out' },
              conclusionScoreEnd,
            );
          }
          timeline.to(
            {},
            { duration: REDACAO_COVER_SPAN / REDACAO_CONTENT_SPAN },
          );

          void document.fonts.ready.then(
            () => ScrollTrigger.refresh(),
            () => undefined,
          );

          return () => {
            window.removeEventListener('resize', handleResize);
            window.clearTimeout(resizeRefreshTimer);
            gsap.set([paper, content, ...panels], { clearProps: 'willChange' });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="correcao"
      ref={sectionRef}
      aria-label="Como a Kelly corrige cada parágrafo"
      className="redacao-scroll-section bg-paper-bg text-paper-ink relative rounded-t-[28px]"
    >
      <StaticVersion />
      <div
        aria-hidden="true"
        data-cover-under-overlay
        className="bg-bg pointer-events-none absolute inset-0 z-[4] opacity-0"
      />
      <div className="redacao-desktop desk:flex desk:items-center desk:justify-center motion-reduce:desk:hidden hidden h-screen min-h-[675px] overflow-hidden">
        <div className="redacao-stage relative h-[900px] w-[1320px] shrink-0">
          <nav
            aria-label="Etapas da correção"
            className="redacao-step-rail absolute top-0 bottom-0 left-0 z-[3] flex w-[180px] flex-col justify-center gap-2"
          >
            {redacaoSteps.map((step, index) => (
              <button
                key={step.label}
                type="button"
                className="redacao-step-button text-paper-soft flex min-h-11 items-center gap-3 text-left"
                aria-current={index === 0 ? 'step' : 'false'}
                onClick={() => handleStepClick(index)}
              >
                <span className="redacao-step-bar block h-2 w-2 shrink-0 rounded-lg bg-[#c9ccd2]" />
                <span className="font-mono text-[12px]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[14px] font-semibold whitespace-nowrap">
                  {step.label}
                </span>
              </button>
            ))}
          </nav>
          <span
            aria-hidden="true"
            className="redacao-stage-number text-paper-ink pointer-events-none absolute top-1/2 right-10 z-0 text-[420px] leading-none font-light opacity-[0.045]"
          >
            <span className="redacao-stage-number-inner block">01</span>
          </span>
          <DesktopPaper />
          {redacaoSteps.map((step, index) => (
            <div
              key={step.label}
              className={`redacao-panel absolute top-0 left-[800px] z-[1] flex h-[900px] w-[480px] flex-col justify-center ${index === 3 ? 'gap-5' : 'gap-7'}`}
              data-panel={index}
            >
              <PanelContent step={step} index={index} animatedScore />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
