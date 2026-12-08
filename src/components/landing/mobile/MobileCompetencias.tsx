import { useEffect, useRef, useState } from 'react';
import { competencias } from '@/lib/competencias';
import { competenciasLanding } from '@/components/landing/data/competenciasLanding';
import { MobileReveal } from './MobileReveal';

const landingByCode = new Map(
  competenciasLanding.map((competencia) => [competencia.codigo, competencia]),
);

export function MobileCompetencias() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [assembled, setAssembled] = useState(false);
  const sculptureRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeCompetencia = competencias[activeIndex];
  const activeContent = landingByCode.get(activeCompetencia.codigo) ?? competenciasLanding[activeIndex];

  useEffect(() => {
    const sculpture = sculptureRef.current;
    if (!sculpture) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setAssembled(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setAssembled(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(sculpture);
    return () => observer.disconnect();
  }, []);

  function selectCompetencia(index: number, moveFocus = false) {
    setActiveIndex(index);
    if (moveFocus) tabRefs.current[index]?.focus();
  }

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % competencias.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + competencias.length) % competencias.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = competencias.length - 1;
    if (nextIndex === index) return;

    event.preventDefault();
    selectCompetencia(nextIndex, true);
  }

  return (
    <section id="competencias" className="mobile-competencies-section">
      <MobileReveal>
        <div className="mobile-competencies-heading">
          <p className="mobile-competencies-eyebrow">A matriz do ENEM</p>
          <h2>
            Cinco competências.
            <br />
            <span>Uma nota.</span>
          </h2>
          <p className="mobile-competencies-intro">
            Cada dimensão vale até 200 pontos. Juntas, compõem a pontuação máxima de 1000.
          </p>
        </div>

        <div
          ref={sculptureRef}
          className="mobile-competency-sculpture"
          data-assembled={assembled}
          aria-hidden="true"
        >
          <div className="mobile-competency-sculpture-grid" />
          <div className="mobile-competency-sculpture-object">
            {competencias.map((competencia, index) => (
              <div
                key={competencia.codigo}
                className={`mobile-competency-slab mobile-competency-slab-${index + 1}${activeIndex === index ? ' is-active' : ''}`}
                style={
                  {
                    '--competency-color': competencia.hex,
                    '--competency-surface': competencia.bgHex,
                    '--layer-index': index,
                  } as React.CSSProperties
                }
              >
                <b>{competencia.codigo}</b>
                <span>200</span>
              </div>
            ))}
          </div>
          <div className="mobile-competency-score" aria-hidden="true">
            <span>ATÉ</span>
            <strong>1000</strong>
            <small>PONTOS NA MATRIZ ENEM</small>
          </div>
        </div>

        <p className="mobile-competencies-score-accessible">
          Até 1000 pontos na matriz ENEM. Cada competência vale até 200 pontos.
        </p>

        <div className="mobile-competency-tabs" role="tablist" aria-label="Competências">
          {competencias.map((competencia, index) => {
            const selected = activeIndex === index;
            return (
              <button
                key={competencia.codigo}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`mobile-competencia-tab-${competencia.codigo}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="mobile-competencia-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => selectCompetencia(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`mobile-competency-tab${selected ? ' is-active' : ''}`}
                style={{ '--competency-color': competencia.hex } as React.CSSProperties}
              >
                {competencia.codigo}
              </button>
            );
          })}
        </div>

        <article
          id="mobile-competencia-panel"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`mobile-competencia-tab-${activeCompetencia.codigo}`}
          className="mobile-competency-panel"
        >
          <div className="mobile-competency-panel-meta">
            <span
              className="mobile-competency-panel-code"
              style={{ '--competency-color': activeCompetencia.hex } as React.CSSProperties}
            >
              {activeCompetencia.codigo}
            </span>
            <span>0 — 200 PONTOS</span>
          </div>
          <h3>{activeContent.nomeOficial}</h3>
          <div className="mobile-competency-panel-copy">
            <p className="mobile-competency-panel-label">O QUE A KELLY OLHA</p>
            <p>{activeContent.olha}</p>
          </div>
          <div className="mobile-competency-example">
            <p className="mobile-competency-panel-label">EXEMPLO DE APONTAMENTO</p>
            <p>{activeContent.exemplo}</p>
          </div>
        </article>
      </MobileReveal>
    </section>
  );
}
