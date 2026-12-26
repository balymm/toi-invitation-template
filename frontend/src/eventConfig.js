// All event details live in this one file. Edit this and nothing else for content.
//
// Text fields that guests read (venueName, venueCity, venueAddress,
// invitationText, hostsText) are objects with three languages: { kk, ru, tr }.
// Fill in all three. If you do not need a language, copy the text from another one
// instead of leaving it empty, otherwise that language shows nothing.
//
// monthLabel, eventDay and timeLabel are not set by hand. They are computed from
// eventDateISO (see frontend/src/i18n/dateFormat.js) in the right language.
// To change the date, edit eventDateISO only.

export const EVENT = {
  // Name of the person being celebrated. Put the Latin transliteration in `tr`
  // so that Turkish text does not mix Cyrillic and Latin letters.
  personName: {
    kk: "[Name]",
    ru: "[Имя]",
    tr: "[Name]",
  },
  age: 50, // example value, change it to the real age

  // Optional second celebration on the same day (for example, a child's
  // circumcision celebration). Shown smaller under the name and the number on the
  // Hero and Welcome screens. Keep the placeholders or fill them in.
  secondaryEvent: {
    personName: {
      kk: "[Second name]",
      ru: "[Второе имя]",
      tr: "[Second name]",
    },
    label: {
      kk: "[second event label]",
      ru: "[название второго события]",
      tr: "[second event label]",
    },
  },

  // Date and time in ISO format. This is the only source of truth for the countdown,
  // the calendar and every date label, in all languages.
  eventDateISO: "2030-01-01T14:00:00+00:00",

  venueName: {
    kk: "[Venue name]",
    ru: "[Название места]",
    tr: "[Venue name]",
  },
  venueCity: {
    kk: "[City]",
    ru: "[Город]",
    tr: "[City]",
  },
  venueAddress: {
    kk: "[Street, building]",
    ru: "[Улица, дом]",
    tr: "[Street, building]",
  },

  // Link to the map (2GIS, Google Maps, Yandex Maps, ...)
  mapUrl: "https://maps.google.com/",

  invitationText: {
    kk: "Құрметті қонақтар! Сіздерді той иесінің мерейтойына шақырамыз. Бірге бөлісейік!",
    ru: "Дорогие гости! Приглашаем вас разделить с нами радость этого торжества.",
    tr: "Değerli misafirlerimiz! Sizi bu özel günümüzü birlikte kutlamaya davet ediyoruz.",
  },

  hostsText: {
    kk: "Құрметпен, той иелері",
    ru: "С уважением, организаторы торжества",
    tr: "Saygılarımızla, davet sahipleri",
  },

  // Background music. Put your file in /public and set the path here.
  musicSrc: "/music.mp3",

  // Photos for the Hero slideshow. Put files in /public as hero-1.jpg, hero-2.jpg, ...
  // `position` sets the crop focus as "X% Y%" (0% = left/top, 100% = right/bottom).
  heroImages: [
    { src: "/hero-1.jpg", position: "50% 40%" },
  ],
};

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
