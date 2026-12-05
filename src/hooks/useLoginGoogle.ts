import { useMutation } from '@tanstack/react-query';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import type { LoginResponse } from '@/types/api';

type GooglePayload = { email?: string; name?: string };
type GoogleLoginResult = { response: LoginResponse; payload: GooglePayload };

export function decodePayload(credential: string): GooglePayload {
  const encoded = credential.split('.')[1];
  if (!encoded) return {};
  try {
    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as GooglePayload;
  } catch {
    return {};
  }
}

export function mensagemErroLoginGoogle(error: unknown) {
  if (!(error instanceof ApiError)) return undefined;
  if (error.status === 401)
    return 'Não foi possível entrar com o Google. Tente novamente.';
  return error.detail;
}

export function useLoginGoogle() {
  const { login } = useAuth();
  return useMutation<GoogleLoginResult, unknown, string>({
    mutationFn: async (credential) => ({
      response: await api<LoginResponse>('/auth/google', {
        method: 'POST',
        body: JSON.stringify({ credential }),
      }),
      payload: decodePayload(credential),
    }),
    onSuccess: ({ response, payload }) => {
      login(
        {
          accessToken: response.accessToken,
          expiraEm: response.expiraEm,
          email: payload.email ?? '',
        },
        payload.name,
      );
    },
  });
}
