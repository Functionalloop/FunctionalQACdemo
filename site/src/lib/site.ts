// Business facts for QMC. Only what QMC publishes (see Reference/content/qmc-content.md).
const PLACE_ID = 'ChIJxTZTm0u5vzsReGCGp3izO4s';

export const SITE = {
  name: 'QMC Any Car Service',
  phoneDisplay: '083909 05496',
  phoneTel: '+918390905496',
  whatsappNumber: '918390905496',
  addressLines: ['Plot No S-65 B, Phase II', 'Verna Industrial Estate', 'Verna, Goa 403722'],
  hours: 'Mon – Sat · 9 am – 6 pm',
  reviewsCount: 219,
  reviewsUrl: `https://search.google.com/local/reviews?placeid=${PLACE_ID}`,
  writeReviewUrl: `https://search.google.com/local/writereview?placeid=${PLACE_ID}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=QMC%20Any%20Car%20Service%2C%20Verna%2C%20Goa&destination_place_id=${PLACE_ID}`,
  mapEmbedUrl: 'https://maps.google.com/maps?q=15.3779991,73.9310893&z=15&output=embed',
  trackHost: 'qmcglobal.in/track/',
} as const;

export const telHref = `tel:${SITE.phoneTel}`;

export function waHref(text?: string) {
  return `https://wa.me/${SITE.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
