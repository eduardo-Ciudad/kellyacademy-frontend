import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { competencias } from '@/lib/competencias';
import { getLenis } from '@/hooks/lenisInstance';
import { LANDING_CTA_PATH, trackLandingCtaClick } from '@/lib/landingCta';
import { partes, perdasPorCompetencia } from './data/demoCorrecao';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The approved first half ends when the transcription panel leaves at 0.51.
// The second half is intentionally longer; the pin scales with the timeline
// so the approved 0 -> 0.51 segment keeps the same pixels-per-progress ratio.
const STORY_APPROVED_END = 0.51;
const STORY_TIMELINE_END = 1.38;
const STORY_PIN_END = '+=379%';
const storySceneProgress = [0, 0.17, 0.36, 0.53, 0.79, 1.15] as const;
const storyScenes = [
  { id: 'entrada', label: 'Nova redação' },
  { id: 'captura', label: 'Captura' },
  { id: 'transcricao', label: 'Transcrição' },
  { id: 'analise', label: 'Análise' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'aprendizado', label: 'Próximo passo' },
] as const;

const storyCopy = [
  { id: 'entrada', eyebrow: '01 / DA REDAÇÃO AO DIAGNÓSTICO', title: <>Veja onde<br /><span>a nota cai.</span></>, lead: 'Numa redação real. Acompanhe o caminho do texto até os apontamentos que explicam a sua nota.' },
  { id: 'captura', eyebrow: '02 / CAPTURA', title: <>Comece pelo<br /><span>seu texto.</span></>, lead: 'Fotografe ou digite a redação e deixe a Kelly preparar o texto para a próxima etapa.' },
  { id: 'transcricao', eyebrow: '03 / REVISÃO OBRIGATÓRIA', title: <>Revise antes<br /><span>de corrigir.</span></>, lead: 'A transcrição aparece para você conferir. Só depois da revisão a análise pode começar.' },
  { id: 'analise', eyebrow: '04 / ANÁLISE POR COMPETÊNCIA', title: <>O trecho exato<br /><span>explica a perda.</span></>, lead: 'Os destaques ligam cada apontamento ao trecho que segurou sua pontuação.' },
  { id: 'diagnostico', eyebrow: '05 / DIAGNÓSTICO', title: <>Entenda o que<br /><span>segurou sua nota.</span></>, lead: 'A nota vem acompanhada das cinco competências e do feedback que explica cada resultado.' },
  { id: 'aprendizado', eyebrow: '06 / PRÓXIMO PASSO', title: <>Treine exatamente<br /><span>o que falta.</span></>, lead: 'O diagnóstico termina com uma direção clara para transformar o próximo texto.' },
] as const;

const lossByCompetencia = perdasPorCompetencia(partes);

function CompetencyRows() {
  return (
    <div className="product-story-competencies">
      {competencias.map((competencia) => {
        const value = Math.max(0, 200 - lossByCompetencia[competencia.codigo]);
        return (
          <div className="product-story-competency" key={competencia.codigo}>
            <span style={{ color: competencia.hex }}>{competencia.codigo}</span>
            <span className="product-story-competency-track">
              <span style={{ backgroundColor: competencia.hex, width: `${(value / 200) * 100}%` }} />
            </span>
            <span>{value}</span>
          </div>
        );
      })}
    </div>
  );
}

