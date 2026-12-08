import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, Lightbulb, Pause, Play, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  FICHAS,
  REPERTORIO_STATS,
  TOTAL_REPERTORIOS,
  type FichaRepertorio,
} from '@/components/landing/data/repertorioDestaque';
import { DUR, EASE_OUT } from '@/components/landing/fx/motion';
import { NumberTicker } from '@/components/landing/fx/NumberTicker';
import { Reveal } from '@/components/landing/fx/Reveal';
import { useRovingTabs } from '@/components/landing/useRovingTabs';
import {
  FUNCAO_ARGUMENTATIVA_LABELS,
  TIPO_ENTIDADE_LABELS,
} from '@/lib/repertorio';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { LineReveal } from '@/components/landing/fx/LineReveal';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ROTATION_DURATION = 7_000;

const normalizeSearch = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase();

const TYPE_STYLES: Record<
  FichaRepertorio['tipo'],
  { text: string; background: string }
> = {
  PERSON: { text: 'text-c2', background: 'bg-c2-bg' },
  LEGAL_SOURCE: { text: 'text-c1', background: 'bg-c1-bg' },
  EVIDENCE: { text: 'text-c3', background: 'bg-c3-bg' },
  CULTURAL_WORK: { text: 'text-c5', background: 'bg-c5-bg' },
};

export function RepertorioSection() {
  return <RepertorioDesktop />;
}

function RepertorioDesktop() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const stage =
        sectionRef.current?.querySelector<HTMLElement>('.v5-archive-stage');
      if (!stage) return;
      const media = gsap.matchMedia();
      media.add(
        '(min-width: 960px) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.fromTo(
            stage,
            { y: 42, rotateX: 5, opacity: 0.35 },
            {
              y: 0,
              rotateX: 0,
              opacity: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: stage,
                start: 'top 88%',
                end: 'top 55%',
                scrub: 0.7,
              },
            },
          );
          return () => undefined;
        },
      );
      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="repertorio"
      className="v5-repertorio editorial-rep scroll-mt-20 px-6"
    >
      <div className="rep-layout mx-auto max-w-[1160px]">
        <div className="rep-editorial">
          <header className="flex max-w-[560px] flex-col items-start gap-4">
          <LineReveal
            as="h2"
            className="text-text max-w-[700px] text-[clamp(36px,3.8vw,52px)] leading-[1.06] font-light tracking-[-0.035em] text-balance"
          >
            Repertório que você sabe usar.{' '}
            <span className="text-text-3">Não só decorar.</span>
          </LineReveal>
          <p className="text-text-3 max-w-[500px] text-[17px] leading-[1.6] text-pretty">
            Pensadores, leis, dados e obras curados por eixo do ENEM — com a
            ideia central e o erro que derruba sua C2.
          </p>
          </header>

          <div className="v5-repertorio-stats stats mt-10 grid grid-cols-3">
          {REPERTORIO_STATS.slice(0, 3).map((stat, index) => (
            <div
              key={stat.label}
              className={
                index === 0 ? 'pr-6' : 'border-surface-2 border-l px-6'
              }
            >
              {typeof stat.value === 'number' ? (
                <NumberTicker
                  value={stat.value}
                  className="text-text block text-[56px] leading-none font-medium tracking-[-0.03em]"
                />
              ) : (
                <span className="text-text block text-[42px] leading-none font-medium tracking-[-0.03em]">
                  {stat.value}
                </span>
              )}
              <p className="text-text-3 mt-2 text-[15px] leading-[1.4]">
                {stat.label}
              </p>
            </div>
          ))}
          </div>

        <Reveal className="rep-archive-reveal">
          <div className="v5-archive-stage">
            <div className="v5-archive-shadow" aria-hidden="true" />
            <ArchiveBackCard
              className="back-two"
              label={`${REPERTORIO_STATS[1].value} / EIXOS`}
              title={
                <>
                  Cultura
                  <br />e sociedade.
                </>
              }
            />
            <ArchiveBackCard
              className="back-one"
              label={`${REPERTORIO_STATS[2].value} / PROBLEMAS SOCIAIS`}
              title={
                <>
                  Ideias que
                  <br />
                  se conectam.
                </>
              }
            />
            <RepertorioExplorer />
          </div>
        </Reveal>

        <div className="rep-cta">
          <Link
            to="/criar-conta"
            className="focus-ring text-text hover:text-accent-text inline-flex min-h-11 items-center gap-2 rounded-md text-[15px] font-semibold transition-colors motion-reduce:transition-none"
          >
            Explorar os {TOTAL_REPERTORIOS} repertórios
            <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
        </div>
      </div>
    </section>
  );
}

