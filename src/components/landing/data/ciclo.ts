export type CicloStep = { numero: string; titulo: string; descricao: string };

export const CICLO_STEPS: readonly CicloStep[] = [
  { numero: '01', titulo: 'Diagnóstico', descricao: 'Envie a redação e descubra seu ponto mais fraco.' },
  { numero: '02', titulo: 'Estudo', descricao: 'Repertório e explicações na competência que mais tira pontos.' },
  { numero: '03', titulo: 'Prática', descricao: 'Temas de edições anteriores e possíveis temas do próximo ENEM.' },
  { numero: '04', titulo: 'Nova avaliação', descricao: 'Escreva de novo e veja cada competência evoluir.' },
] as const;
