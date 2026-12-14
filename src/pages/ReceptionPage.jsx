import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Home,
  MapPin,
  Share2,
  Sparkles,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { CornerFlourish } from '../components/Motifs';
import { OrnamentalDivider } from '../components/OrnamentalDivider';
import { INVITATION_DATA } from '../data/invitationData';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

export function ReceptionPage({ lang, onBack, onHome, onOpenRsvp }) {
  const {
    eventTitleGu,
    eventTitleEn,
    bride,
    connectorGu,
    connectorEn,
    groom,
    messageLinesGu,
    messageLinesEn,
    reception,
    venue,
    hosts,
  } = INVITATION_DATA;

  const [statusMessage, setStatusMessage] = useState('');
  const [copiedAddress, setCopiedAddress] = useState(false);

  const showStatus = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3500);
  };

  const handleCopyAddress = async () => {
    const fullAddress = `${venue.nameGu} ${venue.addressGu} (${venue.nameEn}, ${venue.addressEn})`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      showStatus(
        lang === 'gu'
          ? 'સ્થળનું સરનામું કોપી થઈ ગયું છે.'
          : 'Venue address copied to clipboard.',
      );
      setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      showStatus(
        lang === 'gu'
          ? 'સરનામું કોપી થઈ શક્યું નહીં.'
          : 'Unable to copy address automatically.',
      );
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'ઝીલ & જયકુમાર | સત્કાર સમારંભ',
      text: 'ચિ. ઝીલ અને ચિ. જયકુમારના શુભ સત્કાર સમારંભ (તા. ૨૬-૦૧-૨૦૨૭, ગણેશ પાર્ટી પ્લોટ, કલોલ) માં આપનું હાર્દિક સ્વાગત છે.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      showStatus(
        lang === 'gu'
          ? 'આમંત્રણની લિંક કોપી થઈ ગઈ છે!'
          : 'Invitation link copied to clipboard!',
      );
    } catch {
      showStatus(
        lang === 'gu'
          ? 'કૃપા કરીને બ્રાઉઝરમાંથી લિંક શેર કરો.'
          : 'Please copy the URL from your browser address bar.',
      );
    }
  };

  return (
    <motion.section
      key="reception"
      aria-labelledby="reception-heading"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="invitation-card mx-auto w-full max-w-3xl rounded-2xl px-6 py-9 text-center sm:px-10 sm:py-11"
    >
      <CornerFlourish position="tl" />
      <CornerFlourish position="tr" />
      <CornerFlourish position="bl" />
      <CornerFlourish position="br" />

      <span className="inline-block rounded-full border border-gold/60 bg-maroon px-5 py-1.5 font-gujarati-serif text-base font-semibold text-ivory sm:text-lg">
        {lang === 'gu' ? eventTitleGu : eventTitleEn}
      </span>

      <h1 id="reception-heading" className="fluid-title mt-5 font-bold text-navy">
        {lang === 'gu' ? bride.nameGu : bride.nameEn}{' '}
        <span className="text-xl font-semibold text-gold-dark sm:text-2xl">
          {lang === 'gu' ? connectorGu : connectorEn}
        </span>{' '}
        {lang === 'gu' ? groom.nameGu : groom.nameEn}
      </h1>

      <OrnamentalDivider className="my-5" />

      <div className="grid gap-4 text-left sm:grid-cols-2">
        <article className="rounded-xl border border-gold/40 bg-ivory-warm/65 p-4">
          <h2 className="font-gujarati-serif text-base font-bold text-maroon">
            {lang === 'gu' ? `કન્યા પક્ષ • ${bride.nameGu}` : `Bride • ${bride.nameEn}`}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-navy-soft">
            {lang === 'gu' ? bride.originGu : bride.originEn}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-navy">
            {lang === 'gu' ? bride.parentsGu : bride.parentsEn}
          </p>
        </article>

        <article className="rounded-xl border border-gold/40 bg-ivory-warm/65 p-4">
          <h2 className="font-gujarati-serif text-base font-bold text-maroon">
            {lang === 'gu' ? `વર પક્ષ • ${groom.nameGu}` : `Groom • ${groom.nameEn}`}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-navy-soft">
            {lang === 'gu' ? groom.originGu : groom.originEn}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-navy">
            {lang === 'gu' ? groom.parentsGu : groom.parentsEn}
          </p>
        </article>
      </div>

      <div className="mt-6 space-y-1.5 rounded-xl border border-gold/30 bg-ivory px-4 py-4 text-sm leading-relaxed text-navy sm:text-base">
        {(lang === 'gu' ? messageLinesGu : messageLinesEn).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <div className="mt-6 grid gap-4 text-left sm:grid-cols-2">
        <article className="flex flex-col justify-between rounded-xl border border-navy/15 bg-navy p-5 text-ivory">
          <div>
            <h2 className="flex items-center gap-2 font-gujarati-serif text-lg font-semibold text-gold-light">
              <Calendar className="size-5 shrink-0 text-gold" aria-hidden="true" />
              <span>{lang === 'gu' ? reception.titleGu : reception.titleEn}</span>
            </h2>
            <p className="mt-2.5 text-base font-medium text-ivory">
              {lang === 'gu' ? reception.dateGu : reception.dateEn}
            </p>
            <p className="mt-1.5 flex items-start gap-2 text-sm text-ivory/90">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{lang === 'gu' ? reception.timeGu : reception.timeEn}</span>
            </p>
            <p className="mt-2 text-xs text-gold-light">
              {lang === 'gu' ? reception.inviteNoteGu : reception.inviteNoteEn}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-gold/25 pt-3">
            <a
              href={buildGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-gold/50 bg-navy-soft px-3.5 py-1.5 text-xs font-medium text-ivory transition-colors hover:border-gold hover:text-gold-light focus-visible:outline-gold-light"
            >
              <CalendarPlus className="size-3.5 text-gold" aria-hidden="true" />
              <span>{lang === 'gu' ? 'Google કેલેન્ડર' : 'Google Calendar'}</span>
            </a>
            <button
              type="button"
              onClick={downloadIcsFile}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-gold/40 bg-transparent px-3.5 py-1.5 text-xs font-medium text-gold-light transition-colors hover:bg-navy-soft focus-visible:outline-gold-light"
            >
              <Download className="size-3.5" aria-hidden="true" />
              <span>{lang === 'gu' ? '.ICS સાચવો' : 'Save .ICS'}</span>
            </button>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-xl border border-maroon/20 bg-maroon p-5 text-ivory">
          <div>
            <h2 className="flex items-center gap-2 font-gujarati-serif text-lg font-semibold text-gold-light">
              <MapPin className="size-5 shrink-0 text-gold" aria-hidden="true" />
              <span>{lang === 'gu' ? venue.titleGu : venue.titleEn}</span>
            </h2>
            <p className="mt-2.5 text-base font-medium text-ivory">
              {lang === 'gu' ? venue.nameGu : venue.nameEn}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ivory/90">
              {lang === 'gu' ? venue.addressGu : venue.addressEn}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-gold/25 pt-3">
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-gold/60 bg-maroon-soft px-3.5 py-1.5 text-xs font-medium text-ivory transition-colors hover:border-gold hover:text-gold-light focus-visible:outline-gold-light"
            >
              <ExternalLink className="size-3.5 text-gold" aria-hidden="true" />
              <span>{lang === 'gu' ? 'Google Maps જુઓ' : 'Open Maps'}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-gold/40 bg-transparent px-3.5 py-1.5 text-xs font-medium text-gold-light transition-colors hover:bg-maroon-soft focus-visible:outline-gold-light"
            >
              {copiedAddress ? (
                <Check className="size-3.5" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
              <span>
                {lang === 'gu'
                  ? copiedAddress
                    ? 'કોપી થયું'
                    : 'સરનામું કોપી'
                  : copiedAddress
                    ? 'Copied'
                    : 'Copy Address'}
              </span>
            </button>
          </div>
        </article>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onOpenRsvp}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold bg-maroon px-6 py-2.5 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-maroon-soft"
        >
          <Sparkles className="size-4 text-gold-light" aria-hidden="true" />
          <span>
            {lang === 'gu' ? 'ઉપસ્થિતિ નોંધાવો (RSVP)' : 'Confirm RSVP & Blessings'}
          </span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-navy/30 bg-ivory-warm px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-maroon hover:text-maroon"
        >
          <Share2 className="size-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'આમંત્રણ શેર કરો' : 'Share Invitation'}</span>
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="mt-3 min-h-5 text-xs font-medium text-maroon"
      >
        {statusMessage}
      </p>

      <div className="mt-3 flex flex-col items-center justify-center gap-1 text-sm text-navy">
        <p className="inline-flex items-center gap-1.5 font-semibold text-maroon">
          <Users className="size-4" aria-hidden="true" />
          <span>{lang === 'gu' ? hosts.labelGu : hosts.labelEn}</span>
        </p>
        <p className="font-gujarati-serif font-semibold">
          {lang === 'gu'
            ? `${hosts.familyGu} ${hosts.placeGu}`
            : `${hosts.familyEn} ${hosts.placeEn}`}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-navy/25 bg-ivory px-5 py-2 text-sm font-medium text-navy transition-colors hover:border-maroon hover:text-maroon"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'શ્રી ગણેશ' : 'Invocation'}</span>
        </button>

        <button
          type="button"
          onClick={onHome}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold bg-navy px-5 py-2 text-sm font-medium text-ivory transition-colors hover:bg-navy-soft"
        >
          <Home className="size-4 text-gold-light" aria-hidden="true" />
          <span>{lang === 'gu' ? 'પ્રારંભ પૃષ્ઠ' : 'Home'}</span>
        </button>
      </div>
    </motion.section>
  );
}
