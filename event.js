export const event = {
  "@context": "https://schema.org",
  "@type": "SportsEvent",
  url: "https://eskalation.gelungen.es",
  name: "Eskalation",
  description: "In Bewegung war die Treppe bisher nie!",
  subEvent: [
    {
      "@type": "SportsEvent",
      name: "Eskalation Essen",
      url: "https://eskalation-essen.de",
    },
    {
      "@type": "SportsEvent",
      name: "Eskalation Frankfurt",
      url: "https://eskalation-frankfurt.de",
    },
  ],
  organizer: {
    "@type": "Person",
    name: "Stefan Matheis",
    email: "mailto:stefan@gelungen.es",
    telephone: "+49 160 970 48 114",
  },
};

// steht unter dem Namen und im Teilen-Titel, gehört nicht zu schema.org
export const subline = "Rise Against the Machine";
