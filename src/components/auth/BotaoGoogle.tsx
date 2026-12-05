import { useEffect, useRef, useState } from 'react';
import { loadGoogleIdentity } from '@/lib/googleIdentity';

type BotaoGoogleProps = {
  context: 'signin' | 'signup';
  onCredential: (credential: string) => void;
  loading?: boolean;
  onLoadError?: () => void;
};

export function BotaoGoogle({
  context,
  onCredential,
  loading = false,
  onLoadError,
}: BotaoGoogleProps) {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();
  const containerRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef(onCredential);
  const [width, setWidth] = useState(400);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  callbackRef.current = onCredential;

  useEffect(() => {
    if (!clientId || !containerRef.current) return;
    const container = containerRef.current;
    const updateWidth = () => {
      const measuredWidth = container.clientWidth;
      setWidth(measuredWidth > 0 ? Math.min(measuredWidth, 400) : 400);
    };
    updateWidth();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);
    return () => observer.disconnect();
  }, [clientId]);

  useEffect(() => {
    if (!clientId || !containerRef.current || loading) return;
    let cancelled = false;
    void loadGoogleIdentity()
      .then((google) => {
        if (cancelled || !containerRef.current) return;
        google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => callbackRef.current(response.credential),
          ux_mode: 'popup',
          context,
          auto_select: false,
          cancel_on_tap_outside: true,
        });
        containerRef.current.replaceChildren();
        google.accounts.id.renderButton(containerRef.current, {
          theme: 'filled_black',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          logo_alignment: 'left',
          locale: 'pt-BR',
          width,
        });
        setReady(true);
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
          onLoadError?.();
        }
      });
    return () => {
      cancelled = true;
    };
  }, [clientId, context, loading, onLoadError, width]);

  if (!clientId || failed) return null;
  return (
    <div
      ref={containerRef}
      aria-busy={!ready || loading}
      className="min-h-11 w-full"
    >
      {loading ? (
        <div className="text-text-2 flex h-11 items-center justify-center text-sm font-semibold">
          Entrando com Google…
        </div>
      ) : null}
    </div>
  );
}

export function DivisorGoogle() {
  return (
    <div className="text-text-3 flex items-center gap-3 text-[13px]">
      <span className="border-border-subtle h-px flex-1 border-t" />
      <span>ou</span>
      <span className="border-border-subtle h-px flex-1 border-t" />
    </div>
  );
}
