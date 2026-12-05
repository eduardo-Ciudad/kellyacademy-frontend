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
  const buttonRef = useRef<HTMLDivElement>(null);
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
    if (!clientId || !buttonRef.current || loading) return;
    let cancelled = false;
    void loadGoogleIdentity()
      .then((google) => {
        if (cancelled || !buttonRef.current) return;
        google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => callbackRef.current(response.credential),
          ux_mode: 'popup',
          context,
          auto_select: false,
          cancel_on_tap_outside: true,
        });
        buttonRef.current.replaceChildren();
        google.accounts.id.renderButton(buttonRef.current, {
          theme: 'outline',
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
      className="flex h-11 min-h-11 w-full justify-center"
    >
      <div
        ref={buttonRef}
        className={loading ? 'hidden' : 'h-11 w-full max-w-[400px]'}
        style={{ width: `${width}px`, maxWidth: '100%' }}
      />
      {loading && (
        <div
          className="rounded-pill flex h-11 w-full max-w-[400px] items-center justify-center border border-[#dadce0] bg-white text-sm font-semibold text-[#1f1f1f]"
          style={{ width: `${width}px`, maxWidth: '100%' }}
        >
          Entrando com Google…
        </div>
      )}
    </div>
  );
}

export function DivisorGoogle() {
  return (
    <div className="text-text-3 my-6 flex w-full items-center gap-3 text-[13px]">
      <span className="border-border-subtle h-px flex-1 border-t" />
      <span>ou</span>
      <span className="border-border-subtle h-px flex-1 border-t" />
    </div>
  );
}
