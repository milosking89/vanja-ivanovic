// =====================================================================
//  PROIZVODI – sve ponude na stranici /product
//  Tekstove, cene i datume menjaš ovde, bez diranja HTML-a.
//  Datumi su u formatu 'GGGG-MM-DD' i važe zaključno sa tim danom.
// =====================================================================

/** Šta se dešava kad posetilac pošalje formu */
export type ProductAction = 'email' | 'cart';

export interface ProductModal {
  icon: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  chips: string[];
  /** Naslov 3. koraka forme */
  step3Title: string;
  step3Label: string;
  step3Placeholder: string;
  submitLabel: string;
}

export interface Gift {
  title: string;
  text: string;
  value?: string;
  /** Poklon važi zaključno sa ovim datumom (prazno = uvek) */
  until?: string;
}

export interface Product {
  id: string;
  show: boolean;
  name: string;
  /** Kratka oznaka u gornjem desnom uglu slike, npr. „Novo” */
  tag?: string;
  /** Zlatna traka u gornjem levom uglu slike, npr. „✨ Limited edition” (kad nema aktivnog poklona) */
  ribbon?: string;
  /** Proizvod je dostupan zaključno sa ovim datumom ('GGGG-MM-DD'); posle toga se sam sakriva */
  availableUntil?: string;
  description: string;
  bullets?: string[];
  features: string[];
  price: string;
  priceNote?: string;
  /** Klasa slike iz product-card CSS-a: 'candle' | 'natal' | 'short' */
  image: 'candle' | 'natal' | 'short';
  buttonLabel: string;
  gift?: Gift;
  action: ProductAction;
  /** Upisuje se u email (productType) */
  emailLabel: string;
  modal: ProductModal;
}

// ---------------------------------------------------------------------
//  PREMIUM ČLANSTVO
// ---------------------------------------------------------------------
export interface PriceTier {
  /** Cena važi zaključno sa ovim datumom */
  until: string;
  price: number;
}

export const PREMIUM = {
  show: true,
  /** Broj preostalih mesta – prikazuje se „Dostupno još X mesta” (0 = ne prikazuje se) */
  spotsLeft: 2,
  tag: 'Godišnje članstvo',
  name: 'Premium Astro članstvo',
  period: 'Od decembra 2026. do decembra 2027.',
  lead: 'Trinaest meseci lične astrološke podrške.',
  currency: '€',
  fullPrice: 910,
  fullPriceNote: '13 konsultacija × 70 €',
  /** Rane cene – redom, od najranije */
  tiers: [
    { until: '2026-11-15', price: 600 },
    { until: '2026-12-15', price: 700 },
  ] as PriceTier[],
  paymentNote: 'Plaćanje je jednokratno za ceo program.',
  benefits: [
    {
      title: '13 individualnih astroloških konsultacija',
      text: 'Jednom mesečno, po 40 minuta, od decembra 2026. do decembra 2027.',
    },
    {
      title: 'Praćenje mesečnih tranzita i važnih datuma',
      text: 'Ljubav, posao, odnosi i važne odluke — svaki razgovor prilagođen je onome što ti je u tom trenutku najvažnije.',
    },
    {
      title: 'Lični mesečni astro podsetnik',
      text: 'Nakon konsultacije dobijaš kratak pisani osvrt sa ključnim temama i datumima kojima možeš da se vratiš tokom meseca.',
    },
    {
      title: 'Prioritet pri izboru termina',
      text: 'Svoj mesečni susret zakazuješ unapred, uz prednost pri odabiru termina.',
    },
  ],
  gifts: [
    {
      title: 'Personalizovana sveća sa kristalima',
      text: 'Izrađena prema tvojoj natalnoj karti, za manifestovanje u oblasti života po tvom izboru.',
      value: '50 €',
    },
    {
      title: 'Solarni horoskop za narednu godinu',
      text: '',
      value: '70 €',
    },
  ] as Gift[],
  giftsHeading: 'Pokloni za kraj 2026. godine',
  buttonLabel: 'Postani član',
  emailLabel: 'Godišnje Premium Astro članstvo',
  modal: {
    icon: '👑',
    eyebrow: 'Prijava za članstvo',
    title: 'Premium Astro članstvo',
    subtitle: 'Unesite podatke o rođenju – javiću vam se sa uputstvom za uplatu i dogovorom prvog termina.',
    chips: ['13 konsultacija', '2 poklona', 'Dec 2026 – Dec 2027'],
    step3Title: 'Kontakt i napomena',
    step3Label: 'Telefon i oblasti koje te najviše zanimaju',
    step3Placeholder: 'Npr. 064 123 4567 – zanima me posao i odnosi',
    submitLabel: '👑 Prijavi se',
  } as ProductModal,
};

