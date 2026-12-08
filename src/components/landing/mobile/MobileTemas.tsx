import { temasEnem } from '@/components/landing/data/temasEnem';

export function MobileTemas() {
  return (
    <section
      id="temas"
      aria-labelledby="mobile-temas-title"
      className="mobile-themes-band"
    >
      <div className="mobile-themes-wrap">
        <p id="mobile-temas-title" className="mobile-themes-label">
          Temas ENEM para praticar
        </p>
        <ul className="mobile-themes-list" aria-label="Temas ENEM recentes">
          {temasEnem.slice(0, 5).map((tema) => (
            <li key={tema.ano} className="mobile-theme-item">
              <span className="mobile-theme-year">{tema.ano}</span>
              <span>{tema.nome}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
