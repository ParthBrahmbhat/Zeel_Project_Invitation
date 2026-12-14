import { motion } from 'framer-motion';
import { ArrowRight, CalendarHeart, Sparkles } from 'lucide-react';
import { CountdownTimer } from '../components/CountdownTimer';
import { CornerFlourish, ToranHeader } from '../components/Motifs';
import { OrnamentalDivider } from '../components/OrnamentalDivider';
import { INVITATION_DATA } from '../data/invitationData';

export function WelcomePage({ lang, onNext, onOpenRsvp }) {
  const {
    invocations,
    eventTitleGu,
    eventTitleEn,
    bride,
    connectorGu,
    connectorEn,
    groom,
    reception,
    hosts,
  } = INVITATION_DATA;

  return (
    <motion.section
      key="welcome"
      aria-labelledby="welcome-heading"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="invitation-card mx-auto w-full max-w-2xl rounded-2xl px-6 py-10 text-center sm:px-10 sm:py-12"
    >
      <CornerFlourish position="tl" />
      <CornerFlourish position="tr" />
      <CornerFlourish position="bl" />
      <CornerFlourish position="br" />

      <ToranHeader />

      <p className="mt-4 font-gujarati-serif text-sm font-semibold tracking-wider text-maroon sm:text-base">
        {lang === 'gu' ? invocations.ganeshGu : invocations.ganeshEn}
      </p>

      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ivory-warm px-4 py-1.5 text-xs font-medium text-navy sm:text-sm">
        <CalendarHeart className="size-4 text-maroon" aria-hidden="true" />
        <span>{lang === 'gu' ? reception.dateGu : reception.dateEn}</span>
      </div>

      <h1 id="welcome-heading" className="fluid-title mt-5 font-bold text-navy">
        {lang === 'gu' ? eventTitleGu : eventTitleEn}
      </h1>
      <p
        lang={lang === 'gu' ? 'en' : 'gu'}
        className="font-serif-en mt-1 text-lg font-semibold tracking-wide text-gold-dark sm:text-xl"
      >
        {lang === 'gu' ? eventTitleEn : eventTitleGu}
      </p>

      <OrnamentalDivider className="my-5" />

      <div className="space-y-2 py-1">
        <p className="font-gujarati-serif text-3xl font-bold text-maroon sm:text-4xl">
          {lang === 'gu' ? bride.nameGu : bride.nameEn}
        </p>
        <p className="text-sm font-semibold tracking-widest text-gold-dark sm:text-base">
          {lang === 'gu' ? connectorGu : connectorEn}
        </p>
        <p className="font-gujarati-serif text-3xl font-bold text-maroon sm:text-4xl">
          {lang === 'gu' ? groom.nameGu : groom.nameEn}
        </p>
      </div>

      <CountdownTimer lang={lang} />

      <OrnamentalDivider className="my-6" />

      <p className="text-sm font-medium text-navy-soft sm:text-base">
        {lang === 'gu'
          ? `${hosts.familyGu} ${hosts.placeGu}`
          : `${hosts.familyEn} ${hosts.placeEn}`}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold bg-navy px-6 py-2.5 text-sm font-medium text-ivory shadow-sm transition-colors hover:bg-navy-soft sm:text-base"
        >
          <span>
            {lang === 'gu' ? 'આમંત્રણ ખોલો' : 'Open Invitation'}
          </span>
          <ArrowRight className="size-4 text-gold-light" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenRsvp}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-maroon/40 bg-ivory-warm px-5 py-2.5 text-sm font-semibold text-maroon transition-colors hover:border-maroon hover:bg-maroon hover:text-ivory sm:text-base"
        >
          <Sparkles className="size-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'RSVP નોંધાવો' : 'RSVP Now'}</span>
        </button>
      </div>
    </motion.section>
  );
}
