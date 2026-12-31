'use client';

import { useEffect, useRef, useState } from 'react';

const CONSENT_KEY = 'privacy-analytics-consent';

function publishConsent(value: 'granted' | 'denied') {
  window.localStorage.setItem(CONSENT_KEY, value);
  window.dispatchEvent(new CustomEvent('privacy-consent-changed'));
}

export function ConsentBanner() {
  const [visible, setVisible] = useState(() => !window.localStorage.getItem(CONSENT_KEY));
  const [feedback, setFeedback] = useState('');
  const closeTimer = useRef<number | null>(null);
  const rejectButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function openSettings() {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
      openerRef.current = document.activeElement as HTMLElement | null;
      setFeedback('');
      setVisible(true);
      rejectButtonRef.current?.focus();
    }

    window.addEventListener('open-privacy-settings', openSettings);
    return () => {
      window.removeEventListener('open-privacy-settings', openSettings);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (visible && !feedback && openerRef.current) rejectButtonRef.current?.focus();
  }, [visible, feedback]);

  if (!visible) return null;

  function choose(value: 'granted' | 'denied') {
    publishConsent(value);
    setFeedback(value === 'granted' ? 'Analytics enabled.' : 'Optional analytics are off.');
    openerRef.current?.focus();
    openerRef.current = null;
    closeTimer.current = window.setTimeout(() => setVisible(false), 1200);
  }

  return (
    <aside
      aria-label="Privacy preferences"
      className="consent-panel fixed inset-x-3 bottom-4 z-[60] mx-auto w-fit max-w-[calc(100%-1.5rem)] rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 shadow-lg sm:px-5"
    >
      <p role="status" className="text-sm">{feedback}</p>
      {!feedback && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="max-w-xs text-sm leading-5">
            May I use Google Analytics to count visits?{' '}
            <a href="/privacy" className="whitespace-nowrap text-[var(--color-text-secondary)] underline underline-offset-2">
              Privacy policy
            </a>
          </p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              ref={rejectButtonRef}
              type="button"
              onClick={() => choose('denied')}
              className="min-h-10 flex-1 whitespace-nowrap rounded-md border border-[var(--color-border)] px-3 text-sm font-medium hover:border-[var(--color-text-tertiary)]"
            >
              Reject analytics
            </button>
            <button
              type="button"
              onClick={() => choose('granted')}
              className="min-h-10 flex-1 whitespace-nowrap rounded-md border border-[var(--color-border)] px-3 text-sm font-medium hover:border-[var(--color-text-tertiary)]"
            >
              Accept analytics
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
