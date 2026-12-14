import { Languages, Sparkles } from 'lucide-react';
import { PAGES } from '../data/invitationData';
import { AudioToggle } from './AudioToggle';

export function Navbar({ activePage, onNavigate, lang, onToggleLang }) {
  return (
    <header className="sticky top-0 z-20 border-b border-gold/30 bg-navy text-ivory shadow-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('welcome')}
          className="flex min-h-10 items-center gap-2 rounded-md px-1.5 py-1 text-left transition-colors hover:text-gold-light focus-visible:outline-gold-light"
        >
          <Sparkles className="size-4 shrink-0 text-gold" aria-hidden="true" />
          <span className="font-gujarati-serif text-base font-semibold tracking-wide sm:text-lg">
            {lang === 'gu' ? 'ઝીલ & જયકુમાર' : 'Zeel & Jaykumar'}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <nav aria-label="Invitation sections">
            <ul className="flex flex-wrap items-center gap-1 sm:gap-1.5">
              {PAGES.map((page, index) => {
                const isActive = activePage === page.id;
                return (
                  <li key={page.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(page.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
                        isActive
                          ? 'border border-gold bg-maroon text-ivory shadow-xs'
                          : 'border border-transparent text-ivory/85 hover:border-gold/40 hover:bg-navy-soft hover:text-ivory'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-semibold ${
                          isActive ? 'text-gold-light' : 'text-gold'
                        }`}
                      >
                        {index + 1}.
                      </span>
                      <span>{lang === 'gu' ? page.labelGu : page.labelEn}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 border-l border-gold/25 pl-2">
            <AudioToggle lang={lang} />
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={
                lang === 'gu' ? 'Switch language to English' : 'ગુજરાતી ભાષા પસંદ કરો'
              }
              className="inline-flex min-h-10 items-center gap-1 rounded-full border border-gold/40 bg-navy-soft px-3 py-1.5 text-xs font-semibold text-gold-light transition-colors hover:border-gold hover:bg-maroon focus-visible:outline-gold-light"
            >
              <Languages className="size-3.5" aria-hidden="true" />
              <span>{lang === 'gu' ? 'EN' : 'ગુ'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
