import { useRef, useState, type PointerEvent, type CSSProperties, type KeyboardEvent } from 'react';
import { LandingCtaLink } from '@/components/landing/shared/LandingCtaLink';
import {
  competenciaNomes,
  competenciaStyles,
  notaEstimada,
  partes,
  perdasPorCompetencia,
  type Competencia,
} from '@/components/landing/data/demoCorrecao';

const SCENE_COUNT = 4;
const INITIAL_SCENE = 0;

type Scene = {
  eyebrow: string;
  title: string;
  description: string;
  floatingTitle: string;
  floatingText: string;
};

const scenes: readonly Scene[] = [
  {
    eyebrow: '01 / Envio',
    title: 'Envie sua redação.',
    description: 'Digite seu texto ou fotografe sua folha. Revise antes de enviar.',
    floatingTitle: '01 / Envio',
    floatingText: 'Digite ou fotografe sua redação.',
  },
  {
    eyebrow: '02 / Apontamento',
    title: 'Encontre o trecho exato.',
    description: 'Veja onde o argumento precisa ser desenvolvido e por quê.',
    floatingTitle: 'C3 · Desenvolva',
    floatingText: 'O argumento foi anunciado, mas não explicado.',
  },
  {
    eyebrow: '03 / Diagnóstico',
    title: 'Entenda sua nota.',
    description: 'Veja o diagnóstico das cinco competências e identifique onde concentrar o treino.',
    floatingTitle: '03 / Diagnóstico',
    floatingText: 'Prioridade: argumentação.',
  },
  {
    eyebrow: '04 / Evolução',
    title: 'Saiba o que fazer depois.',
    description: 'Transforme o feedback em um objetivo para sua próxima redação.',
    floatingTitle: '04 / Próximo treino',
    floatingText: 'Argumentação: revise e pratique.',
  },
] as const;

const competenciaOrder: readonly Competencia[] = ['C1', 'C2', 'C3', 'C4', 'C5'];
const perdas = perdasPorCompetencia(partes);
const score = notaEstimada(partes);
const topCompetencia = competenciaOrder.reduce((current, item) => perdas[item] > perdas[current] ? item : current, 'C1' as Competencia);

function SceneScreen({ sceneIndex }: { sceneIndex: number }) {
  if (sceneIndex === 0) {
    return (
      <>
        <span className="mobile-product-mono">Nova redação</span>
        <h3>Seu texto começa aqui.</h3>
        <span className="mobile-product-input">Digite ou fotografe sua redação</span>
        <div className="mobile-product-paper">
          Na Constituição Federal, a educação é um direito de todos.
          <div className="mobile-product-lines" />
        </div>
        <span className="mobile-product-action">Enviar para correção →</span>
      </>
    );
  }

  if (sceneIndex === 1) {
    const apontamento = partes[2].apontamentos[0];
    return (
      <>
        <span className="mobile-product-mono">Redação corrigida</span>
        <h3>Desenvolvimento 2</h3>
        <div className="mobile-product-paper">
          <mark>{apontamento.trecho}</mark>
          <div className="mobile-product-lines" />
        </div>
        <span className="mobile-product-action">Ver apontamento</span>
      </>
    );
  }

  if (sceneIndex === 2) {
    return (
      <>
        <span className="mobile-product-mono">Resultado ilustrativo</span>
        <div className="mobile-product-score">{score}</div>
        <p>de 1000 pontos possíveis</p>
        <div className="mobile-product-bars" aria-label="Desempenho ilustrativo por competência">
          {competenciaOrder.map((item) => {
            const width = Math.max(18, 100 - perdas[item] / 2);
            return <i key={item} style={{ '--bar-width': `${width}%`, '--bar-color': competenciaStyles[item].underline } as CSSProperties} />;
          })}
        </div>
        <h3>Prioridade: {competenciaNomes[topCompetencia].toLowerCase()}</h3>
      </>
    );
  }

  return (
    <>
      <span className="mobile-product-mono">Plano de estudo</span>
      <h3>Seu próximo passo</h3>
      <div className="mobile-product-paper mobile-product-plan">
        01 · Revise a tese
        <br /><br />
        02 · Conecte os argumentos
        <br /><br />
        03 · Pratique uma nova redação
      </div>
      <span className="mobile-product-action">Continuar praticando →</span>
    </>
  );
}

