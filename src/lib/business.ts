export const BUSINESS = {
  name: "Jatra Path",
  subtitle: "Tourism",
  bengaliName: "যাত্রা পথ",
  email: "jatrapath2006@gmail.com",
  primaryPhone: "+91 9831989251",
  optionalPhone: "+91 9836049251",
  phones: ["+91 9831989251", "+91 9836049251"],
  whatsappNumber: "919831989251",
  defaultWhatsAppMessage:
    "Hello, I would like to know more about Jatra Path travel services.",
  registeredOffice: {
    label: "Registered Office",
    lines: [
      "18, S. N. N. Ganguly Road,",
      "PO – Santragachi, PS – Chatterjeehat,",
      "District – Howrah, West Bengal, PIN – 711104.",
    ],
    full: "18, S. N. N. Ganguly Road, PO – Santragachi, PS – Chatterjeehat, District – Howrah, West Bengal, PIN – 711104",
  },
  officeAddress: {
    label: "Office Address",
    lines: [
      "52/9 Mahesh Pal Lane,",
      "PO – Santragachi, PS – Chatterjeehat,",
      "District – Howrah, West Bengal, PIN – 711104.",
    ],
    full: "52/9 Mahesh Pal Lane, PO – Santragachi, PS – Chatterjeehat, District – Howrah, West Bengal, PIN – 711104",
  },
  mapEmbedUrl:
    "https://maps.google.com/maps?q=18%20S.%20N.%20N.%20Ganguly%20Road%20Santragachi%20Howrah%20West%20Bengal%20711104&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapExternalUrl:
    "https://www.google.com/maps/search/?api=1&query=18+S.+N.+N.+Ganguly+Road+Santragachi+Howrah+West+Bengal+711104",
  logoPath: "/images/jatra-path-logo.jpg",
} as const;

export const BENGALI_PHRASES = {
  welcome: "স্বাগতম",
  letsExplore: "চলো ঘুরে আসি",
  joyfulJourney: "ভ্রমণ হোক আনন্দময়",
  ourResponsibility: "আপনার যাত্রা, আমাদের দায়িত্ব",
  newPaths: "নতুন পথে, নতুন অভিজ্ঞতা",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = message?.trim() || BUSINESS.defaultWhatsAppMessage;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
