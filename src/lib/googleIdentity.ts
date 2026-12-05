const GOOGLE_IDENTITY_SCRIPT = 'https://accounts.google.com/gsi/client';

export type GoogleCredentialResponse = { credential: string };

export type GoogleIdentity = {
  accounts: {
    id: {
      initialize: (options: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
        ux_mode: 'popup';
        context: 'signin' | 'signup';
        auto_select: false;
        cancel_on_tap_outside: true;
      }) => void;
      renderButton: (
        parent: HTMLElement,
        options: {
          theme: 'outline' | 'filled_blue' | 'filled_black';
          size: 'large';
          shape: 'pill';
          text: 'continue_with';
          logo_alignment: 'left';
          locale: 'pt-BR';
          width: number;
        },
      ) => void;
      prompt?: () => void;
    };
  };
};

declare global {
  interface Window {
    google?: GoogleIdentity;
  }
}

let scriptPromise: Promise<GoogleIdentity> | undefined;

export function loadGoogleIdentity(): Promise<GoogleIdentity> {
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<GoogleIdentity>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${GOOGLE_IDENTITY_SCRIPT}"]`,
    );
    const script = existing ?? document.createElement('script');

    const finish = () => {
      if (window.google) resolve(window.google);
      else reject(new Error('Google Identity Services não está disponível.'));
    };

    if (existing) {
      if (window.google) finish();
      else {
        script.addEventListener('load', finish, { once: true });
        script.addEventListener(
          'error',
          () => reject(new Error('Não foi possível carregar o Google.')),
          { once: true },
        );
      }
      return;
    }

    script.src = GOOGLE_IDENTITY_SCRIPT;
    script.async = true;
    script.defer = true;
    script.addEventListener('load', finish, { once: true });
    script.addEventListener(
      'error',
      () => reject(new Error('Não foi possível carregar o Google.')),
      { once: true },
    );
    document.head.appendChild(script);
  });

  return scriptPromise;
}
