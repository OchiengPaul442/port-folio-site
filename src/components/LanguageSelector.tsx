'use client';

import { Check, Globe } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Language {
  code: string;
  name: string;
  englishName: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', englishName: 'English' },
  { code: 'fr', name: 'Français', englishName: 'French' },
  { code: 'sw', name: 'Kiswahili', englishName: 'Swahili' },
  { code: 'es', name: 'Español', englishName: 'Spanish' },
  { code: 'ja', name: '日本語', englishName: 'Japanese' },
  { code: 'zh-CN', name: '中文', englishName: 'Chinese' },
];

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement: new (options: Record<string, unknown>, container: string | HTMLElement) => void;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

const LANGUAGE_KEY = 'preferred-language';
const SCRIPT_ID = 'google-translate-script';

function getStoredLanguage() {
  const saved = localStorage.getItem(LANGUAGE_KEY);
  return languages.find((lang) => lang.code === saved) ?? languages[0];
}

function clearTranslationCookies() {
  // Google can leave both a host cookie and a parent-domain cookie on www.
  const expired = 'googtrans=; Max-Age=0; Path=/';
  document.cookie = expired;
  const host = window.location.hostname;
  if (host.startsWith('www.')) {
    document.cookie = `${expired}; Domain=${host.slice(4)}`;
  }
}

export function LanguageSelector() {
  const [current, setCurrent] = useState(getStoredLanguage);
  const [failed, setFailed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  useEffect(() => {
    const widget = widgetRef.current;
    clearTranslationCookies();
    if (!widget || current.code === 'en') return;

    // The script, the select and its language options can all arrive separately.
    // Each selection owns one observer, cancelled as soon as the choice changes.
    const observer = new MutationObserver(applySelection);
    const timeout = window.setTimeout(fail, 15000);
    let script = document.querySelector<HTMLScriptElement>(`#${SCRIPT_ID}`);

    function stopWaiting() {
      observer.disconnect();
      window.clearTimeout(timeout);
    }

    function fail() {
      stopWaiting();
      if (!window.google?.translate?.TranslateElement) script?.remove();
      setFailed(true);
      setCurrent(languages[0]);
      localStorage.removeItem(LANGUAGE_KEY);
    }

    function applySelection() {
      const select = widget?.querySelector<HTMLSelectElement>('.goog-te-combo');
      if (!select || !Array.from(select.options).some((option) => option.value === current.code)) {
        return;
      }
      stopWaiting();
      if (select.value !== current.code) {
        select.value = current.code;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    function initialize() {
      const Translate = window.google?.translate?.TranslateElement;
      if (!Translate || !widget) return;
      if (!initialized.current) {
        try {
          new Translate({
            pageLanguage: 'en',
            includedLanguages: languages.map((lang) => lang.code).join(','),
            autoDisplay: false,
          }, widget);
          initialized.current = true;
        } catch {
          fail();
          return;
        }
      }
      observer.observe(widget, { childList: true, subtree: true });
      applySelection();
    }

    if (window.google?.translate?.TranslateElement) {
      initialize();
    } else {
      window.googleTranslateElementInit = initialize;
      if (!script) {
        script = document.createElement('script');
        script.id = SCRIPT_ID;
        script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener('error', fail);
    }

    return () => {
      stopWaiting();
      script?.removeEventListener('error', fail);
      delete window.googleTranslateElementInit;
    };
  }, [current]);

  function handleLanguageChange(lang: Language) {
    setIsOpen(false);
    triggerRef.current?.focus();
    if (lang.code === current.code) return;

    setFailed(false);
    localStorage.setItem(LANGUAGE_KEY, lang.code);
    if (lang.code === 'en') {
      // A fresh document restores the original text nodes replaced by Google.
      clearTranslationCookies();
      window.location.reload();
      return;
    }
    setCurrent(lang);
  }

  return (
    <>
      <div ref={widgetRef} className="sr-only" inert />

      <div
        ref={containerRef}
        className="language-selector-root notranslate relative"
        data-notranslate="true"
        translate="no"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && isOpen) {
            setIsOpen(false);
            triggerRef.current?.focus();
          }
        }}
      >
        <button
          type="button"
          ref={triggerRef}
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-9 min-w-9 items-center justify-center gap-2 rounded-md px-2 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]"
          aria-expanded={isOpen}
          aria-label={`Language: ${current.englishName}`}
        >
          <Globe className="h-[18px] w-[18px]" aria-hidden="true" />
          <span className="hidden lg:inline">{current.englishName}</span>
        </button>

        {failed && !isOpen && (
          <p role="status" className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 text-sm">
            Translation unavailable. Choose a language to retry.
          </p>
        )}

        {isOpen && (
          <div
            role="group"
            aria-label="Select language"
            className="absolute right-0 top-full mt-2 max-h-[calc(100dvh-5rem)] min-w-44 overflow-y-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-1 shadow-lg"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                aria-pressed={current.code === lang.code}
                onClick={() => handleLanguageChange(lang)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)] aria-pressed:text-[var(--color-accent)]"
              >
                <span lang={lang.code}>{lang.name}</span>
                {current.code === lang.code && <Check className="ml-auto h-4 w-4" aria-hidden="true" />}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
