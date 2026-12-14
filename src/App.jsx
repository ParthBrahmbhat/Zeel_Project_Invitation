import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { RsvpDialog } from './components/RsvpDialog';
import { GanpatiPage } from './pages/GanpatiPage';
import { ReceptionPage } from './pages/ReceptionPage';
import { WelcomePage } from './pages/WelcomePage';

const PAGE_TITLES = {
  gu: {
    welcome: 'સ્વાગત | ઝીલ & જયકુમાર સત્કાર સમારંભ',
    ganpati: 'શ્રી ગણેશ વંદના | ઝીલ & જયકુમાર સત્કાર સમારંભ',
    reception: 'સત્કાર સમારંભ વિગતો | ઝીલ & જયકુમાર',
  },
  en: {
    welcome: 'Welcome | Zeel & Jaykumar Wedding Reception',
    ganpati: 'Sacred Invocation | Zeel & Jaykumar Wedding Reception',
    reception: 'Reception Details | Zeel & Jaykumar',
  },
};

function App() {
  const [activePage, setActivePage] = useState('welcome');
  const [lang, setLang] = useState('gu');
  const [rsvpOpen, setRsvpOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PAGE_TITLES[lang][activePage];
  }, [activePage, lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col">
        <a
          href="#main-content"
          className="visually-hidden fixed left-3 top-3 z-50 rounded-full bg-maroon px-4 py-2 text-sm font-semibold text-ivory shadow-lg"
        >
          {lang === 'gu' ? 'મુખ્ય સામગ્રી પર જાઓ' : 'Skip to main content'}
        </a>

        <Navbar
          activePage={activePage}
          onNavigate={setActivePage}
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'gu' ? 'en' : 'gu'))}
        />

        <main
          id="main-content"
          className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12"
        >
          <AnimatePresence mode="wait">
            {activePage === 'welcome' && (
              <WelcomePage
                key="welcome"
                lang={lang}
                onNext={() => setActivePage('ganpati')}
                onOpenRsvp={() => setRsvpOpen(true)}
              />
            )}
            {activePage === 'ganpati' && (
              <GanpatiPage
                key="ganpati"
                lang={lang}
                onBack={() => setActivePage('welcome')}
                onNext={() => setActivePage('reception')}
              />
            )}
            {activePage === 'reception' && (
              <ReceptionPage
                key="reception"
                lang={lang}
                onBack={() => setActivePage('ganpati')}
                onHome={() => setActivePage('welcome')}
                onOpenRsvp={() => setRsvpOpen(true)}
              />
            )}
          </AnimatePresence>
        </main>

        <footer className="border-t border-gold/25 bg-ivory-warm/75 px-4 py-4 text-center text-xs text-navy-soft sm:text-sm">
          <p>
            {lang === 'gu'
              ? 'શુભ સત્કાર સમારંભ • ચિ. ઝીલ & ચિ. જયકુમાર • ગણેશ પાર્ટી પ્લોટ, કલોલ'
              : 'Wedding Reception • Chi. Zeel & Chi. Jaykumar • Ganesh Party Plot, Kalol'}
          </p>
        </footer>

        <RsvpDialog
          isOpen={rsvpOpen}
          onClose={() => setRsvpOpen(false)}
          lang={lang}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