function StoryScreen() {
  return (
    <div className="product-story-screen" aria-hidden="true">
      <div className="product-story-status"><span>9:41</span><span className="product-story-camera" /></div>
      <div className="product-story-brand">Kelly Academy</div>
      <div className="product-story-divider" />

      <div className="product-story-panel product-story-panel--active" data-story-panel="entrada">
        <p className="product-story-kicker">NOVA REDAÇÃO</p>
        <h3>Comece pelo tema que vai treinar.</h3>
        <p className="product-story-topic">Democratização do acesso ao cinema no Brasil</p>
        <div className="product-story-option"><strong>Fotografar redação</strong><span>Câmera ou galeria</span></div>
        <div className="product-story-option"><strong>Digitar texto</strong><span>Escreva no editor</span></div>
      </div>

      <div className="product-story-panel" data-story-panel="captura">
        <p className="product-story-kicker">REVISÃO OBRIGATÓRIA</p>
        <h3>Confira a transcrição antes de corrigir.</h3>
        <div className="product-story-paper-lines">
          <span>Na Constituição Federal de 1988,</span>
          <span>a cultura é direito de todos.</span>
          <span>Entretanto, o acesso ao cinema</span>
          <span>ainda é privilégio de poucos.</span>
        </div>
        <div className="product-story-review"><span>✓</span> Texto revisado</div>
      </div>

      <div className="product-story-panel" data-story-panel="transcricao">
        <p className="product-story-kicker">TRANSCRIÇÃO</p>
        <h3>Revise cada linha antes da análise.</h3>
        <div className="product-story-paper-lines">
          <span>Na Constituição Federal de 1988,</span>
          <span>a cultura é assegurada como</span>
          <span>direito de todos os brasileiros.</span>
          <span>Entretanto, o acesso ao cinema</span>
          <span>ainda é privilégio de poucos.</span>
        </div>
        <div className="product-story-review"><span>✓</span> Revisão obrigatória</div>
      </div>

      <div className="product-story-panel" data-story-panel="analise">
        <p className="product-story-kicker">ANÁLISE DA REDAÇÃO</p>
        <h3>O trecho exato explica a perda.</h3>
        <div className="product-story-highlight product-story-highlight--c1">se concentra</div>
        <div className="product-story-highlight product-story-highlight--c3">outros motivos também</div>
        <div className="product-story-highlight product-story-highlight--c5">fazer algo para mudar isso</div>
        <div className="product-story-note"><strong>C3 · Argumentação</strong><span>Argumento anunciado e não desenvolvido.</span></div>
      </div>

      <div className="product-story-panel" data-story-panel="diagnostico">
        <p className="product-story-kicker">NOTA DEMONSTRATIVA</p>
        <div className="product-story-score">880 <small>/ 1000</small></div>
        <CompetencyRows />
        <div className="product-story-feedback"><strong>Próximo passo</strong><span>Treine C3 e C5 primeiro — é onde você mais perde.</span></div>
      </div>

      <div className="product-story-panel" data-story-panel="aprendizado">
        <p className="product-story-kicker">PRÓXIMO PASSO</p>
        <h3>Seu próximo treino começa aqui.</h3>
        <div className="product-story-feedback"><strong>Treine C3 e C5</strong><span>Desenvolva o argumento e detalhe a proposta antes da próxima redação.</span></div>
        <div className="product-story-review"><span>→</span> Aprendizado direcionado</div>
      </div>
    </div>
  );
}

function scrollToStep(index: number) {
  const trigger = ScrollTrigger.getById('redacao-desktop');
  if (!trigger) return;
  const progress = storySceneProgress[Math.min(storySceneProgress.length - 1, Math.max(0, index))];
  const target = trigger.start + (trigger.end - trigger.start) * (progress / STORY_TIMELINE_END);
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(target, { duration: 0.8 });
  else window.scrollTo({ top: target, behavior: 'smooth' });
}

