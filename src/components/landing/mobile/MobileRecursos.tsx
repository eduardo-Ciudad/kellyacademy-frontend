import { Check, FileText, TrendingUp } from 'lucide-react';
import { JuliaAvatar } from '@/components/landing/JuliaAvatar';
import { RECURSOS_DESKTOP } from '@/components/landing/data/recursosDesktop';
import { RECURSOS_MOBILE } from '@/components/landing/data/recursosMobile';
import { MobileReveal } from './MobileReveal';

const secondaryResources = RECURSOS_DESKTOP.filter((resource) => resource.id !== 'foto');

export function MobileRecursos() {
  return (
    <section
      id="recursos"
      className="mobile-resources-section"
      aria-labelledby="mobile-resources-title"
    >
      <MobileReveal>
        <p className="mobile-resources-eyebrow">Recursos</p>
        <h2 id="mobile-resources-title" className="mobile-resources-title">
          Além da correção.
        </h2>
        <p className="mobile-resources-lead">
          Ferramentas para cada momento da sua prática de redação.
        </p>

        <article className="mobile-resources-feature">
          <div
            className="mobile-resources-visual"
            role="img"
            aria-label="Redação manuscrita transcrita e pronta para revisão"
          >
            <div className="mobile-resources-paper" aria-hidden="true">
              <span className="mobile-resources-paper-label">REDAÇÃO · EXEMPLO</span>
              <p>
                Na Constituição Federal, a educação é um direito de todos.
                Entretanto, ainda existem desafios para garantir esse acesso.
              </p>
              <div className="mobile-resources-ruled" />
              <span className="mobile-resources-scan" aria-hidden="true" />
            </div>
            <div className="mobile-resources-transcript">
              <span className="mobile-resources-transcript-label">
                <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                Transcrição
              </span>
              <strong>Revise seu texto</strong>
              <p>
                Na Constituição Federal, a educação é um direito de todos.
                Entretanto, ainda existem desafios para garantir esse acesso.
              </p>
              <span className="mobile-resources-review">
                ✓ Revisão antes da correção
              </span>
            </div>
          </div>
          <div className="mobile-resources-feature-copy">
            <span className="mobile-resources-meta">
              01 / {RECURSOS_MOBILE.destaque.titulo}
            </span>
            <h3>Escreveu à mão? Não precisa digitar.</h3>
            <p>{RECURSOS_MOBILE.destaque.texto}</p>
          </div>
        </article>

        <div className="mobile-resources-index" aria-label="Outros recursos">
          {secondaryResources.map((resource, index) => (
            <article key={resource.id} className="mobile-resources-row">
              <span className="mobile-resources-row-icon" aria-hidden="true">
                {resource.id === 'julia' ? (
                  <JuliaAvatar size={40} />
                ) : resource.id === 'evolucao' ? (
                  <TrendingUp size={19} />
                ) : (
                  <FileText size={19} />
                )}
              </span>
              <div>
                <span className="mobile-resources-meta">
                  {resource.number} / {resource.id === 'julia' ? 'Júlia' : resource.title}
                </span>
                <h3>
                  {resource.title}
                  {resource.pro ? <span className="mobile-resources-pro">PRO</span> : null}
                </h3>
                <p>{resource.description}</p>
              </div>
              <span className="sr-only">
                {index + 2} de {secondaryResources.length + 1}
              </span>
            </article>
          ))}
        </div>
      </MobileReveal>
    </section>
  );
}
