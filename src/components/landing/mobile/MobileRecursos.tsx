import { Check, FileText } from 'lucide-react';
import { JuliaAvatar } from '@/components/landing/JuliaAvatar';
import { RECURSOS_MOBILE } from '@/components/landing/data/recursosMobile';
import { MobileReveal } from './MobileReveal';

export function MobileRecursos() {
  return (
    <section
      id="recursos"
      className="relative overflow-hidden bg-[#0b0c12] px-6 py-24 max-[359px]:px-5"
    >
      <MobileReveal>
        <h2 className="font-display text-[32px] leading-[1.08] font-light tracking-[-0.035em]">
          Além da correção.
          <br />
          <span className="text-[#8b8fa3]">
            Escreveu à mão? Não precisa digitar.
          </span>
        </h2>
        <div
          aria-hidden="true"
          className="relative mt-8 h-[300px] overflow-hidden"
        >
          <div className="absolute top-4 left-2 h-[250px] w-[180px] -rotate-6 rounded-[4px] bg-[#f3f1ea] p-5 shadow-[0_12px_28px_rgb(0_0_0_/_0.3)]">
            <div className="space-y-5 opacity-70">
              {[92, 76, 96, 68, 88, 56].map((width, index) => (
                <span
                  key={index}
                  className="block h-0.5 rounded-full bg-[#8d929c]"
                  style={{ width: `${width}%` }}
                />
              ))}
            </div>
            <span className="absolute top-0 bottom-0 left-[46%] w-0.5 bg-[#2f5bff] shadow-[0_0_10px_rgb(47_91_255_/_0.7)] motion-safe:animate-[scan-line_3s_ease-in-out_infinite]" />
          </div>
          <div className="absolute top-16 right-0 w-[190px] rounded-[14px] border border-[#2c2f42] bg-[#12131b] p-4 shadow-[0_14px_32px_rgb(0_0_0_/_0.28)]">
            <p className="flex items-center gap-1.5 font-mono text-[12px] text-[#5dd39e]">
              <Check size={12} strokeWidth={2.5} aria-hidden="true" />
              Texto transcrito
            </p>
            <p className="mt-3 text-[13px] leading-[1.55] text-[#e6e8ef]">
              Na Constituição de 1988, a cultura é tratada como direito de
              todos.
            </p>
            <p className="mt-4 text-[12px] text-[#8b8fa3]">
              Revise antes de corrigir
            </p>
          </div>
        </div>
        <h3 className="text-[20px] font-semibold text-[#e6e8ef]">
          {RECURSOS_MOBILE.destaque.titulo}
        </h3>
        <p className="mt-1.5 text-[15px] leading-[1.55] text-[#b4b8c8]">
          {RECURSOS_MOBILE.destaque.texto}
        </p>
        <div className="mt-11 space-y-7">
          {RECURSOS_MOBILE.secundarios.map((recurso, index) => (
            <article
              key={recurso.titulo}
              className="grid grid-cols-[40px_minmax(0,1fr)] gap-3.5"
            >
              <span className="flex size-10 items-center justify-center rounded-[12px] bg-[#1a1f3d] text-[#a9b8ff]">
                {index === 0 ? (
                  <JuliaAvatar size={40} />
                ) : (
                  <FileText size={20} aria-hidden="true" />
                )}
              </span>
              <div>
                <h3 className="text-[17px] leading-tight font-semibold text-[#e6e8ef]">
                  {recurso.titulo}{' '}
                  <span className="font-mono text-[12px] font-normal text-[#a9b8ff]">
                    PRO
                  </span>
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-[#b4b8c8]">
                  {recurso.texto}
                </p>
              </div>
            </article>
          ))}
        </div>
      </MobileReveal>
    </section>
  );
}
