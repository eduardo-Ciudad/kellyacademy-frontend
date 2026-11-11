export function detalheRepertorioAberto(codigo: string | undefined) {
  return Boolean(codigo);
}

export function caminhoListaRepertorio(query: string) {
  return `/repertorio${query ? `?${query}` : ''}`;
}

export function progressoDoSheet(offset: number, altura: number) {
  if (altura <= 0) return 0;
  return Math.min(Math.max(offset / altura, 0), 1);
}
