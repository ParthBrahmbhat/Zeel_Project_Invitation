import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

const STORAGE_KEY = 'zeel-reception-rsvp-v1';

export function RsvpDialog({ isOpen, onClose, lang }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const guestsHelpId = useId();

  const [savedRsvp, setSavedRsvp] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [name, setName] = useState(savedRsvp?.name || '');
  const [attending, setAttending] = useState(savedRsvp?.attending || 'yes');
  const [guests, setGuests] = useState(savedRsvp?.guests || '2');
  const [blessing, setBlessing] = useState(savedRsvp?.blessing || '');
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setJustSubmitted(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: name.trim(),
      attending,
      guests: attending === 'yes' ? guests : '0',
      blessing: blessing.trim(),
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors cleanly
    }
    setSavedRsvp(payload);
    setJustSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `જય શ્રી ગણેશ! ${name || 'અમે'} (${
      attending === 'yes' ? `${guests} મહેમાનો સાથે` : 'શુભેચ્છાઓ સાથે'
    }) ચિ. ઝીલ & ચિ. જયકુમારના સત્કાર સમારંભ (તા. ૨૬-૦૧-૨૦૨૭) માટે RSVP મોકલીએ છીએ.${
      blessing ? `\nશુભેચ્છા: ${blessing}` : ''
    }`,
  );

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onClose={handleClose}
      className="m-auto w-[min(92dvw,32rem)] rounded-2xl border border-gold/60 bg-ivory p-0 text-navy shadow-2xl"
    >
      <div className="border-b border-gold/30 bg-navy px-5 py-4 text-ivory">
        <div className="flex items-center justify-between gap-3">
          <h1
            id={titleId}
            className="font-gujarati-serif text-lg font-bold text-gold-light sm:text-xl"
          >
            {lang === 'gu'
              ? 'ઉપસ્થિતિ નોંધાવો (RSVP) & શુભેચ્છા'
              : 'RSVP & Warm Blessings'}
          </h1>
          <button
            type="button"
            onClick={handleClose}
            aria-label={lang === 'gu' ? 'બંધ કરો' : 'Close dialog'}
            className="inline-flex size-10 items-center justify-center rounded-full border border-gold/40 text-ivory transition-colors hover:bg-navy-soft focus-visible:outline-gold-light"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {justSubmitted ? (
          <div role="status" aria-live="polite" className="space-y-4 text-center">
            <CheckCircle2
              className="mx-auto size-12 text-maroon"
              aria-hidden="true"
            />
            <p className="font-gujarati-serif text-lg font-bold text-navy">
              {lang === 'gu'
                ? `આભાર, ${savedRsvp?.name}! આપની ઉપસ્થિતિ નોંધાઈ ગઈ છે.`
                : `Thank you, ${savedRsvp?.name}! Your RSVP has been saved.`}
            </p>
            <p className="text-sm text-navy-soft">
              {lang === 'gu'
                ? 'આપ ચાહો તો WhatsApp દ્વારા પરિવારને પણ આ સંદેશ મોકલી શકો છો:'
                : 'You may also send this confirmation to the family on WhatsApp:'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold bg-maroon px-5 py-2 text-sm font-medium text-ivory transition-colors hover:bg-maroon-soft"
              >
                <MessageCircle className="size-4 text-gold-light" aria-hidden="true" />
                <span>
                  {lang === 'gu' ? 'WhatsApp પર મોકલો' : 'Share via WhatsApp'}
                </span>
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex min-h-11 items-center rounded-full border border-navy/25 bg-ivory-warm px-5 py-2 text-sm font-medium text-navy hover:border-maroon"
              >
                {lang === 'gu' ? 'પૂર્ણ' : 'Done'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="rsvp-name"
                className="text-sm font-semibold text-navy"
              >
                {lang === 'gu' ? 'આપનું શુભ નામ *' : 'Your Full Name *'}
              </label>
              <input
                id="rsvp-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  lang === 'gu'
                    ? 'દા.ત. શ્રી રાજેશભાઈ પટેલ પરિવાર'
                    : 'e.g. Rajeshbhai Patel & Family'
                }
                className="min-h-12 rounded-xl border border-navy/30 bg-white px-3.5 py-2.5 text-base text-navy placeholder:text-navy/45"
              />
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-navy">
                {lang === 'gu' ? 'શું આપ પધારશો?' : 'Will you attend?'}
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <label className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border border-gold/50 bg-ivory-warm/60 px-3.5 py-2 text-sm font-medium text-navy">
                  <input
                    type="radio"
                    name="attending"
                    value="yes"
                    checked={attending === 'yes'}
                    onChange={() => setAttending('yes')}
                    className="size-4 accent-maroon"
                  />
                  <span>
                    {lang === 'gu' ? 'હા, અવશ્ય પધારીશું' : 'Yes, Joyfully Attending'}
                  </span>
                </label>

                <label className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border border-gold/50 bg-ivory-warm/60 px-3.5 py-2 text-sm font-medium text-navy">
                  <input
                    type="radio"
                    name="attending"
                    value="blessings"
                    checked={attending === 'blessings'}
                    onChange={() => setAttending('blessings')}
                    className="size-4 accent-maroon"
                  />
                  <span>
                    {lang === 'gu' ? 'હાર્દિક શુભેચ્છાઓ' : 'Sending Warm Blessings'}
                  </span>
                </label>
              </div>
            </fieldset>

            {attending === 'yes' && (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="rsvp-guests"
                  className="text-sm font-semibold text-navy"
                >
                  {lang === 'gu' ? 'મહેમાનોની સંખ્યા' : 'Number of Guests'}
                </label>
                <span id={guestsHelpId} className="text-xs text-navy-soft">
                  {lang === 'gu'
                    ? 'પરિવારના કુલ સભ્યો પસંદ કરો.'
                    : 'Select total attendees including yourself.'}
                </span>
                <select
                  id="rsvp-guests"
                  name="guests"
                  aria-describedby={guestsHelpId}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="min-h-12 rounded-xl border border-navy/30 bg-white px-3.5 py-2 text-base text-navy"
                >
                  {['1', '2', '3', '4', '5', '6+'].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="rsvp-blessing"
                className="text-sm font-semibold text-navy"
              >
                {lang === 'gu'
                  ? 'નવદંપતી માટે શુભેચ્છા સંદેશ (વૈકલ્પિક)'
                  : 'Blessings for Zeel & Jaykumar (Optional)'}
              </label>
              <textarea
                id="rsvp-blessing"
                name="blessing"
                rows={3}
                maxLength={280}
                value={blessing}
                onChange={(e) => setBlessing(e.target.value)}
                placeholder={
                  lang === 'gu'
                    ? 'આપના આશીર્વાદ અને શુભેચ્છાઓ અહીં લખો...'
                    : 'Write your blessings and wishes...'
                }
                className="rounded-xl border border-navy/30 bg-white px-3.5 py-2.5 text-base text-navy placeholder:text-navy/45"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex min-h-11 items-center rounded-full border border-navy/25 bg-ivory-warm px-4 py-2 text-sm font-medium text-navy hover:border-maroon"
              >
                {lang === 'gu' ? 'રદ કરો' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="inline-flex min-h-11 items-center rounded-full border border-gold bg-maroon px-6 py-2 text-sm font-semibold text-ivory shadow-sm transition-colors hover:bg-maroon-soft"
              >
                {lang === 'gu' ? 'નોંધણી સાચવો' : 'Confirm RSVP'}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
