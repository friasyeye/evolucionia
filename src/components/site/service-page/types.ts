export type ServiceIntroItem = {
  kind: "lead" | "body";
  text: string;
};

export type ServicePhase = {
  n: string;
  title: string;
  body: string;
  img: string;
};

export type ServiceCard = {
  title: string;
  body: string;
  img: string;
};

export type ServiceFaqItem = {
  q: string;
  a: string;
};

export type ServicePageContent = {
  hero: {
    title: string;
    subtitle: string;
    image: { src: string; alt: string };
  };
  intro: ServiceIntroItem[];
  phases: ServicePhase[];
  postDelivery: {
    title: string;
    subtitle: string;
    cards: ServiceCard[];
  };
  faqs: ServiceFaqItem[];
  cta: {
    ctaTitle: string;
    contextFieldLabel: string;
  };
};
