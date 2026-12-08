import { useRef, useState, type KeyboardEvent } from 'react';
import { Check, X } from 'lucide-react';
import {
  formatarPreco,
  linhasComparativo,
  planos,
  PRECO_PRO_ANUAL,
  PRECO_PRO_MENSAL,
  textosPlanos,
  type Ciclo,
  type ValorComparativo,
} from '@/components/landing/data/planos';
import { usePlanoActions } from '@/components/landing/hooks/usePlanoActions';
import { MobileReveal } from './MobileReveal';

export function MobilePlanos() {
  const [ciclo, setCiclo] = useState<Ciclo>('mensal');
  const [comparativoAberto, setComparativoAberto] = useState(false);
  const { proAction, trackPro, trackGratis } = usePlanoActions('mobile');
  const anual = ciclo === 'anual';
  const preco = anual ? PRECO_PRO_ANUAL.mensalComDesconto : PRECO_PRO_MENSAL;

  return (
    <section id="planos" data-cta-zone="true" className="mobile-plans-section">
      <MobileReveal>
        <header className="mobile-plans-heading">
          <p className="mobile-plans-eyebrow">Planos</p>
          <h2>
            Comece de graça.
            <br />
            <span>Evolua quando quiser.</span>
          </h2>
          <p className="mobile-plans-intro">{textosPlanos.descricao}</p>
          <BillingSelector ciclo={ciclo} onChange={setCiclo} />
        </header>

        <div className="mobile-plans-grid">
          <PlanCard type="gratis" onGratis={trackGratis} />
          <PlanCard
            type="pro"
            ciclo={ciclo}
            price={preco}
            action={proAction}
            onPro={trackPro}
          />
        </div>

        <div className="mobile-plans-comparison">
          <button
            type="button"
            aria-expanded={comparativoAberto}
            aria-controls="comparativo-planos-mobile"
            onClick={() => setComparativoAberto((open) => !open)}
            className="mobile-plans-comparison-toggle"
          >
            <span>{textosPlanos.comparativo.titulo}</span>
            <span aria-hidden="true">{comparativoAberto ? '−' : '+'}</span>
          </button>
          {comparativoAberto && <ComparisonTable />}
        </div>
      </MobileReveal>
    </section>
  );
}

function BillingSelector({ ciclo, onChange }: { ciclo: Ciclo; onChange: (ciclo: Ciclo) => void }) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const ciclos: Ciclo[] = ['mensal', 'anual'];

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? ciclos.length - 1 : (index + (event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1) + ciclos.length) % ciclos.length;
    onChange(ciclos[next]);
    refs.current[next]?.focus();
  }

  return (
    <div className="mobile-plans-billing" role="radiogroup" aria-label={textosPlanos.seletor.rotulo}>
      {ciclos.map((item, index) => {
        const selected = ciclo === item;
        return (
          <button
            key={item}
            ref={(element) => { refs.current[index] = element; }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`mobile-plans-billing-option${selected ? ' is-active' : ''}`}
          >
            {item === 'mensal' ? textosPlanos.seletor.mensal : textosPlanos.seletor.anual}
            {item === 'anual' && <span>{textosPlanos.seletor.desconto}</span>}
          </button>
        );
      })}
    </div>
  );
}

function PlanCard({
  type,
  ciclo,
  price,
  action,
  onPro,
  onGratis,
}: {
  type: 'gratis' | 'pro';
  ciclo?: Ciclo;
  price?: number;
  action?: string;
  onPro?: () => void;
  onGratis?: () => void;
}) {
  const plan = planos[type];
  const isPro = type === 'pro';
  const detailsId = `mobile-plan-${type}-benefits`;
  const annual = ciclo === 'anual';

  return (
    <article className={`mobile-plan-card${isPro ? ' is-pro' : ''}`}>
      <div className="mobile-plan-card-head">
        <div>
          <h3>{plan.nome}</h3>
          <p>{isPro ? 'Para evoluir' : 'Para começar'}</p>
        </div>
        {isPro && <span className="mobile-plan-tag">Para evoluir</span>}
      </div>

      <div className="mobile-plan-price">
        {isPro ? (
          <>
            <strong>{formatarPreco(price ?? PRECO_PRO_MENSAL)}</strong>
            <span>/mês</span>
          </>
        ) : (
          <>
            <strong>{formatarPreco(planos.gratis.preco)}</strong>
            <span>{plan.sufixo}</span>
          </>
        )}
      </div>

      <p className="mobile-plan-note">
        {isPro
          ? annual
            ? `${formatarPreco(PRECO_PRO_ANUAL.totalAnual)} por ano · cobrado anualmente.`
            : `${planos.pro.detalheMensal}.`
          : 'Sem cartão para começar.'}
      </p>

      <p className="mobile-plan-primary-benefit">
        {isPro ? plan.descricao : '4 correções por mês, sem cartão.'}
      </p>

      <details className="mobile-plan-benefits" id={detailsId}>
        <summary>Ver benefícios</summary>
        <ul>
          {plan.itens.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}
        </ul>
      </details>

      {isPro ? (
        action === 'em-breve' ? (
          <div className="mobile-plan-action is-disabled">Assinatura disponível em breve</div>
        ) : (
          <a href={action} data-cta-equivalent="true" onClick={onPro} className="mobile-plan-action is-primary">Assinar Pro</a>
        )
      ) : (
        <a href={planos.gratis.destino} data-cta-equivalent="true" onClick={onGratis} className="mobile-plan-action">{planos.gratis.botao}</a>
      )}
    </article>
  );
}

function ComparisonTable() {
  return (
    <div id="comparativo-planos-mobile" className="mobile-plan-comparison-table" role="table" aria-label="Comparação entre planos">
      <div className="mobile-plan-comparison-row is-head" role="row">
        <span role="columnheader">{textosPlanos.comparativo.recurso}</span>
        <span role="columnheader">{textosPlanos.comparativo.gratis}</span>
        <span role="columnheader">{textosPlanos.comparativo.pro}</span>
      </div>
      {linhasComparativo.map((line) => (
        <div className="mobile-plan-comparison-row" role="row" key={line.nome}>
          <span role="rowheader">{line.nome}</span>
          <ComparisonValue value={line.gratis} />
          <ComparisonValue value={line.pro} />
        </div>
      ))}
    </div>
  );
}

function ComparisonValue({ value }: { value: ValorComparativo }) {
  if (typeof value === 'string') return <span role="cell">{value}</span>;
  const Icon = value ? Check : X;
  return (
    <span role="cell" className="mobile-plan-comparison-icon">
      <Icon size={16} aria-hidden="true" className={value ? 'is-included' : 'is-excluded'} />
      <span className="sr-only">{value ? textosPlanos.comparativo.incluido : textosPlanos.comparativo.naoIncluido}</span>
    </span>
  );
}
