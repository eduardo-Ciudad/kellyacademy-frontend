import { competencias } from '@/lib/competencias';
import { competenciasLanding } from '@/components/landing/data/competenciasLanding';
import { useRovingTabs } from '@/components/landing/useRovingTabs';
import { MobileReveal } from './MobileReveal';
import { useState } from 'react';

export function MobileCompetencias() {
  const [activeIndex, setActiveIndex] = useState(2);
  const { tabRefs, onKeyDown } = useRovingTabs({ count: competencias.length, onSelect: setActiveIndex, orientation: 'horizontal' });
  const content = competenciasLanding[activeIndex];
  return <section id="competencias" className="relative overflow-hidden bg-[#0b0c12] px-6 py-24 max-[359px]:px-5"><MobileReveal><h2 className="font-display text-[32px] leading-[1.08] font-light tracking-[-0.035em]">Como a nota é calculada.</h2><p className="mt-3.5 text-base leading-[1.55] text-[#b4b8c8]">As 5 competências do ENEM, até 200 pontos cada. A Kelly corrige pela mesma matriz.</p><div role="tablist" aria-label="Competências" className="mt-8 grid grid-cols-5 gap-2">{competencias.map((item,index) => <button key={item.codigo} ref={(el) => { tabRefs.current[index] = el; }} id={`competencia-tab-${index}`} role="tab" type="button" aria-selected={activeIndex===index} aria-controls="competencia-panel-mobile" tabIndex={activeIndex===index?0:-1} onClick={() => setActiveIndex(index)} onKeyDown={(event) => onKeyDown(event,index)} style={activeIndex===index ? {color:item.hex,backgroundColor:item.bgHex,borderColor:item.hex} : undefined} className={`min-h-12 rounded-[12px] border text-[15px] font-bold ${activeIndex===index?'':'border-[#2c2f42] text-[#b4b8c8]'}`}>{item.codigo}</button>)}</div><article id="competencia-panel-mobile" role="tabpanel" aria-labelledby={`competencia-tab-${activeIndex}`} className="mt-7"><h3 className="font-display text-[22px] leading-tight font-normal">{content.nomeCurto}</h3><p className="mt-3 text-[15px] leading-[1.6] text-[#cfd2dd]">{content.olha}</p><div className="mt-5 -rotate-[0.8deg] rounded-[8px] bg-[#fbfaf6] p-[14px_16px] text-[#1c1e21]"><p className="text-[12px]">Exemplo de apontamento</p><p className="mt-2 text-[15px] leading-[1.55]">{content.exemplo}</p></div></article></MobileReveal></section>;
}
