import { CICLO_STEPS } from '@/components/landing/data/ciclo';
import { MobileReveal } from './MobileReveal';

export function MobileCiclo() {
  return <section id="ciclo" className="relative overflow-hidden bg-[#0b0c12] px-6 py-24 max-[359px]:px-5">
    <div aria-hidden="true" className="pointer-events-none absolute top-44 -left-32 h-72 w-72 rounded-full bg-[#2f5bff]/15 blur-[90px]" />
    <MobileReveal className="relative">
      <h2 className="font-display text-[32px] leading-[1.08] font-light tracking-[-0.035em]">Um ciclo que aprende com você.</h2>
      <p className="mt-3.5 text-base leading-[1.55] text-[#b4b8c8]">Cada redação mostra onde treinar a próxima.</p>
      <ol className="mt-10 space-y-7 p-0">{CICLO_STEPS.map((step) => <li key={step.numero} className="grid grid-cols-[64px_minmax(0,1fr)] gap-3"><span className="font-display bg-gradient-to-b from-[#a9b8ff] to-[#2f5bff] bg-clip-text text-[40px] leading-none font-light tracking-[-0.05em] text-transparent">{step.numero}</span><div><h3 className="text-[19px] leading-tight font-semibold text-[#e6e8ef]">{step.titulo}</h3><p className="mt-1.5 text-[15px] leading-[1.55] text-[#b4b8c8]">{step.descricao}</p></div></li>)}</ol>
    </MobileReveal>
  </section>;
}
