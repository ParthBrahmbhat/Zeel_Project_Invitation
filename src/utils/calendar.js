import { INVITATION_DATA } from '../data/invitationData';

export function buildGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Zeel & Jaykumar — Wedding Reception (સત્કાર સમારંભ)',
    dates: '20270126T133000Z/20270126T170000Z',
    details:
      'શુભ સત્કાર સમારંભ (Chi. Zeel & Chi. Jaykumar Wedding Reception Dinner). Hosted by Late Ishwarlal Bapuji Barot Parivar.',
    location: `${INVITATION_DATA.venue.nameEn}, ${INVITATION_DATA.venue.addressEn}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Zeel Jaykumar Reception//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:zeel-jaykumar-reception-20270126@invitation',
    'DTSTAMP:20261214T120000Z',
    'DTSTART:20270126T133000Z',
    'DTEND:20270126T170000Z',
    'SUMMARY:Zeel & Jaykumar — સત્કાર સમારંભ (Wedding Reception)',
    `LOCATION:${INVITATION_DATA.venue.nameEn}\\, ${INVITATION_DATA.venue.addressEn}`,
    'DESCRIPTION:Wedding Reception Dinner for Chi. Zeel & Chi. Jaykumar. Hosted by Late Ishwarlal Bapuji Barot Parivar (Kakana Tarapur).',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Zeel-Jaykumar-Reception.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
