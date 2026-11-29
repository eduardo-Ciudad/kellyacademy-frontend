import { AlertTriangle, Info } from 'lucide-react';
import { RepertoriosDoTemaLista } from '@/components/redacao/RepertoriosDoTemaLista';
import { useRepertoriosDoTema } from '@/hooks/useRepertorios';
import type { Tema } from '@/types/api';

const competencias = [
  { codigo: 'C1', nome: 'Norma culta', classe: 'bg-c1-bg text-c1' },
  { codigo: 'C2', nome: 'Tema e repertório', classe: 'bg-c2-bg text-c2' },
  { codigo: 'C3', nome: 'Argumentos', classe: 'bg-c3-bg text-c3' },
  { codigo: 'C4', nome: 'Coesão', classe: 'bg-c4-bg text-c4' },
  { codigo: 'C5', nome: 'Intervenção', classe: 'bg-c5-bg text-c5' },
] as const;

export function TemaInfo({ tema }: { tema: Tema }) {
  return (
    <div className="flex flex-col gap-4">
      <section className="bg-surface rounded-card flex flex-col gap-2 px-[22px] py-4">
        <span className="text-text-3 text-xs font-semibold">Proposta</span>
        <p className="text-text-body text-[15px] leading-[1.6]">
          Redija um texto dissertativo-argumentativo sobre o tema{' '}
          <strong className="text-text">“{tema.titulo}”</strong>, apresentando
          proposta de intervenção que respeite os direitos humanos.
        </p>
        {tema.textosMotivadores && (
          <div className="bg-surface-2 text-text-3 rounded-[10px] px-3 py-2.5 text-[13px] leading-5">
            <Info className="mr-2 inline" size={15} aria-hidden="true" />
            {tema.textosMotivadores}
          </div>
        )}
      </section>

      <RepertoriosDoTema tema={tema} />

      <section className="bg-surface rounded-card px-[22px] py-5">
        <h2 className="text-text text-[15px] font-normal">
          O que a IA vai avaliar
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {competencias.map((competencia) => (
            <span
              key={competencia.codigo}
              className={`rounded-pill px-2.5 py-1 text-xs font-semibold ${competencia.classe}`}
            >
              {competencia.codigo} {competencia.nome}
            </span>
          ))}
        </div>
      </section>

      <div className="bg-warning-bg flex gap-2.5 rounded-[16px] px-4 py-3.5 text-[13px] leading-[1.5] text-[#E8D9B0]">
        <AlertTriangle
          className="text-warning mt-0.5 shrink-0"
          size={16}
          aria-hidden="true"
        />
        Textos com menos de 80 palavras são anulados, como no ENEM.
      </div>
    </div>
  );
}

export function RepertoriosDoTema({ tema }: { tema: Tema }) {
  const query = useRepertoriosDoTema(tema.id);
  const estado = query.isLoading
    ? 'carregando'
    : query.isError
      ? 'erro'
      : 'ok';

  return (
    <RepertoriosDoTemaLista
      estado={estado}
      dados={query.data}
      temaTitulo={tema.titulo}
      temaPersonalizado={tema.origem === 'PERSONALIZADO'}
      onTentarDeNovo={() => void query.refetch()}
    />
  );
}