// ---------------------------------------------------------------------
//  OSTALI PROIZVODI (kartice ispod premium članstva)
// ---------------------------------------------------------------------
export const PRODUCTS: Product[] = [
  {
    id: 'konsultacija',
    show: true,
    name: 'Astro konsultacija',
    description: 'Lični razgovor o tvojoj natalnoj karti i temama koje su ti trenutno najvažnije.',
    bullets: ['Izrada natalne karte', 'Godišnji horoskop', 'Uporedni horoskop'],
    features: ['⏱ Trajanje 60 minuta', '💻 Online'],
    price: '70 €',
    image: 'natal',
    buttonLabel: 'Zakaži termin',
    gift: {
      title: 'Praznični poklon',
      text: 'Uz konsultaciju zakazanu do kraja decembra 2026. dobijaš personalizovanu sveću sa kristalima, izrađenu prema tvojoj natalnoj karti.',
      value: '50 €',
      until: '2026-12-31',
    },
    action: 'email',
    emailLabel: 'Astro konsultacija (60 min)',
    modal: {
      icon: '🔮',
      eyebrow: 'Zakazivanje termina',
      title: 'Astro konsultacija',
      subtitle: 'Unesite podatke o rođenju – na osnovu njih pripremam vašu natalnu kartu.',
      chips: ['⏱ 60 min', '💻 Online', '💛 70 €'],
      step3Title: 'Termin i napomena',
      step3Label: 'Telefon i predlog termina',
      step3Placeholder: 'Npr. 064 123 4567 – odgovara mi radnim danima posle 17h',
      submitLabel: '✨ Zakaži termin',
    },
  },
  {
    id: 'kratka-konsultacija',
    show: true,
    name: 'Kratka konsultacija',
    tag: 'Novo',
    availableUntil: '2027-01-01',
    description: 'Odgovor na 3 konkretna pitanja – ljubav, posao ili važna odluka.',
    features: ['⏱ Trajanje 30 minuta', '💻 Online', '❓ 3 konkretna pitanja'],
    price: '40 €',
    image: 'short',
    buttonLabel: 'Zakaži kratku konsultaciju',
    action: 'email',
    emailLabel: 'Kratka konsultacija (30 min)',
    modal: {
      icon: '⚡',
      eyebrow: 'Zakazivanje termina',
      title: 'Kratka konsultacija',
      subtitle: 'Unesite podatke o rođenju i 3 pitanja koja vas zanimaju.',
      chips: ['⏱ 30 min', '💻 Online', '💛 40 €'],
      step3Title: 'Vaša pitanja',
      step3Label: 'Tri pitanja i telefon',
      step3Placeholder: 'Npr. 1) posao 2) odnos 3) selidba – 064 123 4567',
      submitLabel: '⚡ Zakaži',
    },
  },
  {
    id: 'sveca',
    show: true,
    name: 'Sveća sa kristalima po natalnoj karti',
    ribbon: '✨ Limited edition',
    availableUntil: '2027-01-01',
    description:
      'Personalizovana sveća sa kristalima koji se biraju na osnovu tvoje natalne karte i služi za manifestovanje određene oblasti života.',
    features: ['🌙 Prirodni vosak', '💎 Kristali po tvojoj natalnoj', '⏰ Gorenje 30h', '🌟 Uputstvo za korišćenje'],
    price: '50 €',
    image: 'candle',
    buttonLabel: 'Poruči sveću',
    action: 'cart',
    emailLabel: 'Personalizovane sveće',
    modal: {
      icon: '🕯️',
      eyebrow: 'Personalizovana porudžbina',
      title: 'Sveća sa kristalima',
      subtitle: 'Unesite podatke o rođenju – po njima biram kristale baš za vas.',
      chips: ['🌙 Prirodni vosak', '💎 Kristali po karti', '💛 5.000 din'],
      step3Title: 'Vaša namera',
      step3Label: 'Šta želite da manifestujete?',
      step3Placeholder: 'Ljubav, posao, zdravlje, novi početak...',
      submitLabel: '🛒 Dodaj u korpu',
    },
  },
];

// ---------------------------------------------------------------------
//  Pomoćne funkcije za datume i cene
// ---------------------------------------------------------------------
export function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** '2026-11-15' → '15. novembra' */
export function formatDayMonth(iso: string): string {
  const months = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'avgusta', 'septembra', 'oktobra', 'novembra', 'decembra'];
  const [, m, d] = iso.split('-').map(Number);
  return `${d}. ${months[m - 1]}`;
}

/** Broj dana do kraja datuma (uključujući taj dan) */
export function daysLeft(until: string, today = todayIso()): number {
  const a = new Date(today + 'T00:00:00');
  const b = new Date(until + 'T00:00:00');
  return Math.round((b.getTime() - a.getTime()) / 86400000) + 1;
}

export function isGiftActive(g: Gift | undefined, today = todayIso()): boolean {
  return !!g && (!g.until || today <= g.until);
}

/** '2027-01-01' → '01.01.2027.' */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}.`;
}

/** Da li je proizvod još u ponudi (show + availableUntil) */
export function isAvailable(p: Product, today = todayIso()): boolean {
  return p.show && (!p.availableUntil || today <= p.availableUntil);
}