function ArchiveBackCard({
  className,
  label,
  title,
}: {
  className: string;
  label: string;
  title: React.ReactNode;
}) {
  return (
    <div className={`archive-back ${className}`} aria-hidden="true">
      <span>{label}</span>
      <b>{title}</b>
    </div>
  );
}

function RepertorioExplorer() {
  const explorerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(explorerRef, { amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 960px)');
  const progress = useMotionValue(0);
  const elapsedRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [automaticDisabled, setAutomaticDisabled] = useState(false);
  const [automaticPaused, setAutomaticPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => document.visibilityState === 'visible',
  );

  useEffect(() => {
    const updateVisibility = () =>
      setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', updateVisibility);
    return () =>
      document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  const visibleFichas = useMemo(() => {
    const query = normalizeSearch(searchQuery.trim());
    if (!query) return FICHAS;
    return FICHAS.filter((ficha) =>
      [
        ficha.nome,
        ficha.subtitulo,
        ficha.eixo,
        ficha.typeLabel,
        ficha.ideiaCentral,
      ]
        .filter((value): value is string => Boolean(value))
        .map(normalizeSearch)
        .join(' ')
        .includes(query),
    );
  }, [searchQuery]);

  useEffect(() => {
    if (activeIndex >= visibleFichas.length && visibleFichas.length > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, visibleFichas.length]);

  const automaticAvailable =
    isDesktop &&
    !reduceMotion &&
    !automaticDisabled &&
    visibleFichas.length > 0;

  useAnimationFrame((_time, delta) => {
    if (!automaticAvailable || automaticPaused || !inView || !pageVisible)
      return;
    elapsedRef.current += delta;
    if (elapsedRef.current >= ROTATION_DURATION) {
      elapsedRef.current %= ROTATION_DURATION;
      setActiveIndex((current) => (current + 1) % visibleFichas.length);
    }
    progress.set(elapsedRef.current / ROTATION_DURATION);
  });

  const selectTab = (index: number) => {
    setActiveIndex(index);
    setAutomaticDisabled(true);
    elapsedRef.current = 0;
    progress.set(0);
  };
  const { tabRefs, onKeyDown } = useRovingTabs({
    count: visibleFichas.length,
    onSelect: selectTab,
  });

  const activeFicha = visibleFichas[activeIndex] ?? FICHAS[0];

  return (
    <div
      ref={explorerRef}
      className="archive-front border-surface-2 bg-photo-drop relative mt-0 overflow-hidden rounded-[20px] border"
    >
      <div className="archive-front-grid grid">
        <div className="border-border-subtle desk:border-r desk:border-b-0 flex min-w-0 flex-col gap-2.5 border-b p-4 sm:p-6">
          <label
            aria-label="Criar conta para buscar no repertório"
            className="focus-within:border-possivel-border border-control bg-bg text-text-3 rounded-input text-body flex min-h-12 items-center gap-2.5 border px-3.5 transition-colors"
          >
            <Search size={16} strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">Buscar repertório</span>
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Buscar por tema, pensador ou palavra-chave"
              placeholder="Buscar referência"
              className="text-text placeholder:text-text-3 min-w-0 flex-1 bg-transparent outline-none"
            />
          </label>

          <div
            role="tablist"
            aria-label="Repertórios em destaque"
            aria-orientation="vertical"
            className="flex flex-col gap-2"
          >
            {visibleFichas.map((ficha, index) => {
              const selected = index === activeIndex;
              const styles = TYPE_STYLES[ficha.tipo];
              return (
                <button
                  key={ficha.nome}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`repertorio-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="repertorio-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`focus-ring rounded-inner relative flex min-h-16 items-center gap-3.5 overflow-hidden border px-3.5 py-3 text-left transition-colors motion-reduce:transition-none ${
                    selected
                      ? 'bg-surface-2 border-border-hover'
                      : 'border-border-subtle hover:bg-surface-2 bg-transparent'
                  }`}
                >
                  <span
                    className={`${styles.text} ${styles.background} text-small flex size-[38px] shrink-0 items-center justify-center rounded-[10px] font-semibold`}
                  >
                    {ficha.iniciais}
                  </span>
                  <span className="flex min-w-0 flex-col gap-[3px]">
                    <span className="text-text text-body truncate font-semibold">
                      {ficha.nome}
                    </span>
                    <span className="text-text-3 text-eyebrow truncate font-mono uppercase">
                      {TIPO_ENTIDADE_LABELS[ficha.tipo].toUpperCase()} ·{' '}
                      {ficha.eixo}
                    </span>
                  </span>
                  {selected && automaticAvailable ? (
                    <motion.span
                      aria-hidden="true"
                      className="bg-accent absolute bottom-0 left-0 h-0.5 w-full origin-left"
                      style={{ scaleX: progress }}
                    />
                  ) : null}
                </button>
              );
            })}
            {visibleFichas.length === 0 ? (
              <p className="text-text-3 border-border-subtle rounded-inner border border-dashed px-3.5 py-4 text-sm leading-6">
                Nenhuma referência encontrada neste recorte.
              </p>
            ) : null}
          </div>
          <div className="mx-1 mt-auto flex min-h-11 items-center justify-between gap-3">
            <p className="text-text-3 text-small">
              Exemplos reais da base · {TOTAL_REPERTORIOS} repertórios ativos
            </p>
            {automaticAvailable ? (
              <button
                type="button"
                aria-label="Pausar troca automática"
                aria-pressed={automaticPaused}
                onClick={() => setAutomaticPaused((paused) => !paused)}
                className="focus-ring border-border-subtle text-text-2 hover:bg-surface-2 hover:text-text flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none"
              >
                {automaticPaused ? (
                  <Play size={16} fill="currentColor" aria-hidden="true" />
                ) : (
                  <Pause size={16} fill="currentColor" aria-hidden="true" />
                )}
              </button>
            ) : null}
          </div>
        </div>

        <div className="archive-detail min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <FichaPanel
              key={activeFicha.nome}
              ficha={activeFicha}
              index={activeIndex}
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function FichaPanel({
  ficha,
  index,
}: {
  ficha: FichaRepertorio;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const styles = TYPE_STYLES[ficha.tipo];

  return (
    <motion.article
      id="repertorio-panel"
      role="tabpanel"
      aria-labelledby={`repertorio-tab-${index}`}
      tabIndex={0}
      initial={reduceMotion ? false : { opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, x: -8 }}
      transition={{
        duration: reduceMotion ? 0 : DUR.fast,
        ease: EASE_OUT,
      }}
      className="flex flex-col gap-5 p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`text-eyebrow rounded-pill px-3 py-1.5 font-mono uppercase ${styles.text} ${styles.background}`}
        >
          {ficha.typeLabel}
        </span>
        <span className="border-possivel-border text-possivel text-small rounded-pill border px-3 py-1">
          Eixo: {ficha.eixo}
        </span>
      </div>

      <div>
        <h3 className="text-text text-h3-lg">{ficha.nome}</h3>
        {ficha.subtitulo ? (
          <p className="text-text-2 text-body mt-1.5">{ficha.subtitulo}</p>
        ) : null}
      </div>

      <div>
        <p className="text-text-3 text-eyebrow mb-2 font-mono uppercase">
          IDEIA CENTRAL
        </p>
        <p className="text-text text-body">{ficha.ideiaCentral}</p>
      </div>

      {ficha.exemplo ? (
        <div>
          <p className="text-text-3 text-eyebrow mb-2 font-mono uppercase">
            NA SUA REDAÇÃO
          </p>
          <p className="border-accent text-text-body text-body border-l-2 pl-3.5 italic">
            {ficha.exemplo}
          </p>
        </div>
      ) : null}

      {ficha.lembre || ficha.comoUsar || ficha.evite ? (
        <details className="archive-guidance border-border-subtle rounded-inner border px-4 py-3">
          <summary className="text-text-2 flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
            Orientação para usar
            <span
              aria-hidden="true"
              className="text-accent-text text-lg leading-none"
            >
              +
            </span>
          </summary>
          <div className="mt-3 grid gap-3">
            {ficha.lembre ? (
              <div className="border-nav-active bg-accent-tint rounded-inner flex gap-3 border px-3.5 py-3">
                <Lightbulb
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="text-accent-text mt-0.5 shrink-0"
                />
                <div>
                  <p className="text-accent-text text-small mb-1 font-semibold">
                    Lembre na prova
                  </p>
                  <p className="text-text-body text-small leading-6">
                    {ficha.lembre}
                  </p>
                </div>
              </div>
            ) : null}
            {ficha.comoUsar ? (
              <InfoBlock title="Como usar" tone="text-success">
                {ficha.comoUsar}
              </InfoBlock>
            ) : null}
            {ficha.evite ? (
              <InfoBlock title="Evite" tone="text-danger">
                {ficha.evite}
              </InfoBlock>
            ) : null}
          </div>
        </details>
      ) : null}

      <div className="mt-auto flex flex-wrap gap-2">
        {ficha.funcoes.map((funcao) => (
          <span
            key={funcao}
            className="bg-surface-2 text-text-2 text-small rounded-pill px-[11px] py-1.5"
          >
            {FUNCAO_ARGUMENTATIVA_LABELS[funcao]}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

function InfoBlock({
  title,
  tone,
  children,
}: {
  title: string;
  tone: string;
  children: string;
}) {
  return (
    <div className="border-border-subtle bg-photo-drop rounded-inner border px-4 py-3.5">
      <p className={`${tone} text-small mb-1.5 font-semibold`}>{title}</p>
      <p className="text-text-body text-body">{children}</p>
    </div>
  );
}