export function ProductStorytelling() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const rotation = useRef<HTMLDivElement>(null);
  const position = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-story-panel]', root.current);
      const copyPanels = gsap.utils.toArray<HTMLElement>('[data-story-copy-panel]', root.current);
      if (!stage.current || !copy.current || !rotation.current || !position.current || panels.length === 0) return undefined;

      gsap.set(panels, { autoAlpha: 0, y: 20 });
      gsap.set(panels[0], { autoAlpha: 1, y: 0 });
      gsap.set(position.current, { y: 100, scale: 0.9, transformOrigin: '50% 100%' });
      gsap.set(rotation.current, { rotateY: -24, rotateX: 9, rotateZ: 3, transformOrigin: '50% 50%' });
      gsap.set(copyPanels, { autoAlpha: 0, y: 18 });
      gsap.set(copyPanels[0], { autoAlpha: 1, y: 0 });

      const getSwapDistance = () => {
        if (!copy.current || !stage.current) return 0;
        const copyRect = copy.current.getBoundingClientRect();
        const stageRect = stage.current.getBoundingClientRect();
        return stageRect.left - copyRect.left + (stageRect.width - copyRect.width) / 2;
      };
      const getStageTravel = () => Math.min(stage.current?.clientWidth ?? 0, window.innerWidth * 0.16);
      const setActiveScene = (progress: number) => {
        const timelineProgress = Math.max(0, Math.min(STORY_TIMELINE_END, progress * STORY_TIMELINE_END));
        let activeIndex = storySceneProgress.length - 1;
        for (let index = 0; index < storySceneProgress.length; index += 1) {
          if (timelineProgress < storySceneProgress[index]) {
            activeIndex = Math.max(0, index - 1);
            break;
          }
        }
        root.current?.querySelectorAll<HTMLButtonElement>('[data-story-step]').forEach((button, index) => {
          if (index === activeIndex) button.setAttribute('aria-current', 'step');
          else button.removeAttribute('aria-current');
        });
      };

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'redacao-desktop',
          trigger: root.current,
          start: 'top top',
          end: STORY_PIN_END,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActiveScene(self.progress),
        },
      });

      // These first transforms are the approved entry choreography.
      timeline.to(position.current, { y: 0, scale: 1, duration: 0.16 }, 0);
      timeline.to(rotation.current, { rotateY: -12, rotateX: 6, rotateZ: 1, duration: 0.18 }, 0.08);
      timeline.to(panels[0], { autoAlpha: 0, y: -18, duration: 0.06 }, 0.15);
      timeline.to(panels[1], { autoAlpha: 1, y: 0, duration: 0.07 }, 0.17);
      timeline.to(copyPanels[0], { autoAlpha: 0, y: -18, duration: 0.06 }, 0.15);
      timeline.to(copyPanels[1], { autoAlpha: 1, y: 0, duration: 0.07 }, 0.17);
      timeline.to(rotation.current, { rotateY: 7, rotateX: 3, rotateZ: -1, duration: 0.2 }, 0.25);
      timeline.to(panels[1], { autoAlpha: 0, y: -18, duration: 0.06 }, 0.34);
      timeline.to(panels[2], { autoAlpha: 1, y: 0, duration: 0.07 }, 0.36);
      timeline.to(copyPanels[1], { autoAlpha: 0, y: -18, duration: 0.06 }, 0.34);
      timeline.to(copyPanels[2], { autoAlpha: 1, y: 0, duration: 0.07 }, 0.36);
      timeline.to(rotation.current, { rotateY: 12, rotateX: 1, rotateZ: -1, duration: 0.16 }, 0.42);
      timeline.to(position.current, { x: () => -getStageTravel(), z: 70, duration: 0.14 }, 0.43);
      timeline.to(panels[2], { autoAlpha: 0, y: -18, duration: 0.06 }, STORY_APPROVED_END);
      timeline.to(panels[3], { autoAlpha: 1, y: 0, duration: 0.07 }, 0.53);
      timeline.to(copyPanels[2], { autoAlpha: 0, y: -18, duration: 0.06 }, STORY_APPROVED_END);
      timeline.to(copyPanels[3], { autoAlpha: 1, y: 0, duration: 0.07 }, 0.53);
      // Scene 04: give the analysis enough travel for the highlights to be read.
      timeline.to(position.current, { x: 0, z: 125, duration: 0.2 }, 0.58);
      timeline.to(rotation.current, { rotateY: 4, rotateX: 1, rotateZ: 0, duration: 0.2 }, 0.58);
      timeline.to(panels[3], { autoAlpha: 0, y: -18, duration: 0.07 }, 0.77);
      timeline.to(panels[4], { autoAlpha: 1, y: 0, duration: 0.08 }, 0.79);
      timeline.to(copyPanels[3], { autoAlpha: 0, y: -18, duration: 0.07 }, 0.77);
      timeline.to(copyPanels[4], { autoAlpha: 1, y: 0, duration: 0.08 }, 0.79);

      // Scene 05: invert both columns progressively, then hold the diagnosis.
      timeline.to(copy.current, { x: () => getSwapDistance(), duration: 0.2 }, 0.79);
      timeline.to(stage.current, { x: () => -getSwapDistance(), duration: 0.2 }, 0.79);
      timeline.to(rotation.current, { rotateY: 0, rotateX: 0, rotateZ: 0, duration: 0.2 }, 0.79);
      timeline.to(panels[4], { autoAlpha: 0, y: -18, duration: 0.07 }, 1.13);
      timeline.to(panels[5], { autoAlpha: 1, y: 0, duration: 0.08 }, 1.15);
      timeline.to(copyPanels[4], { autoAlpha: 0, y: -18, duration: 0.07 }, 1.13);
      timeline.to(copyPanels[5], { autoAlpha: 1, y: 0, duration: 0.08 }, 1.15);

      // Scene 06: expose the next step before beginning the gradual exit.
      timeline.to(position.current, { y: -36, z: 0, scale: 0.92, duration: 0.16 }, 1.15);
      timeline.to(copy.current, { autoAlpha: 0, y: -22, duration: 0.1 }, 1.28);
      timeline.to(stage.current, { autoAlpha: 0, y: 40, duration: 0.1 }, 1.28);
      return () => timeline.kill();
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} id="correcao" data-cta-zone="true" className="product-storytelling redacao-desktop relative overflow-hidden bg-bg">
      <div className="product-story-glow" aria-hidden="true" />
      <div className="product-story-layout">
        <div ref={copy} className="product-story-copy">
          <div className="product-story-copy-panels">
            {storyCopy.map((scene) => (
              <div key={scene.id} className="product-story-copy-panel" data-story-copy-panel={scene.id}>
                <p className="text-accent-text font-mono text-eyebrow">{scene.eyebrow}</p>
                <h2>{scene.title}</h2>
                <p className="product-story-lead">{scene.lead}</p>
              </div>
            ))}
          </div>
          <nav aria-label="Etapas da correção" className="product-story-rail">
            {storyScenes.map((scene, index) => (
              <button key={scene.id} data-story-step={scene.id} type="button" aria-current={index === 0 ? 'step' : undefined} onClick={() => scrollToStep(index)}>
                <span className="product-story-rail-index">0{index + 1}</span>
                <span>{scene.label}</span>
              </button>
            ))}
          </nav>
          <Link to={LANDING_CTA_PATH} onClick={() => trackLandingCtaClick('secao_correcao', { layout: 'desktop' })} className="product-story-cta focus-ring">Ver onde a minha perde pontos <span aria-hidden="true">→</span></Link>
          <span className="product-story-microcopy">4 correções grátis por mês · sem cartão</span>
        </div>

        <div ref={stage} className="product-story-stage" aria-hidden="true">
          <div ref={position} className="product-story-position">
            <div ref={rotation} className="product-story-rotation">
              <div className="product-story-device">
                <div className="product-story-device-edge" />
                <StoryScreen />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="product-story-static" aria-label="Resumo da demonstração">
        <p className="text-accent-text font-mono text-eyebrow">EXEMPLO DE CORREÇÃO</p>
        <h2>Entenda o que segurou sua nota.</h2>
        <p>A Kelly mostra a competência, o trecho analisado e o que treinar a seguir.</p>
        <strong>Nota demonstrativa: 880 / 1000</strong>
      </div>
    </section>
  );
}

export default ProductStorytelling;
