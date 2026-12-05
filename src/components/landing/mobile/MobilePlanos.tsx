import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { planos, PRECO_PRO_ANUAL, PRECO_PRO_MENSAL, formatarPreco, linhasComparativo, textosPlanos, type Ciclo, type ValorComparativo } from '@/components/landing/data/planos';
import { usePlanoActions } from '@/components/landing/hooks/usePlanoActions';
import { MobileReveal } from './MobileReveal';

export function MobilePlanos() {
  const [ciclo, setCiclo] = useState<Ciclo>('mensal');
  const [comparativoAberto, setComparativoAberto] = useState(false);
  const { proAction, trackPro, trackGratis } = usePlanoActions('mobile');
  const anual = ciclo === 'anual';
  const preco = anual ? PRECO_PRO_ANUAL.mensalComDesconto : PRECO_PRO_MENSAL;

  return (
    <section id="planos" data-cta-zone="true" className="relative overflow-hidden bg-[#0b0c12] px-6 py-24 max-[359px]:px-5">
      <MobileReveal>
        <h2 className="font-display text-[32px] leading-[1.08] font-light tracking-[-0.035em]">Comece de graça.<br /><span className="text-[#8b8fa3]">Evolua quando quiser.</span></h2>
        <p className="mt-3.5 text-base leading-[1.55] text-[#b4b8c8]">Sem cartão para começar.</p>
        <div role="group" aria-label="Ciclo de cobrança" className="mt-7 flex w-fit rounded-full border border-[#2c2f42] p-1">
          {(['mensal', 'anual'] as const).map((item) => (
            <button key={item} type="button" aria-pressed={ciclo === item} onClick={() => setCiclo(item)} className={`min-h-11 rounded-full px-4 text-[14px] font-medium ${ciclo === item ? 'bg-[#252b52] text-white' : 'text-[#b4b8c8]'}`}>
              {item === 'mensal' ? 'Mensal' : 'Anual −30%'}
            </button>
          ))}
        </div>
        <article className="mt-8 rounded-[20px] border border-[#3d5bd9] bg-[linear-gradient(180deg,#151a3a,#12131b)] p-6 shadow-[0_18px_45px_rgb(20_35_110_/_0.18)]">
          <h3 className="text-[20px] font-semibold">Pro</h3>
          <p className="text-[13px] text-[#a9b8ff]">para treinar todo dia</p>
          <p className="font-display mt-7 flex items-baseline gap-1 text-[44px] leading-none font-light tabular-nums">{formatarPreco(preco)}<span className="font-sans text-[13px] text-[#b4b8c8]">/mês</span></p>
          <p className="mt-2 text-[13px] text-[#8b8fa3]">{anual ? `${formatarPreco(PRECO_PRO_ANUAL.totalAnual)} por ano · cancele quando quiser` : `ou ${formatarPreco(PRECO_PRO_ANUAL.mensalComDesconto)}/mês no anual · cancele quando quiser`}</p>
          <ul className="mt-6 space-y-3 border-t border-[#2c3154] pt-5 text-[15px]">
            {planos.pro.itens.filter((item) => item !== 'Tudo do plano Grátis' && !item.startsWith('3 transcrições')).map((item) => <li key={item} className="flex gap-2.5"><Check size={18} className="mt-0.5 shrink-0 text-[#a9b8ff]" aria-hidden="true" />{item}</li>)}
          </ul>
          {proAction === 'em-breve' ? <div className="mt-7 flex min-h-[52px] items-center justify-center rounded-full bg-[#252b52] text-center text-[15px] font-semibold text-[#b4b8c8]">Assinatura disponível em breve</div> : <a href={proAction} data-cta-equivalent="true" onClick={trackPro} className="mt-7 flex min-h-[52px] items-center justify-center rounded-full bg-[#2f5bff] text-[15px] font-semibold text-white">Assinar Pro</a>}
        </article>
        <div className="mt-7">
          <div className="flex items-baseline justify-between"><h3 className="text-[20px] font-semibold">Grátis</h3><span className="font-display text-[28px] font-light">R$ 0</span></div>
          <p className="mt-2 text-[15px] leading-[1.55] text-[#b4b8c8]">4 correções e 2 fotos por mês, repertório essencial, temas oficiais e evolução.</p>
          <a href={planos.gratis.destino} data-cta-equivalent="true" onClick={trackGratis} className="mt-5 flex min-h-12 items-center justify-center rounded-full border border-[#3d6bb3] text-[15px] font-semibold text-[#cfe1ff]">Começar grátis</a>
        </div>
        <div className="mt-7 border-t border-[#1f2130]">
          <button type="button" aria-expanded={comparativoAberto} aria-controls="comparativo-planos-mobile" onClick={() => setComparativoAberto((open) => !open)} className="flex min-h-11 w-full items-center justify-between text-left text-[15px] text-[#7f9bff]">Comparar os planos em detalhe <span aria-hidden="true">{comparativoAberto ? '−' : '+'}</span></button>
          {comparativoAberto && <div id="comparativo-planos-mobile" role="table" className="text-[14px]"><div role="row" className="grid grid-cols-[1.5fr_0.7fr_0.7fr] border-b border-[#1f2130] py-3 font-semibold"><span>Recurso</span><span>Grátis</span><span>Pro</span></div>{linhasComparativo.map((linha) => <div role="row" key={linha.nome} className="grid grid-cols-[1.5fr_0.7fr_0.7fr] border-b border-[#1f2130] py-3 text-[#b4b8c8]"><span>{linha.nome}</span><Valor valor={linha.gratis} /><Valor valor={linha.pro} /></div>)}</div>}
        </div>
      </MobileReveal>
    </section>
  );
}

function Valor({ valor }: { valor: ValorComparativo }) {
  if (typeof valor === 'string') return <span>{valor}</span>;
  const Icon = valor ? Check : X;
  return <span><Icon size={16} aria-hidden="true" className={valor ? 'text-[#7f9bff]' : 'text-[#5c6072]'} /><span className="sr-only">{valor ? textosPlanos.comparativo.incluido : textosPlanos.comparativo.naoIncluido}</span></span>;
}
