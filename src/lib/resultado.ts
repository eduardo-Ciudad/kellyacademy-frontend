export function competenciaParaAbrir<Numero extends number>(
  items: readonly { numero: Numero; nota: number }[],
) {
  if (items.length === 0) return null;

  return items.reduce((lowest, item) =>
    item.nota < lowest.nota ? item : lowest,
  ).numero;
}

export function deveMostrarContextoFoco(
  menorNota: number | null,
  focoGeral: number | null,
) {
  return menorNota !== null && focoGeral !== null && menorNota !== focoGeral;
}

type ResultadoStorage = Pick<Storage, 'getItem' | 'setItem'>;

function notaAnimadaKey(id: string) {
  return `kelly.resultado.nota.${id}`;
}

export function jaAnimouNota(id: string, storage?: ResultadoStorage) {
  try {
    const target = storage ?? sessionStorage;
    return target.getItem(notaAnimadaKey(id)) === 'true';
  } catch {
    return true;
  }
}

export function marcarNotaAnimada(id: string, storage?: ResultadoStorage) {
  try {
    const target = storage ?? sessionStorage;
    target.setItem(notaAnimadaKey(id), 'true');
  } catch {
    // Sem storage, a nota final permanece visível sem animação.
  }
}
