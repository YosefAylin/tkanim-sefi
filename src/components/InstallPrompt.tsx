import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
}

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('install-dismissed') === '1';
  });

  useEffect(() => {
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  if (!deferredPrompt || dismissed) return null;

  const install = async () => {
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;

    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const close = () => {
    window.localStorage.setItem('install-dismissed', '1');
    setDismissed(true);
  };

  return (
    <div className="install-prompt" role="dialog" aria-label="התקנת האפליקציה">
      <div>
        <strong>התקן את כלי עזר בקרת איכות</strong>
        <p>גישה מהירה מהמסך הראשי, גם בלי אינטרנט.</p>
      </div>
      <div className="install-actions">
        <button type="button" className="button" onClick={install}>
          התקן
        </button>
        <button
          type="button"
          className="install-close"
          onClick={close}
          aria-label="סגור"
        >
          ×
        </button>
      </div>
    </div>
  );
}
