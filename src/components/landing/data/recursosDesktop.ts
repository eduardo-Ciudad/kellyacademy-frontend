import { LIMITES_TRANSCRICAO } from './recursosMobile';

export type RecursoDesktop = {
  id: 'foto' | 'temas' | 'julia' | 'evolucao';
  number: string;
  title: string;
  pro: boolean;
  description: string;
  linkLabel: string;
  href: '/criar-conta' | '#planos';
};

export const RECURSOS_DESKTOP: readonly RecursoDesktop[] = [
  {
    id: 'foto',
    number: '01',
    title: 'Foto da redação',
    pro: false,
    description: `Escreveu à mão? Tire uma foto e a Kelly transcreve. Você revisa antes de corrigir. ${LIMITES_TRANSCRICAO.gratis} no Grátis, ${LIMITES_TRANSCRICAO.pro} no Pro.`,
    linkLabel: 'Corrigir uma redação feita à mão →',
    href: '/criar-conta',
  },
  {
    id: 'temas',
    number: '02',
    title: 'Possíveis temas',
    pro: true,
    description:
      'Uma lista pesquisada de temas prováveis para o próximo ENEM, com mini-análise e sugestão de argumentos.',
    linkLabel: 'Ver o que o Pro inclui →',
    href: '#planos',
  },
  {
    id: 'julia',
    number: '03',
    title: 'Júlia, sua assistente',
    pro: true,
    description:
      'Explica, em linguagem simples, por que uma competência perdeu pontos.',
    linkLabel: 'Conhecer a Júlia no Pro →',
    href: '#planos',
  },
  {
    id: 'evolucao',
    number: '04',
    title: 'Evolução visível',
    pro: false,
    description: 'Sua nota e cada competência ao longo das redações.',
    linkLabel: 'Começar meu histórico →',
    href: '/criar-conta',
  },
] as const;
