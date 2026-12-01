import { useAuth } from '@/lib/auth';
import { getStoredName } from '@/lib/session';

export const usuarioQueryKey = ['usuarios', 'me'] as const;

export function nomeDoUsuario(nome: string | null | undefined, email: string) {
  const partes = nome?.trim().split(/\s+/).filter(Boolean) ?? [];
  if (partes.length === 1) return partes[0];
  if (partes.length > 1) return `${partes[0]} ${partes.at(-1)}`;

  const separador = email.indexOf('@');
  const antesDoArroba = separador >= 0 ? email.slice(0, separador) : email;
  return antesDoArroba.trim() || 'Estudante';
}

export function useUsuario() {
  const { session } = useAuth();
  const email = session?.email ?? '';
  const nome = nomeDoUsuario(getStoredName(email), email);
  const iniciais = nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  return { nome, iniciais: iniciais || 'E', email };
}
