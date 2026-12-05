import {
  linhasComparativo,
  type ValorComparativo,
} from '@/components/landing/data/planos';

function limite(valor: ValorComparativo, plano: 'Grátis' | 'Pro') {
  if (typeof valor !== 'string') {
    throw new Error(
      `O limite de transcrição do plano ${plano} precisa ser um texto.`,
    );
  }
  return valor;
}

const linhaTranscricao = linhasComparativo.find(
  ({ nome }) => nome === 'Transcrição de redação por foto',
);

if (!linhaTranscricao) {
  throw new Error(
    'A linha "Transcrição de redação por foto" não existe no comparativo de planos.',
  );
}

export const LIMITES_TRANSCRICAO = {
  gratis: limite(linhaTranscricao.gratis, 'Grátis'),
  pro: limite(linhaTranscricao.pro, 'Pro'),
} as const;

export const RECURSOS_MOBILE = {
  destaque: { titulo: 'Foto da redação', texto: `Tire uma foto da folha e a Kelly transcreve. ${LIMITES_TRANSCRICAO.gratis} no Grátis, ${LIMITES_TRANSCRICAO.pro} no Pro.` },
  secundarios: [
    { titulo: 'Júlia explica cada correção', texto: 'Pergunte por que uma competência perdeu pontos e receba a resposta em linguagem simples.', pro: true },
    { titulo: 'Possíveis temas do próximo ENEM', texto: 'Lista pesquisada de temas prováveis, com mini-análise e sugestão de argumentos.', pro: true },
  ],
} as const;
