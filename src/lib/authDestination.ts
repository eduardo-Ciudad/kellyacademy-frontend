import { linkPlanos, type OrigemUpsell } from '@/lib/eventos';

export type AuthFromLocation = {
  pathname: string;
  search?: string;
  hash?: string;
};

export function destinoAposLogin(options: {
  planoProSolicitado: boolean;
  origem: OrigemUpsell;
  from?: AuthFromLocation;
}) {
  if (options.planoProSolicitado) return linkPlanos(options.origem);
  if (options.from)
    return `${options.from.pathname}${options.from.search ?? ''}${options.from.hash ?? ''}`;
  return '/';
}
