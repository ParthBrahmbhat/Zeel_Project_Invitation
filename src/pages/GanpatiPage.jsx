import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { CornerFlourish, GaneshMotif } from '../components/Motifs';
import { OrnamentalDivider } from '../components/OrnamentalDivider';
import { INVITATION_DATA } from '../data/invitationData';

export function GanpatiPage({ lang, onBack, onNext }) {
  const { invocations, blessingGu, blessingEn, salutationGu, salutationEn, hosts } =
    INVITATION_DATA;
  const [guestName, setGuestName] = useState('');

  return (
    <motion.section
      key="ganpati"
      aria-labelledby="ganpati-heading"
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

      <div className="mx-auto flex justify-center text-maroon">
        <GaneshMotif className="size-28 sm:size-32" />
      </div>

      <h1 id="ganpati-heading" className="fluid-title mt-3 font-bold text-maroon">
        {lang === 'gu' ? invocations.ganeshGu : invocations.ganeshEn}
      </h1>
      <p className="mt-2 font-gujarati-serif text-lg font-semibold text-navy sm:text-xl">
        {lang === 'gu' ? invocations.chamundaGu : invocations.chamundaEn}
      </p>

      <OrnamentalDivider className="my-5" />

      <div className="mx-auto max-w-lg rounded-xl border border-gold/45 bg-ivory-warm/75 px-5 py-6 text-left text-navy">
        <div className="flex flex-wrap items-baseline gap-2 border-b border-dotted border-maroon/40 pb-2.5">
          <label
            htmlFor="salutation-guest"
            className="text-sm font-semibold text-maroon sm:text-base"
          >
            {lang === 'gu' ? salutationGu : salutationEn}
          </label>
          <input
            id="salutation-guest"
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder={
              lang === 'gu'
                ? 'આપનું શુભ નામ (વૈકલ્પિક)...'
                : 'Enter guest / family name (optional)...'
            }
            className="min-w-44 flex-1 bg-transparent font-gujarati-serif text-base font-medium text-navy placeholder:text-navy/40 focus:outline-none"
          />
        </div>

        <p className="mt-4 text-center text-base leading-relaxed text-navy sm:text-lg">
          {lang === 'gu' ? blessingGu : blessingEn}
        </p>
      </div>

      <div className="mt-6 space-y-1 text-sm text-navy-soft sm:text-base">
        <p className="font-semibold text-maroon">
          {lang === 'gu' ? hosts.labelGu : hosts.labelEn}
        </p>
        <p className="font-gujarati-serif font-medium text-navy">
          {lang === 'gu' ? hosts.familyGu : hosts.familyEn}
        </p>
        <p className="text-xs sm:text-sm">
          {lang === 'gu' ? hosts.placeGu : hosts.placeEn}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-navy/25 bg-ivory px-5 py-2 text-sm font-medium text-navy transition-colors hover:border-maroon hover:text-maroon"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'પાછળ' : 'Back'}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold bg-maroon px-6 py-2 text-sm font-medium text-ivory shadow-sm transition-colors hover:bg-maroon-soft"
        >
          <span>
            {lang === 'gu' ? 'સત્કાર સમારંભ વિગતો' : 'Reception Details'}
          </span>
          <ArrowRight className="size-4 text-gold-light" aria-hidden="true" />
        </button>
      </div>
    </motion.section>
  );
}
