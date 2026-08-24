export const VENUE = {
  name: 'Durwankur Sanskrutik Bhavan',
  shortName: 'Durwankur Bhavan',
  tagline: 'Multipurpose Hall',
  phoneDisplay: '+91 7875881142',
  phoneHref: 'tel:+917875881142',
  whatsappNumber: '917875881142',
  whatsappMessage:
    'Hi, I want to inquire about booking Durwankur Bhavan for an event.',
  addressLine: 'M693+9H5, Shivganga Colony, Kolhapur, Maharashtra 416011',
  mapsPlaceUrl:
    'https://www.google.com/maps/search/?api=1&query=Durwankur+Sanskrutik+Bhavan+Shivganga+Colony+Kolhapur',
  mapsReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Durwankur+Sanskrutik+Bhavan+Shivganga+Colony+Kolhapur',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Shivganga+Colony,+Kolhapur,+Maharashtra+416011&output=embed',
} as const

export function whatsappLink(message: string = VENUE.whatsappMessage) {
  return `https://wa.me/${VENUE.whatsappNumber}?text=${encodeURIComponent(message)}`
}