function PedagogicalDetails({ sceneIndex }: { sceneIndex: number }) {
  const part = partes[sceneIndex === 0 ? 0 : sceneIndex === 1 ? 2 : 3];
  const note = part.apontamentos[0];
  return (
    <details className="mobile-product-details">
      <summary>Ver o apontamento pedagógico</summary>
      <div className="mobile-product-details-body">
        <p><strong>{note.competencia}</strong> · {note.erro}</p>
        <p>{note.comoMelhorar}</p>
      </div>
      <div className="mobile-product-details-body">
        <strong>Todos os apontamentos da demonstração</strong>
        {partes.map((item) => (
          <div key={item.id}>
            <p><strong>{item.rotulo}</strong></p>
            {item.apontamentos.map((apontamento) => <p key={`${item.id}-${apontamento.marca}`}>{apontamento.competencia} · {apontamento.erro}</p>)}
          </div>
        ))}
      </div>
    </details>
  );
}

export function MobileCorrecao() {
  const [sceneIndex, setSceneIndex] = useState(INITIAL_SCENE);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const scene = scenes[sceneIndex];

  function changeScene(next: number, focus = false) {
    const index = (next + SCENE_COUNT) % SCENE_COUNT;
    setSceneIndex(index);
    if (focus) tabRefs.current[index]?.focus();
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      changeScene(sceneIndex - 1, true);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      changeScene(sceneIndex + 1, true);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      changeScene(0, true);
    }
    if (event.key === 'End') {
      event.preventDefault();
      changeScene(SCENE_COUNT - 1, true);
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || event.pointerType === 'mouse' && event.button !== 0) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) changeScene(sceneIndex + (deltaX < 0 ? 1 : -1));
  }

  return (
    <section id="correcao" data-cta-zone="true" className="mobile-product-section relative z-10 -mt-7 overflow-hidden rounded-t-[28px] bg-[#11131e] px-6 pt-[55px] pb-[72px] text-center text-[#e6e8ef] max-[359px]:px-5">
      <div className="relative mx-auto max-w-[620px]">
        <p className="font-mono text-[10px] leading-[1.4] tracking-[0.12em] text-[#9aabed]">Por dentro da Kelly</p>
        <h2 className="mt-3 font-display text-[32px] leading-[1.08] font-light tracking-[-0.035em]">Veja onde a sua nota cai.</h2>
        <p className="mt-4 text-[15px] leading-[1.6] text-[#b4b8c8]">Da redação ao próximo passo.</p>

        <div className="mobile-product-stage" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp} onPointerCancel={() => { pointerStart.current = null; }}>
          <div className="mobile-product-device" data-scene={sceneIndex} aria-label="Demonstração ilustrativa da jornada de correção">
            <div className="mobile-product-screen">
              <div className="mobile-product-notch" />
              <div key={sceneIndex} className="mobile-product-screen-content"><SceneScreen sceneIndex={sceneIndex} /></div>
            </div>
          </div>
          <div className="mobile-product-float" aria-live="polite"><strong>{scene.floatingTitle}</strong><span>{scene.floatingText}</span></div>
        </div>

        <div className="mobile-product-controls" aria-label="Etapas da demonstração">
          <button type="button" aria-label="Etapa anterior" className="mobile-product-arrow focus-ring" onClick={() => changeScene(sceneIndex - 1)}>‹</button>
          <div className="mobile-product-dots" role="tablist" aria-label="Etapas da demonstração">
            {scenes.map((item, index) => <button key={item.eyebrow} ref={(element) => { tabRefs.current[index] = element; }} type="button" role="tab" aria-label={item.eyebrow} aria-selected={sceneIndex === index} aria-controls="mobile-product-scene-copy" tabIndex={sceneIndex === index ? 0 : -1} onClick={() => changeScene(index)} onKeyDown={handleTabKey} className="mobile-product-dot focus-ring"><i /></button>)}
          </div>
          <button type="button" aria-label="Próxima etapa" className="mobile-product-arrow focus-ring" onClick={() => changeScene(sceneIndex + 1)}>›</button>
        </div>

        <div id="mobile-product-scene-copy" className="mobile-product-copy" aria-live="polite" aria-atomic="true">
          <p className="font-mono text-[10px] leading-[1.4] tracking-[0.12em] text-[#9aabed]">{scene.eyebrow}</p>
          <h3 className="mt-2 font-display text-[21px] leading-tight font-normal">{scene.title}</h3>
          <p className="mt-2 text-[14px] leading-[1.55] text-[#b4b8c8]">{scene.description}</p>
        </div>
        <LandingCtaLink posicao="secao_correcao" layout="mobile" equivalent className="focus-ring mt-1 flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#2f5bff] px-5 py-3 text-[15px] font-semibold text-white">Ver onde a minha perde pontos →</LandingCtaLink>
        <p className="mt-3 text-[11px] leading-[1.5] text-[#a3a8bb]">Demonstração ilustrativa · nota de exemplo, não previsão.</p>
        <PedagogicalDetails sceneIndex={sceneIndex} />
      </div>
    </section>
  );
}
