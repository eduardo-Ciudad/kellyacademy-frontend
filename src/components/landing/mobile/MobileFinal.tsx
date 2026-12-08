import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQS } from '@/components/landing/data/faqs';
import { openCookiePreferences } from '@/lib/consent';
import { LandingCtaLink } from '@/components/landing/shared/LandingCtaLink';
import { KellyLogo } from '@/components/brand/KellyLogo';
import { MobileReveal } from './MobileReveal';

export function MobileFinal() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <section id="faq" className="mobile-faq-section">
        <MobileReveal>
          <div className="mobile-faq-heading">
            <p className="mobile-faq-eyebrow">Dúvidas</p>
            <h2>O que você precisa saber.</h2>
            <p>Entenda como funciona a correção e comece com confiança.</p>
          </div>
          <div className="mobile-faq-list">
            {FAQS.map((faq, index) => {
              const open = openIndex === index;
              const contentId = `faq-mobile-content-${index}`;
              return (
                <div key={faq.question} className="mobile-faq-item">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={contentId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="mobile-faq-trigger"
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true" className="mobile-faq-icon">{open ? '−' : '+'}</span>
                  </button>
                  <div id={contentId} hidden={!open} className="mobile-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </MobileReveal>
      </section>

      <section id="comecar" data-cta-zone="true" className="mobile-final-section">
        <div aria-hidden="true" className="mobile-final-atmosphere" />
        <MobileReveal>
          <div className="mobile-final-content">
            <p className="mobile-final-eyebrow">Sua próxima redação</p>
            <h2>Sua próxima redação pode ser a melhor.</h2>
            <p className="mobile-final-description">Descubra em minutos o que separa você da nota que quer.</p>
            <LandingCtaLink
              posicao="cta_final"
              layout="mobile"
              equivalent
              className="mobile-final-cta"
            >
              Corrigir minha redação grátis <span aria-hidden="true">→</span>
            </LandingCtaLink>
            <p className="mobile-final-microcopy">4 correções grátis por mês · sem cartão · entre com Google</p>
          </div>
        </MobileReveal>
      </section>

      <footer className="mobile-footer">
        <a href="#topo" aria-label="Kelly Academy — início" className="mobile-footer-brand">
          <KellyLogo size={25} />
        </a>
        <p className="mobile-footer-description">Treino adaptativo para a redação do ENEM.</p>
        <nav aria-label="Rodapé" className="mobile-footer-links">
          <a href="#recursos">Recursos</a>
          <a href="#planos">Planos</a>
          <a href="#competencias">Competências</a>
          <Link to="/privacidade">Privacidade</Link>
          <Link to="/termos">Termos</Link>
          <Link to="/cookies">Cookies</Link>
          <button type="button" onClick={openCookiePreferences}>Preferências de cookies</button>
        </nav>
        <p className="mobile-footer-copyright">© 2026 Kelly Academy · feito pela CiudadLab · não é afiliado ao INEP</p>
      </footer>
    </>
  );
}
