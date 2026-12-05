import { competenciaStyles } from './redacaoScroll';

export type Competencia = 'C1' | 'C2' | 'C3' | 'C4' | 'C5';
export type Marca = 1 | 2;

export type Apontamento = {
  marca: Marca;
  competencia: Competencia;
  trecho: string;
  erro: string;
  pontosPerdidos: number;
  comoMelhorar: string;
};

export type Parte = {
  id: string;
  rotulo: string;
  inclinacao: number;
  segmentos: Array<{ texto: string; competencia?: Competencia; marca?: Marca }>;
  apontamentos: [Apontamento, Apontamento];
};

export const competenciaNomes: Record<Competencia, string> = {
  C1: 'Norma escrita',
  C2: 'Tema e repertório',
  C3: 'Argumentação',
  C4: 'Coesão',
  C5: 'Proposta de intervenção',
};

export { competenciaStyles };

export const partes: Parte[] = [
  {
    id: 'introducao',
    rotulo: 'Introdução',
    inclinacao: -1.2,
    segmentos: [
      { texto: 'Na ' },
      { texto: 'Constituição Federal de 1988', competencia: 'C2', marca: 2 },
      { texto: ', a cultura é direito de todos. Entretanto, as salas de exibição ' },
      { texto: 'se concentra', competencia: 'C1', marca: 1 },
      { texto: ' nas capitais e nos bairros mais ricos.' },
    ],
    apontamentos: [
      {
        marca: 1,
        competencia: 'C1',
        trecho: 'as salas de exibição se concentra',
        erro: 'Desvio de concordância verbal',
        pontosPerdidos: 20,
        comoMelhorar: 'O verbo concorda com “salas”: “se concentram”.',
      },
      {
        marca: 2,
        competencia: 'C2',
        trecho: 'Constituição Federal de 1988',
        erro: 'Nenhum: repertório legitimado e pertinente',
        pontosPerdidos: 0,
        comoMelhorar: 'Retome a Constituição no desenvolvimento para torná-la produtiva.',
      },
    ],
  },
  {
    id: 'desenvolvimento-1',
    rotulo: 'Desenv. 1',
    inclinacao: 0.8,
    segmentos: [
      { texto: 'Em primeiro lugar, ' },
      {
        texto: 'o preço do ingresso pesa no orçamento das famílias de baixa renda',
        competencia: 'C3',
        marca: 1,
      },
      { texto: '. ' },
      { texto: 'Assim,', competencia: 'C4', marca: 2 },
      { texto: ' o cinema vira consumo de quem pode pagar.' },
    ],
    apontamentos: [
      {
        marca: 1,
        competencia: 'C3',
        trecho: 'o preço do ingresso pesa no orçamento das famílias de baixa renda',
        erro: 'Nenhum: causa e consequência claras',
        pontosPerdidos: 0,
        comoMelhorar: 'Mantenha esse modelo nos outros parágrafos.',
      },
      {
        marca: 2,
        competencia: 'C4',
        trecho: 'Assim,',
        erro: 'Nenhum: o conectivo retoma a ideia anterior',
        pontosPerdidos: 0,
        comoMelhorar: 'Varie os conectivos para não repetir “Assim”.',
      },
    ],
  },
  {
    id: 'desenvolvimento-2',
    rotulo: 'Desenv. 2',
    inclinacao: -1.2,
    segmentos: [
      { texto: 'Além disso, existem outros motivos também.', competencia: 'C3', marca: 1 },
      { texto: ' A falta de salas no interior e nas periferias é um problema. ' },
      { texto: 'Assim, o problema persiste.', competencia: 'C4', marca: 2 },
    ],
    apontamentos: [
      {
        marca: 1,
        competencia: 'C3',
        trecho: 'Além disso, existem outros motivos também.',
        erro: 'Argumento anunciado e não desenvolvido',
        pontosPerdidos: 40,
        comoMelhorar: 'Diga qual é o motivo e sustente com causa, exemplo ou dado (por exemplo, a concentração de salas nas capitais).',
      },
      {
        marca: 2,
        competencia: 'C4',
        trecho: 'Assim, o problema persiste.',
        erro: 'Conectivo sem retomada do argumento',
        pontosPerdidos: 20,
        comoMelhorar: 'Retome a ideia anterior antes de concluir: “Com salas concentradas nas capitais, …”.',
      },
    ],
  },
  {
    id: 'conclusao',
    rotulo: 'Conclusão',
    inclinacao: 0.8,
    segmentos: [
      { texto: 'Portanto, ' },
      { texto: 'o governo deve fazer algo para mudar isso', competencia: 'C5', marca: 1 },
      { texto: ', ' },
      { texto: 'para que todos tenham acesso à cultura', competencia: 'C5', marca: 2 },
      { texto: '.' },
    ],
    apontamentos: [
      {
        marca: 1,
        competencia: 'C5',
        trecho: 'o governo deve fazer algo para mudar isso',
        erro: 'Proposta incompleta: agente vago, sem ação concreta, meio e detalhamento',
        pontosPerdidos: 40,
        comoMelhorar: 'Diga quem age (ex.: o Ministério da Cultura), o que faz, por qual meio e detalhe um elemento.',
      },
      {
        marca: 2,
        competencia: 'C5',
        trecho: 'para que todos tenham acesso à cultura',
        erro: 'Nenhum: a finalidade está clara',
        pontosPerdidos: 0,
        comoMelhorar: 'Mantenha a finalidade ligada à ação proposta.',
      },
    ],
  },
];

export function notaEstimada(partesDaRedacao: Parte[]): number {
  return 1000 - partesDaRedacao.reduce(
    (total, parte) => total + parte.apontamentos.reduce((sum, apontamento) => sum + apontamento.pontosPerdidos, 0),
    0,
  );
}

export function perdasPorCompetencia(partesDaRedacao: Parte[]): Record<Competencia, number> {
  const perdas: Record<Competencia, number> = { C1: 0, C2: 0, C3: 0, C4: 0, C5: 0 };
  partesDaRedacao.forEach((parte) => {
    parte.apontamentos.forEach((apontamento) => {
      perdas[apontamento.competencia] += apontamento.pontosPerdidos;
    });
  });
  return perdas;
}
