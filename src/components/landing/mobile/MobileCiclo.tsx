import { useRef, useState } from 'react';
import { CICLO_STEPS } from '@/components/landing/data/ciclo';
import { MobileReveal } from './MobileReveal';

export function MobileCiclo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeStep = CICLO_STEPS[activeIndex];

  const selectStep = (index: number, moveFocus = false) => {
    setActiveIndex(index);
    if (moveFocus) tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % CICLO_STEPS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index + CICLO_STEPS.length - 1) % CICLO_STEPS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = CICLO_STEPS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    selectStep(nextIndex, true);
  };

  return (
    <section id="ciclo" className="mobile-cycle-section" aria-labelledby="mobile-cycle-title">
      <MobileReveal className="mobile-cycle-inner">
        <p className="mobile-cycle-eyebrow">Aprendizado contínuo</p>
        <h2 id="mobile-cycle-title" className="mobile-cycle-title">
          Um ciclo que aprende com você.
        </h2>
        <p className="mobile-cycle-lead">
          Cada redação mostra onde treinar a próxima.
        </p>

        <ol className="mobile-cycle-line" role="tablist" aria-label="Etapas do aprendizado">
          {CICLO_STEPS.map((step, index) => (
            <li key={step.numero} className="mobile-cycle-item">
              <button
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`mobile-cycle-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-controls="mobile-cycle-detail"
                tabIndex={index === activeIndex ? 0 : -1}
                className="mobile-cycle-button focus-ring"
                onClick={() => selectStep(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="mobile-cycle-number">{step.numero}</span>
                <strong>{step.titulo}</strong>
              </button>
            </li>
          ))}
        </ol>

        {activeStep ? (
          <div
            id="mobile-cycle-detail"
            role="tabpanel"
            aria-live="polite"
            aria-labelledby={`mobile-cycle-tab-${activeIndex}`}
            className="mobile-cycle-detail"
            key={activeStep.numero}
          >
            <span className="mobile-cycle-kicker">
              {activeStep.numero} / {activeStep.titulo}
            </span>
            <h3>{activeStep.titulo}</h3>
            <p>{activeStep.descricao}</p>
          </div>
        ) : null}
      </MobileReveal>
    </section>
  );
}
