import { useEffect, useState } from 'react';
import { INVITATION_DATA } from '../data/invitationData';

const GUJARATI_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

function toGujaratiDigits(value) {
  return String(value)
    .padStart(2, '0')
    .replace(/\d/g, (d) => GUJARATI_DIGITS[Number(d)]);
}

function getTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({ lang }) {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeLeft(INVITATION_DATA.eventIsoStart),
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft(INVITATION_DATA.eventIsoStart));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (timeLeft.finished) {
    return (
      <p className="mt-4 rounded-xl border border-gold/50 bg-ivory-warm px-4 py-2 text-sm font-semibold text-maroon">
        {lang === 'gu'
          ? 'આજે શુભ સત્કાર સમારંભ છે — આપનું હાર્દિક સ્વાગત છે!'
          : 'Today is the auspicious celebration — warmly welcoming you!'}
      </p>
    );
  }

  const units = [
    {
      value: timeLeft.days,
      label: lang === 'gu' ? 'દિવસ' : 'Days',
    },
    {
      value: timeLeft.hours,
      label: lang === 'gu' ? 'કલાક' : 'Hours',
    },
    {
      value: timeLeft.minutes,
      label: lang === 'gu' ? 'મિનિટ' : 'Mins',
    },
    {
      value: timeLeft.seconds,
      label: lang === 'gu' ? 'સેકન્ડ' : 'Secs',
    },
  ];

  return (
    <div
      className="mx-auto mt-5 grid max-w-md grid-cols-4 gap-2 sm:gap-3"
      aria-label={
        lang === 'gu'
          ? 'સત્કાર સમારંભ માટે બાકી સમય'
          : 'Countdown to the reception'
      }
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="rounded-xl border border-gold/45 bg-ivory-warm/90 px-2 py-2.5 shadow-xs"
        >
          <p className="font-gujarati-serif text-xl font-bold tabular-nums text-navy sm:text-2xl">
            {lang === 'gu'
              ? toGujaratiDigits(unit.value)
              : String(unit.value).padStart(2, '0')}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-maroon sm:text-xs">
            {unit.label}
          </p>
        </div>
      ))}
    </div>
  );
}
